import { localePath, type Locale } from "@/lib/i18n";
import { PROJECT_IMAGES, type ProjectImage } from "@/lib/photography-images";
import type { EnquiryPrompt } from "@/lib/enquiry-prompt";
import { REPLY_PROMISE } from "@/lib/claims";

/*
  Fotograferingstjenestene og prosjektene som viser dem frem.

  Én kilde for /fotografering, /fotografering/[kategori] og /prosjekter.
  Tekst på begge språk står side om side her, i stedet for i de fire
  ordbøkene. Da trenger ikke TON-varianten (no.ton.ts) sin egen kopi av
  hvert prosjekt, og et prosjekt legges til ett sted.

  Bildene til hvert prosjekt ligger i public/portfolio/<kategori>/ og er
  beskrevet i lib/photography-images.ts (alt-tekst, fokuspunkt, format).
  Hvert bilde har sin egen slot, så det kan byttes i /admin/bilder.
*/

type Text = Record<Locale, string>;

export type CategoryKey =
  | "studio"
  | "event"
  | "fashion"
  | "interior"
  | "bil"
  | "sport";

export interface PhotoCategory {
  key: CategoryKey;
  /** URL-delen under /fotografering. Lik på begge språk. */
  slug: string;
  title: Text;
  /** Én linje under flisen på oversiktssiden */
  teaser: Text;
  /** Metabeskrivelse, 140–160 tegn. Flisteksten blir den korte teaseren. */
  metaDescription: Text;
  /** Ingress på kategorisiden */
  lead: Text;
  /** Tre korte punkter om hva vi leverer */
  points: Record<Locale, string[]>;
}

export interface PhotoProject {
  id: string;
  category: CategoryKey;
  client: string;
  project: Text;
  context: Text;
  /** Én setning om behovet. Brukes på forsiden når den er satt. */
  need?: Text;
  /** Én setning om leveransen. Brukes på forsiden når den er satt. */
  delivery?: Text;
  credit?: Text;
  /**
   * Om kunden har gitt Chen Media rett til å vise oppdraget i egen
   * markedsføring. false skjuler casen. Ikke slett oppdraget.
   */
  rightsCleared: boolean;
}

