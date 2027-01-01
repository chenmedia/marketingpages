import type { Locale } from "./i18n";

/*
  AI-policy. Kai har godkjent teksten.
  Datoen står ett sted, slik at «Sist oppdatert» kan endres uten å røre sidene.
*/
export const AI_POLICY_UPDATED = {
  iso: "2027-01-01",
  no: "1. januar 2027",
  en: "1 January 2027",
} as const;

export type AiPolicySection = {
  heading: string;
  paragraphs: string[];
  /** Vises etter første avsnitt i seksjonen, når den er satt */
  listLead?: string;
  list?: { label: string; text: string }[];
  closing?: string;
};

export type AiPolicyCopy = {
  title: string;
  metaTitle: string;
  description: string;
  sections: AiPolicySection[];
  privacyBefore: string;
  privacyLink: string;
  privacyAfter: string;
  company: readonly [string, string, string];
};

export const aiPolicyCopy: Record<Locale, AiPolicyCopy> = {
  no: {
    title: "Vår AI-Policy",
    metaTitle: "AI-policy | Chen Media",
    description: "Slik bruker Chen Media AI i foto, film og kundedialog. Et menneske tar de kreative valgene, og eventbildene vi leverer videre er fotograferte.",
    sections: [
      {
        heading: "1. Utforsk muligheter",
        paragraphs: [
          "I Chen Media er vi nysgjerrige på hvordan AI kan gjøre arbeidet vårt enklere og bedre, fra planlegging og etterarbeid til dialogen med kundene. Vi prøver ut nye verktøy og følger med på utviklingen, slik at vi kan levere bedre foto og film til bedriftene vi jobber for.",
          "I etterarbeidet bruker vi AI-funksjonene i profesjonelle verktøy som Adobe Lightroom Classic, Photoshop, Premiere Pro og DaVinci Resolve, for eksempel til støyreduksjon, maskering, fargejustering og lydforbedring. Vi bruker også egne AI-redigeringsprofiler som er trent på våre egne ferdigredigerte bilder, slik at stilen blir lik fra oppdrag til oppdrag. Uansett hvilke verktøy vi bruker, er det fotografen eller klipperen som tar de kreative valgene og godkjenner resultatet.",
        ],
      },
      {
        heading: "2. Bevisste valg av verktøy",
        paragraphs: [
          "Vi velger AI-verktøy med omhu og tenker gjennom hvilken informasjon som deles, og hvordan den behandles. Bilder, råopptak, deltakerlister og fortrolige briefer fra kunder legges bare inn i verktøy der personvern og datasikkerhet er ivaretatt. AI-redigeringsprofilene våre brukes kun til å redigere våre egne oppdrag.",
        ],
      },
      {
        heading: "3. Mennesker skal snakke med mennesker",
        paragraphs: [
          "AI er et hjelpemiddel for oss, ikke en erstatning for personlig kontakt. Vi bruker AI til forberedelser, utkast til tilbud og e-post og språkvask, men det er et menneske som leser gjennom, svarer kunden og tar beslutningene.",
        ],
        listLead:
          "Det samme gjelder bildene og filmene. Som medlem av Norges Fotografforbund følger vi forbundets etiske retningslinjer, og vi skiller mellom tre typer bilder, slik forbundet anbefaler:",
        list: [
          { label: "Fotografert:", text: "tatt med kamera og bearbeidet uten generativ AI." },
          {
            label: "KI-redigert fotografi:",
            text: "et ekte fotografi er utgangspunktet, men generativ AI er brukt i bearbeidingen.",
          },
          { label: "KI-generert bilde:", text: "i hovedsak laget av en AI-modell." },
        ],
        closing:
          "Eventbildene vi leverer, er fotograferte. Svært sjelden er de KI-redigerte, og da bare med mindre opprydding, for eksempel at et forstyrrende element er fjernet. Vi endrer aldri hva som skjedde eller hvem som var til stede. Generativ AI, som generativ fyll i Photoshop, bruker vi først og fremst i kreative produksjoner der det er en del av uttrykket. Hvis AI-generert innhold kan oppfattes som ekte, avtaler vi det med kunden og merker det tydelig. Frilansfotografene og filmskaperne vi samarbeider med, følger de samme rammene.",
      },
      {
        heading: "4. Databehandleravtale",
        paragraphs: [
          "Når kunden krever det, inngår vi databehandleravtale. Før kundemateriale eller personopplysninger deles med en AI-tjeneste, sjekker vi at nødvendige avtaler og sikkerhetstiltak er på plass.",
        ],
      },
    ],
    privacyBefore: "Hvordan vi ellers behandler personopplysninger, står i ",
    privacyLink: "personvernerklæringen",
    privacyAfter: ".",
    company: ["Chen Media AS", "Org.nr. 830 162 232", "Østerdalsgata 1B, 0658 Oslo"],
  },
  en: {
    title: "Our AI Policy",
    metaTitle: "AI policy | Chen Media",
    description: "How Chen Media uses AI in photo, film and client communication. A person makes the creative choices, and delivered event photos are photographed.",
    sections: [
      {
        heading: "1. Explore possibilities",
        paragraphs: [
          "At Chen Media we are curious about how AI can make our work easier and better, from planning and post-production to how we communicate with clients. We try out new tools and keep up with developments so we can deliver better photo and film to the companies we work for.",
          "In post-production we use the AI features in professional tools such as Adobe Lightroom Classic, Photoshop, Premiere Pro and DaVinci Resolve, for example for noise reduction, masking, colour adjustment and audio enhancement. We also use our own AI editing profiles, trained on our own finished edits, so the style stays consistent from job to job. Whatever tools we use, the photographer or editor makes the creative choices and approves the result.",
        ],
      },
      {
        heading: "2. Deliberate choice of tools",
        paragraphs: [
          "We choose AI tools with care and think through what information is shared and how it is processed. Images, raw footage, attendee lists and confidential briefs from clients are only put into tools where privacy and data security are taken care of. Our AI editing profiles are used only to edit our own jobs.",
        ],
      },
      {
        heading: "3. People should talk to people",
        paragraphs: [
          "AI is a tool for us, not a replacement for personal contact. We use AI for preparation, drafts of quotes and emails, and proofreading, but a person reads it through, answers the client and makes the decisions.",
        ],
        listLead:
          "The same goes for our photos and films. As a member of Norges Fotografforbund (the Norwegian Association of Professional Photographers), we follow the association's ethical guidelines, and we distinguish between three types of images, as the association recommends:",
        list: [
          { label: "Photographed:", text: "captured with a camera and edited without generative AI." },
          {
            label: "AI-edited photograph:",
            text: "a real photograph is the starting point, but generative AI has been used in the editing.",
          },
          { label: "AI-generated image:", text: "mainly created by an AI model." },
        ],
        closing:
          "The event photos we deliver are photographed. Very rarely they are AI-edited, and then only with minor clean-up, such as removing a distracting element. We never change what happened or who was there. We use generative AI, such as generative fill in Photoshop, mainly in creative productions where it is part of the expression. If AI-generated content could be perceived as real, we agree on it with the client and label it clearly. The freelance photographers and filmmakers we work with follow the same principles.",
      },
      {
        heading: "4. Data processing agreement",
        paragraphs: [
          "When a client requires it, we enter into a data processing agreement. Before client material or personal data is shared with an AI service, we check that the necessary agreements and security measures are in place.",
        ],
      },
    ],
    privacyBefore: "How we otherwise process personal data is described in our ",
    privacyLink: "privacy policy",
    privacyAfter: ".",
    company: ["Chen Media AS", "Org. no. 830 162 232", "Østerdalsgata 1B, 0658 Oslo, Norway"],
  },
};
