import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { alternatesFor } from "@/lib/site";
import {
  PHOTO_BASE_PATH,
  PHOTO_CATEGORIES,
  PHOTO_ENQUIRY,
  PHOTO_UI,
  categoryBySlug,
  categoryHeroSlot,
  categoryPath,
  photoTiles,
  publicProjectsIn,
} from "@/lib/photography";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import PhotoProject from "@/components/PhotoProject";
import CategoryGrid from "@/components/CategoryGrid";
import ContactCTA from "@/components/ContactCTA";
import { enquiryFormFields } from "@/lib/enquiry-prompt";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, videoObjectJsonLd } from "@/lib/schema";
import { VIDEO_PROJECTS } from "@/lib/video";
import ServiceLanding from "@/components/ServiceLanding";
import {
  EVENT_HUB_LINKS,
  SERVICE_PAGES,
  servicePageBySlug,
  servicePagePath,
} from "@/lib/service-pages";
import { REPLY_PROMISE } from "@/lib/claims";

/*
  Én fotokategori med sine utvalgte prosjekter. Alle seks bygges statisk;
  en ukjent kategori gir 404 i stedet for en tom side.
*/
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = new Set([
    ...PHOTO_CATEGORIES.map((category) => category.slug),
    ...SERVICE_PAGES.map((page) => page.slug),
  ]);
  return [...slugs].map((kategori) => ({ kategori }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/fotografering/[kategori]">): Promise<Metadata> {
  const { locale, kategori } = await params;
  if (!isLocale(locale)) return {};
  const service = servicePageBySlug(kategori);
  if (service) {
    return {
      title: { absolute: service.metaTitle[locale] },
      description: service.metaDescription[locale],
      alternates: alternatesFor(locale, servicePagePath(service)),
    };
  }
  const category = categoryBySlug(kategori);
  if (!category) return {};
  return {
    title: {
      absolute:
        locale === "no"
          ? `${category.title[locale]} i Oslo | Chen Media`
          : `${category.title[locale]} in Oslo | Chen Media`,
    },
    description: category.metaDescription[locale],
    alternates: alternatesFor(locale, categoryPath(category)),
  };
}

export default async function PhotoCategoryPage({
  params,
}: PageProps<"/[locale]/fotografering/[kategori]">) {
  const { locale, kategori } = await params;
  if (!isLocale(locale)) notFound();
  const service = servicePageBySlug(kategori);
  if (service) {
    const dict = getDictionary(locale);
    return (
      <>
        <JsonLd
          data={breadcrumbJsonLd(locale, [
            { name: PHOTO_UI.nav[locale], path: localePath(locale, PHOTO_BASE_PATH) },
            { name: service.h1[locale], path: localePath(locale, servicePagePath(service)) },
          ])}
        />
        <JsonLd
          data={serviceJsonLd({
            name: service.h1[locale],
            description: service.metaDescription[locale],
            path: localePath(locale, servicePagePath(service)),
          })}
        />
        <JsonLd
          data={faqJsonLd(service.faq.map((item) => ({ q: item.q[locale], a: item.a[locale] })))}
        />
        {service.video && (() => {
          const film = VIDEO_PROJECTS.find((project) => project.id === service.video?.filmId);
          const data = film ? videoObjectJsonLd(film, locale) : null;
          return data ? <JsonLd data={data} /> : null;
        })()}
        <ServiceLanding page={service} locale={locale} />
        <ContactCTA
          dict={dict}
          locale={locale}
          heading={service.enquiryHeading[locale]}
          lead={`${REPLY_PROMISE[locale]}.`}
          fields={enquiryFormFields(
            service.slug === "bedriftsportrett" ? PHOTO_ENQUIRY.studio : PHOTO_ENQUIRY.event,
            locale
          )}
        />
      </>
    );
  }
  const category = categoryBySlug(kategori);
  if (!category) notFound();
  const dict = getDictionary(locale);
  const ui = PHOTO_UI.category;
  const projects = publicProjectsIn(category.key);
  const others = PHOTO_CATEGORIES.filter((c) => c.key !== category.key);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: PHOTO_UI.nav[locale], path: localePath(locale, PHOTO_BASE_PATH) },
          { name: category.title[locale], path: localePath(locale, categoryPath(category)) },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: category.title[locale],
          description: category.metaDescription[locale],
          path: localePath(locale, categoryPath(category)),
        })}
      />
      {/* Toppen: tekst og leveransepunkter til venstre, bilde til høyre */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <nav aria-label={locale === "no" ? "Brødsmuler" : "Breadcrumbs"} className="meta-label text-smoke">
          <Link href={localePath(locale, PHOTO_BASE_PATH)} className="hover:text-ink hover:underline">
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
            <div className="mt-10">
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
          <PlaceholderImage
            slot={categoryHeroSlot(category)}
            locale={locale}
            label={category.title[locale]}
            sizes="(max-width: 768px) 100vw, 45vw"
            priority
            className="aspect-[4/5] w-full rounded-lg"
          />
        </div>
      </section>

      {category.key === "event" && (
        <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
          <SectionLabel>{locale === "no" ? "Typer arrangement" : "Types of events"}</SectionLabel>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {EVENT_HUB_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  className="flex items-center justify-between rounded-lg border border-ink/15 px-5 py-4 hover:border-ink"
                >
                  <span className="text-lg">{item.label[locale]}</span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {projects.length > 0 && (
      <section className="bg-shell">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionLabel number="01">{ui.projects[locale]}</SectionLabel>
          <div className="mt-12 space-y-20">
            {projects.map((project, index) => (
              <PhotoProject
                key={project.id}
                project={project}
                locale={locale}
                reverse={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* De andre kategoriene */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel number="02">{ui.more[locale]}</SectionLabel>
        <div className="mt-8">
          <CategoryGrid
            tiles={photoTiles(locale, others)}
            locale={locale}
            seeMore={PHOTO_UI.hub.seeMore[locale]}
            compact
          />
        </div>
      </section>

      <ContactCTA
        dict={dict}
        locale={locale}
        heading={PHOTO_ENQUIRY[category.key].heading[locale]}
        lead={ui.cta.lead[locale]}
        fields={enquiryFormFields(PHOTO_ENQUIRY[category.key], locale)}
      />
    </>
  );
}
