import { localePath, type Locale } from "@/lib/i18n";
import { imageRef, PHOTO_PROJECTS, type PhotoProject } from "@/lib/photography";
import type { ProjectImage } from "@/lib/photography-images";
import type { EnquiryPrompt } from "@/lib/enquiry-prompt";
import { REPLY_PROMISE } from "@/lib/claims";
import {
  isPublicFilm,
  VIDEO_PROJECTS,
  type VideoProject,
} from "@/lib/video";

/*
  Innholdsproduksjon: månedlig foto og film hos kunden.

  Én kilde for /innholdsproduksjon og /innholdsproduksjon/[omrade].
  Casene hentes med id fra fotografering og videoproduksjon. Bildene og
  filmtekstene ligger fortsatt bare der.
*/

type Text = Record<Locale, string>;

export type ContentAreaKey = "mote" | "mat" | "bil";

export interface ContentArea {
  key: ContentAreaKey;
  /** URL-delen under /innholdsproduksjon. Lik på begge språk. */
  slug: string;
  title: Text;
  teaser: Text;
  lead: Text;
  points: Record<Locale, string[]>;
  /** Foto-caser, i visningsrekkefølge. */
  photoIds: readonly string[];
  /** Film-case, når området har en klarert film. */
  filmId?: string;
  hero: readonly [string, number];
  tile: readonly [string, number];
}

export const CONTENT_BASE_PATH = "/innholdsproduksjon";

export const CONTENT_AREAS: ContentArea[] = [
  {
    key: "mote",
    slug: "mote",
    title: { no: "Mote", en: "Fashion" },
    teaser: {
      no: "Plagg, stoff og detaljer, til nettbutikk og sosiale medier.",
      en: "Garments, fabric and detail, for the online shop and social media.",
    },
    lead: {
      no: "Nye plagg og kolleksjoner trenger bilder og film jevnlig. Vi lager innhold som viser snitt, stoff og detaljer, klart til nettbutikk og sosiale medier.",
      en: "New pieces and collections need photos and film regularly. We create content that shows cut, fabric and detail, ready for your online shop and social media.",
    },
    points: {
      no: ["Bilder av plagg på modell", "Nærbilder av stoff og detaljer", "Korte filmer til sosiale medier"],
      en: ["Photos of garments on models", "Close-ups of fabric and detail", "Short films for social media"],
    },
    photoIds: ["handmadedresses", "shaping-new-tomorrow", "awan"],
    hero: ["handmadedresses", 4],
    tile: ["handmadedresses", 3],
  },
  {
    key: "mat",
    slug: "mat-og-drikke",
    title: { no: "Mat og drikke", en: "Food & drink" },
    teaser: {
      no: "Retter, stemning og folk rundt bordet.",
      en: "Dishes, atmosphere and people around the table.",
    },
    lead: {
      no: "Nye retter, sesonger og folk rundt bordet gir alltid noe å vise frem. Vi lager bilder og korte filmer som gir folk lyst til å komme innom.",
      en: "New dishes, seasons and people around the table always give you something to show. We create photos and short films that make people want to drop by.",
    },
    points: {
      no: ["Retter og detaljer", "Stemning og folk", "Korte filmer til sosiale medier"],
      en: ["Dishes and details", "Atmosphere and people", "Short films for social media"],
    },
    photoIds: ["via-vika"],
    filmId: "via-village",
    hero: ["via-vika", 3],
    tile: ["via-vika", 1],
  },
  {
    key: "bil",
    slug: "bil",
    title: { no: "Bil", en: "Cars" },
    teaser: {
      no: "Biler på lokasjon og i showroom, til nett, sosiale medier og annonser.",
      en: "Cars on location and in the showroom, for web, social media and ads.",
    },
    lead: {
      no: "Vi lager bilder og film av bilene deres på lokasjon og i showroom, tilpasset nettside, sosiale medier og annonser.",
      en: "We create photos and film of your cars on location and in the showroom, tailored to your website, social media and ads.",
    },
    points: {
      no: ["Hele bilen på lokasjon", "Linjer, interiør og detaljer", "Korte filmer til sosiale medier"],
      en: ["The full car on location", "Lines, interior and details", "Short films for social media"],
    },
    photoIds: ["hongqi", "voyah-forde"],
    hero: ["hongqi", 4],
    tile: ["hongqi", 1],
  },
];