export const PHOTO_CATEGORIES: PhotoCategory[] = [
  {
    key: "event",
    slug: "event",
    title: { no: "Eventfotografering", en: "Event photography" },
    teaser: {
      no: "Konferanser, messer, kick-offs og festivaler. Øyeblikkene som forteller hvordan det var.",
      en: "Conferences, trade shows, kick-offs and festivals. The moments that show what it was like.",
    },
    metaDescription: {
      no: "Eventfotografering i Oslo for konferanser, messer, kick-offs og festivaler. Chen Media tar bildene som forteller hvordan arrangementet faktisk var.",
      en: "Event photography in Oslo for conferences, trade shows, kick-offs and festivals. Chen Media photographs the moments that show what it was like.",
    },
    lead: {
      no: "Fra frokostmøter til konferanser og festivaler. Vi jobber etter en bildeliste vi har avtalt på forhånd, beveger oss uten å forstyrre, og leverer til tiden vi har avtalt.",
      en: "From breakfast meetings to conferences and festivals. We work from a shot list agreed in advance, move without getting in the way, and deliver at the time we agreed.",
    },
    points: {
      no: ["Avtalt bildeliste før dagen", "Levering til avtalt tid", "Scene, publikum, partnere og detaljer"],
      en: ["Shot list agreed before the day", "Delivery at the agreed time", "Stage, audience, partners and details"],
    },
  },
  {
    key: "studio",
    slug: "kampanje-og-studio",
    title: {
      no: "Portrett og studio",
      en: "Portrait and studio",
    },
    teaser: {
      no: "Pressebilder, kampanjer og personlig merkevare. Kontrollert lys, tydelig uttrykk.",
      en: "Press images, campaigns and personal branding. Controlled light, a clear look.",
    },
    metaDescription: {
      no: "Portrett og studio i Oslo: pressebilder, kampanjer og personlig merkevare. Chen Media jobber med kontrollert lys og et tydelig fotografisk uttrykk.",
      en: "Portrait and studio photography in Oslo for press images, campaigns and personal branding. Controlled light and a clear look from Chen Media.",
    },
    lead: {
      no: "Når bildet skal bære en kampanje, en lansering eller en person, tar vi kontroll over lyset. Vi planlegger uttrykket sammen med dere, rigger studio der det passer, og leverer en serie som fungerer på nett, i presse og på trykk.",
      en: "When an image has to carry a campaign, a launch or a person, we take control of the light. We plan the look with you, set up a studio where it suits, and deliver a series that works online, in the press and in print.",
    },
    points: {
      no: ["Planlegging av uttrykk og bildeliste", "Mobilt studio eller på lokasjon", "Retusjerte bilder klare til bruk"],
      en: ["Planning the look and shot list", "Mobile studio or on location", "Retouched images, ready to use"],
    },
  },
  {
    key: "fashion",
    slug: "fashion-og-ecommerce",
    title: { no: "Mote og netthandel", en: "Fashion and online retail" },
    teaser: {
      no: "Lookbook, kampanje, runway og produktbilder for nettbutikk.",
      en: "Lookbooks, campaigns, runway and product images for online stores.",
    },
    metaDescription: {
      no: "Mote og netthandel i Oslo: lookbook, kampanje, runway og produktbilder for nettbutikk. Chen Media fotograferer klær for mote, kampanjer og merkevarer.",
      en: "Fashion and online retail photography in Oslo: lookbooks, campaigns, runway and product images for online stores, photographed by Chen Media.",
    },
    lead: {
      no: "Klær skal se ut som de kjennes. Vi fotograferer kolleksjoner, kampanjer og visninger med blikk for snitt, stoff og bevegelse, og leverer bilder som passer både sosiale medier og nettbutikken.",
      en: "Clothes should look the way they feel. We photograph collections, campaigns and shows with an eye for cut, fabric and movement, and deliver images that suit both social media and the online store.",
    },
    points: {
      no: ["Lookbook og kampanje", "Runway og visninger", "Formater for nettbutikk og SoMe"],
      en: ["Lookbook and campaign", "Runway and shows", "Formats for online store and social"],
    },
  },
  {
    key: "interior",
    slug: "interior-og-eiendom",
    title: { no: "Interiør og eiendom", en: "Interiors & real estate" },
    teaser: {
      no: "Rom, materialer og atmosfære. For hotell, restaurant, eiendom og interiør.",
      en: "Space, materials and atmosphere. For hotels, restaurants, property and interiors.",
    },
    metaDescription: {
      no: "Interiør og eiendom i Oslo: rom, materialer og atmosfære for hotell, restaurant, eiendom og interiør. Foto fra Chen Media til nett og prospekt.",
      en: "Interior and real estate photography in Oslo: space, materials and atmosphere for hotels, restaurants, property and interiors, by Chen Media.",
    },
    lead: {
      no: "Et rom skal se like godt ut på bildet som når du står i det. Vi jobber med rette linjer, naturlig lys og detaljene som gir stedet karakter, for hotell, restauranter, eiendom og interiørleverandører.",
      en: "A room should look as good in the picture as it does in person. We work with straight lines, natural light and the details that give a place its character, for hotels, restaurants, property and interior suppliers.",
    },
    points: {
      no: ["Rette linjer og riktige farger", "Oversikt og detaljer", "Til nettside, prospekt og SoMe"],
      en: ["Straight lines, true colours", "Overview and details", "For website, brochure and social"],
    },
  },
  {
    key: "bil",
    slug: "bil",
    title: { no: "Bilfotografering", en: "Automotive photography" },
    teaser: {
      no: "Bilen i miljø, i detalj og i bruk. For importører, forhandlere og lanseringer.",
      en: "The car in context, in detail and in use. For importers, dealers and launches.",
    },
    metaDescription: {
      no: "Bilfotografering i Oslo: bilen i miljø, i detalj og i bruk. Chen Media fotograferer for importører, forhandlere og lanseringer av nye biler.",
      en: "Automotive photography in Oslo: the car in context, in detail and in use. Chen Media photographs cars for importers, dealers and car launches.",
    },
    lead: {
      no: "Bilbilder handler om linjer, refleksjoner og stemning. Vi fotograferer biler på lokasjon og på lanseringer, med bilder som viser både design og hvordan bilen passer inn i livet til kjøperen.",
      en: "Car photography is about lines, reflections and mood. We photograph cars on location and at launches, with images that show both the design and how the car fits into the buyer's life.",
    },
    points: {
      no: ["Lokasjon og miljøbilder", "Detaljer og interiør", "Innhold til SoMe og annonser"],
      en: ["Location and lifestyle shots", "Details and interior", "Content for social and ads"],
    },
  },
  {
    key: "sport",
    slug: "sport",
    title: { no: "Sportsfotografering", en: "Sports photography" },
    teaser: {
      no: "Kamp, trening og utøvere. Fart og intensitet, fanget i riktig øyeblikk.",
      en: "Games, training and athletes. Speed and intensity, caught at the right moment.",
    },
    metaDescription: {
      no: "Sportsfotografering i Oslo: kamp, trening og utøvere. Chen Media fanger fart og intensitet i riktig øyeblikk for forbund, ligaer og merkevarer.",
      en: "Sports photography in Oslo: games, training and athletes. Chen Media catches speed and intensity at the right moment for federations and brands.",
    },
    lead: {
      no: "Sport skjer fort, og det beste bildet varer et brøkdels sekund. Vi fotograferer kamper, treninger og utøvere for forbund, ligaer og merkevarer, og leverer bilder som får frem intensiteten.",
      en: "Sport happens fast, and the best image lasts a fraction of a second. We photograph games, training and athletes for federations, leagues and brands, and deliver images that bring out the intensity.",
    },
    points: {
      no: ["Kamp og turnering", "Trening og utøverportretter", "Formater for presse og SoMe"],
      en: ["Games and tournaments", "Training and athlete portraits", "Formats for press and social"],
    },
  },
];

