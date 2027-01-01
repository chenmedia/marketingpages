import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { parseVimeo, type VideoProject } from "@/lib/video";

const origin = siteUrl.origin;

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function breadcrumbJsonLd(
  locale: Locale,
  crumbs: { name: string; path: string }[],
) {
  const home = locale === "no" ? "Hjem" : "Home";
  const items = [{ name: home, path: localePath(locale, "/") }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${origin}/#organization` },
    areaServed: [
      { "@type": "City", name: "Oslo" },
      { "@type": "Country", name: "Norway" },
    ],
  };
}

/** Bare filmer som allerede ligger offentlig på siden, med Vimeo-lenke. */
export function videoObjectJsonLd(project: VideoProject, locale: Locale) {
  const video = parseVimeo(project.vimeo);
  if (!project.rightsCleared || !video || !project.poster) return null;
  const embed = new URL(`https://player.vimeo.com/video/${video.id}`);
  if (video.hash) embed.searchParams.set("h", video.hash);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${project.client}: ${project.project[locale]}`,
    description: project.context[locale],
    thumbnailUrl: absoluteUrl(project.poster.src),
    embedUrl: embed.href,
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