export const CONTENT_UI = {
  nav: { no: "Innholdsproduksjon", en: "Content production" },
  meta: {
    title: {
      no: "Innholdsproduksjon i Oslo | Chen Media",
      en: "Content production in Oslo | Chen Media",
    },
    description: {
      no: "Innholdsproduksjon i Oslo: Chen Media kommer til dere hver måned og lager foto og film til kanalene deres, uten å starte helt på nytt hver gang.",
      en: "Content production in Oslo: Chen Media comes to you every month and creates photos and films for your channels, without starting over each time.",
    },
  },
  hub: {
    title: { no: "Innholdsproduksjon", en: "Content production" },
    lead: {
      no: "Vi kommer til dere hver måned og lager foto og film til kanalene deres. Dere får jevnlig nytt innhold uten å starte på nytt hver gang.",
      en: "We come to you every month and create photos and films for your channels. You get new content regularly, without starting from scratch each time.",
    },
    deliver: { no: "Dette får dere", en: "What you get" },
    points: {
      no: [
        "Fast månedlig opptak hos dere",
        "Foto og korte filmer fra samme opptak",
        "Plan for innholdet før hvert opptak",
        "Formater for nettside og sosiale medier",
      ],
      en: [
        "A regular monthly shoot at your place",
        "Photos and short films from the same shoot",
        "A content plan before every shoot",
        "Formats for web and social",
      ],
    },
    cta: { no: "Ta en prat", en: "Let's talk" },
    brandFilmNote: {
      no: "Vil dere bare ha merkevarefilm, se",
      en: "If you only want a brand film, see",
    },
    brandFilmLink: { no: "merkevarefilm", en: "brand film" },
    processLabel: { no: "Slik fungerer det", en: "How it works" },
    steps: [
      {
        title: { no: "Vi planlegger", en: "We plan" },
        body: {
          no: "Vi blir enige om hva dere trenger den måneden, og hvilke kanaler innholdet skal brukes i.",
          en: "We agree on what you need that month and which channels the content is for.",
        },
      },
      {
        title: { no: "Vi kommer til dere", en: "We come to you" },
        body: {
          no: "Vi tar bilder og filmer på samme opptak, hos dere.",
          en: "We take photos and film in the same shoot, at your place.",
        },
      },
      {
        title: { no: "Dere får innholdet", en: "You get the content" },
        body: {
          no: "Bilder og film leveres ferdig redigert til avtalt tid, i formatene dere trenger.",
          en: "Photos and films are delivered edited at the agreed time, in the formats you need.",
        },
      },
    ],
    examples: { no: "Eksempler på innhold", en: "Examples of content" },
    seeMore: { no: "Se mer", en: "See more" },
  },
  area: {
    breadcrumb: { no: "Innholdsproduksjon", en: "Content production" },
    deliver: { no: "Dette får dere", en: "What you get" },
    examples: { no: "Eksempler", en: "Examples" },
    more: { no: "Andre områder", en: "Other areas" },
    play: { no: "Spill av film", en: "Play film" },
  },
  formLead: {
    no: `Ta kontakt for en uforpliktende prat. ${REPLY_PROMISE.no}, med et konkret forslag.`,
    en: `Get in touch for a no-obligation chat. ${REPLY_PROMISE.en}, with a concrete proposal.`,
  },
} as const;

const FORM_HEADING = {
  no: "Vil du ha nytt innhold hver måned?",
  en: "Want new content every month?",
} as const;

export const CONTENT_ENQUIRY: Record<ContentAreaKey | "hub", EnquiryPrompt> = {
  hub: {
    heading: FORM_HEADING,
    message: { no: "Fortell oss om innholdet", en: "Tell us about the content" },
    hint: {
      no: "(hvilke kanaler innholdet skal brukes i er nok)",
      en: "(which channels the content is for is enough)",
    },
    placeholder: {
      no: "F.eks. foto og korte filmer til Instagram og nettsiden",
      en: "E.g. photos and short films for Instagram and the website",
    },
  },
  mote: {
    heading: FORM_HEADING,
    message: { no: "Fortell oss om innholdet", en: "Tell us about the content" },
    hint: {
      no: "(plagg eller kolleksjon er nok)",
      en: "(the garments or the collection are enough)",
    },
    placeholder: {
      no: "F.eks. bilder og korte filmer av en ny kolleksjon",
      en: "E.g. photos and short films of a new collection",
    },
  },
  mat: {
    heading: FORM_HEADING,
    message: { no: "Fortell oss om innholdet", en: "Tell us about the content" },
    hint: {
      no: "(sted og hva dere vil vise er nok)",
      en: "(the place and what you want to show are enough)",
    },
    placeholder: {
      no: "F.eks. bilder og korte filmer fra restauranten",
      en: "E.g. photos and short films from the restaurant",
    },
  },
  bil: {
    heading: FORM_HEADING,
    message: { no: "Fortell oss om innholdet", en: "Tell us about the content" },
    hint: {
      no: "(hvilke biler og hvor de skal vises er nok)",
      en: "(which cars and where they will be shown are enough)",
    },
    placeholder: {
      no: "F.eks. bilder og film av bilene til nettside og sosiale medier",
      en: "E.g. photos and film of the cars for the website and social media",
    },
  },
};

export function contentAreaPath(area: ContentArea): string {
  return `${CONTENT_BASE_PATH}/${area.slug}`;
}

export function contentAreaBySlug(slug: string): ContentArea | undefined {
  return CONTENT_AREAS.find((area) => area.slug === slug);
}

export function contentHeroSlot(area: ContentArea): string {
  return `innhold-${area.key}-topp`;
}

export function contentTileSlot(area: ContentArea): string {
  return `innhold-${area.key}`;
}

export function contentImage(ref: readonly [string, number]): ProjectImage | undefined {
  return imageRef(ref[0], ref[1]);
}

/** Offentlige foto-caser for et område, i den rekkefølgen siden viser dem. */
export function contentPhotoCases(area: ContentArea): PhotoProject[] {
  return area.photoIds.flatMap((id) => {
    const project = PHOTO_PROJECTS.find((entry) => entry.id === id);
    if (!project?.rightsCleared) return [];
    return [project];
  });
}

/** Den klarerte filmen for et område, hvis den kan vises. */
export function contentFilm(area: ContentArea): VideoProject | undefined {
  if (!area.filmId) return undefined;
  const project = VIDEO_PROJECTS.find((entry) => entry.id === area.filmId);
  if (!project || !isPublicFilm(project)) return undefined;
  return project;
}

export function contentTiles(locale: Locale, areas = CONTENT_AREAS) {
  return areas.map((area) => ({
    key: area.key,
    title: area.title[locale],
    teaser: area.teaser[locale],
    href: localePath(locale, contentAreaPath(area)),
    slot: contentTileSlot(area),
  }));
}
