import type { Dictionary, Locale } from "@/lib/i18n";
import { getAgendaData } from "@/lib/agenda/queries";
import { SHOW_CALENDAR } from "@/lib/public-flags";
import { todayInOslo, yearOf } from "@/lib/agenda/date";
import AgendaTabs, { AGENDA_CARD } from "./AgendaTabs";

/*
  Kalenderwidgeten. Async Server Component som henter selv, slik at ingen av
  de fem sidene som bruker ContactCTA må tre data gjennom.

  Tre faner: kommende, levert i år, og tilgjengelighet. Ledig-tall vises
  bare når AGENDA_TEAM_SIZE er satt og oppdraget oppgir hvor mange som er
  booket. Uten rader returnerer widgeten null, aldri «0 arrangementer».
*/
export default async function AgendaWidget({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  if (!SHOW_CALENDAR) return null;
  // Uten den godkjente iCal-feeden vises ingen kalender, heller ikke Supabase-rader.
  if (!process.env.AGENDA_ICS_URL?.trim()) return null;

  const data = await getAgendaData();
  if (data.upcoming.length === 0 && data.completedThisYear.length === 0) {
    return null;
  }

  const year = yearOf(todayInOslo());

  return (
    <AgendaTabs
      copy={dict.contact.agenda}
      locale={locale}
      year={year}
      teamSize={data.teamSize}
      upcoming={data.upcoming}
      completed={data.completedThisYear}
    />
  );
}

/** Samme høyde som listen, så det ikke hopper når dataen lander. */
export function AgendaSkeleton() {
  return (
    <div className={AGENDA_CARD}>
      <div className="mb-3 h-4 w-40 animate-pulse rounded bg-cream/10" />
      <div className="space-y-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-11 animate-pulse rounded-lg bg-cream/5" />
        ))}
      </div>
      <div className="mt-4 h-3 w-3/4 animate-pulse rounded bg-cream/10" />
    </div>
  );
}
