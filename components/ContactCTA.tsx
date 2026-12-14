import type { Dictionary, Locale } from "@/lib/i18n";
import PlaceholderImage from "./PlaceholderImage";
import ContactForm, { type ContactFormFields } from "./ContactForm";
import { Suspense } from "react";
import AgendaWidget, { AgendaSkeleton } from "./AgendaWidget";
import StatTiles, { StatTilesSkeleton } from "./StatTiles";

/*
  Booking-seksjonen à la TON: portrettkort + stats + kommende kalender til
  venstre, skjema til høyre. Mørk avslutning på alle sider (id="kontakt").
*/
export default function ContactCTA({
  dict,
  locale,
  heading,
  lead,
  fields,
}: {
  dict: Dictionary;
  locale: Locale;
  heading?: string;
  lead?: string;
  fields?: ContactFormFields;
}) {
  const { contact } = dict;

  return (
    <section id="kontakt" className="scroll-mt-24 relative overflow-hidden bg-ink text-cream">
      {/* Bakgrunnsfoto i opacity-20 med overlay, jf. TONs kontaktseksjon */}
      <div aria-hidden className="absolute inset-0 opacity-20">
        <PlaceholderImage
          slot="kontakt-bakgrunn"
          locale={locale}
          label=""
          sizes="100vw"
          className="h-full w-full"
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">
            {heading ?? (
              <>
                {contact.heading}{" "}
                <span className="text-sand">{contact.headingAccent}</span>
              </>
            )}
          </h2>
          <p className="text-xl text-sand">{lead ?? contact.lead}</p>
        </div>

        <div className="grid items-stretch gap-8 md:grid-cols-2">
          {/* Venstre: portrett, stats, agenda */}
          <div className="flex min-w-0 flex-col gap-4">
            <div className="relative h-52 overflow-hidden rounded-2xl sm:h-56">
              <PlaceholderImage
                slot="kontakt-portrett"
                locale={locale}
                label="Kai Chen bak kamera"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 min-w-0 p-5">
                <p className="text-lg font-bold leading-tight [overflow-wrap:anywhere]">
                  Kai Chen
                </p>
                <p className="text-sm [overflow-wrap:anywhere] text-sand">
                  {contact.photographerRole}
                </p>
              </div>
            </div>

            <Suspense fallback={<StatTilesSkeleton />}>
              <StatTiles locale={locale} />
            </Suspense>

            <Suspense fallback={<AgendaSkeleton />}>
              <AgendaWidget dict={dict} locale={locale} />
            </Suspense>
          </div>

          {/* Høyre: skjema */}
          <div className="h-full min-w-0">
            <ContactForm dict={dict} locale={locale} fields={fields} />
          </div>
        </div>
      </div>
    </section>
  );
}
