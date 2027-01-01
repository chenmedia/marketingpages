import type { IcsStatus } from "./ics";

/*
  Tallflisene over kalenderen. Bare bekreftede oppdrag i inneværende
  kalenderår, både avholdte og kommende. Forespurte oppdrag telles ikke.
  Funksjonen returnerer bare tall. Kundenavn, titler og adresser blir her.
*/

export type AgendaStats = {
  assignments: number;
  clients: number;
  countries: number;
};

export type StatsEvent = {
  status: IcsStatus;
  startsOn: string;
  endsOn: string;
  title: string;
  location: string;
  client: string | null;
  country: string | null;
};

export function agendaStats(events: StatsEvent[], today: string): AgendaStats {
  const year = today.slice(0, 4);
  const start = `${year}-01-01`;
  const end = `${year}-12-31`;
  const confirmed = events.filter(
    (event) =>
      event.status === "confirmed" &&
      event.startsOn <= end &&
      event.endsOn >= start
  );

  const clients = new Set<string>();
  const countries = new Set<string>();
  for (const event of confirmed) {
    const client = clientKey(event.client, event.title);
    if (client) clients.add(client);
    const country = countryKey(event.country, event.location);
    if (country) countries.add(country);
  }

  return {
    assignments: confirmed.length,
    clients: clients.size,
    countries: countries.size,
  };
}

export function clientKey(client: string | null, title: string): string {
  const raw = client?.trim() || clientFromTitle(title);
  return normalize(raw);
}

export function clientFromTitle(title: string): string {
  const separators = [" – ", " — ", " - "];
  let cut = -1;
  let width = 0;
  for (const separator of separators) {
    const index = title.lastIndexOf(separator);
    if (index > cut) {
      cut = index;
      width = separator.length;
    }
  }
  if (cut >= 0) {
    const tail = title.slice(cut + width).trim();
    if (tail) return tail;
  }
  return title.trim();
}

function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLocaleLowerCase("nb-NO");
}

/*
  Land fra Google Calendar-adresser. Ingen geokoding: siste ledd etter
  komma er som regel landet. Navn på norsk, engelsk og lokale språk
  normaliseres til samme nøkkel, slik at Norge og Norway telles som ett.
*/

const COUNTRY_ALIASES: Record<string, string> = {
  norge: "NO",
  noreg: "NO",
  norway: "NO",
  no: "NO",
  sverige: "SE",
  sweden: "SE",
  se: "SE",
  danmark: "DK",
  denmark: "DK",
  dk: "DK",
  finland: "FI",
  suomi: "FI",
  fi: "FI",
  island: "IS",
  iceland: "IS",
  is: "IS",
  storbritannia: "GB",
  "united kingdom": "GB",
  uk: "GB",
  england: "GB",
  scotland: "GB",
  skottland: "GB",
  wales: "GB",
  gb: "GB",
  irland: "IE",
  ireland: "IE",
  ie: "IE",
  tyskland: "DE",
  germany: "DE",
  deutschland: "DE",
  de: "DE",
  frankrike: "FR",
  france: "FR",
  fr: "FR",
  spania: "ES",
  spain: "ES",
  espana: "ES",
  es: "ES",
  italia: "IT",
  italy: "IT",
  it: "IT",
  portugal: "PT",
  pt: "PT",
  nederland: "NL",
  netherlands: "NL",
  holland: "NL",
  nl: "NL",
  belgia: "BE",
  belgium: "BE",
  belgique: "BE",
  be: "BE",
  sveits: "CH",
  switzerland: "CH",
  suisse: "CH",
  schweiz: "CH",
  ch: "CH",
  osterrike: "AT",
  austria: "AT",
  osterreich: "AT",
  at: "AT",
  polen: "PL",
  poland: "PL",
  polska: "PL",
  pl: "PL",
  tsjekkia: "CZ",
  "czech republic": "CZ",
  czechia: "CZ",
  cz: "CZ",
  hellas: "GR",
  greece: "GR",
  gr: "GR",
  kroatia: "HR",
  croatia: "HR",
  hr: "HR",
  ungarn: "HU",
  hungary: "HU",
  hu: "HU",
  romania: "RO",
  ro: "RO",
  bulgaria: "BG",
  bg: "BG",
  estland: "EE",
  estonia: "EE",
  ee: "EE",
  letland: "LV",
  latvia: "LV",
  lv: "LV",
  litauen: "LT",
  lithuania: "LT",
  lt: "LT",
  usa: "US",
  "united states": "US",
  "united states of america": "US",
  us: "US",
  canada: "CA",
  ca: "CA",
  australia: "AU",
  au: "AU",
  "new zealand": "NZ",
  nz: "NZ",
  "sor-afrika": "ZA",
  "south africa": "ZA",
  za: "ZA",
  "de forente arabiske emirater": "AE",
  uae: "AE",
  "united arab emirates": "AE",
  ae: "AE",
  qatar: "QA",
  qa: "QA",
  japan: "JP",
  jp: "JP",
  singapore: "SG",
  sg: "SG",
};

