import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { alternatesFor } from "@/lib/site";
import {
  CONTENT_AREAS,
  CONTENT_BASE_PATH,
  CONTENT_ENQUIRY,
  CONTENT_UI,
  contentAreaBySlug,
  contentAreaPath,
  contentFilm,
  contentHeroSlot,
  contentPhotoCases,
  contentTiles,
} from "@/lib/content";
import { bunnyPlayer, videoPosterSlot } from "@/lib/video";
import { enquiryFormFields } from "@/lib/enquiry-prompt";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import PhotoProject from "@/components/PhotoProject";
import CategoryGrid from "@/components/CategoryGrid";
import ContactCTA from "@/components/ContactCTA";
import VideoEmbed from "@/components/VideoEmbed";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd, videoObjectJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTENT_AREAS.map((area) => ({ omrade: area.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/innholdsproduksjon/[omrade]">): Promise<Metadata> {
  const { locale, omrade } = await params;
  const area = contentAreaBySlug(omrade);
  if (!isLocale(locale) || !area) return {};
  return {
    title: {
      absolute:
        locale === "no"
          ? `${area.title[locale]} | Innholdsproduksjon | Chen Media`
          : `${area.title[locale]} | Content production | Chen Media`,
    },
    description: area.lead[locale],
    alternates: alternatesFor(locale, contentAreaPath(area)),
  };
}

export default async function ContentAreaPage({
  params,
}: PageProps<"/[locale]/innholdsproduksjon/[omrade]">) {
  const { locale, omrade } = await params;
  const area = contentAreaBySlug(omrade);
  if (!isLocale(locale) || !area) notFound();
  const dict = getDictionary(locale);
  const ui = CONTENT_UI.area;
  const photos = contentPhotoCases(area);
  const film = contentFilm(area);
  const others = CONTENT_AREAS.filter((entry) => entry.key !== area.key);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: CONTENT_UI.nav[locale], path: localePath(locale, CONTENT_BASE_PATH) },
          { name: area.title[locale], path: localePath(locale, contentAreaPath(area)) },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: area.title[locale],
          description: area.lead[locale],
          path: localePath(locale, contentAreaPath(area)),
        })}
      />
      {film && videoObjectJsonLd(film, locale) ? (
        <JsonLd data={videoObjectJsonLd(film, locale)} />
      ) : null}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <nav aria-label={locale === "no" ? "Brødsmuler" : "Breadcrumbs"} className="meta-label text-smoke">
          <Link href={localePath(locale, CONTENT_BASE_PATH)} className="hover:text-ink hover:underline">
            {ui.breadcrumb[locale]}
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-ink">{area.title[locale]}</span>
        </nav>

        <div className="mt-10 grid items-start gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <h1 className="display text-4xl [overflow-wrap:anywhere] sm:text-5xl">
              {area.title[locale]}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-smoke sm:text-lg">
              {area.lead[locale]}
            </p>
            <div className="mt-10">
              <SectionLabel>{ui.deliver[locale]}</SectionLabel>
              <ul className="mt-4 space-y-2">
                {area.points[locale].map((point) => (
                  <li key={point} className="flex gap-3 text-base">
                    <span aria-hidden className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-ink" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <PlaceholderImage
            slot={contentHeroSlot(area)}
            locale={locale}
            label={area.title[locale]}
            sizes="(max-width: 768px) 100vw, 45vw"
            priority
            className="aspect-[4/5] w-full rounded-lg"
          />
        </div>
      </section>

      {(photos.length > 0 || film) && (
        <section className="bg-shell">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <SectionLabel number="01">{ui.examples[locale]}</SectionLabel>
            <div className="mt-12 space-y-20">
              {photos.map((project, index) => (
                <PhotoProject
                  key={project.id}
                  project={project}
                  locale={locale}
                  reverse={index % 2 === 1}
                />
              ))}
              {film && (
                <article className="min-w-0">
                  {film.poster && (
                    <VideoEmbed
                      video={bunnyPlayer(film, locale)}
                      title={`${film.client}: ${film.project[locale]}`}
                      playLabel={ui.play[locale]}
                      width={film.frame?.width ?? film.poster.width}
                      height={film.frame?.height ?? film.poster.height}
                    >
                      <PlaceholderImage
                        slot={videoPosterSlot(film)}
                        locale={locale}
                        label={film.poster.alt[locale]}
                        sizes="(max-width: 1152px) 100vw, 1152px"
                        className="h-full w-full"
                      />
                    </VideoEmbed>
                  )}
                  <div className="mt-5 space-y-2">
                    <h2 className="display text-2xl [overflow-wrap:anywhere]">
                      {film.client}
                      <span className="text-smoke"> · {film.project[locale]}</span>
                    </h2>
                    <p className="max-w-xl text-base leading-relaxed text-smoke">
                      {film.context[locale]}
                    </p>
                    {film.credit && (
                      <p className="meta-label text-smoke">{film.credit[locale]}</p>
                    )}
                    {film.clientUrl && (
                      <a
                        href={film.clientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta-label mt-3 inline-flex items-center rounded-full bg-ink px-5 py-2 text-cream"
                      >
                        {locale === "no" ? "Se filmen hos kunden" : "Watch on client's site"}
                      </a>
                    )}
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel number="02">{ui.more[locale]}</SectionLabel>
        <div className="mt-8">
          <CategoryGrid
            tiles={contentTiles(locale, others)}
            locale={locale}
            seeMore={CONTENT_UI.hub.seeMore[locale]}
            compact
          />
        </div>
      </section>

      <ContactCTA
        dict={dict}
        locale={locale}
        heading={CONTENT_ENQUIRY[area.key].heading[locale]}
        lead={CONTENT_UI.formLead[locale]}
        fields={enquiryFormFields(CONTENT_ENQUIRY[area.key], locale)}
      />
    </>
  );
}
