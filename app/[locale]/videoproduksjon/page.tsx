import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { alternatesFor } from "@/lib/site";
import { PHOTO_BASE_PATH } from "@/lib/photography";
import {
  VIDEO_BASE_PATH,
  VIDEO_CATEGORIES,
  VIDEO_ENQUIRY,
  VIDEO_UI,
  publicVideoProjectsIn,
  videoTiles,
} from "@/lib/video";
import { enquiryFormFields } from "@/lib/enquiry-prompt";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import CategoryGrid from "@/components/CategoryGrid";
import ContactCTA from "@/components/ContactCTA";
import Faq from "@/components/Faq";
import Underline from "@/components/Underline";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/schema";

/*
  Oversikten over videoproduksjon. Samme oppbygning som /fotografering:
  toppbilde, mørkt ingressbånd og fliser til hver kategori. Under ligger
  håndverket, formatene og spørsmålene fra den gamle eventfilmsiden.
*/
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/videoproduksjon">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: { absolute: VIDEO_UI.meta.title[locale] },
    description: VIDEO_UI.meta.description[locale],
    alternates: alternatesFor(locale, VIDEO_BASE_PATH),
  };
}

export default async function VideoProductionPage({
  params,
}: PageProps<"/[locale]/videoproduksjon">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const ui = VIDEO_UI.hub;
  const film = dict.filmPage;
  const tiles = videoTiles(locale).filter((tile) => {
    const category = VIDEO_CATEGORIES.find((entry) => entry.key === tile.key);
    return category ? publicVideoProjectsIn(category.key).length > 0 : false;
  });

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: VIDEO_UI.nav[locale], path: localePath(locale, VIDEO_BASE_PATH) },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: ui.title[locale],
          description: VIDEO_UI.meta.description[locale],
          path: localePath(locale, VIDEO_BASE_PATH),
        })}
      />
      {/* Toppbilde med tekst oppå */}
      <section data-tone="dark" className="relative isolate overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 -z-10">
          <PlaceholderImage
            slot="eventfilm-hero"
            locale={locale}
            label={ui.title[locale]}
            sizes="100vw"
            priority
            className="h-full w-full"
          />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/50 to-ink/30" />
        <div className="mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-32 sm:px-6 sm:pb-20">
          <SectionLabel tone="light">{ui.kicker[locale]}</SectionLabel>
          <h1 className="display mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            {ui.title[locale]}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone sm:text-lg">
            {ui.lead[locale]}
          </p>
          <div className="mt-8">
            <a
              href="#kontakt"
              className="meta-label inline-flex items-center rounded-full bg-cream px-6 py-3 text-ink transition-colors hover:bg-bone"
            >
              {ui.cta[locale]}
            </a>
          </div>
        </div>
      </section>

      {/* Ingressbåndet */}
      <section data-tone="dark" className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 border-t border-cream/15 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-16">
          <div>
            <SectionLabel tone="light" number="01">
              {ui.categoriesLabel[locale]}
            </SectionLabel>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              {ui.categoriesHeading[locale]}
            </h2>
          </div>
          <p className="self-end text-base leading-relaxed text-sand">
            {ui.categoriesBody[locale]}
          </p>
        </div>
      </section>

      {/*
        Tomme kategorier har ingen film og ingen lånte stillbilder.
        Siden beskriver eventfilm som tilbud til det finnes en offentlig film.
      */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        {tiles.length > 0 ? (
          <CategoryGrid tiles={tiles} locale={locale} seeMore={ui.seeMore[locale]} />
        ) : (
          <div className="grid gap-12">
            <article>
              <h3 className="display text-2xl">{VIDEO_CATEGORIES[0].title[locale]}</h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-smoke">
                {VIDEO_CATEGORIES[0].lead[locale]}
              </p>
              <ul className="mt-6 max-w-xl space-y-2">
                {VIDEO_CATEGORIES[0].points[locale].map((point) => (
                  <li key={point} className="flex gap-3 text-base">
                    <span aria-hidden className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-ink" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
            <ul className="grid gap-8 border-t border-ink/10 pt-10 md:grid-cols-2">
              {VIDEO_CATEGORIES.slice(1).map((category) => (
                <li key={category.key}>
                  <h3 className="display text-xl">{category.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-smoke">{category.teaser[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Håndverket og formatene, fra den gamle eventfilmsiden */}
      <section className="bg-shell">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionLabel number="02">{film.craft.label}</SectionLabel>
          <h2 className="display mt-4 max-w-2xl text-3xl sm:text-4xl">
            {film.craft.heading}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {film.craft.body.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-smoke">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-14 rounded-lg bg-ink p-8 text-cream md:p-12">
            <Underline className="w-20 text-cream" />
            <h3 className="display mt-4 text-xl sm:text-2xl">{film.formats.heading}</h3>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {film.formats.items.map((item) => (
                <li key={item.title}>
                  <p className="display text-lg">{item.title}</p>
                  <p className="mt-2 text-base leading-relaxed text-sand">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Foto og video samme dag */}
      <section data-tone="dark" className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
          <div>
            <SectionLabel tone="light" number="03">
              {ui.comboLabel[locale]}
            </SectionLabel>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              {ui.comboHeading[locale]}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-sand">
              {ui.comboBody[locale]}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#kontakt"
                className="meta-label inline-flex items-center rounded-full bg-cream px-6 py-3 text-ink transition-colors hover:bg-bone"
              >
                {ui.comboCta[locale]}
              </a>
              <a
                href={localePath(locale, PHOTO_BASE_PATH)}
                className="meta-label inline-flex items-center rounded-full border border-cream px-6 py-3 transition-colors hover:bg-cream hover:text-ink"
              >
                {ui.comboPhoto[locale]}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <PlaceholderImage
              slot="fotografering-kombi-2"
              locale={locale}
              label={ui.comboHeading[locale]}
              sizes="(max-width: 768px) 50vw, 25vw"
              className="aspect-[4/5] w-full rounded-lg"
            />
            <PlaceholderImage
              slot="fotografering-kombi-1"
              locale={locale}
              label={ui.comboHeading[locale]}
              sizes="(max-width: 768px) 50vw, 25vw"
              className="aspect-[4/5] w-full translate-y-8 rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Spørsmål */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel number="04">{film.faq.label}</SectionLabel>
        <h2 className="display mb-10 mt-4 text-3xl sm:text-4xl">{film.faq.heading}</h2>
        <Faq items={film.faq.items} />
      </section>

      <ContactCTA
        dict={dict}
        locale={locale}
        heading={VIDEO_ENQUIRY.hub.heading[locale]}
        lead={VIDEO_UI.category.cta.lead[locale]}
        fields={enquiryFormFields(VIDEO_ENQUIRY.hub, locale)}
      />
    </>
  );
}
