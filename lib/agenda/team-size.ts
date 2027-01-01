/*
  Teamstørrelse vises bare når den er eksplisitt satt. Uten variabelen skal
  widgeten ikke gjette et tall, og ikke vise «X ledig».
*/
export function parseAgendaTeamSize(raw: string | undefined | null): number | null {
  if (raw == null) return null;
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const size = Number(trimmed);
  if (!Number.isSafeInteger(size) || size <= 0) return null;
  return size;
}
