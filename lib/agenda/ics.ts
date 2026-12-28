/*
  RFC 5545-parser for én iCal-feed. Ingen eksterne avhengigheter.

  Google Calendar sin hemmelige iCal-adresse er det vi faktisk leser:
  linjebretting, escaped tekst, heldagshendelser og Europe/Oslo. Parseren
  kaster ikke på en ødelagt feed. Rader som mangler start eller tittel
  hoppes over, og avlyste hendelser kommer aldri ut.
*/

export type IcsStatus = "confirmed" | "pending";

export type IcsEvent = {
  uid: string;
  summary: string;
  location: string;
  description: string;
  startsOn: string;
  endsOn: string;
  status: IcsStatus;
  titleEn: string | null;
  locationEn: string | null;
  /** Antall bookede når DESCRIPTION har CREW, eller summen av foto og video. */
  crew: number | null;
  /** Utelates når beskrivelsen ikke oppgir antallet. Aldri et gjettet tall. */
  photoCount?: number;
  videoCount?: number;
  assigned: { initials: string; name: string }[];
};

export type ParseIcsOptions = {
  /** Styrer vinduet for gjentakende hendelser. Standard er nå. */
  now?: Date;
};

type Params = Record<string, string>;

type ContentLine = {
  name: string;
  params: Params;
  value: string;
};

type Stamp = {
  y: number;
  m: number;
  d: number;
  h: number;
  min: number;
  s: number;
  allDay: boolean;
  utc: boolean;
  tzid: string | null;
};

type OsloWall = { date: string; h: number; min: number; s: number };

type RawEvent = {
  uid: string;
  summary: string;
  location: string;
  description: string;
  statusRaw: string;
  start: Stamp | null;
  end: Stamp | null;
  duration: string | null;
  rrule: string | null;
  exdates: Stamp[];
  recurrenceId: Stamp | null;
};

type RRule = {
  freq: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY";
  interval: number;
  count: number | null;
  until: string | null;
  byday: string[] | null;
};

const OSLO = "Europe/Oslo";
const BYDAY: Record<string, number> = {
  MO: 0,
  TU: 1,
  WE: 2,
  TH: 3,
  FR: 4,
  SA: 5,
  SU: 6,
};

export function parseIcs(input: string, options: ParseIcsOptions = {}): IcsEvent[] {
  const lines = unfold(input);
  const raw = collectEvents(lines);
  const now = options.now ?? new Date();
  const window = recurrenceWindow(now);

  const generated = new Map<string, IcsEvent>();
  const overrides = new Map<string, IcsEvent>();

  for (const event of raw) {
    if (isCancelled(event.statusRaw)) continue;
    const built = materialize(event);
    if (!built) continue;

    if (event.recurrenceId) {
      const key = instanceKey(built.uid, osloDateOf(event.recurrenceId) ?? built.startsOn);
      overrides.set(key, built);
      continue;
    }

    if (!event.rrule) {
      generated.set(instanceKey(built.uid, built.startsOn), built);
      continue;
    }

    const rule = parseRrule(event.rrule);
    if (!rule) {
      generated.set(instanceKey(built.uid, built.startsOn), built);
      continue;
    }

    const excluded = new Set(
      event.exdates
        .map((stamp) => osloDateOf(stamp))
        .filter((date): date is string => date !== null)
    );
    const span = daysBetween(built.startsOn, built.endsOn);
    for (const startsOn of expandRule(built.startsOn, rule, window)) {
      if (excluded.has(startsOn)) continue;
      const endsOn = addDays(startsOn, span);
      generated.set(instanceKey(built.uid, startsOn), {
        ...built,
        startsOn,
        endsOn: endsOn < startsOn ? startsOn : endsOn,
      });
    }
  }

  for (const [key, event] of overrides) generated.set(key, event);
  return [...generated.values()];
}

