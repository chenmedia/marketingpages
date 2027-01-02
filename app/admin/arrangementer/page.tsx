import { getAdminAgendaData } from "@/lib/agenda/queries";
import { adminAgendaRows, teamLegend, type AdminAgendaRow } from "@/lib/agenda/admin-view";
import { chipLabel } from "@/lib/agenda/date";
import { todayInOslo } from "@/lib/agenda/date";
import { teamMarkColor } from "@/lib/agenda/team-colors";
import {
  agendaStatsVisible,
  calendarEnabled,
  publicCalendarVisible,
} from "@/lib/public-flags";
import type { AgendaError } from "@/lib/agenda/types";
import { syncAgendaNow } from "../actions";

export default async function EventsPage() {
  const agenda = await getAdminAgendaData();
  const today = todayInOslo();
  const rows = adminAgendaRows(agenda.events, today);
  const legend = teamLegend(agenda.events);
  const previewFixture = agenda.source === "ics" && !agenda.connected;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="display text-3xl">Kalender</h1>
        <form action={syncAgendaNow}>
          <button
            type="submit"
            className="meta-label rounded-full bg-ink px-5 py-2.5 text-cream transition-colors hover:bg-smoke"
          >
            Synkroniser kalender nå
          </button>
        </form>
      </div>

      <section className="mb-6 rounded-xl border border-ink/10 bg-cream p-5">
        <h2 className="meta-label text-smoke">Google Calendar</h2>
        <p className="mt-2 text-sm">
          {agenda.connected
            ? "Admin og nettsiden leser den samme iCal-feeden."
            : previewFixture
              ? "Preview mangler AGENDA_ICS_URL, så eksempelkalenderen vises."
              : "Synk er ikke tilkoblet. AGENDA_ICS_URL er ikke satt."}
        </p>
        <p className="mt-1 text-sm text-smoke">
          {rows.confirmedUpcoming} bekreftet og {rows.requestedUpcoming} forespurt blant kommende oppdrag.
          Forespurte navn vises bare her, ikke på nettsiden.
        </p>
        <ul className="mt-3 space-y-1 text-sm text-smoke">
          <li>SHOW_CALENDAR: {calendarEnabled() ? "på" : "av"}</li>
          <li>
            Kalenderen vises for besøkende: {publicCalendarVisible() ? "ja" : "nei"}
          </li>
          <li>Tallfliser: {agendaStatsVisible() ? "på" : "av"}</li>
        </ul>
        {agenda.error && (
          <p className="mt-2 text-sm text-red-700">{syncErrorText(agenda.error)}</p>
        )}
      </section>

      <section className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat value={String(agenda.stats.assignments)} caption="Oppdrag i år" />
        <Stat value={String(agenda.stats.clients)} caption="Kunder i år" />
        <Stat value={String(agenda.stats.countries)} caption="Land i år" />
      </section>

      <section className="mb-6 rounded-xl border border-ink/10 bg-cream p-5">
        <h2 className="meta-label mb-3 text-smoke">Farger for team</h2>
        {legend.length === 0 ? (
          <p className="text-sm text-smoke">Ingen TEAM-initialer i feeden ennå.</p>
        ) : (
          <ul className="flex flex-wrap gap-3">
            {legend.map((person) => (
              <li key={person.initials} className="flex items-center gap-2 text-sm">
                <span
                  className="inline-flex size-7 items-center justify-center rounded-full text-[10px] font-bold text-ink"
                  style={{ backgroundColor: person.color }}
                >
                  {person.initials}
                </span>
                <span>{person.name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mb-6 rounded-xl border border-ink/10 bg-cream p-5 text-sm text-smoke">
        <h2 className="meta-label mb-3 text-smoke">Slik navngis oppdrag</h2>
        <p>
          Tittel: <strong className="text-ink">Arrangement årstall — Lokale</strong>, for
          eksempel <code>Aktiv kick-off 2027 — Oslo Spektrum</code>. Sted-feltet skal ha
          hele Google-adressen. Nettsiden viser bare byen, og landet når det ikke er Norge.
        </p>
        <p className="mt-3">
          Bekreftet er standard. <code>STATUS: pending</code>, <code>STATUS: requested</code>,
          <code> STATUS: forespurt</code> eller <code>STATUS: tentative</code> i beskrivelsen
          gjør oppdraget forespurt. Da vises det ikke som rad på nettsiden, bare i telleren.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-shell p-3 text-xs text-ink">{`CLIENT: Kundenavn
TEAM: KC, TW
COUNTRY: Norge
STATUS: pending`}</pre>
        <p className="mt-3">
          Endringer gjøres i Google Calendar. De gamle Supabase-tabellene for
          arrangementer, fotografer og teamstørrelse brukes ikke lenger, og er ikke slettet.
        </p>
      </section>

      <AgendaSection title="Kommende" rows={rows.upcoming} empty="Ingen kommende oppdrag i feeden." />
      <AgendaSection
        title="Levert i år"
        rows={rows.completedThisYear}
        empty="Ingen avsluttede oppdrag i år."
      />
      {rows.other.length > 0 && (
        <AgendaSection
          title="Ikke på nettsiden"
          rows={rows.other}
          empty="Ingen flere oppdrag."
        />
      )}
    </>
  );
}

function AgendaSection({
  title,
  rows,
  empty,
}: {
  title: string;
  rows: AdminAgendaRow[];
  empty: string;
}) {
  return (
    <section className="mb-8">
      <h2 className="meta-label mb-3 text-smoke">{title}</h2>
      {rows.length === 0 ? (
        <p className="rounded-xl border border-ink/10 bg-cream px-5 py-8 text-center text-sm text-smoke">
          {empty}
        </p>
      ) : (
        <ul className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-cream">
          {rows.map((row) => {
            const chip = chipLabel(row.day, row.day, "no");
            return (
              <li key={row.id} className="flex items-center gap-4 px-4 py-3.5">
                <div className="w-14 shrink-0 rounded-lg border border-ink/10 bg-shell py-1.5 text-center">
                  <div className="text-sm font-extrabold leading-none">{chip.day}</div>
                  <div className="mt-0.5 text-[9px] uppercase tracking-wider text-smoke">
                    {chip.month}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{row.title_no}</p>
                  <p className="truncate text-xs text-smoke">
                    {row.location_no}
                    {row.client ? ` · ${row.client}` : ""}
                  </p>
                </div>
                <span className="hidden shrink-0 items-center gap-1 sm:inline-flex">
                  {row.assigned.map((person) => (
                    <span
                      key={`${row.id}-${person.initials}`}
                      title={person.name}
                      className="inline-flex size-6 items-center justify-center rounded-full text-[10px] font-bold text-ink"
                      style={{ backgroundColor: teamMarkColor(person.initials) }}
                    >
                      {person.initials}
                    </span>
                  ))}
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1 text-[11px]">
                  <span className="font-semibold text-smoke">
                    {row.status === "confirmed" ? "Bekreftet" : "Forespurt"}
                  </span>
                  <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[10px] text-smoke">
                    {row.roleLabel}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Stat({ value, caption }: { value: string; caption: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-cream px-4 py-5 text-center">
      <div className="display text-3xl">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-wide text-smoke">{caption}</div>
    </div>
  );
}

function syncErrorText(error: AgendaError): string {
  switch (error) {
    case "invalid-url":
      return "Kalenderadressen kan ikke leses. Den må være en https-lenke.";
    case "timeout":
      return "Kalenderen svarte ikke innen fem sekunder.";
    case "http":
      return "Kalenderen svarte med en feil.";
    case "parse":
      return "Filen så ikke ut som en gyldig iCal-feed.";
    case "unavailable":
      return "Kalenderen kunne ikke hentes akkurat nå.";
  }
}
