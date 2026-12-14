import { no } from "./no";
import { en } from "./en";
import { defaultLocale, type Dictionary, type Locale } from "./types";

export { locales, defaultLocale } from "./types";
export type { Dictionary, Locale } from "./types";

/*
  Norsk har ingen prefiks i URL-en, engelsk har /en. Filstrukturen bruker
  fortsatt app/[locale]/, så proxy.ts rewriter /fotografering til /no/fotografering.
  Alle interne lenker må bygges herfra, ellers lekker /no/ ut i markup.
*/
export function localeBase(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/** Bygger en intern sti for et gitt språk. localePath("no", "/fotografering") -> "/fotografering" */
export function localePath(locale: Locale, path = "/"): string {
  const base = localeBase(locale);
  if (path === "/") return base || "/";
  return `${base}${path}`;
}

/*
  Stripper språkprefikset av en sti fra usePathname().

  Serveren ser den interne stien etter rewriten i proxy.ts (/no/prosjekter),
  nettleseren ser den offentlige (/prosjekter). Klientkomponenter som regner
  på stien må bruke denne, ellers spriker server- og klientrender og
  hydreringen feiler.
*/
export function publicPath(pathname: string): string {
  return pathname.replace(/^\/(no|en)(?=\/|$)/, "") || "/";
}

/** Cookien som husker et manuelt språkvalg. Leses i proxy.ts, settes i LocaleSwitch. */
export const LOCALE_COOKIE = "chenmedia_locale";

/*
  Bare Chen Medias egen tekst. no.ton.ts og en.ton.ts er en sammenligning
  med TON Media og skal ikke importeres eller bygges inn i siden.
*/
const dictionaries: Record<Locale, Dictionary> = { no, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return value === "no" || value === "en";
}
