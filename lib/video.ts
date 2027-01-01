import { localePath, type Locale } from "@/lib/i18n";
import { imageRef } from "@/lib/photography";
import type { ProjectImage } from "@/lib/photography-images";
import type { EnquiryPrompt } from "@/lib/enquiry-prompt";
import { REPLY_PROMISE } from "@/lib/claims";

/*
  Videoproduksjon: kategoriene og filmene som viser dem frem.

  Samme oppbygning som lib/photography.ts. Én kilde for /videoproduksjon,
  /videoproduksjon/[kategori] og lenkene rundt omkring på siden.

  SLIK LEGGER DU INN EN FILM
  Lim inn Vimeo-lenken i feltet `vimeo` på prosjektet, for eksempel
    vimeo: "https://vimeo.com/123456789"
  eller for en ulistet video, med koden etter siste skråstrek:
    vimeo: "https://vimeo.com/123456789/abcdef1234"
  Uten lenke vises bare stillbildet, uten play-knapp.

  Stillbildet (plakaten) har sin egen slot, video-<id>, og byttes i
  /admin/bilder. Filmer med eget stillbilde bruker det. Andre låner et
  bilde fra et fotooppdrag til et stillbilde fra filmen er lastet opp.
*/

type Text = Record<Locale, string>;

export type VideoCategoryKey = "event" | "innhold" | "mat";

export interface VideoCategory {
  key: VideoCategoryKey;
  /** URL-delen under /videoproduksjon. Lik på begge språk. */
  slug: string;
  title: Text;
  teaser: Text;
  /** Metabeskrivelse, 140–160 tegn. Flisteksten blir den korte teaseren. */
  metaDescription: Text;
  lead: Text;
  points: Record<Locale, string[]>;
}

export interface VideoProject {
  id: string;
  category: VideoCategoryKey;
  client: string;
  project: Text;
  context: Text;
  /** Vimeo-lenken. Tom til filmen er lagt inn. Ikke bruk andres lenker. */
  vimeo?: string;
  /** Kunden har sagt ja til visning. false skjuler filmen. */
  rightsCleared: boolean;
  /** Egen plakat fra filmen, ikke et lånt stillbilde fra et annet oppdrag. */
  ownPoster: boolean;
  /** Lånt standardbilde til plakaten: [prosjekt-id, bildenummer] i fotoutvalget */
  posterFallback: readonly [string, number];
  /** Offentlig side hos kunden. Beholdes der lenken fortsatt er relevant. */
  clientUrl?: string;
  /** Bredde og høyde på filmen, brukt til riktig bildeforhold i spilleren. */
  frame?: { width: number; height: number };
  credit?: Text;
  /** Stillbilde fra oppdraget, når vi har et godkjent bilde. */
  poster?: { src: string; width: number; height: number; alt: Text };
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  {
    key: "event",
    slug: "eventfilm",
    title: { no: "Eventfilm", en: "Event film" },
    teaser: {
      no: "Konferanser, kick-offs og prisutdelinger. Filmer som får frem stemningen og budskapet.",
      en: "Conferences, kick-offs and award shows. Films that carry the atmosphere and the message.",
    },
    metaDescription: {
      no: "Eventfilm i Oslo for konferanser, kick-offs og prisutdelinger. Chen Media lager filmer som får frem stemningen i rommet og budskapet fra dagen.",
      en: "Event film in Oslo for conferences, kick-offs and award shows. Chen Media makes films that carry the atmosphere in the room and the message.",
    },
    lead: {
      no: "En eventfilm skal gjøre mer enn å bevise at arrangementet fant sted. Vi fanger energien i rommet, intervjuer de rette folkene og klipper en film dere kan bruke lenge etter at lyset er slått av.",
      en: "An event film should do more than prove the event happened. We capture the energy in the room, interview the right people and cut a film you can use long after the lights go down.",
    },
    points: {
      no: ["Hovedfilm og korte klipp til SoMe", "Intervjuer og talking heads", "Musikk og rettigheter avtales i tilbudet"],
      en: ["Main film and short cuts for social", "Interviews and talking heads", "Music and rights are agreed in the quote"],
    },
  },
  {
    key: "innhold",
    slug: "innholdsproduksjon",
    title: { no: "Merkevarefilm", en: "Brand film" },
    teaser: {
      no: "Merkevare- og produktfilm til nett, butikk og sosiale medier.",
      en: "Brand and product films for web, retail and social media.",
    },
    metaDescription: {
      no: "Merkevarefilm i Oslo: merkevare- og produktfilm til nett, butikk og sosiale medier. Chen Media planlegger formatene, filmer og klipper innholdet.",
      en: "Brand film in Oslo: brand and product films for web, retail and social media. Chen Media plans the formats, then films and edits the content.",
    },
    lead: {
      no: "Vi lager innhold som viser frem merkevaren der kundene faktisk ser den, fra skjermene i butikken til feeden på mobilen. Vi planlegger formatene på forhånd, så ett opptak gir mange flater.",
      en: "We make content that shows your brand where customers actually see it, from the screens in the store to the feed on their phone. We plan the formats up front, so one shoot covers many surfaces.",
    },
    points: {
      no: ["Idé, manus og regi", "Opptak og klipp i flere formater", "Bruk av eksisterende materiell"],
      en: ["Concept, script and direction", "Filming and editing in several formats", "Making the most of existing footage"],
    },
  },
  {
    key: "mat",
    slug: "mat-og-drikke",
    title: { no: "Mat og drikke", en: "Food & drink" },
    teaser: {
      no: "Promofilmer for restauranter, barer og mathaller.",
      en: "Promo films for restaurants, bars and food halls.",
    },
    metaDescription: {
      no: "Promofilm for mat og drikke i Oslo: restauranter, barer og mathaller. Chen Media filmer retter, folk og stemning, og klipper korte filmer til bruk.",
      en: "Food and drink promo films in Oslo for restaurants, bars and food halls. Chen Media films dishes, people and atmosphere in short promo films.",
    },
    lead: {
      no: "Mat og drikke skal se like godt ut på skjermen som på bordet. Vi filmer retter, folk og stemning, og klipper korte filmer som får folk til å ville komme innom.",
      en: "Food and drink should look as good on screen as on the table. We film dishes, people and atmosphere, and cut short films that make people want to drop by.",
    },
    points: {
      no: ["Retter og detaljer", "Stemning og folk", "Korte formater til SoMe og annonser"],
      en: ["Dishes and details", "Atmosphere and people", "Short formats for social and ads"],
    },
  },
];

