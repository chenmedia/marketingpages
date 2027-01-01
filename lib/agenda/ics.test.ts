import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { parseIcs, unfold, unescapeText } from "./ics.ts";
import { normalizeCalendarUrl } from "./feed.ts";
import { partitionAgenda } from "./select.ts";
import { parseAgendaTeamSize } from "./team-size.ts";
import {
  calendarEnabled,
  previewCalendarFixtureEnabled,
  publicCalendarVisible,
} from "../public-flags.ts";
import { publicAgendaView } from "./public.ts";
import { expandAgendaDays } from "./days.ts";
import { teamMarkColor } from "./team-colors.ts";
import { PREVIEW_AGENDA_ICS } from "./preview-fixture.ts";
import { agendaStats, cityFromAddress, clientFromTitle, countryKey, formatAgendaPlace } from "./stats.ts";
import { resolveStatTiles, storedStatValue } from "../stats/tiles.ts";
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

test("TENTATIVE, pending, requested og forespurt blir requested", () => {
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
  assert.equal(tentative[0].status, "requested");

  for (const value of ["pending", "requested", "forespurt"]) {
    const described = parseIcs(
      calendar(
        vevent([
          `UID:desc-${value}@chenmedia.no`,
          "SUMMARY:Forespurt",
          "DTSTART;VALUE=DATE:20261103",
          "STATUS:CONFIRMED",
          `DESCRIPTION:STATUS: ${value}`,
        ])
      )
    );
    assert.equal(described[0].status, "requested");
  }
});

test("forespurt oppdrag blir bare et tall, uten tittel, lokale eller beskrivelse", () => {
  const [secret] = parseIcs(
    calendar(
      vevent([
        "UID:secret@chenmedia.no",
        "SUMMARY:Hemmelig kundekonferanse for Nordlys AS",
        "LOCATION:Oslo Spektrum\\, Oslo",
        "DTSTART;VALUE=DATE:20270204",
        "DESCRIPTION:STATUS: requested\\nNotat: ring kunden",
        "STATUS:CONFIRMED",
      ])
    )
  );
  const [open] = parseIcs(
    calendar(
      vevent([
        "UID:open@chenmedia.no",
        "SUMMARY:Aktiv kick-off 2027",
        "LOCATION:Oslo",
        "DTSTART;VALUE=DATE:20270107",
        "STATUS:CONFIRMED",
      ])
    )
  );
  assert.equal(secret.status, "requested");
  assert.match(secret.description, /ring kunden/);

  const published = publicAgendaView([
    {
      id: open.uid,
      starts_on: open.startsOn,
      ends_on: open.endsOn,
      title_no: open.summary,
      title_en: open.summary,
      location_no: open.location,
      location_en: open.locationEn,
      status: open.status,
      crew: open.crew,
      assigned: open.assigned,
    },
    {
      id: secret.uid,
      starts_on: secret.startsOn,
      ends_on: secret.endsOn,
      title_no: secret.summary,
      title_en: secret.summary,
      location_no: secret.location,
      location_en: secret.locationEn,
      status: secret.status,
      crew: secret.crew,
      assigned: secret.assigned,
    },
  ]);
  const payload = JSON.stringify(published);
  assert.equal(published.requestedCount, 1);
  assert.deepEqual(
    published.confirmed.map((row) => row.title_no),
    ["Aktiv kick-off 2027"]
  );
  assert.equal(payload.includes("Nordlys"), false);
  assert.equal(payload.includes("Spektrum"), false);
  assert.equal(payload.includes("ring kunden"), false);
  assert.equal(payload.includes("Hemmelig"), false);
  assert.equal(payload.includes(secret.uid), false);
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

test("TEAM leses fra beskrivelsen", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:crew@chenmedia.no",
        "SUMMARY:Pitchevent",
        "DTSTART;VALUE=DATE:20260402",
        "DESCRIPTION:CREW: 3\\nTEAM: KC, TW, NP",
      ])
    )
  );
  assert.equal(events[0].crew, 3);
  assert.deepEqual(events[0].assigned, [
    { initials: "KC", name: "KC" },
    { initials: "TW", name: "TW" },
    { initials: "NP", name: "NP" },
  ]);
});

test("uten TEAM er assigned tom", () => {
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
  assert.ok(events.some((event) => event.status === "requested"));
});