/** CRLF/LF, og én fold-whitespace etter linjeskift, jf. RFC 5545 §3.1. */
export function unfold(input: string): string[] {
  const text = input.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const unfolded = text.replace(/\n[ \t]/g, "");
  return unfolded.split("\n");
}

function collectEvents(lines: string[]): RawEvent[] {
  const events: RawEvent[] = [];
  let current: RawEvent | null = null;
  let skip: string | null = null;
  let skipDepth = 0;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const parsed = parseContentLine(line);
    if (!parsed) continue;

    if (parsed.name === "BEGIN") {
      if (skip) {
        skipDepth += 1;
        continue;
      }
      if (parsed.value === "VEVENT") {
        current = emptyRaw();
        continue;
      }
      if (current) {
        skip = parsed.value;
        skipDepth = 1;
      }
      continue;
    }

    if (parsed.name === "END") {
      if (skip) {
        skipDepth -= 1;
        if (skipDepth <= 0 && parsed.value === skip) {
          skip = null;
          skipDepth = 0;
        }
        continue;
      }
      if (parsed.value === "VEVENT" && current) {
        events.push(current);
        current = null;
      }
      continue;
    }

    if (!current || skip) continue;
    applyProperty(current, parsed);
  }

  return events;
}

function emptyRaw(): RawEvent {
  return {
    uid: "",
    summary: "",
    location: "",
    description: "",
    statusRaw: "",
    start: null,
    end: null,
    duration: null,
    rrule: null,
    exdates: [],
    recurrenceId: null,
  };
}

function applyProperty(event: RawEvent, line: ContentLine) {
  switch (line.name) {
    case "UID":
      event.uid = line.value.trim();
      break;
    case "SUMMARY":
      event.summary = line.value.trim();
      break;
    case "LOCATION":
      event.location = line.value.trim();
      break;
    case "DESCRIPTION":
      event.description = event.description
        ? `${event.description}\n${line.value}`
        : line.value;
      break;
    case "STATUS":
      event.statusRaw = line.value.trim();
      break;
    case "DTSTART":
      event.start = parseStamp(line.value, line.params);
      break;
    case "DTEND":
      event.end = parseStamp(line.value, line.params);
      break;
    case "DURATION":
      event.duration = line.value.trim();
      break;
    case "RRULE":
      event.rrule = line.value.trim();
      break;
    case "EXDATE":
      for (const part of line.value.split(",")) {
        const stamp = parseStamp(part.trim(), line.params);
        if (stamp) event.exdates.push(stamp);
      }
      break;
    case "RECURRENCE-ID":
      event.recurrenceId = parseStamp(line.value, line.params);
      break;
    default:
      break;
  }
}

function materialize(event: RawEvent): IcsEvent | null {
  if (!event.start || !event.summary) return null;
  const start = toOslo(event.start);
  if (!start) return null;

  let endsOn = start.date;
  if (event.end) {
    const end = toOslo(event.end);
    if (!end) return null;
    endsOn = end.date;
    // Heldag: DTEND er eksklusiv. Tidfestet slutt nøyaktig midnatt er det også.
    if (event.end.allDay || (end.h === 0 && end.min === 0 && end.s === 0)) {
      endsOn = addDays(endsOn, -1);
    }
  } else if (event.duration) {
    endsOn = endFromDuration(event.start, start.date, event.duration) ?? start.date;
  }
  if (endsOn < start.date) endsOn = start.date;

  const keys = readDescriptionKeys(event.description);
  const pending =
    event.statusRaw.toUpperCase() === "TENTATIVE" || keys.pending;

  const uid = event.uid || `ics:${start.date}:${endsOn}:${event.summary}`;

  return {
    uid,
    summary: event.summary,
    location: event.location,
    description: event.description,
    startsOn: start.date,
    endsOn,
    status: pending ? "pending" : "confirmed",
    titleEn: keys.titleEn,
    locationEn: keys.locationEn,
    crew: keys.crew,
    ...(keys.photoCount !== undefined ? { photoCount: keys.photoCount } : {}),
    ...(keys.videoCount !== undefined ? { videoCount: keys.videoCount } : {}),
    assigned: keys.assigned,
  };
}

