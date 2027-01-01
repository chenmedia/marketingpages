import { locales, localePath, type Locale } from "./i18n";

/*
  Kanonisk nettsted.

  Lanseringsdomenet er https://chenmedia.no. NEXT_PUBLIC_SITE_URL kan
  overstyre det med vilje, men en vercel.app-vert ignoreres. Utkastet på
  Vercel setter VERCEL_PROJECT_PRODUCTION_URL til vercel.app-verten, og den
  verdien lekket tidligere inn i canonical og hreflang på hver side.

  JSON-LD, sitemap, robots og Open Graph skal bruke samme `siteUrl`.
*/
const CANONICAL_SITE = "https://chenmedia.no";

function resolveSiteUrl(): URL {
  const fallback = new URL(CANONICAL_SITE);
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallback;

  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" && url.protocol !== "http:") return fallback;
    if (host === "vercel.app" || host.endsWith(".vercel.app")) return fallback;
    return url;
  } catch {
    return fallback;
  }
}

export const siteUrl = resolveSiteUrl();

/** E-post som allerede står på nettstedet. */
export const contactEmail = "kai@chenmedia.no";

/**
 * Kundeportal for kunder med faste prisavtaler. Null skjuler lenken.
 * Adressen er vårt eget underdomene og åpnes i samme fane.
 */
export const CLIENT_PORTAL_URL: string | null = "https://booking.chenmedia.no";

/** Besøks- og postadresse for Chen Media AS. Ingen telefon publiseres. */
export const postalAddress = {
  streetAddress: "Østerdalsgata 1B",
  postalCode: "0658",
  addressLocality: "Oslo",
  addressCountry: "NO",
} as const;

export const postalAddressLine = `${postalAddress.streetAddress}, ${postalAddress.postalCode} ${postalAddress.addressLocality}`;

/** Organisasjonsnummer uten mellomrom, til JSON-LD. Ingen telefon. */
export const organisationNumber = "830162232";

/** Symbolmerket, generert fra komponenten Logo. */
export const logoPath = "/chen-media-mark.png";

/*
  Standardbilde for Open Graph og Twitter når en side ikke setter sitt eget.
  Eksisterende bilde fra porteføljen, ikke et generert kort.
*/
export const defaultOgImage = {
  path: "/og.jpg",
  width: 1200,
  height: 630,
  alt: {
    no: "Oslo Business Forum, fotografert av Chen Media",
    en: "Oslo Business Forum, photographed by Chen Media",
  },
} as const;

/** Hreflang-koden per språk. `nb` er Bokmål, som er mer presist enn makrospråket `no`. */
const hreflang: Record<Locale, string> = { no: "nb", en: "en" };

/** Personvern har ulik sti per språk: /personvern og /en/privacy. */
export function privacyPath(locale: Locale): string {
  return locale === "en" ? "/en/privacy" : "/personvern";
}

/** AI-policy har samme sti på begge språk: /ai-policy og /en/ai-policy. */
export function aiPolicyPath(locale: Locale): string {
  return locale === "en" ? "/en/ai-policy" : "/ai-policy";
}

/** Nyheter har ulik sti per språk: /nyheter og /en/news. */
export function newsPath(locale: Locale): string {
  return locale === "en" ? "/en/news" : "/nyheter";
}

/*
  Bygger canonical + hreflang når de to språkene har ulike stier.
  `paths` er offentlige stier, allerede med eventuelt /en-prefiks.
*/
export function alternatesForPaths(locale: Locale, paths: Record<Locale, string>) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[hreflang[l]] = paths[l];
  languages["x-default"] = paths.no;
  return { canonical: paths[locale], languages };
}

/*
  Bygger canonical + hreflang for én side. `path` er den språknøytrale stien,
  altså "/fotografering" eller "/" for forsiden.

  x-default peker på norsk, som er det Google serverer når ingen språk matcher.
*/
export function alternatesFor(locale: Locale, path = "/") {
  const paths = {} as Record<Locale, string>;
  for (const l of locales) paths[l] = localePath(l, path);
  return alternatesForPaths(locale, paths);
}

/*
  Profilene våre på sosiale medier. Brukes i footeren og som sameAs i
  strukturerte data, så søkemotorer kobler profilene til nettstedet.
*/
export const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/chenmediano/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/24096100/" },
] as const;
