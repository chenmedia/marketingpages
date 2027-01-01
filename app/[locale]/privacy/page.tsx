import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { alternatesForPaths, privacyPath } from "@/lib/site";
import { privacyCopy } from "@/lib/privacy";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

/*
  Privacy policy, English. Kai has confirmed the text in lib/privacy.ts.
  Norwegian lives at /personvern.

  Only the English page is built here. /privacy and /en/personvern are
  redirected in next.config.ts.
*/

const paths = { no: privacyPath("no"), en: privacyPath("en") } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = privacyCopy.en;
  return {
    title: { absolute: `${copy.title} | Chen Media` },
    description: copy.description,
    alternates: alternatesForPaths("en", paths),
  };
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd("en", [
          { name: privacyCopy.en.title, path: privacyPath("en") },
        ])}
      />
      <PrivacyPolicy locale="en" />
    </>
  );
}
