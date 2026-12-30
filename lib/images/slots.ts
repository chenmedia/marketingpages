import { obfPhoto } from "@/lib/images/defaults";
import {
  HUB_IMAGES,
  PHOTO_CATEGORIES,
  PHOTO_PROJECTS,
  categoryHeroImage,
  categoryHeroSlot,
  categorySlot,
  imageRef,
  projectImages,
  projectSlot,
  projectsIn,
} from "@/lib/photography";
import {
  VIDEO_CATEGORIES,
  VIDEO_PROJECTS,
  publicVideoProjectsIn,
  videoCategorySlot,
  videoPosterFallback,
  videoPosterSlot,
} from "@/lib/video";

/*
  Hver bildeflate på nettsiden har et navn. Navnet er kontrakten mellom
  markupen og databasen: kallstedet sier slot="hero-1", og site_images
  bestemmer hvilket bilde som havner der.

  Standardbildet er ikke en plassholder som skal fjernes. Det er sikkerhets-
  nettet: har en slot ingen rad i databasen, eller er databasen utilgjengelig,
  vises standardbildet. Da kan flatene fylles én og én, og nettsiden ser aldri
  tom ut. Samme grep som getAgenda og getSiteStats: aldri kast, fall tilbake.

  «ratio» er kun til admin-oversikten, så Kai ser hvilket format flaten
  faktisk beskjæres til før han velger bilde. Selve beskjæringen gjøres av
  CSS på kallstedet.
*/
export type SlotDef = {
  slot: string;
  /** Gruppe i admin-oversikten */
  group: string;
  /** Hva flaten er, med Kais ord */
  label: string;
  /** Formatet flaten beskjæres til */
  ratio: string;
  /** Vises til flaten får sitt eget bilde */
  fallback: string;
  /** Alt-tekst til fallback-bildet. Byttes med bildet. */
  fallbackAlt: string;
  /** Engelsk alt-tekst når den skiller seg fra den norske. */
  fallbackAltEn?: string;
  /** Kun hero-polaroidene viser bildetekst */
  hasCaption?: boolean;
  /** Rent dekorativ flate: alt="" og aria-hidden */
  decorative?: boolean;
  /** Fokuspunkt [x, y] for standardbildet, til databasen har sitt eget */
  fallbackFocal?: readonly [number, number];
};

/*
  Fotograferingssidene. Hvert prosjektbilde får sin egen slot, med bildet
  fra Dropbox-utvalget som standard. Kategoriflisene og toppbildene låner
  standardbildet fra et prosjekt, men er egne flater, så de kan byttes
  uten at prosjektet endrer seg.
*/
function fromImage(ref: ReturnType<typeof imageRef>) {
  return ref
    ? { fallback: ref.src, fallbackAlt: ref.alt.no, fallbackFocal: ref.focal }
    : { fallback: obfPhoto.exhibition, fallbackAlt: "Oslo Business Forum" };
}

/*
  Plakatene til filmene. Når filmen har sitt eget stillbilde, brukes det.
  Ellers er standardbildet lånt fra et fotooppdrag, og etiketten sier
  «midlertidig» til et stillbilde fra filmen er lastet opp.
*/
const VIDEO_SLOTS: SlotDef[] = [
  ...VIDEO_CATEGORIES.map((category) => {
    const first = publicVideoProjectsIn(category.key).find((project) => project.poster);
    return {
      slot: videoCategorySlot(category),
      group: "Videoproduksjon, kategorier",
      label: category.title.no,
      ratio: "3:2",
      ...fromImage(first ? videoPosterFallback(first) : undefined),
    };
  }),
  ...VIDEO_PROJECTS.map((project) => ({
    slot: videoPosterSlot(project),
    group: "Videoproduksjon, filmplakater",
    label: `${project.client}, ${project.project.no}${project.ownPoster ? "" : " (midlertidig bilde)"}`,
    ratio: "16:9",
    ...fromImage(videoPosterFallback(project)),
  })),
];

