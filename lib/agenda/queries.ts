import "server-only";
import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { createAnonClient } from "@/lib/supabase/anon";
import { todayInOslo } from "./date";
import { normalizeCalendarUrl } from "./feed";
import { parseIcs, type IcsEvent } from "./ics";
import { PREVIEW_AGENDA_ICS } from "./preview-fixture";
import { partitionAgenda } from "./select";
import { agendaStats, formatAgendaPlace, type AgendaStats } from "./stats";
import { parseAgendaTeamSize } from "./team-size";
import type { AgendaData, AgendaError, AgendaEvent, AgendaRow } from "./types";
import { previewCalendarFixtureEnabled } from "@/lib/public-flags";

export const AGENDA_TAG = "agenda";

const ICS_TIMEOUT_MS = 5000;
const ICS_MAX_CHARS = 2_000_000;
const EMPTY_STATS: AgendaStats = { assignments: 0, clients: 0, countries: 0 };

/*
  Offentlig kalender for widgeten.

  revalidate er sikkerhetsnettet: listen filtreres på dagens dato, så uten en
  tidsbasert revalidering ville et arrangement hengt igjen etter at det
  passerte. 15 minutter er intervallet for Google-synken.

  Kaster aldri. Widgeten står på fem sider, og en feil skal ikke gi 500.
*/
async function fetchPublicRows(): Promise<AgendaRow[]> {
  const sb = createAnonClient();
  if (!sb) return [];

  const { data, error } = await sb.rpc("agenda_public", { p_limit: 20 });
  if (error) {
    console.error("[agenda] agenda_public feilet:", error.message);
    return [];
  }
  return (data ?? []) as unknown as AgendaRow[];
}

export const getAgenda = unstable_cache(fetchPublicRows, ["agenda-public-v1"], {
  tags: [AGENDA_TAG],
  revalidate: 3600,
});

type CachedAgenda = Omit<AgendaData, "teamSize">;

const loadAgenda = unstable_cache(
  async (sourceKey: string): Promise<CachedAgenda> => {
    const today = todayInOslo();
    if (sourceKey === "supabase") {
      const rows = await fetchPublicRows();
      const events = rows.map(fromSupabase);
      const split = partitionAgenda(events, today);
      return {
        source: "supabase",
        upcoming: split.upcoming,
        // Supabase-fallbacken har bare kommende rader. Årstallene kommer fra iCal.
        completedThisYear: [],
        stats: statsFromAgenda(events, today),
        error: null,
      };
    }

    if (sourceKey === "preview-fixture") {
      const parsed = parseIcs(PREVIEW_AGENDA_ICS);
      const events = parsed.map(fromIcs);
      const split = partitionAgenda(events, today);
      return {
        source: "ics",
        upcoming: split.upcoming,
        completedThisYear: split.completedThisYear,
        stats: statsFromIcs(parsed, today),
        error: null,
      };
    }

    const url = process.env.AGENDA_ICS_URL?.trim() ?? "";
    const fetched = await readIcsFeed(url);
    const split = partitionAgenda(fetched.events, today);
    return {
      source: "ics",
      upcoming: split.upcoming,
      completedThisYear: split.completedThisYear,
      stats: fetched.stats,
      error: fetched.error,
    };
  },
  ["agenda-data-v4"],
  { tags: [AGENDA_TAG], revalidate: 900 }
);

/*
  Når AGENDA_ICS_URL er satt, leses bare den kalenderen. Vi faller ikke
  tilbake til Supabase, fordi den offentlige kalenderen da skal være den
  ene godkjente feeden.
*/
export async function getAgendaData(): Promise<AgendaData> {
  const teamSize = parseAgendaTeamSize(process.env.AGENDA_TEAM_SIZE);
  try {
    const url = process.env.AGENDA_ICS_URL?.trim() ?? "";
    const key = url
      ? `ics:${hashUrl(url)}`
      : previewCalendarFixtureEnabled()
        ? "preview-fixture"
        : "supabase";
    const data = await loadAgenda(key);
    return { ...data, teamSize };
  } catch {
    console.error("[agenda] kalenderen kunne ikke leses");
    return {
      source: "none",
      upcoming: [],
      completedThisYear: [],
      stats: EMPTY_STATS,
      teamSize,
      error: "unavailable",
    };
  }
}

