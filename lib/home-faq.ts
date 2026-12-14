import type { Locale } from "@/lib/i18n";

/*
  Kort FAQ på forsiden, fra N.Ø.R.D.-forslaget i innholdsbriefen.
  Bare svar som ikke lover pris, leveringstid eller svartid.
*/
export const HOME_FAQ: Record<
  Locale,
  { label: string; heading: string; items: { q: string; a: string }[] }
> = {
  no: {
    label: "Praktiske spørsmål",
    heading: "Før du tar kontakt",
    items: [
      {
        q: "Hva trenger dere fra oss for å gi et tilbud?",
        a: "Dato, sted og tidspunkt, og hva bildene eller filmen skal brukes til. Resten tar vi i en prat.",
      },
      {
        q: "Kan vi bestille både foto og film?",
        a: "Ja. Vi kan ta begge fra samme produksjonsdag, så bilder og film henger sammen visuelt.",
      },
      {
        q: "Hvem kommer på oppdraget?",
        a: "Det kommer an på arrangementet: én fotograf, én videograf eller et helt crew. Teamet settes sammen etter behovet.",
      },
      {
        q: "Hvor raskt får vi bildene?",
        a: "Det avtaler vi i tilbudet.",
      },
      {
        q: "Hva koster det?",
        a: "Vi lager et tilbud ut fra dato, omfang og leveranse.",
      },
    ],
  },
  en: {
    label: "Practical questions",
    heading: "Before you get in touch",
    items: [
      {
        q: "What do you need from us to prepare a quote?",
        a: "The date, the place and the times, and what the photos or the film will be used for. We'll sort out the rest in a conversation.",
      },
      {
        q: "Can we book both photo and film?",
        a: "Yes. We can shoot both on the same production day, so the photos and the film hang together visually.",
      },
      {
        q: "Who comes to the job?",
        a: "It depends on the event: one photographer, one videographer or a full crew. The team is put together for the job.",
      },
      {
        q: "How soon do we get the photos?",
        a: "We agree that in the quote.",
      },
      {
        q: "What does it cost?",
        a: "We prepare a quote based on the date, the scope and the delivery.",
      },
    ],
  },
};
