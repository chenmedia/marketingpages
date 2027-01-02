import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { alternatesFor } from "@/lib/site";
import {
  VIDEO_BASE_PATH,
  VIDEO_CATEGORIES,
  VIDEO_ENQUIRY,
  VIDEO_UI,
  videoCategoryBySlug,
  videoCategoryPath,
  publicVideoProjectsIn,
  videoPosterSlot,
  videoTiles,
  bunnyPlayer,
} from "@/lib/video";
import VideoEmbed from "@/components/VideoEmbed";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import CategoryGrid from "@/components/CategoryGrid";
import ContactCTA from "@/components/ContactCTA";
import { enquiryFormFields } from "@/lib/enquiry-prompt";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd, videoObjectJsonLd } from "@/lib/schema";

/*
  Én videokategori med filmene sine. Alle bygges statisk; en ukjent
  kategori gir 404.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return VIDEO_CATEGORIES.map((category) => ({ kategori: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/videoproduksjon/[kategori]">): Promise<Metadata> {
  const { locale, kategori } = await params;
  const category = videoCategoryBySlug(kategori);
  if (!isLocale(locale) || !category) return {};
  const hasFilm = publicVideoProjectsIn(category.key).length > 0;
  return {
    title: {
      absolute:
        locale === "no"
          ? `${category.title[locale]} i Oslo | Chen Media`
          : `${category.title[locale]} in Oslo | Chen Media`,
    },
    description: category.metaDescription[locale],
    alternates: alternatesFor(locale, videoCategoryPath(category)),
    robots: hasFilm ? undefined : { index: false, follow: true },
  };
}

export default async function VideoCategoryPage({
  params,
}: PageProps<"/[locale]/videoproduksjon/[kategori]">) {
  const { locale, kategori } = await params;
  const category = videoCategoryBySlug(kategori);
  if (!isLocale(locale) || !category) notFound();
  const dict = getDictionary(locale);
  const ui = VIDEO_UI.category;
  const projects = publicVideoProjectsIn(category.key);
  const others = VIDEO_CATEGORIES.filter(
    (entry) => entry.key !== category.key && publicVideoProjectsIn(entry.key).length > 0,
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: VIDEO_UI.nav[locale], path: localePath(locale, VIDEO_BASE_PATH) },
          { name: category.title[locale], path: localePath(locale, videoCategoryPath(category)) },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: category.title[locale],
          description: category.metaDescription[locale],
          path: localePath(locale, videoCategoryPath(category)),
        })}
      />
      {projects.map((project) => {
        const video = videoObjectJsonLd(project, locale);
        return video ? <JsonLd key={project.id} data={video} /> : null;
      })}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <nav aria-label={locale === "no" ? "Brødsmuler" : "Breadcrumbs"} className="meta-label text-smoke">
          <Link href={localePath(locale, VIDEO_BASE_PATH)} className="hover:text-ink hover:underline">
            {ui.breadcrumb[locale]}
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-ink">{category.title[locale]}</span>
        </nav>

        <div className="mt-10 grid items-start gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <h1 className="display text-4xl [overflow-wrap:anywhere] sm:text-5xl">
              {category.title[locale]}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-smoke sm:text-lg">
              {category.lead[locale]}
            </p>
            {category.key === "innhold" && (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-smoke">
                {locale === "no"
                  ? "Vil dere ha foto og film hver måned, se "
                  : "If you want photos and film every month, see "}
                <Link href={localePath(locale, "/innholdsproduksjon")} className="text-ink underline">
                  {locale === "no" ? "innholdsproduksjon" : "content production"}
                </Link>
                .
              </p>
            )}
          </div>
          <div className="min-w-0 md:pt-3">
            <SectionLabel>{ui.deliver[locale]}</SectionLabel>
            <ul className="mt-4 space-y-2">
              {category.points[locale].map((point) => (
                <li key={point} className="flex gap-3 text-base">
                  <span aria-hidden className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-ink" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {projects.length > 0 && (
      <section className="bg-shell">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionLabel number="01">{ui.projects[locale]}</SectionLabel>
          <div className="mt-12 grid gap-y-14">
            {projects.map((project) => {
              return (
                <article key={project.id} className="min-w-0">
                  {project.poster && (
                    <VideoEmbed
                      video={bunnyPlayer(project, locale)}
                      title={`${project.client}: ${project.project[locale]}`}
                      playLabel={ui.play[locale]}
                      width={project.frame?.width ?? project.poster.width}
                      height={project.frame?.height ?? project.poster.height}
                    >
                      <PlaceholderImage
                        slot={videoPosterSlot(project)}
                        locale={locale}
                        label={project.poster.alt[locale]}
                        sizes="(max-width: 1152px) 100vw, 1152px"
                        className="h-full w-full"
                      />
                    </VideoEmbed>
                  )}
                  <div className="mt-5 space-y-2">
                    <h2 className="display text-2xl [overflow-wrap:anywhere]">
                      {project.client}
                      <span className="text-smoke"> · {project.project[locale]}</span>
                    </h2>
                    <p className="max-w-xl text-base leading-relaxed text-smoke">
                      {project.context[locale]}
                    </p>
                    {project.credit && (
                      <p className="meta-label text-smoke">{project.credit[locale]}</p>
                    )}
                    {project.clientUrl && (
                      <a
                        href={project.clientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta-label mt-3 inline-flex items-center rounded-full bg-ink px-5 py-2 text-cream"
                      >
                        {locale === "no" ? "Se filmen hos kunden" : "Watch on client's site"}
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {others.length > 0 && (
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel number="02">{ui.more[locale]}</SectionLabel>
        <div className="mt-8">
          <CategoryGrid
            tiles={videoTiles(locale, others)}
            locale={locale}
            seeMore={VIDEO_UI.hub.seeMore[locale]}
            compact
          />
        </div>
      </section>
      )}

      <ContactCTA
        dict={dict}
        locale={locale}
        heading={VIDEO_ENQUIRY[category.key].heading[locale]}
        lead={ui.cta.lead[locale]}
        fields={enquiryFormFields(VIDEO_ENQUIRY[category.key], locale)}
      />
    </>
  );
}
