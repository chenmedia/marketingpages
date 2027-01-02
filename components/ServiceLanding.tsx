import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { PHOTO_BASE_PATH, PHOTO_UI } from "@/lib/photography";
import type { ServicePage } from "@/lib/service-pages";
import { servicePagePath } from "@/lib/service-pages";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import VideoEmbed from "@/components/VideoEmbed";
import { bunnyPlayer } from "@/lib/bunny";
import { VIDEO_PROJECTS } from "@/lib/video";

export default function ServiceLanding({
  page,
  locale,
}: {
  page: ServicePage;
  locale: Locale;
}) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-cream">
        {/*
          Alle heltebildene er 3:2. I portrett blir et 62svh-utsnitt smalere enn
          bildet, og object-cover kutter da sidene tvers gjennom ansikt. Der
          vises hele bildet, og teksten ligger under. I landskap er helten minst
          like høy som 3:2, så hoder ikke kuttes i overkant eller underkant.
        */}
        <div className="relative aspect-[3/2] w-full landscape:absolute landscape:inset-0 landscape:-z-10 landscape:aspect-auto">
          <PlaceholderImage
            src={page.hero.src}
            locale={locale}
            label={page.hero.alt[locale]}
            sizes="100vw"
            priority
            className="h-full w-full"
            objectPosition={page.hero.focal}
            objectPositionMobile={page.hero.focalMobile}
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ink/85 via-ink/45 to-ink/25 landscape:block"
        />
        <div className="mx-auto flex max-w-6xl flex-col justify-end px-4 py-10 sm:px-6 sm:py-12 landscape:min-h-[max(62svh,66.67vw)] landscape:pb-12 landscape:pt-28 landscape:sm:pb-16">
          <nav aria-label={locale === "no" ? "Brødsmuler" : "Breadcrumbs"} className="meta-label text-bone">
            <Link href={localePath(locale, PHOTO_BASE_PATH)} className="hover:text-cream hover:underline">
              {PHOTO_UI.category.breadcrumb[locale]}
            </Link>
            <span aria-hidden className="mx-2">/</span>
            <span>{page.h1[locale]}</span>
          </nav>
          <h1 className="display mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{page.h1[locale]}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-bone sm:text-lg">{page.lead[locale]}</p>
        </div>
      </section>

      {page.sections.map((section, index) => (
        <section
          key={section.heading.no}
          className={index % 2 === 1 ? "bg-shell" : undefined}
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-16">
            <div className={section.image && index % 2 === 1 ? "md:order-2" : undefined}>
              <SectionLabel number={String(index + 1).padStart(2, "0")}>
                {locale === "no" ? "Tjenesten" : "The service"}
              </SectionLabel>
              <h2 className="display mt-4 text-3xl sm:text-4xl">{section.heading[locale]}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.no} className="mt-5 text-base leading-relaxed text-smoke">
                  {paragraph[locale]}
                </p>
              ))}
            </div>
            {section.image && (
              <PlaceholderImage
                src={section.image.src}
                locale={locale}
                label={section.image.alt[locale]}
                sizes="(max-width: 768px) 100vw, 45vw"
                className="aspect-[3/2] w-full rounded-lg"
              />
            )}
          </div>
        </section>
      ))}

      {page.video && (() => {
        const film = VIDEO_PROJECTS.find((project) => project.id === page.video?.filmId);
        if (!film?.poster) return null;
        return (
          <section className="bg-ink text-cream">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <SectionLabel tone="light">{locale === "no" ? "Recap-film" : "Recap film"}</SectionLabel>
              <h2 className="display mt-4 text-3xl sm:text-4xl">{page.video.label[locale]}</h2>
              <div className="mt-8">
                <VideoEmbed
                  video={bunnyPlayer(film, locale)}
                  title={page.video.label[locale]}
                  playLabel={locale === "no" ? "Spill av" : "Play"}
                  width={film.frame?.width ?? film.poster.width}
                  height={film.frame?.height ?? film.poster.height}
                >
                  <PlaceholderImage
                    src={film.poster.src}
                    locale={locale}
                    label={film.poster.alt[locale]}
                    sizes="(max-width: 1152px) 100vw, 1152px"
                    className="h-full w-full"
                  />
                </VideoEmbed>
              </div>
            </div>
          </section>
        );
      })()}

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionLabel>{page.casesHeading[locale]}</SectionLabel>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {page.cases.map((item) => (
            <article key={item.title.no} className="min-w-0">
              {item.image && (
                <PlaceholderImage
                  src={item.image.src}
                  locale={locale}
                  label={item.image.alt[locale]}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="mb-4 aspect-[3/2] w-full rounded-lg"
                />
              )}
              <h3 className="text-lg font-medium">{item.title[locale]}</h3>
              <p className="mt-2 text-base leading-relaxed text-smoke">{item.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-shell">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="display text-3xl sm:text-4xl">{page.faqHeading[locale]}</h2>
          <div className="mt-8 divide-y divide-ink/10">
            {page.faq.map((item) => (
              <details key={item.q.no} className="py-5">
                <summary className="cursor-pointer text-lg font-medium">{item.q[locale]}</summary>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-smoke">{item.a[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionLabel>{locale === "no" ? "Se også" : "See also"}</SectionLabel>
        <ul className="mt-6 flex flex-wrap gap-3">
          {page.related.map((item) => (
            <li key={item.href}>
              <Link
                href={localePath(locale, item.href)}
                className="meta-label inline-flex rounded-full border border-ink px-4 py-2 hover:bg-ink hover:text-cream"
              >
                {item.label[locale]}
              </Link>
            </li>
          ))}
        </ul>
        <p className="sr-only">{servicePagePath(page)}</p>
      </section>
    </>
  );
}
