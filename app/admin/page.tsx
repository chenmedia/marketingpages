import Link from "next/link";
import { adminAgendaRows } from "@/lib/agenda/admin-view";
import { chipLabel, todayInOslo } from "@/lib/agenda/date";
import { getAdminAgendaData } from "@/lib/agenda/queries";
import { publicCalendarVisible } from "@/lib/public-flags";

export default async function AdminDashboard() {
  const agenda = await getAdminAgendaData();
  const rows = adminAgendaRows(agenda.events, todayInOslo());
  const next = rows.upcoming.filter((row) => row.status === "confirmed").slice(0, 5);

  return (
    <>
      <h1 className="display mb-6 text-3xl">Oversikt</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Stat value={String(agenda.stats.assignments)} caption="oppdrag i år" />
        <Stat value={String(rows.confirmedUpcoming)} caption="bekreftet kommende" />
        <Stat value={String(rows.requestedUpcoming)} caption="forespurt, bare telt" />
      </div>

      <section className="mb-8 rounded-xl border border-ink/10 bg-cream p-5 text-sm">
        <h2 className="meta-label mb-2 text-smoke">Kalender</h2>
        <p>
          {agenda.connected
            ? "Oversikten leser samme Google-feed som nettsiden."
            : "AGENDA_ICS_URL er ikke satt i dette miljøet."}
        </p>
        <p className="mt-1 text-smoke">
          Kalenderen vises for besøkende: {publicCalendarVisible() ? "ja" : "nei"}.
          Forespurte oppdrag telles, men navnene vises ikke offentlig.
        </p>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="meta-label text-smoke">Neste bekreftede dager</h2>
          <Link href="/admin/arrangementer" className="meta-label hover:underline">
            Se kalenderen →
          </Link>
        </div>
        <ul className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-cream">
          {next.map((row) => {
            const chip = chipLabel(row.day, row.day, "no");
            return (
              <li key={row.id} className="flex items-center gap-4 px-4 py-3">
                <span className="w-14 shrink-0 text-center">
                  <span className="block text-sm font-extrabold leading-none">{chip.day}</span>
                  <span className="mt-0.5 block text-[9px] uppercase tracking-wider text-smoke">
                    {chip.month}
                  </span>
                </span>
                <span className="min-w-0 flex-1 truncate text-sm">{row.title_no}</span>
                <span className="shrink-0 text-xs text-smoke">{row.location_no}</span>
              </li>
            );
          })}
          {next.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-smoke">
              Ingen bekreftede kommende oppdrag i feeden.
            </li>
          )}
        </ul>
      </section>
    </>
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
