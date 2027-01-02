import type { MetadataRoute } from "next";
import { locales, localePath, type Locale } from "@/lib/i18n";
import { aiPolicyPath, newsPath, privacyPath, siteUrl } from "@/lib/site";
import { SHOW_NEWS } from "@/lib/public-flags";
import {
  PHOTO_BASE_PATH,
  PHOTO_CATEGORIES,
  categoryPath,
} from "@/lib/photography";
import { SERVICE_PAGES, servicePagePath } from "@/lib/service-pages";
import {
  VIDEO_BASE_PATH,
  VIDEO_CATEGORIES,
  publicVideoProjectsIn,
  videoCategoryPath,
} from "@/lib/video";
import {
  CONTENT_AREAS,
  CONTENT_BASE_PATH,
  contentAreaPath,
} from "@/lib/content";

const hreflang: Record<Locale, string> = { no: "nb", en: "en" };

function absolute(path: string): string {
  return new URL(path, siteUrl).href;
}

/** Ett innslag per språk, med hreflang til begge og x-default til norsk. */
function localized(paths: Record<Locale, string>): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[hreflang[locale]] = absolute(paths[locale]);
  languages["x-default"] = absolute(paths.no);

  return locales.map((locale) => ({
    url: absolute(paths[locale]),
    alternates: { languages },
  }));
}

function neutral(path: string): MetadataRoute.Sitemap {
  return localized({
    no: localePath("no", path),
    en: localePath("en", path),
  });
}

/*
  Alle ekte offentlige sider. Admin, innlogging og omdirigeringer er utelatt.
  Digital markedsføring har ingen egen side.
*/
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    PHOTO_BASE_PATH,
    ...PHOTO_CATEGORIES.map((category) => categoryPath(category)),
    ...SERVICE_PAGES.filter(
      (page) => !PHOTO_CATEGORIES.some((category) => category.slug === page.slug)
    ).map((page) => servicePagePath(page)),
    VIDEO_BASE_PATH,
    ...VIDEO_CATEGORIES.filter((category) => publicVideoProjectsIn(category.key).length > 0).map(
      (category) => videoCategoryPath(category)
    ),
    CONTENT_BASE_PATH,
    ...CONTENT_AREAS.map((area) => contentAreaPath(area)),
    "/prosjekter",
  ];

  return [
    ...paths.flatMap((path) => neutral(path)),
    ...localized({ no: privacyPath("no"), en: privacyPath("en") }),
    ...localized({ no: aiPolicyPath("no"), en: aiPolicyPath("en") }),
    ...(SHOW_NEWS ? localized({ no: newsPath("no"), en: newsPath("en") }) : []),
  ];
}
