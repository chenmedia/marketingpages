import { getAdminAgendaData } from "@/lib/agenda/queries";
import { agendaStatsVisible } from "@/lib/public-flags";

export default async function StatsPage() {
  const agenda = await getAdminAgendaData();

  return (
    <>
      <h1 className="display mb-2 text-3xl">Statistikk</h1>
      <p className="mb-6 max-w-xl text-sm text-smoke">
        Flisene telles fra bekreftede oppdrag i inneværende kalenderår.
        Forespurte oppdrag telles ikke. Tallene kan ikke overstyres her.
        Tabellen site_stats ligger fortsatt i databasen, men brukes ikke.
      </p>
      <p className="mb-6 text-sm text-smoke">
        Tallfliser på nettsiden: {agendaStatsVisible() ? "på" : "av, SHOW_AGENDA_STATS=false"}.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat value={String(agenda.stats.assignments)} caption="Oppdrag i år" />
        <Stat value={String(agenda.stats.clients)} caption="Kunder i år" />
        <Stat value={String(agenda.stats.countries)} caption="Land i år" />
      </div>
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
