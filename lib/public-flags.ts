/*
  Brytere for det som kan komme fra Supabase og endre det offentlige
  nettstedet uten en ny PR.

  SHOW_CALENDAR: kalenderen er av som standard. Den slås på med
  SHOW_CALENDAR=true eller NEXT_PUBLIC_SHOW_CALENDAR=true.
  USE_SITE_IMAGES: site_images overstyrer repoets bilder bare når dette er true.
*/

export function calendarEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.SHOW_CALENDAR === "true" || env.NEXT_PUBLIC_SHOW_CALENDAR === "true";
}

export const SHOW_CALENDAR = calendarEnabled();
export const USE_SITE_IMAGES = false;