const PHOTO_SLOTS: SlotDef[] = [
  {
    slot: "fotografering-hero",
    group: "Fotografering, oversikt",
    label: "Toppbilde",
    ratio: "bred",
    ...fromImage(imageRef(HUB_IMAGES.hero[0], HUB_IMAGES.hero[1])),
  },
  ...HUB_IMAGES.combo.map((ref, i) => ({
    slot: `fotografering-kombi-${i + 1}`,
    group: "Fotografering, oversikt",
    label: `Foto og video, bilde ${i + 1}`,
    ratio: "4:5",
    ...fromImage(imageRef(ref[0], ref[1])),
  })),
  ...PHOTO_CATEGORIES.map((category) => {
    const first = projectsIn(category.key).find((project) => project.rightsCleared);
    return {
      slot: categorySlot(category),
      group: "Fotografering, kategorier",
      label: category.title.no,
      ratio: "3:2",
      ...fromImage(first ? imageRef(first.id, 1) : imageRef("obf", 1)),
    };
  }),
  ...PHOTO_CATEGORIES.map((category) => ({
    slot: categoryHeroSlot(category),
    group: "Fotografering, kategorier",
    label: `${category.title.no}, toppbilde`,
    ratio: "4:5",
    ...fromImage(categoryHeroImage(category.key)),
  })),
  ...PHOTO_PROJECTS.flatMap((project) =>
    projectImages(project).map((image, i) => ({
      slot: projectSlot(project, i + 1),
      group: `Prosjekter, ${PHOTO_CATEGORIES.find((c) => c.key === project.category)?.title.no}`,
      label: `${project.client}, ${project.project.no}${i === 0 ? " (cover)" : `, bilde ${i + 1}`}`,
      ratio: i === 0 ? "3:2" : "fri",
      fallback: image.src,
      fallbackAlt: image.alt.no,
      fallbackFocal: image.focal,
    }))
  ),
];

