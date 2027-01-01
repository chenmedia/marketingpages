/*
  En ?next= / ?neste= må peke innenfor vårt eget nettsted, ellers kan lenken
  brukes til å sende folk til et fremmed domene rett etter innlogging eller
  passordbytte.

  Det holder ikke å sjekke «starter med / men ikke med //». I URL-standarden
  er omvendt skråstrek likeverdig med skråstrek for http og https, så
  nettleseren leser «/\evil.com» som «//evil.com» og går dit. Kravet er
  derfor én skråstrek etterfulgt av noe som verken er skråstrek eller
  omvendt skråstrek.
*/
export function isInternalPath(value: string): boolean {
  return /^\/(?![/\\])/.test(value);
}

export function safeInternalPath(value: string | null | undefined, fallback: string): string {
  return value && isInternalPath(value) ? value : fallback;
}
