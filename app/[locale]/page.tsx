import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getDictionary, isLocale, localeBase, localePath } from "@/lib/i18n";
import { alternatesFor } from "@/lib/site";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import ContactCTA from "@/components/ContactCTA";
import CtaButton from "@/components/CtaButton";
import LogoWall from "@/components/LogoWall";
import { categoryByKey, categoryPath, featuredCases, projectSlot } from "@/lib/photography";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: { absolute: dict.meta.home.title },
    description: dict.meta.home.description,
    alternates: alternatesFor(locale, "/"),
  };
}

const entrances = {
  no: [
    {
      title: "Arrangementer",
      body: "Konferanser, lanseringer og andre arrangementer, fotografert og filmet.",
      href: "/fotografering/event",
      slot: "foto-snap-focus-4",
      label: "Deltaker stiller spørsmål under en konferanse",
    },
    {
      title: "Mennesker på jobb",
      body: "Portrett og studio, når bildet skal vise personen eller teamet.",
      href: "/fotografering/kampanje-og-studio",
      slot: "foto-nkf-studio-1",
      label: "Utøvere fotografert i studio",
    },
    {
      title: "Innhold til sosiale medier",
      body: "Korte klipp og bilder som kan deles etter arrangementet.",
      href: "/videoproduksjon",
      slot: "tjeneste-2",
      label: "Videokamera under et opptak",
    },
  ],
  en: [
    {
      title: "Events",
      body: "Conferences, launches and other events, photographed and filmed.",
      href: "/fotografering/event",
      slot: "foto-snap-focus-4",
      label: "An attendee asking a question at a conference",
    },
    {
      title: "People at work",
      body: "Portraits and studio work, when the image should show the person or the team.",
      href: "/fotografering/kampanje-og-studio",
      slot: "foto-nkf-studio-1",
      label: "Athletes photographed in the studio",
    },
    {
      title: "Social content",
      body: "Short clips and images that can be shared after the event.",
      href: "/videoproduksjon",
      slot: "tjeneste-2",
      label: "Video camera during a recording",
    },
  ],
} as const;

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const base = localeBase(locale);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pt-12">
        <PlaceholderImage
          slot="hero-wide"
          locale={locale}
          label={locale === "no" ? "Panelsamtale foran en fullsatt sal" : "Panel discussion in front of a full hall"}
          sizes="100vw"
          priority
          className="aspect-[16/10] w-full rounded-2xl sm:aspect-[16/8]"
        />
        <div className="mt-5 max-w-3xl sm:mt-8">
          <p className="meta-label inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-smoke">
            <span aria-hidden className="size-1.5 rounded-full bg-ink" />
            {dict.hero.badge}
          </p>
          <h1 className="display mt-4 text-3xl text-balance sm:mt-5 sm:text-5xl lg:text-6xl">
            {dict.hero.title}
          </h1>
          {dict.hero.lead && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-smoke sm:text-lg">
              {dict.hero.lead}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <CtaButton href={`${base}#kontakt`}>{dict.hero.ctaPrimary}</CtaButton>
            <CtaButton href={`${base}#arbeid`} variant="outline">
              {dict.hero.ctaSecondary}
            </CtaButton>
          </div>
        </div>
      </section>

      <section id="arbeid" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionLabel number="02">{dict.work.label}</SectionLabel>
        <h2 className="display mt-4 text-3xl text-balance sm:text-4xl">{dict.work.heading}</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-smoke">{dict.work.lead}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {featuredCases().map(({ project, image }) => {
            const category = categoryByKey(project.category);
            const href = `${localePath(locale, categoryPath(category))}#${project.id}`;
            return (
              <Link key={project.id} href={href} className="group block min-w-0">
                <PlaceholderImage
                  slot={projectSlot(project, image)}
                  locale={locale}
                  label={`${project.client}: ${project.project[locale]}`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="aspect-[4/3] w-full rounded-lg"
                />
                <p className="meta-label mt-4 text-smoke">{project.client}</p>
                <h3 className="display mt-1 text-xl [overflow-wrap:anywhere]">
                  {project.project[locale]}
                </h3>
                {project.need && (
                  <p className="mt-2 text-sm leading-relaxed text-smoke">{project.need[locale]}</p>
                )}
                {project.delivery && (
                  <p className="mt-2 text-sm leading-relaxed text-smoke">{project.delivery[locale]}</p>
                )}
                {!project.need && (
                  <p className="mt-2 text-sm leading-relaxed text-smoke">{project.context[locale]}</p>
                )}
                {project.credit && (
                  <p className="meta-label mt-3 text-smoke">{project.credit[locale]}</p>
                )}
                <span className="meta-label mt-3 inline-block border-b border-ink pb-0.5">
                  {dict.work.caseLink} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="pb-8">
        <LogoWall label={dict.clients.label} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionLabel number="03">{dict.services.label}</SectionLabel>
        <h2 className="display mt-4 text-3xl sm:text-4xl">
          {locale === "no" ? "Tre innganger" : "Three ways in"}
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {entrances[locale].map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className="group block min-w-0"
            >
              <PlaceholderImage
                slot={item.slot}
                locale={locale}
                label={item.label}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="aspect-[4/3] w-full rounded-lg"
              />
              <h3 className="display mt-4 text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-smoke">{item.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="om" className="scroll-mt-24 bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 lg:py-28">
          <figure className="relative min-w-0 lg:min-h-[34rem]">
            <PlaceholderImage
              slot="om-portrett"
              locale={locale}
              label={dict.about.portraitAlt}
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="aspect-[3/4] w-full lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/80 to-transparent"
            />
            <figcaption className="absolute bottom-4 left-4 max-w-[85%] text-cream/90">
              <span className="meta-label block">{dict.about.portraitCaption}</span>
              <span className="mt-1 block text-xs tracking-normal text-cream/75">
                {dict.about.photoCredit}
              </span>
            </figcaption>
          </figure>
          <div className="flex min-w-0 flex-col justify-center lg:py-4">
            <p className="meta-label tracking-[0.18em] text-sand">{dict.about.label}</p>
            <h2 className="mt-5 text-4xl font-medium leading-[1.12] tracking-[-0.03em] text-balance sm:text-5xl">
              {dict.about.heading}
              <span className="mt-2 block font-normal italic text-sand">{dict.about.headingAccent}</span>
            </h2>
            <div aria-hidden className="mt-8 h-px w-10 bg-cream/35" />
            <p className="mt-8 max-w-xl text-base leading-relaxed text-pretty text-cream/85 sm:text-lg">
              {dict.about.body}
            </p>
            <p className="meta-label mt-10 tracking-[0.18em] text-sand">{dict.about.workLabel}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-cream/80">
              {dict.about.workLead}
              <Link
                href={localePath(locale, "/prosjekter")}
                className="underline decoration-cream/50 underline-offset-4 hover:decoration-cream"
              >
                {dict.about.projectsLink}
              </Link>
              {dict.about.workJoin}
              <Link
                href={`${base}#kontakt`}
                className="underline decoration-cream/50 underline-offset-4 hover:decoration-cream"
              >
                {dict.about.contactLink}
              </Link>
              {dict.about.workEnd}
            </p>
            <div aria-hidden className="mt-12 h-px w-full bg-cream/15" />
            <p className="meta-label mt-5 tracking-[0.16em] text-sand">
              {dict.about.footnote[0]}
              <span className="mt-2 block">{dict.about.footnote[1]}</span>
            </p>
          </div>
        </div>
      </section>

      <ContactCTA dict={dict} locale={locale} />
    </>
  );
}