export const VIDEO_PROJECTS: VideoProject[] = [
  // Event
  {
    id: "norway-unlocked",
    category: "event",
    client: "Norway Unlocked",
    project: { no: "Eventfilm", en: "Event film" },
    context: {
      no: "Film fra arrangementet, med stemning, scene og folkene som var der.",
      en: "A film from the event, with the atmosphere, the stage and the people who were there.",
    },
    vimeo: "",
    rightsCleared: false,
    ownPoster: false,
    posterFallback: ["obf", 3],
  },
  {
    id: "aktiv-kickoff",
    category: "event",
    client: "Aktiv Eiendomsmegling",
    project: { no: "Kick-off", en: "Kick-off" },
    context: {
      no: "Kick-off-film som samler energien fra dagen i én film til hele organisasjonen.",
      en: "A kick-off film that gathers the energy of the day into one film for the whole organisation.",
    },
    vimeo: "",
    rightsCleared: false,
    ownPoster: false,
    posterFallback: ["obf", 2],
  },
  {
    id: "av-og-til",
    category: "event",
    client: "Av-og-til",
    project: { no: "Energikonferansen 2025", en: "Energikonferansen 2025" },
    context: {
      no: "Konferansefilm fra Energikonferansen 2025. Kunden har publisert oppsummeringen på YouTube.",
      en: "A conference film from Energikonferansen 2025. The client has published the recap on YouTube.",
    },
    vimeo: "https://vimeo.com/1103470655/e4d64b449e",
    rightsCleared: true,
    ownPoster: true,
    posterFallback: ["snap-focus", 3],
    clientUrl: "https://youtu.be/l_2CH2FsMII",
    frame: { width: 1280, height: 720 },
    poster: {
      src: "/portfolio/video/av-og-til-energikonferansen-2025.webp",
      width: 1280,
      height: 720,
      alt: {
        no: "Stillbilde fra oppsummeringen av Energikonferansen 2025",
        en: "Still from the Energikonferansen 2025 recap",
      },
    },
  },
  {
    id: "osloco-careerd-film",
    category: "event",
    client: "Oslo&Co",
    project: { no: "Career Day", en: "Career Day" },
    context: {
      no: "Film fra Career Day for Internationals in Oslo.",
      en: "Film from Career Day for Internationals in Oslo.",
    },
    vimeo: "",
    rightsCleared: true,
    ownPoster: true,
    posterFallback: ["osloco-careerd", 1],
    clientUrl: "https://osloandco.no/news/from-campus-to-career",
    credit: {
      no: "Produksjon: Chen Media. Film: Tim Werner og Michelle Collings.",
      en: "Production: Chen Media. Film: Tim Werner and Michelle Collings.",
    },
    poster: {
      src: "/portfolio/osloco-careerd/osloco-careerd-2.webp",
      width: 1800,
      height: 1200,
      alt: {
        no: "Salen under Oslo&Co Career Day",
        en: "The room at Oslo&Co Career Day",
      },
    },
  },
  {
    id: "ignite-procurement",
    category: "event",
    client: "Ignite Procurement",
    project: { no: "Talking heads", en: "Talking heads" },
    context: {
      no: "Intervjufilmer der folkene forteller med egne ord.",
      en: "Interview films where people tell the story in their own words.",
    },
    vimeo: "",
    rightsCleared: false,
    ownPoster: false,
    posterFallback: ["snap-focus", 4],
  },
  {
    id: "oda-partner",
    category: "event",
    client: "ODA-nettverket",
    project: { no: "Partnerfilm", en: "Partner film" },
    context: {
      no: "Film som viser frem partnerne i ODA-nettverket.",
      en: "A film showcasing the partners in the ODA network.",
    },
    vimeo: "",
    rightsCleared: false,
    ownPoster: false,
    posterFallback: ["obf", 4],
  },
  {
    id: "oda-awards",
    category: "innhold",
    client: "ODA Awards",
    project: { no: "Vinnerfilm", en: "Winner film" },
    context: {
      no: "Vinnerfilmer til ODA Awards.",
      en: "Winner films for ODA Awards.",
    },
    vimeo: "https://vimeo.com/1235329627/76b59e28ec",
    rightsCleared: true,
    ownPoster: true,
    posterFallback: ["snap-focus", 1],
    clientUrl: "https://odanettverk.no/2026/11/11/kristine-dahl-steidel-er-arets-oda-leader-2026/",
    frame: { width: 1280, height: 720 },
    poster: {
      src: "/portfolio/video/oda-vinnerfilm-kristine.webp",
      width: 1280,
      height: 720,
      alt: {
        no: "Tittelkort fra ODA-vinnerfilmen om Kristine",
        en: "Title card from the ODA winner film about Kristine",
      },
    },
  },
  {
    id: "obos-living-lab",
    category: "innhold",
    client: "OBOS",
    project: { no: "Living Lab, Bo Kompakt", en: "Living Lab, Bo Kompakt" },
    context: {
      no: "Film på OBOS sin artikkel om Living Lab og Bo Kompakt.",
      en: "A film on OBOS's article about Living Lab and Bo Kompakt.",
    },
    vimeo: "https://vimeo.com/1245498268/b0aa1df426",
    rightsCleared: true,
    ownPoster: true,
    posterFallback: ["obf", 1],
    clientUrl:
      "https://www.obos.no/living-lab/siste-nytt/nar-eksperimentering-lonner-seg-obos-living-lab-karet-til-arets-eiendomsinnovator",
    frame: { width: 1280, height: 720 },
    poster: {
      src: "/portfolio/video/obos-bo-kompakt.webp",
      width: 1280,
      height: 720,
      alt: {
        no: "Stillbilde fra OBOS-filmen om Bo Kompakt",
        en: "Still from the OBOS film about Bo Kompakt",
      },
    },
  },
  // Innholdsproduksjon
  {
    id: "bergans",
    category: "innhold",
    client: "Bergans",
    project: { no: "Shop-in-shop", en: "Shop-in-shop" },
    context: {
      no: "Innhold til Bergans' shop-in-shop-flater i butikk.",
      en: "Content for Bergans' shop-in-shop displays in stores.",
    },
    vimeo: "",
    rightsCleared: false,
    ownPoster: false,
    posterFallback: ["awan", 1],
  },
  // Mat og drikke
  {
    id: "via-village",
    category: "mat",
    client: "Via Village",
    project: { no: "Promofilm", en: "Promo film" },
    context: {
      no: "Kort promovideo for viavillage.no, laget via Urban Jungle Agency. Filmen ligger på kundens forside.",
      en: "A short promo video for viavillage.no, made through Urban Jungle Agency. The film is on the client's front page.",
    },
    vimeo: "https://vimeo.com/1071380936/1616bca759",
    rightsCleared: true,
    ownPoster: true,
    posterFallback: ["via-vika", 2],
    clientUrl: "https://viavillage.no/",
    frame: { width: 1280, height: 720 },
    poster: {
      src: "/portfolio/video/via-village-promo.webp",
      width: 1280,
      height: 720,
      alt: {
        no: "Stillbilde fra promovideoen for Via Village",
        en: "Still from the Via Village promo film",
      },
    },
  },
];