export const PHOTO_PROJECTS: PhotoProject[] = [
  // Kampanje og studio
  {
    id: "nkf-studio",
    rightsCleared: true,
    category: "studio",
    client: "Norges Kampsportforbund",
    project: { no: "Pressebilder i studio", en: "Studio press images" },
    context: {
      no: "Pressebilder av utøvere fra flere kampsporter, med spark, kast og rød stoffbakgrunn i studio.",
      en: "Press images of athletes from several martial arts, with kicks, throws and a red fabric backdrop in the studio.",
    },
  },
  {
    id: "ellen-aabol",
    rightsCleared: true,
    category: "studio",
    client: "Ellen Aabol",
    project: { no: "Personlig merkevare", en: "Personal branding" },
    context: {
      no: "En bildeserie til nettside og sosiale medier, laget for å bygge en personlig merkevare.",
      en: "A series of images for website and social media, made to build a personal brand.",
    },
  },
  {
    id: "obr-laiout",
    rightsCleared: true,
    category: "studio",
    client: "Oslo Business Region",
    project: { no: "Founders Highlight, Laiout", en: "Founders Highlight, Laiout" },
    context: {
      no: "Portretter av Wouter fra Laiout i miljø, til artikler og kampanje i sosiale medier.",
      en: "Portraits of Wouter from Laiout on location, for articles and a social media campaign.",
    },
  },
  {
    id: "mfo-styret-2026",
    rightsCleared: true,
    category: "studio",
    client: "MFO",
    project: { no: "Styrebilder 2026/27", en: "Board photography 2026/27" },
    context: {
      no: "Gruppebilder av styret, supplert med enkeltportretter av ledelsen og styremedlemmene.",
      en: "Group photographs of the board, supplemented with individual portraits of the leadership and board members.",
    },
    need: {
      no: "MFO trengte gruppebilder av styret, supplert med enkeltportretter av ledelsen og styremedlemmene.",
      en: "MFO needed group photographs of the board, supplemented with individual portraits of the leadership and board members.",
    },
    delivery: {
      no: "Vi fotograferte styret samlet, og laget enkeltportretter av ledelsen og styremedlemmene.",
      en: "We photographed the board together, and made individual portraits of the leadership and board members.",
    },
  },
  // Event
  {
    id: "obf",
    rightsCleared: true,
    category: "event",
    client: "Oslo Business Forum",
    project: { no: "Konferanse og expo", en: "Conference and expo" },
    context: {
      no: "Fotografi fra konferansen: scene, sal, utstillere og partnere.",
      en: "Photography from the conference: stage, hall, exhibitors and partners.",
    },
    need: {
      no: "Oslo Business Forum trengte bilder fra konferansen, med scene, sal, utstillere og partnere.",
      en: "Oslo Business Forum needed images from the conference, with the stage, hall, exhibitors and partners.",
    },
    delivery: {
      no: "Vi fotograferte scene, sal, utstillere og partnere under konferansen.",
      en: "We photographed the stage, hall, exhibitors and partners during the conference.",
    },
  },
  {
    id: "snap-session-carls",
    rightsCleared: true,
    category: "event",
    client: "Snapchat",
    project: { no: "Snap Session Oslo @ Carls", en: "Snap Session Oslo @ Carls" },
    context: {
      no: "Snap Session på Carls i Oslo, med sceneinnslag, publikum og mingling.",
      en: "Snap Session at Carls in Oslo, with stage moments, the audience and networking.",
    },
    need: {
      no: "Snapchat samlet kunder og bransjepartnere til Snap Session på Carls i Oslo.",
      en: "Snapchat gathered clients and industry partners for Snap Session at Carls in Oslo.",
    },
    delivery: {
      no: "Vi fotograferte sceneinnslag, publikum og mingling gjennom dagen til bruk i egen kommunikasjon og sosiale medier.",
      en: "We photographed stage moments, the audience and networking through the day, for their own communication and social media.",
    },
  },
  {
    id: "startuplab-oiw",
    rightsCleared: true,
    category: "event",
    client: "Startuplab",
    project: { no: "Oslo Innovation Week 2026", en: "Oslo Innovation Week 2026" },
    context: {
      no: "Bilder fra arrangementer under Oslo Innovation Week, blant annet Startuplab Summit.",
      en: "Images from events during Oslo Innovation Week, including Startuplab Summit.",
    },
    need: {
      no: "Startuplab trengte bilder fra arrangementer under Oslo Innovation Week som teamet kunne bruke videre.",
      en: "Startuplab needed images from events during Oslo Innovation Week that the team could use afterwards.",
    },
    delivery: {
      no: "Vi fotograferte blant annet Startuplab Summit under Oslo Innovation Week.",
      en: "We photographed Startuplab Summit, among other events, during Oslo Innovation Week.",
    },
  },
  {
    id: "osloco-careerd",
    rightsCleared: true,
    category: "event",
    client: "Oslo&Co",
    project: { no: "Career Day", en: "Career Day" },
    context: {
      no: "Foto og film fra Career Day for Internationals in Oslo.",
      en: "Photography and film from Career Day for Internationals in Oslo.",
    },
    need: {
      no: "Oslo&Co trengte foto og film fra Career Day for Internationals in Oslo.",
      en: "Oslo&Co needed photography and film from Career Day for Internationals in Oslo.",
    },
    delivery: {
      no: "Vi fotograferte arrangementet og leverte film, blant annet ti korte klipp med engelske undertekster.",
      en: "We photographed the event and delivered film, including ten short clips with English subtitles.",
    },
    credit: {
      no: "Produksjon: Chen Media. Film: Tim Werner og Michelle Collings.",
      en: "Production: Chen Media. Film: Tim Werner and Michelle Collings.",
    },
  },
  {
    id: "snap-focus",
    rightsCleared: true,
    category: "event",
    client: "Snapchat",
    project: { no: "Snap Focus", en: "Snap Focus" },
    context: {
      no: "Konferanse fotografert fra scenen, workshopene og salen.",
      en: "A conference photographed from the stage, the workshops and the room.",
    },
  },
  {
    id: "slottsfjell",
    rightsCleared: true,
    category: "event",
    client: "Slottsfjell",
    project: { no: "Festival", en: "Festival" },
    context: {
      no: "Konserter, publikum og festivalstemning.",
      en: "Concerts, crowds and festival atmosphere.",
    },
  },
  {
    id: "karpeworld",
    rightsCleared: true,
    category: "event",
    client: "KarpeWorld",
    project: { no: "Konsert", en: "Concert" },
    context: {
      no: "Konsert fotografert fra scenen og salen.",
      en: "A concert photographed from the stage and the crowd.",
    },
  },
  // Fashion og eCommerce
  {
    id: "handmadedresses",
    rightsCleared: true,
    category: "fashion",
    client: "Handmade Dresses Oslo",
    project: { no: "Kolleksjon", en: "Collection" },
    context: {
      no: "Selskapskjoler og kolleksjon fotografert i blonder, tyll, perler og sateng.",
      en: "Evening dresses and a collection photographed in lace, tulle, pearls and satin.",
    },
  },
  {
    id: "awan",
    rightsCleared: true,
    category: "fashion",
    client: "AWAN",
    project: { no: "Runway-visning", en: "Runway show" },
    context: {
      no: "Modeller og antrekk fra visningen, fotografert i en rå industrihall.",
      en: "Models and outfits from the show, photographed in a raw industrial hall.",
    },
  },
  {
    id: "shaping-new-tomorrow",
    rightsCleared: true,
    category: "fashion",
    client: "Shaping New Tomorrow",
    project: { no: "Kampanje", en: "Campaign" },
    context: {
      no: "Kampanjebilder med fokus på passform og hverdagsbruk.",
      en: "Campaign images focused on fit and everyday wear.",
    },
  },
  // Interiør og eiendom
  {
    id: "rebus",
    rightsCleared: true,
    category: "interior",
    client: "REBUS Handelseiendom",
    project: { no: "Eksteriør", en: "Exteriors" },
    context: {
      no: "Eksteriør av to eiendommer, på Bjølsen og Sørenga, levert til nettside og presentasjoner.",
      en: "Exteriors of two properties, at Bjølsen and Sørenga, delivered for the website and presentations.",
    },
  },
  {
    id: "obos-storoykilen-2",
    rightsCleared: true,
    category: "interior",
    client: "OBOS Fornebu",
    project: { no: "Storøykilen 2", en: "Storøykilen 2" },
    context: {
      no: "Eksteriør av bygg, innganger og uteområder i boligprosjektet Storøykilen 2.",
      en: "Exteriors of buildings, entrances and outdoor areas at the Storøykilen 2 housing project.",
    },
  },
  {
    id: "wineandbarrels",
    rightsCleared: true,
    category: "interior",
    client: "Wine and Barrels",
    project: { no: "Vinvegger og vinrom", en: "Wine walls and wine rooms" },
    context: {
      no: "Vinvegger og vinrom fotografert der de står.",
      en: "Wine walls and wine rooms photographed where they stand.",
    },
  },
  {
    id: "via-vika",
    rightsCleared: true,
    category: "interior",
    client: "Via Village",
    project: { no: "Mathall og bar", en: "Food hall and bar" },
    context: {
      no: "Baren, de lange bordene under lysslyngene og stemningen når mathallen er full.",
      en: "The bar, the long tables under the string lights and the buzz when the food hall is full.",
    },
  },
  // Bil
  {
    id: "hongqi",
    rightsCleared: true,
    category: "bil",
    client: "MGI / Hongqi",
    project: { no: "Innhold til sosiale medier", en: "Social media content" },
    context: {
      no: "Bil fotografert på lokasjon, med helhet, linjer og detaljer.",
      en: "A car photographed on location, with the full car, its lines and details.",
    },
  },
  {
    id: "nio-foma",
    rightsCleared: true,
    category: "bil",
    client: "NIO × FOMA",
    project: { no: "Partnerkveld", en: "Partner evening" },
    context: {
      no: "Biler og gjester under en partnerkveld.",
      en: "Cars and guests at a partner evening.",
    },
  },
  {
    id: "voyah-forde",
    rightsCleared: true,
    category: "bil",
    client: "Voyah",
    project: { no: "FREE på tur til Førde", en: "FREE on the trip to Førde" },
    context: {
      no: "Stillbilder fra et demobil- og innholdssamarbeid med Electric Way, fotografert på turen til Førde.",
      en: "Still images from a demo-car and content collaboration with Electric Way, photographed on the trip to Førde.",
    },
  },
  // Sport
  {
    id: "obos-3x3",
    rightsCleared: true,
    category: "sport",
    client: "OBOS",
    project: { no: "Summer League Finals 3x3", en: "Summer League Finals 3x3" },
    context: {
      no: "Finalene i 3x3-basket, med drives mot kurven, returer og jubel på banen.",
      en: "The 3x3 basketball finals, with drives to the basket, rebounds and celebrations on court.",
    },
  },
  {
    id: "nkf-talent",
    rightsCleared: true,
    category: "sport",
    client: "Norges Kampsportforbund",
    project: { no: "Talentsamlinger", en: "Talent camps" },
    context: {
      no: "Sparring, drill og trenere på forbundets talentsamlinger.",
      en: "Sparring, drills and coaches at the federation's talent camps.",
    },
  },
  {
    id: "vpt",
    rightsCleared: true,
    category: "sport",
    client: "VPT",
    project: { no: "Padelturnering", en: "Padel tournament" },
    context: {
      no: "Kamper, jubel og lagbilde fra en innendørs padelturnering.",
      en: "Matches, celebrations and a group photo from an indoor padel tournament.",
    },
  },
];