export function foldCountryName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[.'’]/g, "")
    .toLocaleLowerCase("nb-NO")
    .replace(/ø/g, "o")
    .replace(/æ/g, "ae")
    .replace(/å/g, "a")
    .replace(/\s+/g, " ")
    .trim();
}

export function canonicalCountry(value: string): string | null {
  const folded = foldCountryName(value);
  if (!folded) return null;
  return COUNTRY_ALIASES[folded] ?? null;
}

/** Nøkkel for telling. Ukjent COUNTRY-verdi telles som sitt eget normaliserte navn. */
export function countryKey(country: string | null, location: string): string | null {
  if (country?.trim()) {
    return canonicalCountry(country) ?? foldCountryName(country);
  }
  const place = location.trim();
  if (!place) return null;
  const last = place.split(",").map((part) => part.trim()).filter(Boolean).at(-1) ?? "";
  return canonicalCountry(last) ?? "NO";
}

const COUNTRY_LABELS: Record<string, { no: string; en: string }> = {
  NO: { no: "Norge", en: "Norway" },
  SE: { no: "Sverige", en: "Sweden" },
  DK: { no: "Danmark", en: "Denmark" },
  FI: { no: "Finland", en: "Finland" },
  IS: { no: "Island", en: "Iceland" },
  GB: { no: "Storbritannia", en: "United Kingdom" },
  IE: { no: "Irland", en: "Ireland" },
  DE: { no: "Tyskland", en: "Germany" },
  FR: { no: "Frankrike", en: "France" },
  ES: { no: "Spania", en: "Spain" },
  IT: { no: "Italia", en: "Italy" },
  PT: { no: "Portugal", en: "Portugal" },
  NL: { no: "Nederland", en: "Netherlands" },
  BE: { no: "Belgia", en: "Belgium" },
  CH: { no: "Sveits", en: "Switzerland" },
  AT: { no: "Østerrike", en: "Austria" },
  PL: { no: "Polen", en: "Poland" },
  CZ: { no: "Tsjekkia", en: "Czechia" },
  GR: { no: "Hellas", en: "Greece" },
  HR: { no: "Kroatia", en: "Croatia" },
  HU: { no: "Ungarn", en: "Hungary" },
  RO: { no: "Romania", en: "Romania" },
  BG: { no: "Bulgaria", en: "Bulgaria" },
  EE: { no: "Estland", en: "Estonia" },
  LV: { no: "Latvia", en: "Latvia" },
  LT: { no: "Litauen", en: "Lithuania" },
  US: { no: "USA", en: "United States" },
  CA: { no: "Canada", en: "Canada" },
  AU: { no: "Australia", en: "Australia" },
  NZ: { no: "New Zealand", en: "New Zealand" },
  ZA: { no: "Sør-Afrika", en: "South Africa" },
  AE: { no: "De forente arabiske emirater", en: "United Arab Emirates" },
  QA: { no: "Qatar", en: "Qatar" },
  JP: { no: "Japan", en: "Japan" },
  SG: { no: "Singapore", en: "Singapore" },
};

/*
  Kalenderen lagrer hele Google-adressen. På nettstedet vises bare byen,
  og landet bare når det ikke er Norge. «2004 Lillestrøm» og
  «08001 Barcelona» blir bynavnet uten postnummer.
*/
export function cityFromAddress(location: string): string {
  const parts = location.split(",").map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return "";
  if (canonicalCountry(parts[parts.length - 1] ?? "")) parts.pop();
  const segment = parts.at(-1) ?? "";
  const withPostcode = /^(?:\d{3,5}|[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})\s+(.+)$/i.exec(segment);
  return (withPostcode?.[1] ?? segment).trim();
}

export function formatAgendaPlace(
  location: string,
  country: string | null,
  locale: "no" | "en"
): string {
  const city = cityFromAddress(location);
  if (!city) return "";
  const key = countryKey(country, location);
  if (!key || key === "NO") return city;
  const label = COUNTRY_LABELS[key]?.[locale] ?? country?.trim() ?? key;
  return `${city}, ${label}`;
}
