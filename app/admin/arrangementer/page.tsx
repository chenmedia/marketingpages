import Link from "next/link";
import { listEvents, listPhotographers } from "@/lib/agenda/admin-queries";
import { chipLabel, shortDate } from "@/lib/agenda/date";
import { getAgendaData } from "@/lib/agenda/queries";
import {
  KIND_LABELS,
  STATUS_LABELS,
  type AgendaError,
  type EventKind,
  type EventStatus,
} from "@/lib/agenda/types";
import { SHOW_CALENDAR } from "@/lib/public-flags";
import { syncAgendaNow } from "../actions";

function CalendarSyncStatus({
  connected,
  calendarVisible,
  upcoming,
  completed,
  error,
  source,
}: {
  connected: boolean;
  calendarVisible: boolean;
  upcoming: number;
  completed: number;
  error: AgendaError | null;
  source: string;
}) {
  return (
    <section className="mb-6 rounded-xl border border-ink/10 bg-cream p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="meta-label text-smoke">Google Calendar</h2>
          <p className="mt-2 text-sm">
            {connected
              ? "Synk er tilkoblet. Nettstedet leser den offentlige iCal-feeden."
              : "Synk er ikke tilkoblet. AGENDA_ICS_URL er ikke satt."}
          </p>
          <p className="mt-1 text-sm text-smoke">{syncCountText(upcoming, completed, source)}</p>
          {!calendarVisible && (
            <p className="mt-2 text-sm text-amber-800">
              SHOW_CALENDAR er ikke true, så widgeten vises ikke for besøkende.
            </p>
          )}
          {error && (
            <p className="mt-2 text-sm text-red-700">{syncErrorText(error)}</p>
          )}
        </div>
        <form action={syncAgendaNow}>
          <button
            type="submit"
            className="meta-label rounded-full bg-ink px-5 py-2.5 text-cream transition-colors hover:bg-smoke"
          >
            Synkroniser kalender nå
          </button>
        </form>
      </div>

      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-smoke">
        <li>
          I Google Calendar: åpne den ene kalenderen som er godkjent for
          offentlig visning. Gå til Innstillinger for kalenderen → Integrer
          kalender → kopier «Hemmelig adresse i iCal-format». Bruk ikke den
          private personlige kalenderen.
        </li>
        <li>
          I Vercel: Project → Settings → Environment Variables. Legg inn
          AGENDA_ICS_URL med lenken, merket Sensitive, og SHOW_CALENDAR=true.
          Valgfritt: AGENDA_TEAM_SIZE bare hvis et fast tall faktisk skal vises.
        </li>
        <li>
          Deploy på nytt, eller trykk «Synkroniser kalender nå» når variablene
          er aktive. Deretter oppdateres kalenderen automatisk hvert 15. minutt.
        </li>
      </ol>
      <p className="mt-3 text-sm text-smoke">
        Valgfritt i beskrivelsen på hendelsen: <code>TEAM: KC, TW</code> viser
        initialene. <code>CREW: 2</code> brukes bare når AGENDA_TEAM_SIZE er
        satt. <code>STATUS: pending</code>, <code>STATUS: requested</code> og
        <code>STATUS: forespurt</code> telles som forespurt og vises ikke som
        rad. Uten TEAM står raden uten initialer.
      </p>
    </section>
  );
}

function syncCountText(upcoming: number, completed: number, source: string): string {
  const parts = [
    upcoming > 0 ? `${upcoming} kommende` : "",
    completed > 0 ? `${completed} levert i år` : "",
  ].filter(Boolean);
  const via = source === "supabase" ? " (fra Supabase, bare kommende)" : "";
  if (parts.length === 0) return `Ingen oppdrag er klare for nettsiden ennå${via}.`;
  return `${parts.join(" og ")} er klare for nettsiden${via}.`;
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

const SCOPES = [
  { key: "upcoming", label: "Kommende" },
  { key: "past", label: "Tidligere" },
  { key: "all", label: "Alle" },
] as const;

export default async function EventsPage({
  searchParams,
}: PageProps<"/admin/arrangementer">) {
  const sp = await searchParams;
  const raw = typeof sp.periode === "string" ? sp.periode : "upcoming";
  const scope = (SCOPES.find((s) => s.key === raw)?.key ?? "upcoming") as
    | "upcoming"
    | "past"
    | "all";

  const [events, photographers, agenda] = await Promise.all([
    listEvents(scope),
    listPhotographers(),
    getAgendaData(),
  ]);
  const byId = new Map(photographers.map((p) => [p.id, p]));
  const icsConnected = Boolean(process.env.AGENDA_ICS_URL?.trim());

  return (
    <>
      <CalendarSyncStatus
        connected={icsConnected}
        calendarVisible={SHOW_CALENDAR}
        upcoming={agenda.upcoming.length}
        completed={agenda.completedThisYear.length}
        error={agenda.error}
        source={agenda.source}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="display text-3xl">Arrangementer</h1>
        <Link
          href="/admin/arrangementer/ny"
          className="meta-label rounded-full bg-ink px-5 py-2.5 text-cream transition-colors hover:bg-smoke"
        >
          Nytt arrangement
        </Link>
      </div>

      <div className="mb-5 flex gap-1 rounded-full border border-ink/15 p-1 text-sm sm:w-fit">
        {SCOPES.map((s) => (
          <Link
            key={s.key}
            href={`/admin/arrangementer?periode=${s.key}`}
            aria-current={s.key === scope ? "page" : undefined}
            className={`meta-label rounded-full px-4 py-1.5 transition-colors ${
              s.key === scope ? "bg-ink text-cream" : "text-smoke hover:text-ink"
            }`}
          >
            {s.label}
          </Link>
        ))}
      </div>

      {events.length === 0 ? (
        <p className="rounded-xl border border-ink/10 bg-cream px-5 py-8 text-center text-sm text-smoke">
          Ingen arrangementer her ennå.
        </p>
      ) : (
        <ul className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-cream">
          {events.map((e) => {
            const chip = chipLabel(e.starts_on, e.ends_on, "no");
            const people = e.event_photographers
              .map((ep) => byId.get(ep.photographer_id))
              .filter(Boolean);
            return (
              <li key={e.id}>
                <Link
                  href={`/admin/arrangementer/${e.id}`}
                  className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-shell"
                >
                  <div className="w-14 shrink-0 rounded-lg border border-ink/10 bg-shell py-1.5 text-center">
                    <div className="text-sm font-extrabold leading-none">{chip.day}</div>
                    <div className="mt-0.5 text-[9px] uppercase tracking-wider text-smoke">
                      {chip.month}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{e.title_no}</p>
                    <p className="truncate text-xs text-smoke">
                      {e.location_no}
                      {chip.spansMonths && ` · til ${shortDate(e.ends_on, "no")}`}
                    </p>
                  </div>

                  <span className="hidden shrink-0 items-center gap-1 sm:inline-flex">
                    {people.map((p) => (
                      <span
                        key={p!.id}
                        title={p!.display_name}
                        className="inline-flex size-6 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-cream"
                      >
                        {p!.initials}
                      </span>
                    ))}
                    {people.length === 0 && (
                      <span className="text-[11px] font-semibold text-amber-700">
                        Ingen fotograf
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 flex-col items-end gap-1 text-[11px]">
                    <span className="font-semibold text-smoke">
                      {STATUS_LABELS[e.status as EventStatus]}
                    </span>
                    {(!e.is_published || e.kind !== "booking") && (
                      <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[10px] text-smoke">
                        {e.kind !== "booking"
                          ? KIND_LABELS[e.kind as EventKind]
                          : "Skjult"}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