/* ---------- Oppslag ---------- */

export const PHOTO_BASE_PATH = "/fotografering";

export function categoryPath(category: PhotoCategory): string {
  return `${PHOTO_BASE_PATH}/${category.slug}`;
}

export function categoryBySlug(slug: string): PhotoCategory | undefined {
  return PHOTO_CATEGORIES.find((c) => c.slug === slug);
}

export function categoryByKey(key: CategoryKey): PhotoCategory {
  const category = PHOTO_CATEGORIES.find((c) => c.key === key);
  if (!category) throw new Error(`Ukjent fotokategori: ${key}`);
  return category;
}

export function projectsIn(key: CategoryKey): PhotoProject[] {
  return PHOTO_PROJECTS.filter((p) => p.category === key);
}

/**
  Forsidens utvalgte caser, i denne rekkefølgen. Bildenummeret er det
  konkrete utsnittet, ikke nødvendigvis coveret.
*/
export const FEATURED_CASES = [
  { id: "obf", image: 3 },
  { id: "snap-session-carls", image: 6 },
  { id: "startuplab-oiw", image: 2 },
] as const;

export function featuredCases(): { project: PhotoProject; image: number }[] {
  return FEATURED_CASES.flatMap((item) => {
    const project = PHOTO_PROJECTS.find((entry) => entry.id === item.id);
    if (!project?.rightsCleared) return [];
    return [{ project, image: item.image }];
  });
}