/* ---------- Oppslag ---------- */

export const VIDEO_BASE_PATH = "/videoproduksjon";

export function videoCategoryPath(category: VideoCategory): string {
  return `${VIDEO_BASE_PATH}/${category.slug}`;
}

export function videoCategoryBySlug(slug: string): VideoCategory | undefined {
  return VIDEO_CATEGORIES.find((c) => c.slug === slug);
}

export function videoProjectsIn(key: VideoCategoryKey): VideoProject[] {
  return VIDEO_PROJECTS.filter((p) => p.category === key);
}

/*
  Offentlig film krever klarert rett og en https-lenke hos kunden.
  Spilleren vises bare når `vimeo` også er satt. Norway Unlocked og
  Aktiv kick-off blir liggende med rightsCleared: false.
*/
export function isPublicFilm(project: VideoProject): boolean {
  return project.rightsCleared && Boolean(project.clientUrl?.startsWith("https://"));
}

export function publicVideoProjectsIn(key: VideoCategoryKey): VideoProject[] {
  return videoProjectsIn(key).filter(isPublicFilm);
}

/** Plakaten til en film. */
export function videoPosterSlot(project: VideoProject): string {
  return `video-${project.id}`;
}

/** Flisen på oversiktssiden. */
export function videoCategorySlot(category: VideoCategory): string {
  return `video-kategori-${category.key}`;
}

