import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { parseIcs, unfold, unescapeText } from "./ics.ts";
import { normalizeCalendarUrl } from "./feed.ts";
import { partitionAgenda } from "./select.ts";
import { parseAgendaTeamSize } from "./team-size.ts";
import { calendarEnabled } from "../public-flags.ts";
import type { AgendaEvent } from "./types.ts";

const here = dirname(fileURLToPath(import.meta.url));

function calendar(events: string): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chen Media//test//NO",
    events,
    "END:VCALENDAR",
  ].join("\r\n");
}

function vevent(lines: string[]): string {
  return ["BEGIN:VEVENT", ...lines, "END:VEVENT"].join("\r\n");
}

test("folder linjer og beholder æøå", () => {
  const folded = "SUMMARY:Åpning på Lør\r\n en og Ærlig";
  assert.deepEqual(unfold(folded), ["SUMMARY:Åpning på Løren og Ærlig"]);
});

test("escaper komma, semikolon, linjeskift og backslash", () => {
  assert.equal(unescapeText("Oslo\\, Norge"), "Oslo, Norge");
  assert.equal(unescapeText("sal A\\; sal B"), "sal A; sal B");
  assert.equal(unescapeText("linje 1\\nlinje 2"), "linje 1\nlinje 2");
  assert.equal(unescapeText("sti\\\\mappe"), "sti\\mappe");
  assert.equal(unescapeText("ikke linjeskift: \\\\n"), "ikke linjeskift: \\n");
});

test("leser en vanlig Google-hendelse med TZID=Europe/Oslo", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:oslo-1@chenmedia.no",
        "SUMMARY:Konferanse i Oslo",
        "LOCATION:Oslo Spektrum",
        "DTSTART;TZID=Europe/Oslo:20261004T090000",
        "DTEND;TZID=Europe/Oslo:20261004T170000",
        "STATUS:CONFIRMED",
      ])
    )
  );
  assert.equal(events.length, 1);
  assert.equal(events[0].startsOn, "2026-10-04");
  assert.equal(events[0].endsOn, "2026-10-04");
  assert.equal(events[0].summary, "Konferanse i Oslo");
  assert.equal(events[0].location, "Oslo Spektrum");
  assert.equal(events[0].status, "confirmed");
  assert.equal(events[0].titleEn, null);
  assert.equal(events[0].crew, null);
});

test("heldagshendelse trekker én dag fra eksklusiv DTEND", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:allday@chenmedia.no",
        "SUMMARY:Messe",
        "DTSTART;VALUE=DATE:20260312",
        "DTEND;VALUE=DATE:20260314",
      ])
    )
  );
  assert.equal(events[0].startsOn, "2026-03-12");
  assert.equal(events[0].endsOn, "2026-03-13");
});

test("heldag uten DTEND varer én dag", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:oneday@chenmedia.no",
        "SUMMARY:Én dag",
        "DTSTART;VALUE=DATE:20260312",
      ])
    )
  );
  assert.equal(events[0].startsOn, "2026-03-12");
  assert.equal(events[0].endsOn, "2026-03-12");
});

test("UTC-tid flyttes til dato i Europe/Oslo", () => {
  const summer = parseIcs(
    calendar(
      vevent([
        "UID:utc-summer@chenmedia.no",
        "SUMMARY:Sommertid",
        "DTSTART:20260615T220000Z",
        "DTEND:20260615T230000Z",
      ])
    )
  );
  assert.equal(summer[0].startsOn, "2026-06-16");
  assert.equal(summer[0].endsOn, "2026-06-16");

  const midnight = parseIcs(
    calendar(
      vevent([
        "UID:utc-midnight@chenmedia.no",
        "SUMMARY:Kveld",
        "DTSTART:20260115T200000Z",
        "DTEND:20260115T230000Z",
      ])
    )
  );
  // 23:00Z er midnatt i Oslo om vinteren, og DTEND er eksklusiv.
  assert.equal(midnight[0].startsOn, "2026-01-15");
  assert.equal(midnight[0].endsOn, "2026-01-15");
});

test("STATUS:TENTATIVE og DESCRIPTION STATUS: pending blir pending", () => {
  const tentative = parseIcs(
    calendar(
      vevent([
        "UID:tent@chenmedia.no",
        "SUMMARY:Opsjon",
        "DTSTART;VALUE=DATE:20261102",
        "STATUS:TENTATIVE",
      ])
    )
  );
  assert.equal(tentative[0].status, "pending");

  const described = parseIcs(
    calendar(
      vevent([
        "UID:desc-pending@chenmedia.no",
        "SUMMARY:Reservert",
        "DTSTART;VALUE=DATE:20261103",
        "STATUS:CONFIRMED",
        "DESCRIPTION:STATUS: pending",
      ])
    )
  );
  assert.equal(described[0].status, "pending");
});

