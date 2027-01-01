import type { AgendaEvent } from "./types";

const UPCOMING_LIMIT = 20;

/*
  Deler kalenderen i det widgeten viser.

  Kommende: ends_on er i dag eller senere, stigende, maks 20.
  I år: inneværende år i Europe/Oslo, ends_on før i dag, synkende.
*/
export function partitionAgenda(
  events: AgendaEvent[],
  today: string,
  limit = UPCOMING_LIMIT
): { upcoming: AgendaEvent[]; completedThisYear: AgendaEvent[] } {
  const year = today.slice(0, 4);

  const upcoming = events
    .filter((event) => event.ends_on >= today)
    .sort(byStartAsc)
    .slice(0, limit);

  const completedThisYear = events
    .filter(
      (event) => event.ends_on < today && event.ends_on.slice(0, 4) === year
    )
    .sort(byEndDesc);

  return { upcoming, completedThisYear };
}

function byStartAsc(a: AgendaEvent, b: AgendaEvent): number {
  return (
    a.starts_on.localeCompare(b.starts_on) ||
    a.ends_on.localeCompare(b.ends_on) ||
    a.title_no.localeCompare(b.title_no, "nb")
  );
}

function byEndDesc(a: AgendaEvent, b: AgendaEvent): number {
  return (
    b.ends_on.localeCompare(a.ends_on) ||
    b.starts_on.localeCompare(a.starts_on) ||
    a.title_no.localeCompare(b.title_no, "nb")
  );
}
