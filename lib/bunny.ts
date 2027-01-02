import type { Locale } from "./i18n";

/** Offentlig Bunny Stream-bibliotek. Ingen API-nøkkel trengs for avspilling. */
export const BUNNY_LIBRARY_ID = "859671";

/** Filmer som aldri skal vises offentlig, uansett andre felt. */
export const NEVER_PUBLIC_FILM_IDS = new Set(["norway-unlocked", "aktiv-kickoff"]);

export type BunnyFilm = {
  id: string;
  rightsCleared: boolean;
  clientUrl?: string;
  allowWithoutClientUrl?: boolean;
  bunny?: { libraryId: string; guid: string };
};

/*
  Offentlig film krever klarert rett og en https-lenke hos kunden,
  med mindre filmen er uttrykkelig godkjent uten kundeside.
  Norway Unlocked og Aktiv kick-off vises aldri offentlig.
*/
export function isPublicFilm(project: BunnyFilm): boolean {
  if (NEVER_PUBLIC_FILM_IDS.has(project.id)) return false;
  if (!project.rightsCleared) return false;
  if (project.clientUrl?.startsWith("https://")) return true;
  return project.allowWithoutClientUrl === true;
}

/** Bunny-spilleren. Lastes først når noen trykker play. */
export function bunnyPlayer(
  project: BunnyFilm,
  locale: Locale
): { src: string } | undefined {
  if (!project.bunny) return undefined;
  const embed = new URL(
    `https://player.mediadelivery.net/embed/${project.bunny.libraryId}/${project.bunny.guid}`
  );
  embed.searchParams.set("autoplay", "true");
  embed.searchParams.set("playsinline", "true");
  embed.searchParams.set("lang", locale === "en" ? "en" : "no");
  return { src: embed.href };
}