export function videoPosterFallback(project: VideoProject): ProjectImage | undefined {
  if (project.poster) {
    return {
      src: project.poster.src,
      width: project.poster.width,
      height: project.poster.height,
      focal: [0.5, 0.45],
      alt: project.poster.alt,
    };
  }
  return imageRef(project.posterFallback[0], project.posterFallback[1]);
}

/*
  Leser en Vimeo-lenke. Godtar vimeo.com/123, vimeo.com/123/hash,
  player.vimeo.com/video/123?h=hash og varianter med /showcase eller
  /channels foran. Gir undefined for alt annet, så en feilskrevet lenke
  bare betyr «ingen play-knapp» i stedet for en ødelagt side.
*/
export function parseVimeo(url: string | undefined): { id: string; hash?: string } | undefined {
  if (!url) return undefined;
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return undefined;
  }
  if (!/(^|\.)vimeo\.com$/.test(parsed.hostname)) return undefined;
  const parts = parsed.pathname.split("/").filter(Boolean);
  const index = parts.findIndex((p) => /^\d+$/.test(p));
  if (index === -1) return undefined;
  const id = parts[index];
  const next = parts[index + 1];
  const hash = parsed.searchParams.get("h") ?? (next && /^[a-f0-9]+$/i.test(next) ? next : undefined);
  return { id, hash: hash ?? undefined };
}

/** Kategoriene som fliser, klare for CategoryGrid. */
export function videoTiles(locale: Locale, categories = VIDEO_CATEGORIES) {
  return categories.map((c) => ({
    key: c.key,
    title: c.title[locale],
    teaser: c.teaser[locale],
    href: localePath(locale, videoCategoryPath(c)),
    slot: publicVideoProjectsIn(c.key).some((project) => project.poster)
      ? videoCategorySlot(c)
      : undefined,
  }));
}

