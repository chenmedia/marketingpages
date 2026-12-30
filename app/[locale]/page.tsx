import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getDictionary, isLocale, localeBase, localePath } from "@/lib/i18n";
import { SHOW_DIGITAL_MARKETING } from "@/lib/public-flags";
import { alternatesFor } from "@/lib/site";
import SectionLabel from "@/components/SectionLabel";
import PhotoTicker from "@/components/PhotoTicker";
import PlaceholderImage from "@/components/PlaceholderImage";
import { slotCaption } from "@/components/PlaceholderImage";
import ProcessTimeline from "@/components/ProcessTimeline";
import ContactCTA from "@/components/ContactCTA";
import CtaButton from "@/components/CtaButton";
import LogoWall from "@/components/LogoWall";
import Underline from "@/components/Underline";
import RotatingWord from "@/components/RotatingWord";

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

/*
  Polaroidene i heroen. Bildeteksten kan byttes i /admin/bilder.
  Stort kort oppe til venstre, ett til høyre litt ned, og ett nederst.
*/
const polaroids = [
  { slot: "hero-1", caption: "Slottsfjell", float: "float-a", place: "left-0 top-0 w-[62%]" },
  { slot: "hero-2", caption: "Startuplab", float: "float-b", place: "right-0 top-[22%] z-20 w-[56%]" },
  { slot: "hero-3", caption: "Oslo Business Forum", float: "float-c", place: "bottom-0 left-[14%] z-10 w-[58%]" },
] as const;

