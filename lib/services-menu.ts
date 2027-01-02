import { localePath, type Locale } from "@/lib/i18n";
import { categoryPath, PHOTO_CATEGORIES } from "@/lib/photography";
import { VIDEO_CATEGORIES, videoCategoryPath } from "@/lib/video";

export type MenuItem = {
  href: string;
  emoji: string;
  title: string;
  detail: string;
};

export type MenuColumn = {
  label: string;
  items: MenuItem[];
  moreHref: string;
  moreLabel: string;
};

function photoHref(locale: Locale, key: (typeof PHOTO_CATEGORIES)[number]["key"]) {
  const category = PHOTO_CATEGORIES.find((item) => item.key === key);
  if (!category) throw new Error(`Missing photo category ${key}`);
  return localePath(locale, categoryPath(category));
}

function videoHref(locale: Locale, key: (typeof VIDEO_CATEGORIES)[number]["key"]) {
  const category = VIDEO_CATEGORIES.find((item) => item.key === key);
  if (!category) throw new Error(`Missing video category ${key}`);
  return localePath(locale, videoCategoryPath(category));
}

export function servicesMenu(locale: Locale): MenuColumn[] {
  const event = photoHref(locale, "event");
  if (locale === "en") {
    return [
      {
        label: "Events",
        items: [
          { href: localePath(locale, "/fotografering/konferanse-og-messe"), emoji: "🎤", title: "Conferences", detail: "Congresses · Keynotes · Forums" },
          { href: localePath(locale, "/fotografering/konferanse-og-messe"), emoji: "🏛️", title: "Trade shows and expo", detail: "Stands · Exhibitors · Audiences" },
          { href: localePath(locale, "/fotografering/firmaevent"), emoji: "🥂", title: "Corporate events", detail: "Kick-offs · Launches · Anniversaries" },
          { href: localePath(locale, "/fotografering/musikkfestival"), emoji: "🎪", title: "Festivals", detail: "Slottsfjell · KarpeWorld" },
        ],
        moreHref: event,
        moreLabel: "See all events",
      },
      {
        label: "Photo",
        items: [
          { href: photoHref(locale, "studio"), emoji: "📸", title: "Portrait and studio", detail: "Staff · Leadership · Press photos" },
          { href: photoHref(locale, "fashion"), emoji: "👗", title: "Fashion and online retail", detail: "Collections · Campaigns · Fashion shows" },
          { href: photoHref(locale, "interior"), emoji: "🏢", title: "Interiors and property", detail: "Homes · Commercial buildings · Shops" },
          { href: photoHref(locale, "bil"), emoji: "🚗", title: "Cars", detail: "Showroom · Driving shots · Details" },
          { href: photoHref(locale, "sport"), emoji: "🏀", title: "Sport", detail: "Tournaments · Matches · Training camps" },
        ],
        moreHref: localePath(locale, "/fotografering"),
        moreLabel: "See all photography",
      },
      {
        label: "Film",
        items: [
          { href: videoHref(locale, "event"), emoji: "🎬", title: "Event film", detail: "Highlights · Aftermovie · Short cuts" },
          { href: localePath(locale, "/innholdsproduksjon"), emoji: "🗓️", title: "Content production", detail: "Monthly · Photo and film · At your place" },
          { href: videoHref(locale, "innhold"), emoji: "📱", title: "Brand film", detail: "Campaigns · Interviews · Social media" },
          { href: videoHref(locale, "mat"), emoji: "🍔", title: "Food and drink", detail: "Restaurants · Food halls · Bars" },
        ],
        moreHref: localePath(locale, "/videoproduksjon"),
        moreLabel: "See all video production",
      },
    ];
  }

  return [
    {
      label: "Arrangementer",
      items: [
        { href: localePath(locale, "/fotografering/konferanse-og-messe"), emoji: "🎤", title: "Konferanser", detail: "Kongresser · Keynotes · Forum" },
        { href: localePath(locale, "/fotografering/konferanse-og-messe"), emoji: "🏛️", title: "Messer og expo", detail: "Stands · Utstillere · Publikum" },
        { href: localePath(locale, "/fotografering/firmaevent"), emoji: "🥂", title: "Firmaevents", detail: "Kick-offs · Lanseringer · Jubileer" },
        { href: localePath(locale, "/fotografering/musikkfestival"), emoji: "🎪", title: "Festivaler", detail: "Slottsfjell · KarpeWorld" },
      ],
      moreHref: event,
      moreLabel: "Se alle arrangementer",
    },
    {
      label: "Foto",
      items: [
        { href: photoHref(locale, "studio"), emoji: "📸", title: "Portrett og studio", detail: "Ansatte · Ledelse · Pressebilder" },
        { href: photoHref(locale, "fashion"), emoji: "👗", title: "Mote og netthandel", detail: "Kolleksjoner · Kampanjer · Motevisninger" },
        { href: photoHref(locale, "interior"), emoji: "🏢", title: "Interiør og eiendom", detail: "Bolig · Næringsbygg · Butikk" },
        { href: photoHref(locale, "bil"), emoji: "🚗", title: "Bil", detail: "Showroom · Kjørebilder · Detaljer" },
        { href: photoHref(locale, "sport"), emoji: "🏀", title: "Sport", detail: "Turneringer · Kamper · Treningssamlinger" },
      ],
      moreHref: localePath(locale, "/fotografering"),
      moreLabel: "Se all fotografering",
    },
    {
      label: "Film",
      items: [
        { href: videoHref(locale, "event"), emoji: "🎬", title: "Eventfilm", detail: "Høydepunkter · Aftermovie · Korte klipp" },
        { href: localePath(locale, "/innholdsproduksjon"), emoji: "🗓️", title: "Innholdsproduksjon", detail: "Hver måned · Foto og film · Hos dere" },
        { href: videoHref(locale, "innhold"), emoji: "📱", title: "Merkevarefilm", detail: "Kampanjer · Intervjuer · Sosiale medier" },
        { href: videoHref(locale, "mat"), emoji: "🍔", title: "Mat og drikke", detail: "Restauranter · Mathaller · Barer" },
      ],
      moreHref: localePath(locale, "/videoproduksjon"),
      moreLabel: "Se all videoproduksjon",
    },
  ];
}
