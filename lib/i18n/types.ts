export type Locale = "no" | "en";

export const locales: Locale[] = ["no", "en"];
export const defaultLocale: Locale = "no";

export interface CaseItem {
  client: string;
  project: string;
  kind: string;
  context: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
  promise: string;
  /** Når steget skjer, vist på tidslinjen. Hentes fra det brødteksten allerede lover. */
  when?: string;
  /** Markerer steget som høydepunktet på tidslinjen (arrangementsdagen) */
  highlight?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ServiceCard {
  /** Stabil markør for kortet, uavhengig av rekkefølge og tittel. */
  id: "fotografering" | "videoproduksjon" | "innholdsproduksjon" | "digital-markedsforing";
  title: string;
  body: string;
  points: string[];
  linkLabel: string;
  /** Undersiden kortet lenker til. «#kontakt» lenker til skjemaet på forsiden. */
  slug: "fotografering" | "videoproduksjon" | "innholdsproduksjon" | "prosjekter" | "#kontakt";}

export interface Dictionary {
  meta: {
    siteName: string;
    home: { title: string; description: string };
    film: { title: string; description: string };
    projects: { title: string; description: string };
    news: { title: string; description: string };
  };
  nav: {
    home: string;
    services: string;
    photo: string;
    photoSub: string;
    film: string;
    filmSub: string;
    projects: string;
    news: string;
    about: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    title: string;
    /**
     * Aksentordet med krusedull under. En liste gir roterende ord, vist i
     * rekkefølge på egen linje under title.
     */
    titleAccent: string | readonly string[];
    /** Ingressen under tittelen. Utelates der heroen skal stå uten. */
    lead?: string;
    ctaPrimary: string;
    ctaSecondary: string;
    clientsLabel: string;
    polaroidBadge: string;
  };
  /** Logoveggen, som står som eget bånd etter «Arbeidet vårt» */
  clients: {
    label: string;
    /** Navn på logostripen når den kan sveipes, ved redusert bevegelse */
    scrollLabel: string;
  };
  services: {
    label: string;
    heading: string;
    lead: string;
    /** Ingressen når digital markedsføring er skjult. */
    leadWithoutDigital: string;
    cards: ServiceCard[];
  };
  liveOn: {
    label: string;
    heading: string;
    body: string[];
    points: string[];
    cta: string;
    /** Merkelapp på hovedbildet og formatene under, i samme rekkefølge som bildeflatene */
    formatMain: string;
    formats: { name: string; ratio: string }[];
  };
  work: {
    label: string;
    heading: string;
    lead: string;
    /** Faktasetning under ingressen, med kunder som står på flisene */
    fact: string;
    tiles: {
      label: string;
      client: string;
      category?: "event" | "studio" | "fashion" | "interior" | "bil" | "sport";
    }[];
    allProjects: string;
    /** Vises bare på mobil, under sveiperaden */
    swipeHint: string;
    caseLink: string;
  };
  process: {
    label: string;
    heading: string;
    lead: string;
    steps: ProcessStep[];
    note?: string;
    /** Knappen etter tidslinjen, til kontaktskjemaet */
    cta: string;
  };
  about: {
    label: string;
    heading: string;
    /** Kursiv andrelinje under hovedoverskriften */
    headingAccent: string;
    body: string;
    workLabel: string;
    /** Teksten før de to lenkene i «slik jobber vi» */
    workLead: string;
    projectsLink: string;
    workJoin: string;
    contactLink: string;
    workEnd: string;
    /** Faktabasert bildetekst, motivet i bildet */
    portraitCaption: string;
    portraitAlt: string;
    /** Fotografen bak bildet i seksjonen. Tom tekst skjuler linjen. */
    photoCredit: string;
    footnote: readonly [string, string];
  };
  audience: {
    label: string;
    heading: string;
    lead: string;
    groups: { title: string; items: string[] }[];
    /** Lenke til kontaktskjemaet under overskriften */
    cta: string;
  };
  contact: {
    label: string;
    heading: string;
    headingAccent: string;
    lead: string;
    photographerRole: string;
    portraitName: string;
    portraitAccent: string;
    portraitRole: string;
    statsAssignments: string;
    statsClients: string;
    statsCountries: string;
    agenda: {
      label: string;
      confirmedLabel: string;
      requestedLabel: string;
      /** Radbadge i flertall, «6 ledige» */
      freeLabel: string;
      /** Radbadge i entall. Norsk skiller «1 ledig» fra «2 ledige». */
      freeOneLabel: string;
      fullLabel: string;
      emptyLabel: string;
      /** Vises bare når AGENDA_TEAM_SIZE er satt. {team} byttes ut. */
      note: string;
      roomNote: string;
      roomNoteTeam: string;
      tabsLabel: string;
      tabUpcoming: string;
      tabYear: string;
      tabAvailability: string;
      yearSummary: string;
      yearSummaryOne: string;
      yearEmpty: string;
      availEyebrow: string;
      availTitle: string;
      availBody: string;
      availCta: string;
      statusConfirmed: string;
      statusRequested: string;
      statusDelivered: string;
      scrollHint: string;
    };
    form: {
      name: string;
      namePh: string;
      org: string;
      orgPh: string;
      email: string;
      emailPh: string;
      message: string;
      messageHint: string;
      messagePh: string;
      points: string[];
      submit: string;
      /** Knappen mens innsendingen pågår. */
      sending: string;
      /*
        Samtykke til markedsføring. Valgfritt og uhuket fra start: det gjelder
        e-post Chen Media sender uoppfordret senere, ikke svaret på selve
        henvendelsen. Ordlyden lagres på raden i enquiries, så den kan ikke
        endres uten at gamle samtykker fortsatt viser hva de gjaldt.
      */
      consent: string;
      /** Hva som skjer med opplysningene. Står under knappen, ingen boks. */
      privacy: string;
      /** Lenketeksten etter personvernlinjen, «Personvern» / «Privacy». */
      privacyLink: string;
      successTitle: string;
      successBody: string;
      /** Nøklene svarer til EnquiryError i lib/enquiries/validate.ts. */
      errors: {
        invalid: string;
        rate: string;
        server: string;
      };
    };
    direct: string;
    reply: string;
    emailLabel: string;
    addressLabel: string;
    portalLabel: string;
    portalBody: string;
    portalLink: string;
  };
  sticky: {
    available: string;
    cta: string;
    // Kun for skjermlesere. Statusprikken er dekorativ og aria-hidden.
    openNow: string;
    closedNow: string;
  };
  footer: {
    tagline: string;
    rights: string;
    orgLabel: string;
    /** Overskrift over sidelenkene */
    pagesLabel: string;
    /** Overskrift over lenkene til sosiale medier */
    followLabel: string;
    /** Hvor vi holder til, under slagordet */
    location: string;
  };
  filmPage: {
    kicker: string;
    title: string;
    lead: string;
    craft: { label: string; heading: string; body: string[] };
    formats: { heading: string; items: { title: string; body: string }[] };
    galleryLabel: string;
    galleryHeading: string;
    caseHighlights: CaseItem[];
    faq: { label: string; heading: string; items: FaqItem[] };
    cta: { heading: string; lead: string };
  };
  projectsPage: {
    kicker: string;
    title: string;
    lead: string;
    filterAll: string;
    items: CaseItem[];
  };
  newsPage: {
    kicker: string;
    title: string;
    lead: string;
    readLabel: string;
    entries: { tag: string; title: string; body: string }[];
  };
  ticker: {
    alt: string;
    /** Navn på fotostripen når den kan sveipes, ved redusert bevegelse */
    scrollLabel: string;
  };
}