const serviceSlots = {
  fotografering: "tjeneste-1",
  videoproduksjon: "tjeneste-2",
  innholdsproduksjon: "tjeneste-innhold",
  "digital-markedsforing": "tjeneste-3",
} as const;

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const base = localeBase(locale);
  const serviceCards = dict.services.cards.filter(
    (card) => SHOW_DIGITAL_MARKETING || card.id !== "digital-markedsforing",
  );
  const servicesLead = SHOW_DIGITAL_MARKETING
    ? dict.services.lead
    : dict.services.leadWithoutDigital;

  const captions = await Promise.all(
    polaroids.map((polaroid) => slotCaption(polaroid.slot, polaroid.caption)),
  );

  const { title, titleAccent } = dict.hero;
  const titleFit =
    typeof titleAccent === "string"
      ? 1
      : Math.min(1, 18 / Math.max(title.length, ...titleAccent.map((word) => word.length)));

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="@container min-w-0">
            <p className="meta-label inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-smoke">
              <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-ink motion-reduce:animate-none" />
              {dict.hero.badge}
            </p>
            <h1
              className="display mt-6 text-[clamp(2rem,10.5cqw,4.5rem)] text-balance"
              style={titleFit < 1 ? {
                fontSize: `clamp(${2 * titleFit}rem, ${10.5 * titleFit}cqw, ${4.5 * titleFit}rem)`,
              } : undefined}
            >
              {typeof dict.hero.titleAccent === "string" ? (
                <>
                  {dict.hero.title}{" "}
                  <span className="relative inline-block pb-[0.7em]">
                    {dict.hero.titleAccent}
                    <Underline className="pointer-events-none absolute left-0 top-[calc(100%+0.16em)] w-full text-ink opacity-60" />
                  </span>
                </>
              ) : (
                <>
                  {dict.hero.title}
                  <br />
                  <RotatingWord words={dict.hero.titleAccent} />
                </>
              )}
            </h1>
            {dict.hero.lead && (
              <p className="mt-6 max-w-xl text-pretty whitespace-pre-line text-base leading-relaxed text-smoke sm:text-lg">
                {dict.hero.lead}
              </p>
            )}
            <div className={`${dict.hero.lead ? "mt-8" : "mt-12"} flex flex-wrap items-center gap-4`}>
              <CtaButton href={`${base}#kontakt`}>{dict.hero.ctaPrimary}</CtaButton>
              <CtaButton href={localePath(locale, "/prosjekter")} variant="outline">
                {dict.hero.ctaSecondary}
              </CtaButton>
            </div>
            <p className="mt-8 max-w-xs text-sm leading-snug text-smoke">
              {dict.hero.clientsLabel}
            </p>
          </div>

          <div className="relative mx-auto w-full min-w-0 md:max-w-lg lg:max-w-none">
            <div className="relative h-[460px] md:h-[540px] lg:h-[600px]">
              {polaroids.map((polaroid, i) => (
                <div
                  key={polaroid.slot}
                  className={`absolute rounded-lg border border-ink/10 bg-cream p-2.5 pb-0 shadow-2xl shadow-ink/25 ${polaroid.place} ${polaroid.float}`}
                >
                  <PlaceholderImage
                    slot={polaroid.slot}
                    locale={locale}
                    label=""
                    sizes="(max-width: 1024px) 60vw, 380px"
                    priority={i === 0}
                    className="aspect-[3/2] w-full rounded-sm"
                  />
                  <p className="meta-label flex h-9 items-center px-1 text-[0.5625rem] leading-none tracking-[0.06em] whitespace-nowrap text-smoke sm:h-11 sm:text-[0.6875rem]">
                    {captions[i]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PhotoTicker alt={dict.ticker.alt} locale={locale} />

      <section className="mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6">
        <div className="grid gap-x-12 gap-y-4 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <SectionLabel number="02">{dict.services.label}</SectionLabel>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              {dict.services.heading}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-pretty text-smoke md:justify-self-end">
            {servicesLead}
          </p>
        </div>

        <div
          className={`mt-12 grid gap-6 lg:gap-y-0 ${
            serviceCards.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
          }`}
        >
          {serviceCards.map((card, i) => (
            <article
              key={card.id}
              className="group relative flex flex-col rounded-2xl bg-shell p-2 transition-colors duration-300 hover:bg-bone/60 md:grid md:grid-cols-[5fr_7fr] md:grid-rows-[auto_auto_1fr] lg:row-span-4 lg:grid-cols-1 lg:grid-rows-subgrid"
            >
              <PlaceholderImage
                slot={serviceSlots[card.id]}
                locale={locale}
                label={card.title}
                sizes={
                  serviceCards.length === 3
                    ? "(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 33vw"
                    : "(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 50vw"
                }
                className="aspect-[3/2] w-full rounded-xl md:row-span-3 md:aspect-auto md:h-full md:min-h-80 lg:row-span-1 lg:aspect-[3/2] lg:h-auto lg:min-h-0 [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-out group-hover:[&_img]:scale-[1.03]"
              />
              <div className="px-4 pt-6 sm:px-5">
                <p className="meta-label text-olive">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="display mt-2 text-2xl">{card.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-pretty text-smoke">
                  {card.body}
                </p>
              </div>
              <ul className="mx-4 mt-6 space-y-2.5 border-t border-ink/10 pt-5 sm:mx-5">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm">
                    <svg
                      viewBox="0 0 12 12"
                      className="mt-1 size-3 shrink-0 text-olive"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M2 6.5L4.5 9L10 3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto px-4 pb-5 pt-8 sm:px-5 md:mt-0 md:self-end">
                <Link
                  href={card.slug.startsWith("#") ? `${base}${card.slug}` : localePath(locale, `/${card.slug}`)}
                  className="meta-label inline-flex items-center gap-2 border-b-2 border-ink pb-1 outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink"
                >
                  {card.linkLabel}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:pb-28 lg:pt-24">
          <div className="lg:col-span-5">
            <SectionLabel tone="light" number="03">
              {dict.liveOn.label}
            </SectionLabel>
            <h2 className="display mt-4 text-3xl text-balance sm:text-4xl">
              {dict.liveOn.heading}
            </h2>
            {dict.liveOn.body.map((paragraph, i) => (
              <p
                key={paragraph}
                className={`mt-5 max-w-lg leading-relaxed text-pretty text-sand ${
                  i === 0 ? "text-base sm:text-lg" : "text-base"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <ol className="mt-8 max-w-lg border-t border-cream/15">
              {dict.liveOn.points.map((point, i) => (
                <li
                  key={point}
                  className="flex items-baseline gap-5 border-b border-cream/15 py-4"
                >
                  <span className="meta-label tabular-nums text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base">{point}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <Link
                href={`${base}#prosess`}
                className="meta-label group inline-flex items-center gap-2 rounded-full border border-cream px-6 py-3 transition duration-200 hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream active:scale-[0.98]"
              >
                {dict.liveOn.cta}
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <figure className="relative">
              <PlaceholderImage
                slot="leveranse-hoved"
                locale={locale}
                label="Leveranse, redigert utvalg"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aspect-[4/3] w-full rounded-2xl"
              />
              <figcaption className="meta-label absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1.5 text-cream backdrop-blur-sm">
                {dict.liveOn.formatMain}
              </figcaption>
            </figure>

            <div className="mt-4 grid grid-cols-[9fr_28.4fr_11.3fr] items-start gap-3 sm:gap-4">
              {(
                [
                  { slot: "leveranse-some", aspect: "aspect-[9/16]" },
                  { slot: "leveranse-web", aspect: "aspect-[16/9]" },
                  { slot: "leveranse-trykk", aspect: "aspect-[1/1.414]" },
                ] as const
              ).map((frame, i) => (
                <figure key={frame.slot} className="min-w-0">
                  <PlaceholderImage
                    slot={frame.slot}
                    locale={locale}
                    label=""
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className={`${frame.aspect} w-full rounded-lg`}
                  />
                  <figcaption className="mt-2.5 leading-tight">
                    <span className="meta-label block [overflow-wrap:anywhere] text-cream">
                      {dict.liveOn.formats[i]?.name}
                    </span>
                    <span className="meta-label mt-0.5 block tabular-nums text-sand">
                      {dict.liveOn.formats[i]?.ratio}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="arbeid" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-x-12 gap-y-4 md:grid-cols-2 md:items-end">
          <div>
            <SectionLabel number="04">{dict.work.label}</SectionLabel>
            <h2 className="display mt-4 text-3xl text-balance sm:text-4xl">
              {dict.work.heading}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-pretty text-smoke md:justify-self-end">
            {dict.work.lead}
          </p>
        </div>
        <div
          className={`mt-10 grid gap-6 sm:grid-cols-2 ${
            dict.work.cards.length % 4 === 0 ? "lg:grid-cols-4" : "md:grid-cols-3"
          }`}
        >
          {dict.work.cards.map((card, i) => (
            <Link
              key={card.title}
              href={localePath(locale, `/${card.slug}`)}
              className="group relative block overflow-hidden rounded-lg bg-ink"
            >
              <PlaceholderImage
                slot={`arbeid-${(i % 4) + 1}`}
                locale={locale}
                label={card.title}
                sizes="(max-width: 768px) 100vw, 25vw"
                className="aspect-[4/5] w-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-x-0 bottom-0 min-w-0 bg-gradient-to-t from-ink via-ink/90 to-transparent p-5 pt-16 text-cream">
                <span className="display block text-xl [overflow-wrap:anywhere]">
                  {card.title}
                </span>
                <span className="meta-label mt-1.5 block leading-relaxed text-balance [overflow-wrap:anywhere] text-sand">
                  {card.sub.replaceAll(" · ", "\u00a0· ")}
                </span>
                <span className="meta-label mt-3 inline-block max-w-full border-b border-cream pb-0.5 [overflow-wrap:anywhere]">
                  {dict.work.linkLabel} →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <LogoWall label={dict.clients.label} />
      </section>

      <section id="om" className="scroll-mt-24 border-y border-ink/50 bg-shell text-ink">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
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
            <figcaption className="absolute bottom-4 left-4 max-w-[85%] text-cream">
              <span className="meta-label block">{dict.about.portraitCaption}</span>
              {dict.about.photoCredit ? (
                <span className="mt-1 block text-xs tracking-normal text-cream">
                  {dict.about.photoCredit}
                </span>
              ) : null}
            </figcaption>
          </figure>
          <div className="flex min-w-0 flex-col justify-center lg:py-4">
            <p className="meta-label tracking-[0.18em] text-smoke">
              <span className="tabular-nums">05</span>
              <span aria-hidden className="mx-2">·</span>
              {dict.about.label}
            </p>
            <h2 className="mt-5 text-4xl font-medium leading-[1.12] tracking-[-0.03em] text-balance text-ink sm:text-5xl">
              {dict.about.heading}
              <span className="mt-2 block font-normal italic text-smoke">{dict.about.headingAccent}</span>
            </h2>
            <div aria-hidden className="mt-8 h-px w-10 bg-ink/50" />
            <p className="mt-8 max-w-xl text-base leading-relaxed text-pretty text-ink sm:text-lg">
              {dict.about.body}
            </p>
            <p className="meta-label mt-10 tracking-[0.18em] text-smoke">{dict.about.workLabel}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-ink">
              {dict.about.workLead}
              <Link
                href={localePath(locale, "/prosjekter")}
                className="underline decoration-ink underline-offset-4 hover:decoration-smoke focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {dict.about.projectsLink}
              </Link>
              {dict.about.workJoin}
              <Link
                href={`${base}#kontakt`}
                className="underline decoration-ink underline-offset-4 hover:decoration-smoke focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {dict.about.contactLink}
              </Link>
              {dict.about.workEnd}
            </p>
            <div aria-hidden className="mt-12 h-px w-full bg-ink/50" />
            <p className="meta-label mt-5 tracking-[0.16em] text-smoke">
              {dict.about.footnote[0]}
              <span className="mt-2 block">{dict.about.footnote[1]}</span>
            </p>
          </div>
        </div>
      </section>

      <div id="prosess" className="scroll-mt-24 bg-ink">
        <ProcessTimeline dict={dict} number="06" ctaHref={`${base}#kontakt`} />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel number="07">{dict.audience.label}</SectionLabel>
              <h2 className="display mt-4 text-3xl text-balance sm:text-4xl">
                {dict.audience.heading}
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-pretty text-smoke">
                {dict.audience.lead}
              </p>
              <Link
                href={`${base}#kontakt`}
                className="meta-label group mt-8 inline-flex items-center gap-2 border-b-2 border-ink pb-1 transition-colors hover:text-smoke focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {dict.audience.cta}
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {dict.audience.groups.map((group, i) => (
              <li key={group.title} className="flex flex-col rounded-2xl bg-shell p-2 pb-6">
                <PlaceholderImage
                  slot={`publikum-${i + 1}`}
                  locale={locale}
                  label={group.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                  className="aspect-[4/3] w-full rounded-xl"
                />
                <div className="px-4 pt-5 sm:px-5">
                  <p className="meta-label tabular-nums text-olive">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-1.5 text-xl text-balance">{group.title}</h3>
                </div>
                <ul className="mx-4 mt-5 space-y-2.5 border-t border-ink/10 pt-5 sm:mx-5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <svg
                        viewBox="0 0 12 12"
                        className="mt-1 size-3 shrink-0 text-olive"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M2 6.5L4.5 9L10 3.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA dict={dict} locale={locale} />
    </>
  );
}