/** Casene som kan vises offentlig. Andre blir i listen, med rightsCleared: false. */
export function publicProjectsIn(key: CategoryKey): PhotoProject[] {
  return projectsIn(key).filter((project) => project.rightsCleared);
}

/** Bildene til et prosjekt, med første bilde som cover. */
export function projectImages(project: PhotoProject): ProjectImage[] {
  return PROJECT_IMAGES[project.id] ?? [];
}

/** Slot-navnet til bilde nummer n (1 = cover) i et prosjekt. */
export function projectSlot(project: PhotoProject, n: number): string {
  return `foto-${project.id}-${n}`;
}

/** Ett bestemt bilde i et prosjekt. n = 1 er cover. */
export function imageRef(projectId: string, n: number): ProjectImage | undefined {
  return PROJECT_IMAGES[projectId]?.[n - 1];
}

/*
  Hvilke prosjektbilder oversiktssiden låner som standard. Byttes i
  /admin/bilder uten kodeendring.
*/
export const HUB_IMAGES = {
  hero: ["obf", 3],
  combo: [
    ["nio-foma", 4],
    ["snap-focus", 3],
  ],
} as const satisfies {
  hero: readonly [string, number];
  combo: readonly (readonly [string, number])[];
};

/** Flisen på oversiktssiden. */
export function categorySlot(category: PhotoCategory): string {
  return `foto-kategori-${category.key}`;
}