test("preview-eksempelet brukes bare på Vercel-preview uten feed", () => {
  assert.equal(previewCalendarFixtureEnabled({}), false);
  assert.equal(previewCalendarFixtureEnabled({ VERCEL_ENV: "production" }), false);
  assert.equal(
    previewCalendarFixtureEnabled({
      VERCEL_ENV: "preview",
      AGENDA_ICS_URL: "https://calendar.google.com/calendar/ical/x/basic.ics",
    }),
    false
  );
  assert.equal(previewCalendarFixtureEnabled({ VERCEL_ENV: "preview" }), true);
  assert.equal(publicCalendarVisible({ VERCEL_ENV: "production" }), false);
  assert.equal(publicCalendarVisible({ VERCEL_ENV: "preview" }), true);
  assert.equal(
    previewCalendarFixtureEnabled({
      VERCEL_ENV: "preview",
      AGENDA_ICS_URL: "https://calendar.google.com/calendar/ical/x/basic.ics",
    }),
    false
  );
  assert.equal(
    publicCalendarVisible({
      VERCEL_ENV: "preview",
      AGENDA_ICS_URL: "https://calendar.google.com/calendar/ical/x/basic.ics",
    }),
    true
  );
  assert.equal(
    publicCalendarVisible({
      VERCEL_ENV: "production",
      AGENDA_ICS_URL: "https://calendar.google.com/calendar/ical/x/basic.ics",
    }),
    false
  );

  const events = parseIcs(PREVIEW_AGENDA_ICS, { now: new Date("2027-01-01T12:00:00Z") });
  const published = publicAgendaView(
    events.map((event) => ({
      id: event.uid,
      starts_on: event.startsOn,
      ends_on: event.endsOn,
      title_no: event.summary,
      title_en: event.summary,
      location_no: event.location,
      location_en: event.locationEn,
      status: event.status,
      crew: event.crew,
      assigned: event.assigned,
    }))
  );
  const payload = JSON.stringify(published);
  assert.ok(published.requestedCount >= 2);
  assert.ok(published.confirmed.length >= 3);
  for (const event of events.filter((item) => item.status === "requested")) {
    assert.equal(payload.includes(event.summary), false);
    assert.equal(payload.includes(event.uid), false);
    assert.equal(payload.includes(event.location), false);
  }
  assert.equal(payload.includes("Carrer de Mallorca"), false);
  assert.equal(payload.includes("Sonja Henies plass"), false);
  assert.equal(payload.includes("08001"), false);
  assert.equal(payload.includes("0185"), false);
  assert.deepEqual(
    published.confirmed
      .filter((row) => row.starts_on >= "2027-01-01")
      .map((row) => row.location_no),
    ["Oslo", "Oslo", "Oslo", "Barcelona, Spania", "Oslo", "Lillestrøm"]
  );
  assert.equal(
    published.confirmed.find((row) => row.title_no.startsWith("Partnerdag"))?.location_en,
    "Barcelona, Spain"
  );
});

