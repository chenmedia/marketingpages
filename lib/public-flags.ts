/*
  Brytere for det som kan komme fra Supabase og endre det offentlige
  nettstedet uten en ny PR.

  SHOW_CALENDAR: kalenderen er av, også når agenda_public har rader.
  SHOW_NEWS: nyhetene er av. Artiklene blir liggende i koden.
  SHOW_DIGITAL_MARKETING: tjenestekortet er av. Tekst, bilde og slot blir liggende i koden.
  USE_SITE_IMAGES: site_images overstyrer repoets bilder bare når dette er true.
*/

export const SHOW_CALENDAR = false;
export const SHOW_NEWS = false;
export const SHOW_DIGITAL_MARKETING = false;
export const USE_SITE_IMAGES = false;
