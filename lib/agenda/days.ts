import type { AgendaEvent } from "./types";

/*
  Flerdagers oppdrag vises som én rad per dag, slik TON gjør det.
  Tellerne bruker fortsatt oppdragene, ikke dagene.
*/

export function expandAgendaDays(
  events: AgendaEvent[],
  from?: string
): AgendaEvent[] {
  const rows: AgendaEvent[] = [];
  for (const event of events) {
    for (const day of eachDay(event.starts_on, event.ends_on)) {
      if (from && day < from) continue;
      rows.push({
        ...event,
        id: `${event.id}#${day}`,
        starts_on: day,
        ends_on: day,
      });
    }
  }
  return rows.sort(
    (a, b) =>
      a.starts_on.localeCompare(b.starts_on) ||
      a.title_no.localeCompare(b.title_no, "nb")
  );
}

function eachDay(startsOn: string, endsOn: string): string[] {
  const days: string[] = [];
  let cursor = startsOn;
  while (cursor <= endsOn && days.length < 62) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return days;
}

function addDays(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  const y = String(next.getUTCFullYear()).padStart(4, "0");
  const m = String(next.getUTCMonth() + 1).padStart(2, "0");
  const d = String(next.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