/** Det høye toppbildet på kategorisiden. */
export function categoryHeroSlot(category: PhotoCategory): string {
  return `foto-kategori-${category.key}-topp`;
}

/*
  Standardbildet til toppen av kategorisiden. Første stående bilde som ikke
  er et cover, så toppen ikke viser det samme bildet som første prosjekt
  rett under. Finnes ikke det, tas første stående bilde, ellers bilde to.
*/
export function categoryHeroImage(key: CategoryKey): ProjectImage | undefined {
  const cleared = publicProjectsIn(key);
  const all = (cleared.length > 0 ? cleared : []).flatMap((p) =>
    projectImages(p).map((image, i) => ({ image, isCover: i === 0 }))
  );
  if (all.length === 0) return imageRef("obf", 1);
  const portrait = (x: { image: ProjectImage }) => x.image.height > x.image.width;
  return (
    all.find((x) => portrait(x) && !x.isCover) ??
    all.find(portrait) ??
    all.find((x) => !x.isCover) ??
    all[0]
  )?.image;
}

/** Kategoriene som fliser, klare for CategoryGrid. */
export function photoTiles(locale: Locale, categories = PHOTO_CATEGORIES) {
  return categories.map((c) => ({
    key: c.key,
    title: c.title[locale],
    teaser: c.teaser[locale],
    href: localePath(locale, categoryPath(c)),
    slot: categorySlot(c),
  }));
}