export const SLOTS: SlotDef[] = [
  // Forsiden, åpningsbilde. Mennesker og rom i samme utsnitt.
  {
    slot: "hero-wide",
    group: "Forsiden, hero",
    label: "Åpningsbilde",
    ratio: "bred",
    fallback: "/portfolio/event/obf-1.webp",
    fallbackAlt: "Panelsamtale på scenen under Oslo Business Forum foran en fullsatt sal",
    fallbackFocal: [0.45, 0.55],
  },
  {
    slot: "hero-1",
    group: "Forsiden, hero",
    label: "Polaroid 1",
    ratio: "3:2",
    fallback: "/portfolio/event/obf-1.webp",
    fallbackAlt: "Panelsamtale på scenen under Oslo Business Forum foran en fullsatt sal i blått lys",
    fallbackAltEn: "Panel discussion on stage at Oslo Business Forum in front of a packed, blue-lit hall",
    fallbackFocal: [0.32, 0.52],
    hasCaption: true,
  },
  {
    slot: "hero-2",
    group: "Forsiden, hero",
    label: "Polaroid 2",
    ratio: "3:2",
    fallback: "/portfolio/event/slottsfjell-1.webp",
    fallbackAlt: "Grønne laserstråler over et tettpakket publikum under en konsert på Slottsfjell",
    fallbackAltEn: "Green laser beams over a packed crowd during a concert at Slottsfjell",
    fallbackFocal: [0.5, 0.42],
    hasCaption: true,
  },
  {
    slot: "hero-3",
    group: "Forsiden, hero",
    label: "Polaroid 3",
    ratio: "3:2",
    fallback: "/portfolio/mfo-styret-2026/mfo-styret-2026-1.webp",
    fallbackAlt: "Gruppebilde av MFOs styre på en terrasse",
    fallbackAltEn: "Group portrait of the MFO board on a terrace",
    fallbackFocal: [0.5, 0.38],
    hasCaption: true,
  },

  // Forsiden, tjenestekort
  {
    slot: "tjeneste-1",
    group: "Forsiden, tjenester",
    label: "Tjenestekort 1, Fotografering",
    ratio: "3:2",
    fallback: "/portfolio/event/snap-focus-1.webp",
    fallbackAlt: "Snapchat-scene med gule lyskastere og statistikk på storskjerm foran fullt publikum på Vulkan Arena",
    fallbackAltEn: "Snapchat stage with yellow light beams and stats on the big screen in front of a full audience at Vulkan Arena",
    fallbackFocal: [0.52, 0.45],
  },
  {
    slot: "tjeneste-2",
    group: "Forsiden, tjenester",
    label: "Tjenestekort 2, Videoproduksjon",
    ratio: "3:2",
    fallback: "/portfolio/video/intervju-opptak.webp",
    fallbackAlt: "Videokamera på stativ foran et intervju med tre personer i et opplyst studio",
    fallbackAltEn: "Video camera on a tripod in front of an interview with three people in a lit studio",
    fallbackFocal: [0.55, 0.55],
  },
  {
    slot: "tjeneste-3",
    group: "Forsiden, tjenester",
    label: "Tjenestekort 3, Digital markedsføring",
    ratio: "3:2",
    fallback: "/portfolio/hospitality/via-vika-bento.webp",
    fallbackAlt: "Bentoboks med sushi, laks, edamame og soyasaus sett ovenfra",
    fallbackAltEn: "Bento box with sushi, salmon, edamame and soy sauce seen from above",
    fallbackFocal: [0.5, 0.5],
  },

  // Forsiden, leveranse
  {
    slot: "leveranse-hoved",
    group: "Forsiden, leveranse",
    label: "Hovedbilde",
    ratio: "4:3",
    fallback: "/portfolio/startuplab-oiw/startuplab-oiw-1.webp",
    fallbackAlt: "Fullsatt sal og balkong under et arrangement i Oslo Innovation Week",
    fallbackAltEn: "A full hall and balcony during an event at Oslo Innovation Week",
    fallbackFocal: [0.5, 0.45],
  },
  {
    slot: "leveranse-some",
    group: "Forsiden, leveranse",
    label: "Utsnitt til sosiale medier",
    ratio: "9:16",
    fallback: "/portfolio/event/snap-focus-3.webp",
    fallbackAlt: "Foredragsholder presenterer en skaperprofil på Snapchat under Snap School",
    fallbackAltEn: "Speaker presenting a creator's Snapchat profile at Snap School",
    fallbackFocal: [0.5, 0.42],
  },
  {
    slot: "leveranse-web",
    group: "Forsiden, leveranse",
    label: "Utsnitt til web",
    ratio: "16:9",
    fallback: "/portfolio/event/obf-2.webp",
    fallbackAlt: "Kvinnelig foredragsholder gestikulerer på hovedscenen med ordet «Leadership» på skjermen bak",
    fallbackAltEn: "Female speaker gesturing on the main stage with the word “Leadership” on the screen behind her",
    fallbackFocal: [0.47, 0.45],
  },
  {
    slot: "leveranse-trykk",
    group: "Forsiden, leveranse",
    label: "Utsnitt til trykk",
    ratio: "A4 (1:1,41)",
    fallback: "/portfolio/obr-laiout/obr-laiout-1.webp",
    fallbackAlt: "Portrett av Wouter fra Laiout på en takterrasse",
    fallbackAltEn: "Portrait of Wouter from Laiout on a roof terrace",
    fallbackFocal: [0.5, 0.38],
  },

  // Forsiden, arbeidet vårt
  ...[1, 2, 3, 4].map((n) => ({
    slot: `arbeid-${n}`,
    group: "Forsiden, arbeidet vårt",
    label: `Prosjektkort ${n}`,
    ratio: "4:5",
    fallback: [
      "/portfolio/snap-session-carls/snap-session-carls-6.webp",
      "/portfolio/video/obos-bo-kompakt.webp",
      "/portfolio/startuplab-oiw/startuplab-oiw-2.webp",
      "/portfolio/event/obf-4.webp",
    ][n - 1],
    fallbackAlt: [
      "Foredragsholder på scenen under Snap Session",
      "Stillbilde fra OBOS-filmen om Bo Kompakt",
      "To foredragsholdere på den røde scenen, sett bakfra mot balkongene",
      "Deltakere med navneskilt i samtale ved en utstillerstand på messeområdet",
    ][n - 1],
    fallbackAltEn: [
      "A speaker on stage at Snap Session",
      "Still from the OBOS film about Bo Kompakt",
      "Two speakers on the red stage, seen from behind toward the balconies",
      "Attendees with name badges chatting at an exhibitor stand in the expo area",
    ][n - 1],
    fallbackFocal: ([
      [0.42, 0.35],
      [0.48, 0.42],
      [0.48, 0.45],
      [0.62, 0.5],
    ] as const)[n - 1],
  })),

  /*
    Forsiden, om oss. Ikke bruk karpeworld-karpe-vocalist.jpg her.
    Det er en artist, ikke Kai. Bildet hører hjemme i KarpeWorld-casen.
  */
  {
    slot: "om-portrett",
    group: "Forsiden, om oss",
    label: "Kai Chen bak kulissene i «Hvem er Chen Media»",
    ratio: "3:4",
    fallback: "/images/team/kai-bak-kulissene-obf.webp",
    fallbackAlt: "Kai Chen bak kulissene på Oslo Business Forum",
    fallbackAltEn: "Kai Chen behind the scenes at Oslo Business Forum",
    fallbackFocal: [0.52, 0.42],
  },

  // Forsiden, publikum: ett bilde per målgruppe, valgt så bildet viser det tittelen sier
  {
    slot: "publikum-1",
    group: "Forsiden, publikum",
    label: "Målgruppe 1, Konferanser og fagdager",
    ratio: "4:3",
    fallback: "/portfolio/snap-session-carls/snap-session-carls-3.webp",
    fallbackAlt: "Foredragsholder på scenen foran publikum under Snap Session",
    fallbackAltEn: "A speaker on stage in front of the audience at Snap Session",
    fallbackFocal: [0.55, 0.4],
  },
  {
    slot: "publikum-2",
    group: "Forsiden, publikum",
    label: "Målgruppe 2, Firmaevents og fester",
    ratio: "4:3",
    fallback: "/portfolio/interior/via-vika-3.webp",
    fallbackAlt: "Venner skåler med cocktails ved et bord under et tre med papirlykter i mathallen",
    fallbackAltEn: "Friends toasting with cocktails at a table beneath a tree hung with paper lanterns in the food hall",
    fallbackFocal: [0.55, 0.42],
  },
  {
    slot: "publikum-3",
    group: "Forsiden, publikum",
    label: "Målgruppe 3, Lanseringer og merkevarer",
    ratio: "4:3",
    fallback: "/portfolio/bil/nio-foma-1.webp",
    fallbackAlt: "Blå NIO EL7 elbil utstilt i lyst showroom i NIO House mens gjester snakker i bakgrunnen",
    fallbackAltEn: "Blue NIO EL7 electric SUV on display in the bright NIO House showroom as guests talk in the background",
    fallbackFocal: [0.4, 0.55],
  },
  {
    slot: "publikum-4",
    group: "Forsiden, publikum",
    label: "Målgruppe 4, Byråer og organisasjoner",
    ratio: "4:3",
    fallback: "/portfolio/osloco-careerd/osloco-careerd-4.webp",
    fallbackAlt: "Mingling under Oslo&Co Career Day",
    fallbackAltEn: "Networking at Oslo&Co Career Day",
    fallbackFocal: [0.5, 0.45],
  },

  // Fotostripen
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    slot: `stripe-${n}`,
    group: "Fotostripen",
    label: `Ramme ${n}`,
    ratio: "liggende",
    fallback: [
      "/portfolio/snap-session-carls/snap-session-carls-4.webp",
      "/portfolio/startuplab-oiw/startuplab-oiw-4.webp",
      "/portfolio/osloco-careerd/osloco-careerd-3.webp",
      "/portfolio/event/obf-3.webp",
      "/portfolio/event/slottsfjell-3.webp",
      "/portfolio/bil/nio-foma-4.webp",
      "/portfolio/interior/via-vika-2.webp",
      "/portfolio/bil/hongqi-1.webp",
    ][n - 1],
    fallbackAlt: [
      "Fullsatt sal sett ovenfra under Snap Session på Carls",
      "Mingling i expo-området under Oslo Innovation Week",
      "Panelsamtale under Oslo&Co Career Day",
      "Tusenvis av deltakere strømmer gjennom konferansehallen sett ovenfra",
      "Stort festivalpublikum foran Slottsfjell-skiltet med grønne trær bak",
      "Publikum sitter på trappen under NIO-logoen og følger med på foredrag",
      "Full mathall med gjester ved lange trebord under hengende planter og lyslenker",
      "Hvit Hongqi EHS7 elbil parkert på brostein foran mørk bygning med trær",
    ][n - 1],
    fallbackAltEn: [
      "A full room seen from above during Snap Session at Carls",
      "Networking in the expo area during Oslo Innovation Week",
      "Panel discussion at Oslo&Co Career Day",
      "Thousands of attendees streaming through the conference concourse, seen from above",
      "Large festival crowd in front of the Slottsfjell sign with green trees behind",
      "Audience seated on the staircase beneath the NIO logo listening to a talk",
      "Packed food hall with guests at long wooden tables under hanging plants and string lights",
      "White Hongqi EHS7 electric SUV parked on cobblestones in front of a dark building with trees",
    ][n - 1],
  })),

  // Kontaktseksjonen, som ligger på alle fem sider
  {
    slot: "kontakt-bakgrunn",
    group: "Kontaktseksjonen",
    label: "Bakgrunn",
    ratio: "fri",
    fallback: "/portfolio/rebus/rebus-1.webp",
    fallbackAlt: "",
    decorative: true,
  },
  {
    slot: "kontakt-portrett",
    group: "Kontaktseksjonen",
    label: "Kai Chen bak kulissene",
    ratio: "fri",
    fallback: "/images/team/kai-bak-kulissene-obf.webp",
    fallbackAlt: "Kai Chen bak kulissene på Oslo Business Forum",
    fallbackAltEn: "Kai Chen behind the scenes at Oslo Business Forum",
    fallbackFocal: [0.52, 0.4],
  },

  /*
    Videoproduksjon. Slot-navnet eventfilm-hero er beholdt fra den gamle
    eventfilmsiden, så et bilde som allerede er lastet opp blir stående.
  */
  {
    slot: "eventfilm-hero",
    group: "Videoproduksjon, oversikt",
    label: "Toppbilde",
    ratio: "bred",
    fallback: "/portfolio/event/obf-2.webp",
    fallbackAlt: "Hovedscenen under Oslo Business Forum",
  },

  ...PHOTO_SLOTS,
  ...VIDEO_SLOTS,
];

export const SLOT_BY_KEY = new Map(SLOTS.map((s) => [s.slot, s]));

/** Rekkefølgen gruppene vises i admin. */
export const SLOT_GROUPS = [...new Set(SLOTS.map((s) => s.group))];
