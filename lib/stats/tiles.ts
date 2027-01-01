export type StatTileModel = {
  key: "assignments" | "clients" | "countries";
  value: string;
  label: string;
};

export type AdminStatRow = {
  value: string;
  caption_no: string;
  caption_en: string;
  sort_order: number;
};

const SLOTS = [
  { key: "assignments", order: 0 },
  { key: "clients", order: 1 },
  { key: "countries", order: 2 },
] as const;

/*
  Kalendertallene er standard. En synlig admin-rad kan overstyre tallet når
  verdien er lagret som overstyring (`=80+`). Eldre manuelt satte tall uten
  det prefikset brukes ikke, slik at flisene ikke blir stående på gamle
  verdier. Mangler raden blant de synlige, er flisen skjult.
*/
export function resolveStatTiles(input: {
  stats: { assignments: number; clients: number; countries: number };
  labels: { assignments: string; clients: string; countries: string };
  admin: { available: boolean; rows: AdminStatRow[] };
}): StatTileModel[] {
  const byOrder = new Map(input.admin.rows.map((row) => [row.sort_order, row]));

  return SLOTS.flatMap((slot) => {
    const row = byOrder.get(slot.order);
    if (input.admin.available && !row) return [];

    const auto = String(input.stats[slot.key]);
    const override = overrideValue(row?.value);
    return [
      {
        key: slot.key,
        value: override ?? auto,
        label: input.labels[slot.key],
      },
    ];
  });
}

export function overrideValue(value: string | undefined): string | null {
  const raw = value?.trim() ?? "";
  if (!raw.startsWith("=")) return null;
  const next = raw.slice(1).trim();
  return next || null;
}

export function storedStatValue(override: boolean, value: string): string {
  const trimmed = value.trim();
  if (!override || !trimmed || /^(auto|automatisk)$/i.test(trimmed)) return "auto";
  return trimmed.startsWith("=") ? trimmed : `=${trimmed}`;
}