/*
  Skjemateksten på hver fotoside. Forsiden beholder «arrangementet», fordi
  den siden handler om event. Her skal feltet følge tjenesten.
*/
export const PHOTO_ENQUIRY: Record<CategoryKey | "hub", EnquiryPrompt> = {
  hub: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(hva dere trenger bilder til er nok)",
      en: "(what you need the images for is enough)",
    },
    placeholder: {
      no: "F.eks. kampanjebilder eller bilder fra et arrangement i Oslo",
      en: "E.g. campaign images, or photos from an event in Oslo",
    },
  },
  studio: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(hva bildene skal brukes til er nok)",
      en: "(what the images are for is enough)",
    },
    placeholder: {
      no: "F.eks. portrettserie til nettside og presse, en halv dag i Oslo",
      en: "E.g. a portrait series for the website and press, half a day in Oslo",
    },
  },
  event: {
    heading: {
      no: "Fortell oss om arrangementet",
      en: "Tell us about the event",
    },
    message: { no: "Fortell oss om arrangementet", en: "Tell us about the event" },
    hint: {
      no: "(dato, sted og tidspunkt er nok)",
      en: "(date, venue and times are enough)",
    },
    placeholder: {
      no: "F.eks. årskonferanse 12. mars 2027, Oslo, kl. 09 til 17",
      en: "E.g. annual conference on 12 March 2027, Oslo, 9am to 5pm",
    },
  },
  fashion: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(kolleksjon, format og tidsrom er nok)",
      en: "(collection, format and timing are enough)",
    },
    placeholder: {
      no: "F.eks. lookbook for vårkolleksjonen, studio i Oslo",
      en: "E.g. a lookbook for the spring collection, studio in Oslo",
    },
  },
  interior: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(sted og hva bildene skal brukes til er nok)",
      en: "(the place and what the images are for is enough)",
    },
    placeholder: {
      no: "F.eks. interiørbilder av et hotell i Oslo, til nettside og prospekt",
      en: "E.g. interior photos of a hotel in Oslo, for the website and a brochure",
    },
  },
  bil: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: {
      no: "(modell, sted og hva bildene skal brukes til er nok)",
      en: "(model, location and what the images are for is enough)",
    },
    placeholder: {
      no: "F.eks. lanseringsbilder av en ny modell i Oslo, til SoMe og annonser",
      en: "E.g. launch photos of a new model in Oslo, for social and ads",
    },
  },
  sport: {
    heading: {
      no: "Fortell oss om prosjektet deres",
      en: "Tell us about your project",
    },
    message: { no: "Fortell oss om prosjektet", en: "Tell us about the project" },
    hint: { no: "(idrett, sted og dato er nok)", en: "(the sport, place and date are enough)" },
    placeholder: {
      no: "F.eks. bilder fra en turnering i Oslo, 12. mars",
      en: "E.g. photos from a tournament in Oslo on 12 March",
    },
  },
};