/*
  Skjemateksten på hver videoside. Feltet skal følge tjenesten, ikke
  standardteksten om arrangement fra forsiden.
*/
export const VIDEO_ENQUIRY: Record<VideoCategoryKey | "hub", EnquiryPrompt> = {
  hub: {
    heading: {
      no: "Fortell oss om filmen dere trenger",
      en: "Tell us about the film you need",
    },
    message: { no: "Fortell oss om filmen", en: "Tell us about the film" },
    hint: {
      no: "(hva filmen skal brukes til er nok)",
      en: "(what the film is for is enough)",
    },
    placeholder: {
      no: "F.eks. eventfilm eller innhold til sosiale medier",
      en: "E.g. an event film, or content for social media",
    },
  },
  event: {
    heading: {
      no: "Fortell oss om filmen dere trenger",
      en: "Tell us about the film you need",
    },
    message: { no: "Fortell oss om filmen", en: "Tell us about the film" },
    hint: {
      no: "(arrangement, lengde og hvor den skal vises er nok)",
      en: "(the event, the length and where it will be shown are enough)",
    },
    placeholder: {
      no: "F.eks. konferansefilm på ett til to minutter, Oslo, til nettside og SoMe",
      en: "E.g. a one to two minute conference film, Oslo, for the website and social",
    },
  },
  innhold: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(hva innholdet skal brukes til er nok)",
      en: "(what the content is for is enough)",
    },
    placeholder: {
      no: "F.eks. innhold til butikkskjermer og Instagram",
      en: "E.g. content for in-store screens and Instagram",
    },
  },
  mat: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(sted og hva filmen skal brukes til er nok)",
      en: "(the place and what the film is for is enough)",
    },
    placeholder: {
      no: "F.eks. kort promofilm for en restaurant i Oslo, til SoMe",
      en: "E.g. a short promo film for a restaurant in Oslo, for social",
    },
  },
};

export const VIDEO_UI = {
  nav: { no: "Videoproduksjon", en: "Video production" },
  navSub: {
    no: "Eventfilm, merkevarefilm og mat og drikke",
    en: "Event film, brand film and food and drink",
  },
  meta: {
    title: {
      no: "Videoproduksjon for bedrifter og arrangementer | Chen Media",
      en: "Video production for businesses and events | Chen Media",
    },
    description: {
      no: "Videoproduksjon i Oslo: eventfilm, merkevarefilm og promofilm for mat og drikke. Idé, opptak og klipp fra ett og samme team hos Chen Media i Oslo.",
      en: "Event films, brand films and promo films for food and drink. Concept, filming and editing from one team in Oslo.",
    },
  },
  hub: {
    kicker: { no: "Videoproduksjon i Oslo", en: "Video production in Oslo" },
    title: {
      no: "Video som får frem stemningen og budskapet",
      en: "Video that carries the atmosphere and the message",
    },
    lead: {
      no: "Fra konferansefilm og intervjuer til innhold for butikk og sosiale medier. Vi planlegger, filmer og klipper, og leverer filmer klare til bruk i kanalene dere faktisk publiserer i.",
      en: "From conference films and interviews to content for retail and social media. We plan, film and edit, and deliver films ready for the channels you actually publish in.",
    },
    cta: { no: "Få tilbud på video", en: "Get a video quote" },
    categoriesLabel: { no: "Kategorier", en: "Categories" },
    categoriesHeading: {
      no: "Våre tjenester innen videoproduksjon",
      en: "Our video production services",
    },
    categoriesBody: {
      no: "Velg kategorien som passer. Filmer med spiller kan ses på kategorisiden.",
      en: "Pick the category that fits. Films with a player can be watched on the category page.",
    },
    seeMore: { no: "Se mer", en: "See more" },
    comboLabel: { no: "Foto og video samme dag", en: "Photo and video on the same day" },
    comboHeading: {
      no: "Ett produksjonsteam, to leveranser",
      en: "One production team, two deliveries",
    },
    comboBody: {
      no: "Trenger dere også bilder, tar vi foto og video fra samme produksjonsdag. Det gir et bilde- og videobibliotek som henger sammen visuelt, uten at dere må koordinere to separate produksjoner.",
      en: "If you also need photos, we shoot photo and video on the same production day. You get a photo and video library that hangs together visually, without coordinating two separate productions.",
    },
    comboCta: { no: "Be om kombinert tilbud", en: "Ask for a combined quote" },
    comboPhoto: { no: "Se fotografering", en: "See photography" },
  },
  category: {
    breadcrumb: { no: "Videoproduksjon", en: "Video production" },
    deliver: { no: "Dette leverer vi", en: "What we deliver" },
    projects: { no: "Utvalgte filmer", en: "Selected films" },
    more: { no: "Andre kategorier", en: "Other categories" },
    play: { no: "Spill av film", en: "Play film" },
    cta: {
      heading: { no: "Fortell oss om filmen dere trenger", en: "Tell us about the film you need" },
      lead: {
        no: `Ta kontakt for en uforpliktende prat. ${REPLY_PROMISE.no}, med et konkret forslag.`,
        en: `Get in touch for a no-obligation chat. ${REPLY_PROMISE.en}, with a concrete proposal.`,
      },
    },
  },
} as const;