test("STATUS:CANCELLED hoppes over", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:gone@chenmedia.no",
        "SUMMARY:Avlyst",
        "DTSTART;VALUE=DATE:20261104",
        "STATUS:CANCELLED",
      ])
    )
  );
  assert.equal(events.length, 0);
});

test("valgfrie nøkler i DESCRIPTION", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:keys@chenmedia.no",
        "SUMMARY:Åpning på Løren",
        "LOCATION:Oslo\\, Løren",
        "DTSTART;VALUE=DATE:20260401",
        "DESCRIPTION:EN: Opening at Løren\\nLOCATION_EN: Oslo\\, Løren\\nCREW: 3",
      ])
    )
  );
  assert.equal(events[0].titleEn, "Opening at Løren");
  assert.equal(events[0].locationEn, "Oslo, Løren");
  assert.equal(events[0].location, "Oslo, Løren");
  assert.equal(events[0].crew, 3);
});

test("FOTO, VIDEO og TEAM leses fra beskrivelsen", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:crew@chenmedia.no",
        "SUMMARY:Pitchevent",
        "DTSTART;VALUE=DATE:20260402",
        "DESCRIPTION:FOTO: 2\\nVIDEO: 1\\nTEAM: KC, TW",
      ])
    )
  );
  assert.equal(events[0].photoCount, 2);
  assert.equal(events[0].videoCount, 1);
  assert.equal(events[0].crew, 3);
  assert.deepEqual(events[0].assigned, [
    { initials: "KC", name: "KC" },
    { initials: "TW", name: "TW" },
  ]);
});

test("PHOTO og FILM er samme felt som FOTO og VIDEO", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:alias@chenmedia.no",
        "SUMMARY:Alias",
        "DTSTART;VALUE=DATE:20260403",
        "DESCRIPTION:PHOTO: 1\\nFILM: 2",
      ])
    )
  );
  assert.equal(events[0].photoCount, 1);
  assert.equal(events[0].videoCount, 2);
});

test("naturlig korttekst gir foto og video bare uten eksplisitte nøkler", () => {
  const prose = parseIcs(
    calendar(
      vevent([
        "UID:prose@chenmedia.no",
        "SUMMARY:Korttekst",
        "DTSTART;VALUE=DATE:20260404",
        "DESCRIPTION:2 foto, 1 video",
      ])
    )
  );
  assert.equal(prose[0].photoCount, 2);
  assert.equal(prose[0].videoCount, 1);

  const plus = parseIcs(
    calendar(
      vevent([
        "UID:plus@chenmedia.no",
        "SUMMARY:Pluss",
        "DTSTART;VALUE=DATE:20260405",
        "DESCRIPTION:2 foto + 1 video",
      ])
    )
  );
  assert.equal(plus[0].photoCount, 2);
  assert.equal(plus[0].videoCount, 1);

  const english = parseIcs(
    calendar(
      vevent([
        "UID:en-prose@chenmedia.no",
        "SUMMARY:English",
        "DTSTART;VALUE=DATE:20260406",
        "DESCRIPTION:1 photo\\n2 film",
      ])
    )
  );
  assert.equal(english[0].photoCount, 1);
  assert.equal(english[0].videoCount, 2);

  const explicit = parseIcs(
    calendar(
      vevent([
        "UID:wins@chenmedia.no",
        "SUMMARY:Nøkkel vinner",
        "DTSTART;VALUE=DATE:20260407",
        "DESCRIPTION:FOTO: 2\\n4 foto og 3 video",
      ])
    )
  );
  assert.equal(explicit[0].photoCount, 2);
  assert.equal(explicit[0].videoCount, 3);
});

test("uten foto, video eller team mangler feltene", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:plain@chenmedia.no",
        "SUMMARY:Vanlig",
        "DTSTART;VALUE=DATE:20260408",
        "DESCRIPTION:To dager med foto og film.",
      ])
    )
  );
  assert.equal(events[0].photoCount, undefined);
  assert.equal(events[0].videoCount, undefined);
  assert.equal(events[0].crew, null);
  assert.deepEqual(events[0].assigned, []);
});

test("TEAM med fulle navn blir to-bokstavers initialer", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:names@chenmedia.no",
        "SUMMARY:Navn",
        "DTSTART;VALUE=DATE:20260409",
        "DESCRIPTION:TEAM: Kai Chen, Tim Werner",
      ])
    )
  );
  assert.deepEqual(events[0].assigned, [
    { initials: "KC", name: "Kai Chen" },
    { initials: "TW", name: "Tim Werner" },
  ]);
});

test("CREW vinner over summen av foto og video", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:crew-wins@chenmedia.no",
        "SUMMARY:Crew",
        "DTSTART;VALUE=DATE:20260410",
        "DESCRIPTION:CREW: 4\\nFOTO: 2\\nVIDEO: 1",
      ])
    )
  );
  assert.equal(events[0].crew, 4);
});