function isCancelled(status: string): boolean {
  const value = status.toUpperCase();
  return value === "CANCELLED" || value === "CANCELED";
}

function readDescriptionKeys(description: string): {
  titleEn: string | null;
  locationEn: string | null;
  crew: number | null;
  photoCount?: number;
  videoCount?: number;
  assigned: { initials: string; name: string }[];
  pending: boolean;
} {
  let titleEn: string | null = null;
  let locationEn: string | null = null;
  let crew: number | null = null;
  let photoCount: number | undefined;
  let videoCount: number | undefined;
  let photoExplicit = false;
  let videoExplicit = false;
  let assigned: { initials: string; name: string }[] = [];
  let pending = false;

  for (const raw of description.split("\n")) {
    const line = raw.trim();
    const match = /^(EN|LOCATION_EN|CREW|STATUS|FOTO|PHOTO|VIDEO|FILM|TEAM)\s*:\s*(.*)$/i.exec(
      line
    );
    if (!match) continue;
    const key = match[1].toUpperCase();
    const value = match[2].trim();
    if (key === "EN" && value) titleEn = value;
    else if (key === "LOCATION_EN" && value) locationEn = value;
    else if (key === "CREW") {
      const n = positiveCount(value);
      if (n !== undefined) crew = n;
    } else if (key === "FOTO" || key === "PHOTO") {
      photoExplicit = true;
      photoCount = positiveCount(value);
    } else if (key === "VIDEO" || key === "FILM") {
      videoExplicit = true;
      videoCount = positiveCount(value);
    } else if (key === "TEAM") {
      assigned = parseTeam(value);
    } else if (key === "STATUS" && /^pending$/i.test(value)) {
      pending = true;
    }
  }

  // Korttekst som «2 foto, 1 video» brukes bare når den eksplisitte nøkkelen mangler.
  if (!photoExplicit) photoCount = proseCount(description, "foto|photos?|bilder");
  if (!videoExplicit) videoCount = proseCount(description, "video(?:er)?|film(?:er)?");

  if (crew === null && (photoCount !== undefined || videoCount !== undefined)) {
    crew = (photoCount ?? 0) + (videoCount ?? 0);
  }

  return {
    titleEn,
    locationEn,
    crew,
    photoCount,
    videoCount,
    assigned,
    pending,
  };
}

function positiveCount(value: string): number | undefined {
  const match = /^(\d+)/.exec(value.trim());
  if (!match) return undefined;
  const n = Number(match[1]);
  return n > 0 ? n : undefined;
}

function proseCount(description: string, words: string): number | undefined {
  const match = new RegExp(`(?:^|[^\\d])(\\d+)\\s*(?:${words})\\b`, "i").exec(description);
  if (!match) return undefined;
  const n = Number(match[1]);
  return n > 0 ? n : undefined;
}

function parseTeam(value: string): { initials: string; name: string }[] {
  return value
    .split(",")
    .map((part) => personFromToken(part))
    .filter((person): person is { initials: string; name: string } => person !== null);
}

function personFromToken(token: string): { initials: string; name: string } | null {
  const name = token.trim();
  if (!name) return null;
  if (/^\p{L}{1,3}$/u.test(name)) {
    const initials = name.toLocaleUpperCase("nb-NO");
    return { initials, name: initials };
  }
  const parts = name.split(/\s+/).filter(Boolean);
  const first = parts[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1] : first;
  const initials = (
    parts.length > 1
      ? `${first[0] ?? ""}${last[0] ?? ""}`
      : first.slice(0, 2)
  ).toLocaleUpperCase("nb-NO");
  if (!initials) return null;
  return { initials, name };
}

