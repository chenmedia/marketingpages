import { listSiteStats } from "@/lib/agenda/admin-queries";
import { getAgendaData } from "@/lib/agenda/queries";
import { overrideValue } from "@/lib/stats/tiles";
import { saveSiteStat } from "../actions";

const field =
  "rounded-lg border border-ink/15 bg-cream px-3 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-ink";

const SLOT_LABELS = ["Oppdrag i år", "Kunder i år", "Land i år"] as const;

export default async function StatsPage() {
  const [stats, agenda] = await Promise.all([listSiteStats(), getAgendaData()]);
  const automatic = [
    agenda.stats.assignments,
    agenda.stats.clients,
    agenda.stats.countries,
  ];

  return (
    <>
      <h1 className="display mb-2 text-3xl">Statistikk</h1>
      <p className="mb-6 max-w-xl text-sm text-smoke">
        De tre flisene over kalenderen telles fra bekreftede oppdrag i år.
        Forespurte oppdrag telles ikke. Fjern avhukingen for å skjule en flis.
        Huk av for overstyring bare når et annet tall skal vises.
      </p>

      <div className="space-y-4">
        {stats.map((stat) => {
          const override = overrideValue(stat.value);
          const auto = automatic[stat.sort_order];
          return (
            <form
              key={stat.id}
              action={saveSiteStat}
              className="rounded-xl border border-ink/10 bg-cream p-5"
            >
              <input type="hidden" name="id" value={stat.id} />
              <p className="mb-3 text-sm font-medium">
                {SLOT_LABELS[stat.sort_order] ?? stat.caption_no}
                {auto !== undefined ? (
                  <span className="ml-2 font-normal text-smoke">
                    Telt fra kalenderen: {auto}
                  </span>
                ) : null}
              </p>
              <div className="grid gap-3 sm:grid-cols-[7rem_1fr_1fr_auto] sm:items-end">
                <div>
                  <label htmlFor={`v${stat.id}`} className="mb-1.5 block text-sm font-medium">
                    Overstyrt tall
                  </label>
                  <input
                    id={`v${stat.id}`}
                    name="value"
                    defaultValue={override ?? ""}
                    className={`${field} w-full`}
                  />
                </div>
                <div>
                  <label htmlFor={`n${stat.id}`} className="mb-1.5 block text-sm font-medium">
                    Tekst (norsk)
                  </label>
                  <input
                    id={`n${stat.id}`}
                    name="caption_no"
                    required
                    defaultValue={stat.caption_no}
                    className={`${field} w-full`}
                  />
                </div>
                <div>
                  <label htmlFor={`e${stat.id}`} className="mb-1.5 block text-sm font-medium">
                    Tekst (engelsk)
                  </label>
                  <input
                    id={`e${stat.id}`}
                    name="caption_en"
                    required
                    defaultValue={stat.caption_en}
                    className={`${field} w-full`}
                  />
                </div>
                <button
                  type="submit"
                  className="meta-label h-[42px] rounded-full bg-ink px-5 text-cream transition-colors hover:bg-smoke"
                >
                  Lagre
                </button>
              </div>
              <label className="mt-3 flex items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  name="override"
                  defaultChecked={override !== null}
                  className="size-4 rounded border-ink/30"
                />
                Overstyr tallet fra kalenderen
              </label>
              <label className="mt-2 flex items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  name="is_visible"
                  defaultChecked={stat.is_visible}
                  className="size-4 rounded border-ink/30"
                />
                Vis på forsiden
              </label>
            </form>
          );
        })}
      </div>
    </>
  );
}