test("VALARM inne i VEVENT forstyrrer ikke", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:alarm@chenmedia.no",
        "SUMMARY:Med varsel",
        "DTSTART;VALUE=DATE:20260501",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:Påminnelse",
        "END:VALARM",
      ])
    )
  );
  assert.equal(events.length, 1);
  assert.equal(events[0].summary, "Med varsel");
});

test("gjentakende ukentlig hendelse innenfor vinduet", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:weekly@chenmedia.no",
        "SUMMARY:Ukentlig",
        "DTSTART;VALUE=DATE:20260601",
        "DTEND;VALUE=DATE:20260602",
        "RRULE:FREQ=WEEKLY;COUNT=3",
      ])
    ),
    { now: new Date("2026-06-01T10:00:00Z") }
  );
  assert.deepEqual(
    events.map((event) => event.startsOn).sort(),
    ["2026-06-01", "2026-06-08", "2026-06-15"]
  );
});

test("EXDATE fjerner én forekomst", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:ex@chenmedia.no",
        "SUMMARY:Med unntak",
        "DTSTART;VALUE=DATE:20260601",
        "RRULE:FREQ=DAILY;COUNT=3",
        "EXDATE;VALUE=DATE:20260602",
      ])
    ),
    { now: new Date("2026-06-01T10:00:00Z") }
  );
  assert.deepEqual(
    events.map((event) => event.startsOn).sort(),
    ["2026-06-01", "2026-06-03"]
  );
});

test("fixture med norske tegn og avlyst hendelse", () => {
  const ics = readFileSync(join(here, "fixtures/public.ics"), "utf8");
  const events = parseIcs(ics, { now: new Date("2026-12-28T12:00:00Z") });
  assert.ok(events.some((event) => event.summary.includes("Løren")));
  assert.equal(
    events.some((event) => event.summary.includes("Avlyst")),
    false
  );
  assert.ok(events.some((event) => event.status === "pending"));
});

test("partitionAgenda deler kommende og levert i år", () => {
  const events: AgendaEvent[] = [
    event("a", "2026-03-12", "2026-03-12"),
    event("b", "2026-12-28", "2026-12-28"),
    event("c", "2027-01-15", "2027-01-15"),
    event("d", "2025-12-01", "2025-12-01"),
    event("e", "2026-11-01", "2026-11-02"),
  ];
  const { upcoming, completedThisYear } = partitionAgenda(events, "2026-12-28");
  assert.deepEqual(
    upcoming.map((row) => row.id),
    ["b", "c"]
  );
  assert.deepEqual(
    completedThisYear.map((row) => row.id),
    ["e", "a"]
  );
});

test("partitionAgenda tar maks 20 kommende", () => {
  const events = Array.from({ length: 25 }, (_, i) =>
    event(String(i), `2027-01-${String(i + 1).padStart(2, "0")}`, `2027-01-${String(i + 1).padStart(2, "0")}`)
  );
  const { upcoming } = partitionAgenda(events, "2026-12-28");
  assert.equal(upcoming.length, 20);
});

test("teamstørrelse leses bare når den er et positivt heltall", () => {
  assert.equal(parseAgendaTeamSize(undefined), null);
  assert.equal(parseAgendaTeamSize(""), null);
  assert.equal(parseAgendaTeamSize("0"), null);
  assert.equal(parseAgendaTeamSize("-2"), null);
  assert.equal(parseAgendaTeamSize("8.5"), null);
  assert.equal(parseAgendaTeamSize(" 6 "), 6);
});

test("kalenderbryteren er av som standard", () => {
  assert.equal(calendarEnabled({}), false);
  assert.equal(calendarEnabled({ SHOW_CALENDAR: "false" }), false);
  assert.equal(calendarEnabled({ SHOW_CALENDAR: "true" }), true);
  assert.equal(calendarEnabled({ NEXT_PUBLIC_SHOW_CALENDAR: "true" }), true);
});

test("kalenderadressen må være https, eller http mot localhost", () => {
  assert.equal(
    normalizeCalendarUrl("https://calendar.google.com/calendar/ical/x/basic.ics"),
    "https://calendar.google.com/calendar/ical/x/basic.ics"
  );
  assert.equal(
    normalizeCalendarUrl("webcal://calendar.google.com/calendar/ical/x/basic.ics"),
    "https://calendar.google.com/calendar/ical/x/basic.ics"
  );
  assert.equal(normalizeCalendarUrl("http://127.0.0.1:8765/public.ics")?.startsWith("http://127.0.0.1"), true);
  assert.equal(normalizeCalendarUrl("http://example.com/cal.ics"), null);
  assert.equal(normalizeCalendarUrl("not a url"), null);
});

function event(id: string, starts: string, ends: string): AgendaEvent {
  return {
    id,
    starts_on: starts,
    ends_on: ends,
    title_no: id,
    title_en: id,
    location_no: "Oslo",
    location_en: null,
    status: "confirmed",
    crew: null,
    assigned: [],
  };
}
