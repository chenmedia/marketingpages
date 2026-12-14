/*
  Påstander som står på nettstedet, men som Kai ikke har bekreftet.

  «10+ års erfaring» er tatt bort fra hero og fra faktafeltet under «Om oss».
  Tallet var ikke kildebelagt. Skal det tilbake, legg inn en bekreftet verdi
  i lib/i18n/no.ts og lib/i18n/en.ts (hero.polaroidBadge og about.facts).

  TODO(kai): Svartid er fortsatt uten fast frist. Se REPLY_PROMISE under.
*/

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
