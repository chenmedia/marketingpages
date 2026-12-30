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
    ratio: "4:5",
    fallback: "/portfolio/event/obf-2.webp",
    fallbackAlt: "Foredragsholder på scenen under Oslo Business Forum",
    hasCaption: true,
  },
  {
    slot: "hero-2",
    group: "Forsiden, hero",
    label: "Polaroid 2",
    ratio: "4:3",
    fallback: "/portfolio/event/slottsfjell-1.webp",
    fallbackAlt: "Publikum og lysshow under en festival",
    fallbackFocal: [0.5, 0.45],
    hasCaption: true,
  },
  {
    slot: "hero-3",
    group: "Forsiden, hero",
    label: "Polaroid 3",
    ratio: "4:5",
    fallback: "/portfolio/studio/ellen-aabol-1.webp",
    fallbackAlt: "Portrett ved et vindu",
    hasCaption: true,
  },

  // Forsiden, tjenestekort
  {
    slot: "tjeneste-1",
    group: "Forsiden, tjenester",
    label: "Tjenestekort 1, Fotografering",
    ratio: "3:2",
    fallback: "/portfolio/bil/nio-foma-4.webp",
    fallbackAlt: "Publikum på trappen under en NIO-partnerkveld",
  },
  {
    slot: "tjeneste-2",
    group: "Forsiden, tjenester",
    label: "Tjenestekort 2, Videoproduksjon",
    ratio: "3:2",
    fallback: "/portfolio/video/intervju-opptak.webp",
    fallbackAlt: "Videokamera på stativ under et intervjuopptak",
    fallbackFocal: [0.55, 0.6],
  },
  {
    slot: "tjeneste-3",
    group: "Forsiden, tjenester",
    label: "Tjenestekort 3 (vises ikke, tidligere digital markedsføring)",
    ratio: "3:2",
    // Via Vika, bentoboks ovenfra: matinnhold i reklamestil
    fallback: "/portfolio/hospitality/via-vika-bento.webp",
    fallbackAlt: "Bentoboks med sushi, laks, edamame og soyasaus sett ovenfra",
  },

  // Forsiden, leveranse
  {
    slot: "leveranse-hoved",
    group: "Forsiden, leveranse",
    label: "Hovedbilde",
    ratio: "4:3",
    fallback: "/portfolio/event/obf-1.webp",
    fallbackAlt: "Panelsamtale på scenen under Oslo Business Forum",
  },
  {
    slot: "leveranse-some",
    group: "Forsiden, leveranse",
    label: "Utsnitt til sosiale medier",
    ratio: "9:16",
    fallback: "/portfolio/event/snap-focus-3.webp",
    fallbackAlt: "Foredragsholder på en Snapchat-scene",
  },
  {
    slot: "leveranse-web",
    group: "Forsiden, leveranse",
    label: "Utsnitt til web",
    ratio: "16:9",
    fallback: obfPhoto.redCarpet,
    fallbackAlt: "Gjester ankommer Oslo Business Forum langs den røde løperen",
  },
  {
    slot: "leveranse-trykk",
    group: "Forsiden, leveranse",
    label: "Utsnitt til trykk",
    ratio: "A4 (1:1,41)",
    fallback: obfPhoto.entrance,
    fallbackAlt: "To gjester tar en selfie ved inngangen til Oslo Business Forum",
  },

  // Forsiden, arbeidet vårt
  ...[1, 2, 3, 4].map((n) => ({
    slot: `arbeid-${n}`,
    group: "Forsiden, arbeidet vårt",
    label: `Prosjektkort ${n}`,
    ratio: "4:3",
    fallback: [
      "/portfolio/event/slottsfjell-4.webp",
      "/portfolio/event/slottsfjell-2.webp",
      "/portfolio/sport/obos-3x3-1.webp",
      "/portfolio/studio/nkf-studio-3.webp",
    ][n - 1],
    fallbackAlt: [
      "Festivalgjest med armene i været",
      "Artist på en festivalscene",
      "Kamp i 3x3-basket",
      "Utøvere i studio",
    ][n - 1],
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
    fallbackFocal: [0.48, 0.45],
  },

  // Forsiden, publikum: ett bilde per målgruppe, valgt så bildet viser det tittelen sier
  {
    slot: "publikum-1",
    group: "Forsiden, publikum",
    label: "Målgruppe 1, Konferanser og fagdager",
    ratio: "4:3",
    ...fromImage(imageRef("snap-focus", 4)),
  },
  {
    slot: "publikum-2",
    group: "Forsiden, publikum",
    label: "Målgruppe 2, Bedriftsarrangementer",
    ratio: "4:3",
    ...fromImage(imageRef("nio-foma", 3)),
  },
  {
    slot: "publikum-3",
    group: "Forsiden, publikum",
    label: "Målgruppe 3, Lanseringer og presse",
    ratio: "4:3",
    ...fromImage(imageRef("nio-foma", 1)),
  },
  {
    slot: "publikum-4",
    group: "Forsiden, publikum",
    label: "Målgruppe 4, Festivaler og live",
    ratio: "4:3",
    ...fromImage(imageRef("slottsfjell", 4)),
  },

  // Fotostripen
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    slot: `stripe-${n}`,
    group: "Fotostripen",
    label: `Ramme ${n}`,
    ratio: "liggende",
    fallback: [
      "/portfolio/bil/hongqi-2.webp",
      "/portfolio/studio/nkf-studio-1.webp",
      "/portfolio/karpeworld-karpe-vocalist.jpg",
      "/portfolio/fashion/awan-1.webp",
      "/portfolio/interior/via-vika-2.webp",
      "/portfolio/sport/vpt-1.webp",
      "/portfolio/karpeworld-redbull-shark.jpg",
      "/portfolio/interior/wineandbarrels-1.webp",
    ][n - 1],
    fallbackAlt: [
      "Bil fotografert i et bygatemiljø",
      "Utøvere fotografert i studio",
      "Vokalist på scenen under en konsert",
      "Modeller på en catwalk",
      "Stemning i en mathall",
      "Kamp under en padelturnering",
      "Merkevareaktivering under en konsert",
      "Vinrom fotografert der det står",
    ][n - 1],
  })),

  // Kontaktseksjonen, som ligger på alle fem sider
  {
    slot: "kontakt-bakgrunn",
    group: "Kontaktseksjonen",
    label: "Bakgrunn",
    ratio: "fri",
    fallback: obfPhoto.exhibition,
    fallbackAlt: "",
    decorative: true,
  },
  {
    slot: "kontakt-portrett",
    group: "Kontaktseksjonen",
    label: "Portrett",
    ratio: "fri",
    fallback: obfPhoto.branding,
    fallbackAlt: "Penner med Oslo Business Forum-profilering",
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
