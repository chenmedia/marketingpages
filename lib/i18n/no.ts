import type { Dictionary } from "./types";
import { REPLY_PROMISE } from "@/lib/claims";

export const no: Dictionary = {
  meta: {
    siteName: "Chen Media",
    home: {
      title: "Eventfoto og film for bedrifter i Oslo | Chen Media",
      description:
        "Chen Media dokumenterer konferanser, kick-offs, lanseringer og festivaler med foto og film. Fotograf og videograf i Oslo.",
    },
    film: {
      title: "Eventfilm | Chen Media",
      description:
        "Eventfilm for konferanser, kick-offs og prisutdelinger. Hovedfilm og korte klipp til sosiale medier, fra Chen Media i Oslo.",
    },
    projects: {
      title: "Prosjekter innen foto og film | Chen Media",
      description:
        "Utvalgte foto- og filmoppdrag for bedrifter og arrangementer, fra Chen Media i Oslo.",
    },
    news: {
      title: "Nyheter | Chen Media",
      description:
        "Nytt fra Chen Media. Prosjekter, erfaringer og ting vi har lært underveis.",
    },
  },
  nav: {
    home: "Hjem",
    services: "Våre tjenester",
    photo: "Eventfoto",
    photoSub: "Konferanser, lanseringer og firmaevents",
    film: "Eventfilm",
    filmSub: "Hovedfilm og korte klipp til sosiale medier",
    projects: "Prosjekter",
    news: "Nyheter",
    about: "Om oss",
    contact: "Kontakt",
    cta: "Be om tilbud",
  },
  hero: {
    badge: "Oslo · oppdrag i Norge og internasjonalt",
    title: "Foto og film for bedrifter og arrangementer",
    titleAccent: "",
    lead: "Vi fotograferer konferansen, filmer foredraget og klipper høydepunktene dere vil dele etterpå. Kai setter sammen teamet etter hva dere trenger.",
    ctaPrimary: "Fortell om prosjektet",
    ctaSecondary: "Se utvalgte prosjekter",
    clientsLabel: "Én fotograf, én videograf eller et helt medieteam, etter behov.",
    polaroidBadge: "",
  },
  clients: {
    label: "Noen av kundene vi har jobbet for",
  },
  services: {
    label: "Hva vi gjør",
    heading: "Tjenestene våre",
    lead: "Eventfoto og eventfilm er det vi gjør mest av. Trenger dere også kampanjebilder, portretter, interiør, bil eller sport, leverer vi det fra samme team.",
    cards: [
      {
        title: "Fotografering",
        body: "Fra konferanser og festivaler til kampanje, portrett, interiør, bil og sport. Ferdig redigerte bilder, klare til bruk.",
        points: [
          "Kampanje- og studiofotografering",
          "Eventfotografering",
          "Fashion og eCommerce",
          "Interiør- og eiendomsfotografering",
          "Bilfotografering",
          "Sportsfotografering",
        ],
        linkLabel: "Mer om fotografering",
        slug: "fotografering",
      },
      {
        title: "Videoproduksjon",
        body: "Eventfilm, intervjuer og innhold til sosiale medier, fra idé og regi til ferdig klipp med fargekorrigering og lyd.",
        points: [
          "Kampanje- og merkevarefilm",
          "Eventfilm",
          "Intervjuer",
          "Idéutvikling og regi",
          "Sosiale medier (Instagram og TikTok)",
          "Annonsevideoer",
          "Klipp, color grading og lyd",
        ],
        linkLabel: "Mer om videoproduksjon",
        slug: "videoproduksjon",
      },
    ],
  },
  liveOn: {
    label: "Verdien etterpå",
    heading: "Arrangementet lever videre lenge etter at siste bilde er tatt.",
    body: [
      "Et arrangement varer én dag, men innholdet kan brukes i månedene etterpå. Vi leverer et redigert utvalg, sortert etter høydepunkter, i formatene dere trenger.",
      "Utvalget ligger klart til nettside, sosiale medier og intern kommunikasjon.",
    ],
    points: [
      "Redigert utvalg, sortert etter høydepunkter",
      "Formater for web, sosiale medier og trykk",
      "Levering til avtalt tid",
    ],
    cta: "Slik jobber vi",
    formatMain: "Redigert utvalg",
    formats: [
      { name: "Sosiale medier", ratio: "9:16" },
      { name: "Web", ratio: "16:9" },
      { name: "Trykk", ratio: "A4" },
    ],
  },
  work: {
    label: "Arbeidet vårt",
    heading: "Utvalgte prosjekter",
    lead: "Oslo Business Forum, Snap Session og Startuplab.",
    cards: [
      { title: "Fotografering", sub: "Konferanse, festival og portrett", slug: "fotografering" },
      {
        title: "Videoproduksjon",
        sub: "Eventfilm og innhold",
        slug: "videoproduksjon",
      },
      { title: "Alle prosjekter", sub: "Foto og film på ett sted", slug: "prosjekter" },
    ],
    linkLabel: "Se arbeidet",
    caseLink: "Se prosjektet",
  },
  process: {
    label: "Prosessen",
    heading: "Slik jobber vi",
    // NB: fristene under er utgangspunkt. Kai justerer dem til det han faktisk lover.
    lead: "Fra første samtale til levering.",
    steps: [
      {
        number: "01",
        when: "Når du tar kontakt",
        title: "Forespørsel",
        body: "Gi oss dato, sted og tidspunkt, og fortell hva innholdet skal brukes til. Så sender vi et forslag og et tilbud.",
        promise: REPLY_PROMISE.no,
      },
      {
        number: "02",
        when: "Før arrangementet",
        title: "Planlegging",
        body: "Før arrangementet går vi gjennom kjøreplanen og lager en shot list over øyeblikkene, personene og detaljene som må sikres.",
        promise: "Shot list på plass før arrangementet",
      },
      {
        number: "03",
        when: "Arrangementsdagen",
        highlight: true,
        title: "På stedet",
        body: "Vi er på plass i god tid, ferdig rigget før dørene åpner. Så dokumenterer vi arrangementet mens det skjer, uten å komme i veien for det.",
        promise: "Rigget og klar før første gjest",
      },
      {
        number: "04",
        when: "Etter arrangementet",
        title: "Levering",
        body: "Vi velger ut og redigerer det beste, leverer i et privat nettgalleri dere kan dele videre, og tar en oppsummering etterpå.",
        promise: "Levering til avtalt tid",
      },
    ],
    note: "Si fra hva innholdet skal brukes til, så tar vi det derfra.",
    cta: "Start med steg 01",
  },
  about: {
    label: "Om Chen Media",
    heading: "Hei, jeg er Kai Chen.",
    body: [
      "Jeg fotograferer arrangementer, kommersielt innhold, konserter og portretter med en dristig, levende og ærlig stil. Chen Media AS er selskapet bak, og vi setter sammen teamet etter hva oppdraget krever.",
      "Jeg vil at bildene og filmene skal være nyttige lenge etter at arrangementet er over. Derfor planlegger vi etter hva innholdet skal brukes til, og leverer ferdig redigerte filer i formatene dere trenger.",
    ],
    quote: "De fleste arrangementer varer én dag. Innholdet kan vare i måneder.",
    facts: [
      { value: "2022", caption: "Chen Media AS stiftet" },
      { value: "Oslo", caption: "Base i Oslo, oppdrag i Norge og internasjonalt" },
      { value: "Foto og film", caption: "Samme team og samme produksjonsdag" },
    ],
    portraitCaption: "Fra et arrangement",
    cta: "Ta en prat med Kai",
  },
  audience: {
    label: "Hvem vi jobber for",
    heading: "Arrangementer vi dokumenterer",
    lead: "Vi jobber med arrangører og bedrifter som vil at arrangementet skal bli sett og brukt også etterpå.",
    groups: [
      {
        title: "Konferanser og messer",
        items: ["Konferanser og fagdager", "Messer og expo", "Frokostmøter og seminarer"],
      },
      {
        title: "Bedriftsarrangementer",
        items: ["Kick-offs og kundearrangementer", "Pitchkvelder", "Eventbyråer og nettverk"],
      },
      {
        title: "Lanseringer og presse",
        items: ["Produktlanseringer", "Merkevare- og pressearrangement", "Partnerkvelder"],
      },
      {
        title: "Festivaler og live",
        items: ["Festivaler", "Konserter", "Kulturarrangementer"],
      },
    ],
    cta: "Kjenner du deg igjen? Ta kontakt",
  },
  contact: {
    label: "Kontakt",
    heading: "Få et tilbud tilpasset",
    headingAccent: "arrangementet ditt",
    lead: "Dato, sted og tidspunkt holder. Resten tar vi i en prat.",
    photographerRole: "Eventfotograf · Chen Media",
    agenda: {
      label: "Kommende agenda",
      confirmedLabel: "bekreftet",
      pendingLabel: "reservert",
      freeLabel: "ledige",
      freeOneLabel: "ledig",
      fullLabel: "fullbooket",
      emptyLabel: "Ingen kommende datoer publisert ennå.",
      note: "Ledige plasser vises bare når oppdraget sier hvor mange som er booket, av {team} i teamet.",
      autoNote: "Nye bekreftede oppdrag oppdateres automatisk fra kalenderen vår.",
      tabsLabel: "Kalender",
      tabUpcoming: "Kommende",
      tabYear: "I år",
      tabAvailability: "Tilgjengelighet",
      yearSummary: "leverte offentlige oppdrag i {year}",
      yearSummaryOne: "levert offentlig oppdrag i {year}",
      yearEmpty: "Ingen offentlige oppdrag er registrert som levert i år ennå.",
      availEyebrow: "Kapasitet",
      availTitle: "Plass til ditt arrangement",
      availBody:
        "Kai setter sammen teamet av fotografer og videografer etter hva oppdraget krever. Skriv dato, sted og tidspunkt i skjemaet, så svarer vi på om vi kan ta det.",
      availCta: "Sjekk din dato",
      statusConfirmed: "Bekreftet",
      statusPending: "Reservert",
      statusDelivered: "Levert",
      photoLabel: "foto",
      photoLabelOne: "foto",
      videoLabel: "video",
      videoLabelOne: "video",
      scrollHint: "scroll ▾",
    },
    form: {
      name: "Navn",
      namePh: "Navnet ditt",
      org: "Organisasjon",
      orgPh: "Firmanavn",
      email: "E-postadresse",
      emailPh: "deg@firma.no",
      message: "Fortell oss om arrangementet",
      messageHint: "(dato, sted og tidspunkt er nok)",
      messagePh: "F.eks. kick-off i Oslo fredag 12. mars 2027, kl. 09 til 17",
      points: ["Uforpliktende", REPLY_PROMISE.no, "Foto og film samlet"],
      submit: "Be om et uforpliktende tilbud",
      sending: "Sender …",
      consent:
        "Jeg vil gjerne motta e-post fra Chen Media om tjenester og relevant innhold. Du kan melde deg av når som helst.",
      privacy:
        "Når du sender inn, lagrer vi opplysningene dine for å kunne svare på henvendelsen.",
      successTitle: "Takk, vi har fått henvendelsen din.",
      successBody: `${REPLY_PROMISE.no}. Haster det, send en e-post til kai@chenmedia.no.`,
      errors: {
        invalid: "Sjekk at navn, e-post og melding er fylt ut riktig.",
        rate: "Du har sendt inn flere henvendelser nå nettopp. Prøv igjen om noen minutter.",
        server:
          "Noe gikk galt hos oss, og henvendelsen ble ikke sendt. Prøv igjen, eller send en e-post direkte.",
      },
    },
    direct: "Eller send e-post direkte:",
    reply: `${REPLY_PROMISE.no}.`,
    emailLabel: "E-post",
  },
  sticky: {
    available: "Ledig for arrangementet ditt",
    cta: "Be om tilbud",
    openNow: "Vi er på kontoret nå",
    closedNow: "Utenfor kontortid",
  },
  footer: {
    tagline: "Eventfoto og film for bedrifter",
    rights: "Alle rettigheter forbeholdt.",
    orgLabel: "Chen Media AS",
    pagesLabel: "Sider",
    followLabel: "Følg oss",
    location: "Base i Oslo. Oppdrag i Norge og internasjonalt.",
  },
  filmPage: {
    kicker: "Eventfilm",
    title: "Eventfilm for konferanser, kick-offs og prisutdelinger.",
    lead: "Vi filmer arrangementet og klipper en hovedfilm og korte klipp til sosiale medier, så innholdet kan brukes lenge etter at lysene er slått av.",
    craft: {
      label: "Håndverket",
      heading: "Mer enn dokumentasjon",
      body: [
        "En eventfilm skal gjøre mer enn å bevise at arrangementet fant sted. Vi kombinerer dynamiske klipp, god historiefortelling og høy produksjonskvalitet, så filmen får frem atmosfæren og energien i rommet.",
        "Vi planlegger kamerapunkter og intervjuer på forhånd, filmer i rommet og klipper en film som kan brukes internt, eksternt og som invitasjon til neste gang.",
      ],
    },
    formats: {
      heading: "Én produksjon, flere flater",
      items: [
        {
          title: "Hovedfilm",
          body: "Historien om arrangementet fortalt i én film, til nettsider, presentasjoner og neste års invitasjon.",
        },
        {
          title: "Korte klipp til sosiale medier",
          body: "Vertikale kutt fra samme produksjon, klare for Instagram, TikTok og LinkedIn mens arrangementet fortsatt er ferskt.",
        },
        {
          title: "Råmateriale etter avtale",
          body: "Trenger dere klipp til eget bruk, avtaler vi omfang og rettigheter tydelig i tilbudet.",
        },
      ],
    },
    galleryLabel: "Arbeid",
    galleryHeading: "Fra produksjonene",
    caseHighlights: [],
    faq: {
      label: "Spørsmål vi ofte får",
      heading: "Før du spør",
      items: [
        {
          q: "Hvor lang blir filmen?",
          a: "Det avtaler vi i tilbudet ut fra hva filmen skal brukes til. Hovedfilm og korte klipp kan ha ulik lengde.",
        },
        {
          q: "Hva med musikk og rettigheter?",
          a: "Musikk og rettigheter avklares i tilbudet, så filmen kan brukes i kanalene dere trenger.",
        },
        {
          q: "Kan vi få korte klipp til sosiale medier raskt?",
          a: "Ja. Vertikale klipp kan prioriteres i leveransen. Fristen avtales i tilbudet.",
        },
        {
          q: "Trenger dere mye utstyr og plass?",
          a: "Mindre enn du tror. Vi planlegger kamerapunkter på forhånd ut fra lokalet og programmet, og jobber diskret. Arrangementet er hovedpersonen, ikke produksjonen.",
        },
      ],
    },
    cta: {
      heading: "Har dere en produksjon i tankene?",
      lead: "Fortell oss om arrangementet, så foreslår vi et opplegg som passer formatet og budsjettet.",
    },
  },
  projectsPage: {
    kicker: "Prosjekter",
    title: "Arbeidet, samlet.",
    lead: "Et utvalg av oppdragene våre, sortert etter type fotografering. Fra studio og runway til konferanser, biler og sport.",
    filterAll: "Alle",
    items: [],
  },
  newsPage: {
    kicker: "Nyheter",
    title: "Notater fra arbeidet.",
    lead: "Nytt fra Chen Media: prosjekter, erfaringer og ting vi har lært underveis.",
    readLabel: "Fra oppdraget",
    entries: [
      {
        tag: "Eventfoto",
        title: "Snap Focus: konferansen fra scenen, workshopene og salen",
        body: "På Snap Focus fotograferte vi scenen, workshopene og salen. Bildene viser foredraget og folkene i rommet.",
      },
      {
        tag: "Eventfilm",
        title: "Eventfilm: stemningen i rommet, ikke bare programmet",
        body: "En eventfilm skal vise hvordan det var å være der. Vi filmer foredrag, folk og rom, og klipper høydepunkter som kan deles etterpå.",
      },
      {
        tag: "Bak kamera",
        title: "Shot list før arrangementet",
        body: "Før arrangementet går vi gjennom kjøreplanen og lager en shot list over øyeblikkene, personene og detaljene som må sikres.",
      },
    ],
  },
  ticker: { alt: "Utvalg fra arbeidet vårt" },
};
