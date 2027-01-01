/*
  Brytere for det som kan komme fra Supabase og endre det offentlige
  nettstedet uten en ny PR.

  SHOW_CALENDAR: kalenderen er av som standard. Den slås på med
  SHOW_CALENDAR=true eller NEXT_PUBLIC_SHOW_CALENDAR=true, og bare når
  AGENDA_ICS_URL også er satt. Uten feeden vises ingen kalender.
  SHOW_NEWS: nyhetene er av. Artiklene blir liggende i koden.
  SHOW_DIGITAL_MARKETING: tjenestekortet er av. Tekst, bilde og slot blir liggende i koden.
  USE_SITE_IMAGES: site_images overstyrer repoets bilder bare når dette er true.
*/

export function calendarEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.SHOW_CALENDAR === "true" || env.NEXT_PUBLIC_SHOW_CALENDAR === "true";
}

/**
 * Forhåndsvisningen har ingen hemmelig feed. Da vises en fast eksempelkalender,
 * bare når Vercel bygger en preview. Produksjon og lokal kjøring uten
 * VERCEL_ENV=preview bruker aldri eksempeldata.
 */
export function previewCalendarFixtureEnabled(
  env: NodeJS.ProcessEnv = process.env
): boolean {
  return env.VERCEL_ENV === "preview" && !env.AGENDA_ICS_URL?.trim();
}

/**
 * Offentlig kalender.
 * Preview med AGENDA_ICS_URL leser den ekte feeden, også når SHOW_CALENDAR
 * er av. Eksempelet brukes bare når preview mangler feeden.
 * Produksjon viser kalenderen bare når SHOW_CALENDAR er på og feeden er satt.
 */
export function publicCalendarVisible(
  env: NodeJS.ProcessEnv = process.env
): boolean {
  if (previewCalendarFixtureEnabled(env)) return true;
  if (env.VERCEL_ENV === "preview" && Boolean(env.AGENDA_ICS_URL?.trim())) return true;
  return calendarEnabled(env) && Boolean(env.AGENDA_ICS_URL?.trim());
}

/** Tallflisene over kalenderen. Skjules med SHOW_AGENDA_STATS=false. */
export function agendaStatsVisible(
  env: NodeJS.ProcessEnv = process.env
): boolean {
  return env.SHOW_AGENDA_STATS !== "false";
}

export const SHOW_CALENDAR = calendarEnabled();
export const SHOW_NEWS = false;
export const SHOW_DIGITAL_MARKETING = false;
export const USE_SITE_IMAGES = false;