async function readIcsFeed(
  rawUrl: string
): Promise<{ events: AgendaEvent[]; stats: AgendaStats; error: AgendaError | null }> {
  const url = normalizeCalendarUrl(rawUrl);
  if (!url) return { events: [], stats: EMPTY_STATS, error: "invalid-url" };

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(ICS_TIMEOUT_MS),
      cache: "no-store",
      redirect: "follow",
      headers: { Accept: "text/calendar, text/plain;q=0.9, */*;q=0.8" },
    });
    if (!response.ok) return { events: [], stats: EMPTY_STATS, error: "http" };

    const length = Number(response.headers.get("content-length") ?? "0");
    if (Number.isFinite(length) && length > ICS_MAX_CHARS) {
      return { events: [], stats: EMPTY_STATS, error: "parse" };
    }

    const text = await response.text();
    if (text.length > ICS_MAX_CHARS) return { events: [], stats: EMPTY_STATS, error: "parse" };
    if (!text.includes("BEGIN:VCALENDAR")) return { events: [], stats: EMPTY_STATS, error: "parse" };

    const parsed = parseIcs(text);
    return {
      events: parsed.map(fromIcs),
      stats: statsFromIcs(parsed, todayInOslo()),
      error: null,
    };
  } catch (error) {
    const name = error instanceof Error ? error.name : "";
    if (name === "TimeoutError" || name === "AbortError") {
      return { events: [], stats: EMPTY_STATS, error: "timeout" };
    }
    // Ikke logg meldingen. fetch kan legge den hemmelige adressen i teksten.
    console.error("[agenda] iCal-hentingen feilet");
    return { events: [], stats: EMPTY_STATS, error: "unavailable" };
  }
}

function statsFromIcs(events: IcsEvent[], today: string): AgendaStats {
  return agendaStats(
    events.map((event) => ({
      status: event.status,
      startsOn: event.startsOn,
      endsOn: event.endsOn,
      title: event.summary,
      location: event.location,
      client: event.client,
      country: event.country,
    })),
    today
  );
}

function statsFromAgenda(events: AgendaEvent[], today: string): AgendaStats {
  return agendaStats(
    events.map((event) => ({
      status: event.status,
      startsOn: event.starts_on,
      endsOn: event.ends_on,
      title: event.title_no,
      location: event.location_no,
      client: null,
      country: null,
    })),
    today
  );
}

function fromIcs(event: IcsEvent): AgendaEvent {
  return {
    id: `${event.uid}#${event.startsOn}`,
    starts_on: event.startsOn,
    ends_on: event.endsOn,
    title_no: event.summary,
    // Uten EN: viser engelsk side kalendertittelen, ikke en oppdiktet oversettelse.
    title_en: event.titleEn ?? event.summary,
    // COUNTRY: skal styre landlinjen. Selve visningen kortes ned igjen før klienten.
    location_no: formatAgendaPlace(event.location, event.country, "no"),
    location_en: formatAgendaPlace(event.locationEn || event.location, event.country, "en"),
    status: event.status,
    crew: event.crew,
    assigned: event.assigned,
  };
}

function fromSupabase(row: AgendaRow): AgendaEvent {
  const assigned = Array.isArray(row.assigned) ? row.assigned : [];
  const event: AgendaEvent = {
    id: row.id,
    starts_on: row.starts_on,
    ends_on: row.ends_on,
    title_no: row.title_no,
    title_en: row.title_en || row.title_no,
    location_no: row.location_no,
    location_en: row.location_en,
    status: row.status === "confirmed" ? "confirmed" : "requested",
    crew: assigned.length > 0 ? assigned.length : null,
    assigned,
  };
  return event;
}

function hashUrl(url: string): string {
  return createHash("sha256").update(url).digest("hex").slice(0, 16);
}