/** Overskrifter og knapper som går igjen på fotosidene. */
export const PHOTO_UI = {
  nav: { no: "Fotografering", en: "Photography" },
  navSub: {
    no: "Portrett og studio, event, mote, interiør, bil og sport",
    en: "Portrait and studio, events, fashion, interiors, cars and sport",
  },
  hubMeta: {
    title: {
      no: "Fotografering for bedrifter og arrangementer | Chen Media",
      en: "Photography for businesses and events | Chen Media",
    },
    description: {
      no: "Eventfoto, portrett og studio, mote og netthandel, interiør, bil og sport. Fotograf i Oslo for bedrifter og arrangementer.",
      en: "Event photography, portrait and studio, fashion and online retail, interiors, cars and sport. Photographer in Oslo for businesses and events.",
    },
  },
  hub: {
    kicker: { no: "Fotograf i Oslo", en: "Photographer in Oslo" },
    title: {
      no: "Fotografering for merkevarer og bedrifter",
      en: "Photography for brands and companies",
    },
    lead: {
      no: "Enten dere trenger kampanjebilder, bilder fra et arrangement eller en ny bildebank til nettsiden, planlegger vi, fotograferer og leverer ferdig redigerte bilder klare til bruk.",
      en: "Whether you need campaign images, photos from an event or a new image bank for your website, we plan, shoot and deliver fully edited images, ready to use.",
    },
    cta: { no: "Få tilbud på foto", en: "Get a photo quote" },
    categoriesLabel: { no: "Kategorier", en: "Categories" },
    categoriesHeading: {
      no: "Våre tjenester innen fotografering",
      en: "Our photography services",
    },
    categoriesBody: {
      no: "Hvert oppdrag planlegges etter hva dere skal bruke bildene til, enten det er en halv dag med portretter eller en kampanje over flere dager. Velg kategorien som passer, og se eksempler fra oppdrag vi har gjort.",
      en: "Every job is planned around what you will use the images for, whether that is half a day of portraits or a campaign over several days. Pick the category that fits and see examples from jobs we have done.",
    },
    seeMore: { no: "Se mer", en: "See more" },
    comboLabel: { no: "Foto og video samme dag", en: "Photo and video on the same day" },
    comboHeading: {
      no: "Ett produksjonsteam, to leveranser",
      en: "One production team, two deliveries",
    },
    comboBody: {
      no: "Trenger dere både bilder og film, leverer vi begge fra samme produksjonsdag. Det gir et bilde- og videobibliotek som henger sammen visuelt, uten at dere må koordinere to separate produksjoner.",
      en: "If you need both photos and film, we deliver both from the same production day. You get a photo and video library that hangs together visually, without coordinating two separate productions.",
    },
    comboCta: { no: "Be om kombinert tilbud", en: "Ask for a combined quote" },
    comboFilm: { no: "Se videoproduksjon", en: "See video production" },
  },
  category: {
    breadcrumb: { no: "Fotografering", en: "Photography" },
    deliver: { no: "Dette leverer vi", en: "What we deliver" },
    projects: { no: "Utvalgte prosjekter", en: "Selected projects" },
    more: { no: "Andre kategorier", en: "Other categories" },
    cta: {
      heading: {
        no: "Fortell oss om prosjektet deres",
        en: "Tell us about your project",
      },
      lead: {
        no: `Ta kontakt for en uforpliktende prat. ${REPLY_PROMISE.no}, med et konkret forslag.`,
        en: `Get in touch for a no-obligation chat. ${REPLY_PROMISE.en}, with a concrete proposal.`,
      },
    },
  },
} as const;
