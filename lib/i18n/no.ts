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
    badge: "Ledig i Norge, Europa og resten av verden",
    title: "Innhold som løfter",
    titleAccent: [
      "arrangementet.",
      "merkevaren.",
      "kampanjen.",
      "kolleksjonen.",
      "eiendommen.",
      "prestasjonen.",
    ],
    ctaPrimary: "Be om et uforpliktende tilbud",
    ctaSecondary: "Se arbeidet",
    clientsLabel: "Én fotograf, én videograf eller et helt medieteam, etter behov.",
    polaroidBadge: "",
  },
  clients: {
    label: "Noen av kundene vi har jobbet for",
  },
  services: {
    label: "Hva vi gjør",
    heading: "Tjenestene våre",
    lead: "Foto, video og digital markedsføring. Innhold som får merkevaren din sett, og kanalene som når ut med det.",
    leadWithoutDigital: "Foto og film for bedrifter og arrangementer. Innhold som får merkevaren din sett.",
    cards: [
      {
        id: "fotografering",
        title: "Fotografering",
        body: "Bilder som løfter merkevaren din, fra studio og kampanje til event, eiendom, bil og sport.",
        points: [
          "Portrett og studio",
          "Eventfotografering",
          "Mote og netthandel",
          "Interiør- og eiendomsfotografering",
          "Bilfotografering",
          "Sportsfotografering",
        ],
        linkLabel: "Mer om fotografering",
        slug: "fotografering",
      },
      {
        id: "videoproduksjon",
        title: "Videoproduksjon",
        body: "Film som forteller historien din, fra idé og regi til ferdig klipp med farger og lyd.",
        points: [
          "Kampanje- og merkevarefilm",
          "Eventfilm",
          "Intervjuer",
          "Idéutvikling og regi",
          "Annonsevideoer",
          "Klipp, color grading og lyd",
        ],
        linkLabel: "Mer om videoproduksjon",
        slug: "videoproduksjon",
      },
      {
        id: "innholdsproduksjon",
        title: "Innholdsproduksjon",
        body: "Vi kommer til dere hver måned og lager foto og film til kanalene deres.",
        points: [
          "Fast månedlig opptak hos dere",
          "Foto og korte filmer fra samme opptak",
          "Plan for innholdet før hvert opptak",
          "Sosiale medier (Instagram og TikTok)",
          "Formater for nettside og sosiale medier",
        ],
        linkLabel: "Mer om innholdsproduksjon",
        slug: "innholdsproduksjon",
      },
      {
        id: "digital-markedsforing",
        title: "Digital markedsføring",
        body: "Innhold og kanaler som jobber sammen, fra nettside og nyhetsbrev til CRM og strategi.",
        points: [
          "Sosiale medier og innholdsstrategi",
          "Nettside",
          "Nyhetsbrev og CRM",
          "Strategi og rådgivning",
        ],
        linkLabel: "Ta en prat",
        slug: "#kontakt",
      },
    ],
  },
  liveOn: {
    label: "Verdien etterpå",
    heading: "Arrangementet lever videre lenge etter at siste bilde er tatt.",
    body: [
      "De fleste leverer en mappe med bilder og sier takk for seg. Vi leverer innhold som allerede er klart til bruk, sortert etter høydepunkter og tilpasset kanalene dere faktisk publiserer i.",
      "Dere plukker det dere vil ha ut. Alt ligger klart for nettsider, sosiale medier og internkommunikasjon, uten timer med etterarbeid.",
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
    heading: "Utvalgte oppdrag",
    lead: "Eventfoto, portrett, mote, bil, interiør, sport og film for bedrifter i Oslo.",
    fact: "Vi har fotografert og filmet for blant annet Startuplab, Slottsfjell, Nordisk Film Kino, Voyah og OBOS.",
    tiles: [
      { label: "Eventfotografering", client: "Startuplab · Oslo Innovation Week", category: "event" },
      { label: "Konsert og festival", client: "Slottsfjell 2026", category: "event" },
      { label: "Portrett", client: "Oslo Business Region", category: "studio" },
      { label: "Motefotografering", client: "Shaping New Tomorrow", category: "fashion" },
      { label: "Bilfotografering", client: "Voyah", category: "bil" },
      { label: "Interiørfotografering", client: "Nordisk Film Kino, Colosseum", category: "interior" },
      { label: "Sportsfotografering", client: "OBOS · Summer League 3x3", category: "sport" },
      { label: "Film", client: "ODA Network, vinnerfilm" },
    ],
    allProjects: "Se alle prosjekter",
    swipeHint: "Sveip for flere →",
    caseLink: "Se prosjektet",
  },
  process: {
    label: "Prosessen",
    heading: "Slik jobber vi",
    lead: "Du forteller oss om arrangementet. Vi tar oss av resten, fra planlegging til ferdige bilder og film.",
    steps: [
      {
        number: "01",
        when: "Når du tar kontakt",
        title: "Forespørsel",
        body: "Send oss dato, sted og tidspunkt. Du får et forslag til løsning og en tydelig pris.",
        promise: "Uforpliktende tilbud",
      },
      {
        number: "02",
        when: "Før arrangementet",
        title: "Planlegging",
        body: "Når avtalen er signert, går vi gjennom programmet sammen og lager en liste over øyeblikkene, personene og detaljene som må med.",
        promise: "Bildeliste klar før dagen",
      },
      {
        number: "03",
        when: "Arrangementsdagen",
        highlight: true,
        title: "På stedet",
        body: "Vi kommer i god tid og er ferdig rigget når dørene åpner. Så fanger vi det som skjer, uten å være i veien.",
        promise: "Klare før første gjest",
      },
      {
        number: "04",
        when: "Etter arrangementet",
        title: "Levering",
        body: "Du får et ferdig redigert utvalg i et nettgalleri som er enkelt å dele. Én tilbakemeldingsrunde er inkludert.",
        promise: "Levering til avtalt tid",
      },
    ],
    cta: "Be om tilbud",
  },
  about: {
    label: "Hvem er Chen Media",
    heading: "Hver produksjon.",
    headingAccent: "Et håndplukket team av spesialister.",
    body: "Chen Media ledes av Kai Chen med hans erfaring i front, støttet av et stort utvidet nettverk av fotografer, filmskapere og fagfolk. Hver og en er spesialist på sitt felt. Sammen tar vi ansvar for hele produksjonen fra A til Å, fra planlegging og opptak til ferdig levering.",
    workLabel: "Teamet rundt deg",
    workLead:
      "Du får én fast kontaktperson og et team som skaleres etter oppdraget, enten det er portretter, et lanseringsevent eller en flerdagers konferanse. Se ",
    projectsLink: "utvalgte prosjekter",
    workJoin: " eller ",
    contactLink: "ta kontakt for en prat",
    workEnd: ".",
    portraitCaption: "Kai Chen, Oslo Business Forum",
    portraitAlt: "Kai Chen i dress med to kameraer og adgangskort på Oslo Business Forum",
    photoCredit: "Foto: Marius Pettersen",
    footnote: ["Foto · film · etterarbeid", "Planlegging til ferdig levering"],
  },
  audience: {
    label: "Hvem vi jobber for",
    heading: "Hvem er Chen Media for?",
    lead: "Vi jobber med folk som vet at et godt arrangement også må fortelles godt videre.",
    groups: [
      {
        title: "Konferanser og fagdager",
        items: ["Konferansearrangører", "Bransjeforeninger", "Kurs og seminarer"],
      },
      {
        title: "Firmaevents og fester",
        items: ["Firmafester og jubileer", "Interne samlinger", "Teamdager og kulturarrangementer"],
      },
      {
        title: "Lanseringer og merkevarer",
        items: ["Produktlanseringer", "Merkevareevents i butikk", "PR og presseeventer"],
      },
      {
        title: "Byråer og organisasjoner",
        items: ["Eventbyråer og produksjonsselskap", "Organisasjoner og foreninger", "Kulturaktører"],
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
      label: "Kommende kalender",
      confirmedLabel: "bekreftet",
      pendingLabel: "avventer",
      freeLabel: "ledige",
      freeOneLabel: "ledig",
      fullLabel: "fullbooket",
      emptyLabel: "Ingen datoer publisert ennå.",
      note: "Tallet til høyre viser hvor mange av oss som fortsatt er ledige den datoen.",
      autoNote: "Offentlige datoer framover. Nye bookinger dukker opp her automatisk.",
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
      messagePh: "F.eks. årskonferanse 12. mars 2027, Oslo kongressenter, kl. 09 til 17",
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
