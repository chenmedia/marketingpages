/*
  Påstander som står på nettstedet, men som Kai ikke har bekreftet.

  Alt som lover svartid eller oppgir års erfaring skal hentes herfra, så det
  kan endres ett sted.

  TODO(kai): Bekreft begge før lansering 29. desember 2026.
*/

/*
  Års erfaring i hero-merket («10+ års erfaring») og i faktafeltet under
  «Om oss» («10+ år» / «10+ yrs»).

  Tallet er ikke kildebelagt i repoet. Teksten rundt er beholdt. Bytt verdien
  her når tallet er bekreftet. Tom streng skjuler ikke merket av seg selv;
  da må setningene i lib/i18n/no.ts og lib/i18n/en.ts også endres.
*/
export const YEARS_OF_EXPERIENCE = "10+";

/*
  Svartid uten fast frist. Brukes i skjemaet, prosessteg 01, linjen under
  skjemaet, suksessmeldingen og ledeteksten på tjenestesidene.

  For å love en frist igjen, bytt strengene under. Det som sto her før:

    no: "Svar innen én virkedag"
    en: "Reply within one business day"
*/
export const REPLY_PROMISE = {
  no: "Vi svarer så raskt vi kan",
  en: "We reply as soon as we can",
} as const;
