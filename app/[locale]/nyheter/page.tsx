import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SHOW_NEWS } from "@/lib/public-flags";
import { getDictionary, isLocale } from "@/lib/i18n";
import { alternatesForPaths, newsPath } from "@/lib/site";
import SectionLabel from "@/components/SectionLabel";
import PlaceholderImage from "@/components/PlaceholderImage";
import ContactCTA from "@/components/ContactCTA";

/*
  Nyheter, norsk. Engelsk ligger på /en/news.
  Bare norsk bygges her, så /en/nyheter kan sendes videre i next.config.ts.
*/
const paths = { no: newsPath("no"), en: newsPath("en") } as const;

const images = [
  { slot: "foto-snap-focus-1", alt: "Snap Focus" },
  { slot: "tjeneste-2", alt: "Videoopptak" },
  { slot: "foto-obf-4", alt: "Arrangement" },
] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "no" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/nyheter">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: { absolute: dict.meta.news.title },
    description: dict.meta.news.description,
    alternates: alternatesForPaths("no", paths),
  };
}

export default async function NewsPage({
  params,
}: PageProps<"/[locale]/nyheter">) {
  const { locale } = await params;
  if (!SHOW_NEWS) redirect("/");
  if (locale !== "no") notFound();
  const dict = getDictionary(locale);
  const page = dict.newsPage;

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <SectionLabel number="01">{page.kicker}</SectionLabel>
        <h1 className="display mt-6 text-4xl sm:text-5xl lg:text-6xl">{page.title}</h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-smoke sm:text-lg">{page.lead}</p>
      </section>

      <section className="bg-shell">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-16 sm:px-6">
          {page.entries.map((entry, index) => (
            <article
              key={entry.title}
              className="grid gap-6 overflow-hidden rounded-lg border border-ink/10 bg-cream md:grid-cols-[1fr_2fr]"
            >
              <PlaceholderImage
                slot={images[index]?.slot}
                locale={locale}
                label={images[index]?.alt ?? entry.title}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="aspect-[3/2] w-full md:h-full"
              />
              <div className="flex min-w-0 flex-col justify-center p-6 md:py-8 md:pr-8">
                <p className="meta-label [overflow-wrap:anywhere] text-smoke">{entry.tag}</p>
                <h2 className="display mt-2 text-2xl [overflow-wrap:anywhere]">{entry.title}</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed [overflow-wrap:anywhere] text-smoke">
                  {entry.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCTA dict={dict} locale={locale} />
    </>
  );
}
