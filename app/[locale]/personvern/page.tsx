import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { alternatesForPaths, privacyPath } from "@/lib/site";
import { privacyCopy } from "@/lib/privacy";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

/*
  Personvernerklæring, norsk. Kai har bekreftet teksten i lib/privacy.ts.
  Engelsk ligger på /en/privacy.

  Bare norsk bygges her. /en/personvern og /privacy sendes videre i
  next.config.ts, så klientruteren ikke tror «personvern» er et språk.
*/

const paths = { no: privacyPath("no"), en: privacyPath("en") } as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "no" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/personvern">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = privacyCopy.no;
  return {
    title: { absolute: `${copy.title} | Chen Media` },
    description: copy.description,
    alternates: alternatesForPaths("no", paths),
  };
}

export default async function PersonvernPage({
  params,
}: PageProps<"/[locale]/personvern">) {
  const { locale } = await params;
  if (locale !== "no") notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd("no", [
          { name: privacyCopy.no.title, path: privacyPath("no") },
        ])}
      />
      <PrivacyPolicy locale="no" />
    </>
  );
}
