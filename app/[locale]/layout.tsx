import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { contactEmail, defaultOgImage, logoPath, organisationNumber, postalAddress, siteUrl, socialLinks } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { Analytics } from "@vercel/analytics/next";

// Samme font som tonmedia.com: Plus Jakarta Sans, hele siden.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const ogImage = {
    url: defaultOgImage.path,
    width: defaultOgImage.width,
    height: defaultOgImage.height,
    alt: defaultOgImage.alt[locale],
  };
  return {
    metadataBase: siteUrl,
    title: {
      default: dict.meta.home.title,
      template: `%s | ${dict.meta.siteName}`,
    },
    description: dict.meta.home.description,
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      locale: locale === "no" ? "nb_NO" : "en_GB",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const origin = siteUrl.origin;

  return (
    <html
      lang={locale === "no" ? "nb" : "en"}
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Strukturerte data for søkemotorer, jf. TONs ProfessionalService-schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${origin}/#organization`,
              name: "Chen Media",
              legalName: "Chen Media AS",
              url: origin,
              email: contactEmail,
              address: {
                "@type": "PostalAddress",
                streetAddress: postalAddress.streetAddress,
                postalCode: postalAddress.postalCode,
                addressLocality: postalAddress.addressLocality,
                addressCountry: postalAddress.addressCountry,
              },
              logo: new URL(logoPath, origin).href,
              image: new URL(defaultOgImage.path, origin).href,
              identifier: {
                "@type": "PropertyValue",
                propertyID: "NO:ORGNR",
                value: organisationNumber,
              },
              founder: { "@type": "Person", name: "Kai Chen" },
              memberOf: {
                "@type": "Organization",
                name: "Norges Fotografforbund",
                url: "https://fotografforbundet.no",
              },
              sameAs: socialLinks.map((social) => social.href),
              description:
                locale === "no"
                  ? "Eventfoto og film for bedrifter. Chen Media dokumenterer konferanser, lanseringer og firmaevents i Norge og internasjonalt."
                  : "Event photography and film for businesses. Chen Media documents conferences, launches and corporate events in Norway and abroad.",
              areaServed: [
                { "@type": "Country", name: "Norway" },
                { "@type": "City", name: "Oslo" },
              ],
              serviceType: [
                "Event photography",
                "Event film",
                "Brand photography",
                "Videography",
              ],
            }),
          }}
        />
        {/* Første fokuserbare element: lar tastaturbrukere hoppe over menyen */}
        <a
          href="#innhold"
          className="meta-label sr-only rounded-full bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          {locale === "no" ? "Hopp til innhold" : "Skip to content"}
        </a>
        <Nav locale={locale} dict={dict} />
        <main id="innhold" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        {/* Tilgjengelighetslinjen er uten kilde, så den vises ikke. */}
        <StickyBar dict={dict} showAvailability={false} />
        <Analytics />
      </body>
    </html>
  );
}
