import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localeBase } from "@/lib/i18n";
import { alternatesFor } from "@/lib/site";
import {
  CONTENT_BASE_PATH,
  CONTENT_ENQUIRY,
  CONTENT_UI,
  contentTiles,
} from "@/lib/content";
import { VIDEO_CATEGORIES, videoCategoryPath } from "@/lib/video";
import { enquiryFormFields } from "@/lib/enquiry-prompt";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import CategoryGrid from "@/components/CategoryGrid";
import ContactCTA from "@/components/ContactCTA";
import CtaButton from "@/components/CtaButton";
import JsonLd from "@/components/JsonLd";
import { localePath } from "@/lib/i18n";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/schema";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/innholdsproduksjon">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: { absolute: CONTENT_UI.meta.title[locale] },
    description: CONTENT_UI.meta.description[locale],
    alternates: alternatesFor(locale, CONTENT_BASE_PATH),
  };
}

export default async function ContentProductionPage({
  params,
}: PageProps<"/[locale]/innholdsproduksjon">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const base = localeBase(locale);
  const ui = CONTENT_UI.hub;
  const brandFilm = VIDEO_CATEGORIES.find((category) => category.key === "innhold");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: CONTENT_UI.nav[locale], path: localePath(locale, CONTENT_BASE_PATH) },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: ui.title[locale],
          description: CONTENT_UI.meta.description[locale],
          path: localePath(locale, CONTENT_BASE_PATH),
        })}
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <div className="grid items-start gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <h1 className="display text-4xl [overflow-wrap:anywhere] sm:text-5xl">
              {ui.title[locale]}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-smoke sm:text-lg">
              {ui.lead[locale]}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-smoke">
              {ui.brandFilmNote[locale]}{" "}
              <Link
                href={localePath(locale, brandFilm ? videoCategoryPath(brandFilm) : "/videoproduksjon/merkevarefilm")}
                className="text-ink underline"
              >
                {ui.brandFilmLink[locale]}
              </Link>
              .
            </p>
            <div className="mt-10">
              <SectionLabel>{ui.deliver[locale]}</SectionLabel>
              <ul className="mt-4 space-y-2">
                {ui.points[locale].map((point) => (
                  <li key={point} className="flex gap-3 text-base">
                    <span aria-hidden className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-ink" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10">
              <CtaButton href={`${base}#kontakt`}>{ui.cta[locale]}</CtaButton>
            </div>
          </div>
          <PlaceholderImage
            slot="innhold-hero"
            locale={locale}
            label={ui.title[locale]}
            sizes="(max-width: 768px) 100vw, 45vw"
            priority
            className="aspect-[4/5] w-full rounded-lg"
          />
        </div>
      </section>

      <section className="bg-shell">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionLabel number="01">{ui.processLabel[locale]}</SectionLabel>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {ui.steps.map((step, index) => (
              <li key={step.title.no} className="min-w-0">
                <p className="meta-label text-smoke">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="display mt-3 text-2xl">{step.title[locale]}</h2>
                <p className="mt-3 text-base leading-relaxed text-smoke">{step.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel number="02">{ui.examples[locale]}</SectionLabel>
        <div className="mt-8">
          <CategoryGrid
            tiles={contentTiles(locale)}
            locale={locale}
            seeMore={ui.seeMore[locale]}
            columns={3}
          />
        </div>
      </section>

      <ContactCTA
        dict={dict}
        locale={locale}
        heading={CONTENT_ENQUIRY.hub.heading[locale]}
        lead={CONTENT_UI.formLead[locale]}
        fields={enquiryFormFields(CONTENT_ENQUIRY.hub, locale)}
      />
    </>
  );
}
