import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { alternatesForPaths } from "@/lib/site";
import { aiPolicyCopy } from "@/lib/ai-policy";
import AiPolicy from "@/components/AiPolicy";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

/*
  AI-policy. Norsk på /ai-policy, engelsk på /en/ai-policy.
  Samme sti på begge språk, så localePath holder for språkbyttet.
*/

const paths = { no: "/ai-policy", en: "/en/ai-policy" } as const;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/ai-policy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = aiPolicyCopy[locale];
  return {
    title: { absolute: copy.metaTitle },
    description: copy.description,
    alternates: alternatesForPaths(locale, paths),
  };
}

export default async function AiPolicyPage({
  params,
}: PageProps<"/[locale]/ai-policy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: aiPolicyCopy[locale].title, path: paths[locale] },
        ])}
      />
      <AiPolicy locale={locale} />
    </>
  );
}
