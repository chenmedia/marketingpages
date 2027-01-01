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

export const SHOW_CALENDAR = calendarEnabled();
export const SHOW_NEWS = false;
export const SHOW_DIGITAL_MARKETING = false;
export const USE_SITE_IMAGES = false;