function parseContentLine(line: string): ContentLine | null {
  let colon = -1;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') quoted = !quoted;
    else if (ch === ":" && !quoted) {
      colon = i;
      break;
    }
  }
  if (colon < 0) return null;

  const left = line.slice(0, colon);
  const parts = splitSemi(left);
  const name = parts[0]?.trim().toUpperCase();
  if (!name) return null;

  const params: Params = {};
  for (const part of parts.slice(1)) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    const key = part.slice(0, eq).trim().toUpperCase();
    let value = part.slice(eq + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    params[key] = value;
  }

  return { name, params, value: unescapeText(line.slice(colon + 1)) };
}

function splitSemi(input: string): string[] {
  const parts: string[] = [];
  let current = "";
  let quoted = false;
  for (const ch of input) {
    if (ch === '"') {
      quoted = !quoted;
      current += ch;
    } else if (ch === ";" && !quoted) {
      parts.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts;
}

/** `\,` `\;` `\\` og `\n`. `\\n` blir backslash + n, ikke linjeskift. */
export function unescapeText(value: string): string {
  let out = "";
  for (let i = 0; i < value.length; i++) {
    if (value[i] === "\\" && i + 1 < value.length) {
      const next = value[i + 1];
      i += 1;
      out += next === "n" || next === "N" ? "\n" : next;
    } else {
      out += value[i];
    }
  }
  return out;
}

function parseStamp(value: string, params: Params): Stamp | null {
  const raw = value.trim();
  const valueIsDate = (params.VALUE ?? "").toUpperCase() === "DATE" || /^\d{8}$/.test(raw);
  if (valueIsDate) {
    const match = /^(\d{4})(\d{2})(\d{2})$/.exec(raw.slice(0, 8));
    if (!match) return null;
    return {
      y: Number(match[1]),
      m: Number(match[2]),
      d: Number(match[3]),
      h: 0,
      min: 0,
      s: 0,
      allDay: true,
      utc: false,
      tzid: params.TZID ?? null,
    };
  }

  const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?$/.exec(raw);
  if (!match) return null;
  return {
    y: Number(match[1]),
    m: Number(match[2]),
    d: Number(match[3]),
    h: Number(match[4]),
    min: Number(match[5]),
    s: Number(match[6] ?? "0"),
    allDay: false,
    utc: match[7] === "Z",
    tzid: params.TZID ?? null,
  };
}

function toOslo(stamp: Stamp): OsloWall | null {
  if (stamp.allDay) {
    return { date: isoDate(stamp.y, stamp.m, stamp.d), h: 0, min: 0, s: 0 };
  }
  if (stamp.utc) {
    const instant = new Date(Date.UTC(stamp.y, stamp.m - 1, stamp.d, stamp.h, stamp.min, stamp.s));
    return wallInZone(instant, OSLO);
  }
  const zone = stamp.tzid || OSLO;
  if (zone === OSLO) {
    return {
      date: isoDate(stamp.y, stamp.m, stamp.d),
      h: stamp.h,
      min: stamp.min,
      s: stamp.s,
    };
  }
  const instant = zonedWallToUtc(stamp, zone);
  if (!instant) {
    return {
      date: isoDate(stamp.y, stamp.m, stamp.d),
      h: stamp.h,
      min: stamp.min,
      s: stamp.s,
    };
  }
  return wallInZone(instant, OSLO);
}

function osloDateOf(stamp: Stamp): string | null {
  return toOslo(stamp)?.date ?? null;
}

function wallInZone(instant: Date, timeZone: string): OsloWall {
  const parts = zoneParts(instant, timeZone);
  let hour = parts.h;
  let date = isoDate(parts.y, parts.m, parts.d);
  // Enkelte ICU-bygg gir 24 for midnatt.
  if (hour === 24) {
    hour = 0;
    date = addDays(date, 1);
  }
  return { date, h: hour, min: parts.min, s: parts.s };
}

function zoneParts(instant: Date, timeZone: string) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const bag: Record<string, string> = {};
  for (const part of fmt.formatToParts(instant)) bag[part.type] = part.value;
  return {
    y: Number(bag.year),
    m: Number(bag.month),
    d: Number(bag.day),
    h: Number(bag.hour),
    min: Number(bag.minute),
    s: Number(bag.second),
  };
}

/*
  Tolker en veggklokke i en gitt sone som et UTC-øyeblikk. To passeringer
  fordi offset kan endre seg over sommertidsskiftet.
*/
function zonedWallToUtc(stamp: Stamp, timeZone: string): Date | null {
  try {
    const guess = Date.UTC(stamp.y, stamp.m - 1, stamp.d, stamp.h, stamp.min, stamp.s);
    const offset = (instant: number) => {
      const parts = zoneParts(new Date(instant), timeZone);
      const asUtc = Date.UTC(parts.y, parts.m - 1, parts.d, parts.h, parts.min, parts.s);
      return asUtc - instant;
    };
    const first = offset(guess);
    let utc = guess - first;
    const second = offset(utc);
    if (second !== first) utc = guess - second;
    return new Date(utc);
  } catch {
    return null;
  }
}

function endFromDuration(start: Stamp, startDate: string, value: string): string | null {
  const match = /^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(
    value.trim().toUpperCase()
  );
  if (!match) return null;
  const weeks = Number(match[1] ?? 0);
  const days = Number(match[2] ?? 0);
  const hours = Number(match[3] ?? 0);
  const minutes = Number(match[4] ?? 0);
  const seconds = Number(match[5] ?? 0);
  const wholeDays = weeks * 7 + days;

  if (start.allDay) {
    // P1D er én dag. DTEND ville vært dagen etter, og den er eksklusiv.
    return addDays(startDate, Math.max(0, wholeDays - 1));
  }

  const startInstant = stampInstant(start);
  if (!startInstant) return startDate;
  const endInstant = new Date(
    startInstant.getTime() +
      ((wholeDays * 24 + hours) * 60 * 60 + minutes * 60 + seconds) * 1000
  );
  const end = wallInZone(endInstant, OSLO);
  if (end.h === 0 && end.min === 0 && end.s === 0) return addDays(end.date, -1);
  return end.date;
}

function stampInstant(stamp: Stamp): Date | null {
  if (stamp.utc) {
    return new Date(Date.UTC(stamp.y, stamp.m - 1, stamp.d, stamp.h, stamp.min, stamp.s));
  }
  return zonedWallToUtc(stamp, stamp.tzid || OSLO);
}

function parseRrule(value: string): RRule | null {
  const bag: Record<string, string> = {};
  for (const part of value.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    bag[part.slice(0, eq).trim().toUpperCase()] = part.slice(eq + 1).trim();
  }
  const freq = bag.FREQ?.toUpperCase();
  if (freq !== "DAILY" && freq !== "WEEKLY" && freq !== "MONTHLY" && freq !== "YEARLY") {
    return null;
  }
  const interval = Math.max(1, Number(bag.INTERVAL) || 1);
  const count = bag.COUNT ? Number(bag.COUNT) : null;
  const byday = bag.BYDAY
    ? bag.BYDAY.split(",")
        .map((day) => day.replace(/^[+-]?\d+/, "").toUpperCase())
        .filter((day) => day in BYDAY)
    : null;
  return {
    freq,
    interval,
    count: count && count > 0 ? count : null,
    until: bag.UNTIL ?? null,
    byday: byday && byday.length > 0 ? byday : null,
  };
}

function recurrenceWindow(now: Date): { start: string; end: string } {
  const today = wallInZone(now, OSLO).date;
  const year = today.slice(0, 4);
  return { start: `${year}-01-01`, end: addDays(today, 540) };
}

function expandRule(
  start: string,
  rule: RRule,
  window: { start: string; end: string }
): string[] {
  const until = rule.until ? untilDate(rule.until) : null;
  const out: string[] = [];
  let emitted = 0;
  let steps = 0;
  const limit = 8000;

  const take = (date: string | null) => {
    if (!date || date < start) return true;
    if (until && date > until) return false;
    emitted += 1;
    if (rule.count !== null && emitted > rule.count) return false;
    if (date >= window.start && date <= window.end) out.push(date);
    if (rule.count !== null && emitted >= rule.count) return false;
    // Uten COUNT stopper vi når vinduet er passert. Med COUNT må vi telle videre.
    if (date > window.end && rule.count === null) return false;
    return true;
  };

  if (rule.freq === "DAILY") {
    let cursor: string | null = start;
    while (cursor && steps < limit) {
      steps += 1;
      if (until && cursor > until) break;
      if (cursor > window.end && (rule.count === null || emitted >= rule.count)) break;
      if (!take(cursor)) break;
      if (cursor > window.end && rule.count === null) break;
      cursor = addDays(cursor, rule.interval);
    }
    return out;
  }

  if (rule.freq === "WEEKLY") {
    const days = (rule.byday ?? [weekdayName(start)]).slice().sort((a, b) => BYDAY[a] - BYDAY[b]);
    let week = mondayOf(start);
    while (steps < limit) {
      steps += 1;
      if (week > window.end && rule.count === null) break;
      if (until && week > until) break;
      for (const day of days) {
        const date = addDays(week, BYDAY[day]);
        if (date < start) continue;
        if (!take(date)) return out;
      }
      week = addDays(week, 7 * rule.interval);
      if (rule.count !== null && emitted >= rule.count) break;
    }
    return out;
  }

  if (rule.freq === "MONTHLY") {
    let offset = 0;
    while (steps < limit) {
      steps += 1;
      const date = addMonths(start, offset);
      offset += rule.interval;
      if (!date) continue;
      if (date > window.end && rule.count === null) break;
      if (until && date > until) break;
      if (!take(date)) break;
    }
    return out;
  }

  let offset = 0;
  while (steps < limit) {
    steps += 1;
    const date = addYears(start, offset);
    offset += rule.interval;
    if (!date) continue;
    if (date > window.end && rule.count === null) break;
    if (until && date > until) break;
    if (!take(date)) break;
  }
  return out;
}

function untilDate(value: string): string | null {
  const stamp = parseStamp(value, {});
  if (!stamp) {
    const dateOnly = parseStamp(value.slice(0, 8), { VALUE: "DATE" });
    return dateOnly ? isoDate(dateOnly.y, dateOnly.m, dateOnly.d) : null;
  }
  return toOslo(stamp)?.date ?? null;
}

function instanceKey(uid: string, startsOn: string): string {
  return `${uid}#${startsOn}`;
}

function weekdayName(iso: string): string {
  const names = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
  return names[weekdayIndex(iso)] ?? "MO";
}

function weekdayIndex(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  const js = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return (js + 6) % 7;
}

function mondayOf(iso: string): string {
  return addDays(iso, -weekdayIndex(iso));
}

function isoDate(y: number, m: number, d: number): string {
  const dt = new Date(Date.UTC(y, m - 1, d));
  const yy = String(dt.getUTCFullYear()).padStart(4, "0");
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return isoDate(y, m, d + days);
}

function addMonths(iso: string, months: number): string | null {
  const [y, m, d] = iso.split("-").map(Number);
  const total = y * 12 + (m - 1) + months;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  const dim = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
  if (d > dim) return null;
  return isoDate(ny, nm, d);
}

function addYears(iso: string, years: number): string | null {
  const [y, m, d] = iso.split("-").map(Number);
  const dim = new Date(Date.UTC(y + years, m, 0)).getUTCDate();
  if (d > dim) return null;
  return isoDate(y + years, m, d);
}

function daysBetween(start: string, end: string): number {
  const [ys, ms, ds] = start.split("-").map(Number);
  const [ye, me, de] = end.split("-").map(Number);
  const a = Date.UTC(ys, ms - 1, ds);
  const b = Date.UTC(ye, me - 1, de);
  return Math.round((b - a) / 86_400_000);
}