test("kjente initialer har fast farge, og ukjente får samme farge hver gang", () => {
  assert.equal(teamMarkColor("KC"), teamMarkColor("kc"));
  assert.notEqual(teamMarkColor("KC"), teamMarkColor("NP"));
  assert.notEqual(teamMarkColor("NP"), teamMarkColor("TW"));
  assert.equal(teamMarkColor("ZZ"), teamMarkColor("zz"));
  assert.match(teamMarkColor("AB"), /^#[0-9a-f]{6}$/i);
});

test("flerdagers oppdrag blir én rad per dag, og telleren følger oppdraget", () => {
  const events: AgendaEvent[] = [
    event("aktiv", "2027-01-07", "2027-01-09"),
    event("obf", "2027-09-22", "2027-09-23"),
    { ...event("hemmelig", "2027-02-04", "2027-02-05"), status: "requested", title_no: "Hemmelig" },
  ];
  const published = publicAgendaView(events);
  const rows = expandAgendaDays(published.confirmed, "2027-01-01");
  assert.equal(published.confirmed.length, 2);
  assert.equal(published.requestedCount, 1);
  assert.deepEqual(
    rows.map((row) => row.starts_on),
    ["2027-01-07", "2027-01-08", "2027-01-09", "2027-09-22", "2027-09-23"]
  );
  assert.equal(rows.every((row) => row.starts_on === row.ends_on), true);
  assert.equal(JSON.stringify(rows).includes("Hemmelig"), false);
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

test("CLIENT og COUNTRY leses fra beskrivelsen", () => {
  const events = parseIcs(
    calendar(
      vevent([
        "UID:keys-client@chenmedia.no",
        "SUMMARY:Partnerdag – Iberia Media",
        "LOCATION:Barcelona\\, Spain",
        "DTSTART;VALUE=DATE:20270702",
        "DESCRIPTION:client:  Iberia Media \\ncountry: Spain",
      ])
    )
  );
  assert.equal(events[0].client, "Iberia Media");
  assert.equal(events[0].country, "Spain");
});

test("årstallene teller bekreftede oppdrag, kunder og land i kalenderåret", () => {
  const stats = agendaStats(
    [
      {
        status: "confirmed",
        startsOn: "2027-01-07",
        endsOn: "2027-01-09",
        title: "Aktiv kick-off 2027 – Pitchevent",
        location: "Oslo Spektrum, Oslo, Norge",
        client: "Aktiv",
        country: null,
      },
      {
        status: "confirmed",
        startsOn: "2027-03-08",
        endsOn: "2027-03-09",
        title: "Alkovettkonferansen 2027 – Av-og-til",
        location: "Oslo, Norway",
        client: "  aktiv ",
        country: null,
      },
      {
        status: "confirmed",
        startsOn: "2026-12-30",
        endsOn: "2027-01-02",
        title: "Nyttårsoppdrag",
        location: "Bergen",
        client: null,
        country: null,
      },
      {
        status: "confirmed",
        startsOn: "2027-07-02",
        endsOn: "2027-07-03",
        title: "Partnerdag – Iberia Media",
        location: "Barcelona, Spain",
        client: null,
        country: null,
      },
      {
        status: "confirmed",
        startsOn: "2027-08-01",
        endsOn: "2027-08-02",
        title: "Messe",
        location: "Oslo, Norge",
        client: null,
        country: "España",
      },
      {
        status: "requested",
        startsOn: "2027-04-15",
        endsOn: "2027-04-16",
        title: "Hemmelig lansering – Fjordlys",
        location: "Madrid, Spain",
        client: "Fjordlys",
        country: "Spain",
      },
      {
        status: "confirmed",
        startsOn: "2026-09-16",
        endsOn: "2026-09-17",
        title: "I fjor – Vestland Media",
        location: "Bergen, Norge",
        client: "Vestland Media",
        country: null,
      },
    ],
    "2027-01-01"
  );
  // Aktiv telles én gang. Spania telles én gang selv om både Spain og España brukes.
  // Oppdraget uten land i adressen telles som Norge. Forespurt og fjoråret telles ikke.
  assert.deepEqual(stats, { assignments: 5, clients: 4, countries: 2 });
  const payload = JSON.stringify(stats);
  assert.equal(payload.includes("Fjordlys"), false);
  assert.equal(payload.includes("Madrid"), false);
  assert.equal(payload.includes("Hemmelig"), false);
  assert.equal(payload.includes("Iberia"), false);
});

test("kalenderen viser by, og land bare utenfor Norge", () => {
  assert.equal(cityFromAddress("Oslo Spektrum, Sonja Henies plass 2, 0185 Oslo, Norge"), "Oslo");
  assert.equal(cityFromAddress("Nova Spektrum, 2004 Lillestrøm, Norge"), "Lillestrøm");
  assert.equal(cityFromAddress("Carrer de Mallorca 1, 08001 Barcelona, Spain"), "Barcelona");
  assert.equal(cityFromAddress("Oslo"), "Oslo");
  assert.equal(
    formatAgendaPlace("Oslo Spektrum, Sonja Henies plass 2, 0185 Oslo, Norge", null, "no"),
    "Oslo"
  );
  assert.equal(
    formatAgendaPlace("Carrer de Mallorca 1, 08001 Barcelona, Spain", null, "no"),
    "Barcelona, Spania"
  );
  assert.equal(
    formatAgendaPlace("Carrer de Mallorca 1, 08001 Barcelona, Spain", null, "en"),
    "Barcelona, Spain"
  );
  assert.equal(formatAgendaPlace("Barcelona", "Spain", "no"), "Barcelona, Spania");
  assert.equal(formatAgendaPlace("Oslo, Norway", null, "en"), "Oslo");
});

test("kunde og land leses fra tittel og adresse", () => {
  assert.equal(clientFromTitle("Aktiv kick-off 2027 – Pitchevent"), "Pitchevent");
  assert.equal(clientFromTitle("Lansering - Fjordkraft"), "Fjordkraft");
  assert.equal(clientFromTitle("Oslo Business Forum 2027"), "Oslo Business Forum 2027");
  assert.equal(countryKey(null, "Karl Johans gate 1, 0154 Oslo, Norge"), "NO");
  assert.equal(countryKey(null, "Oslo, Norway"), "NO");
  assert.equal(countryKey(null, "Barcelona, España"), "ES");
  assert.equal(countryKey("Østerrike", ""), "AT");
  assert.equal(countryKey(null, "Oslo"), "NO");
  assert.equal(countryKey("Sweden", "Oslo, Norge"), "SE");
  assert.equal(countryKey(null, ""), null);
});

test("admin kan skjule eller overstyre en flis", () => {
  const labels = {
    assignments: "Oppdrag i år",
    clients: "Kunder i år",
    countries: "Land i år",
  };
  const stats = { assignments: 6, clients: 4, countries: 2 };
  const shown = resolveStatTiles({
    stats,
    labels,
    admin: {
      available: true,
      rows: [
        {
          value: "12",
          caption_no: "eventer i år",
          caption_en: "events this year",
          sort_order: 0,
        },
        {
          value: "=80+",
          caption_no: "glade kunder",
          caption_en: "happy clients",
          sort_order: 1,
        },
      ],
    },
  });
  assert.deepEqual(
    shown.map((tile) => [tile.label, tile.value]),
    [
      ["Oppdrag i år", "6"],
      ["Kunder i år", "80+"],
    ]
  );
  assert.equal(storedStatValue(false, "12"), "auto");
  assert.equal(storedStatValue(true, "80+"), "=80+");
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
