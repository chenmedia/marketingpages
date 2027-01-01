import type { Dictionary, Locale } from "@/lib/i18n";
import PlaceholderImage from "./PlaceholderImage";
import ContactForm, { type ContactFormFields } from "./ContactForm";
import { Suspense } from "react";
import AgendaWidget, { AgendaSkeleton } from "./AgendaWidget";
import { CLIENT_PORTAL_URL, contactEmail, postalAddressLine } from "@/lib/site";
import { SHOW_CALENDAR } from "@/lib/public-flags";

/*
  Booking-seksjonen à la TON: kontaktkort og kommende kalender til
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
  /*
    Kalenderen vises bare når flagget er på og feeden finnes. Da beholder
    kontaktkortet naturlig høyde, og kalenderen fyller resten av kolonnen.
    Uten kalender strekker kortet seg til samme høyde som skjemaet på lg+.
  */
  const calendarOn =
    SHOW_CALENDAR && Boolean(process.env.AGENDA_ICS_URL?.trim());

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
          {/* Venstre: kontaktkort og agenda */}
          <div className="flex min-w-0 flex-col gap-4 lg:h-full">
            {/*
              Kortet «Kai Chen / Eventfotograf» er skjult til et portrett
              finnes. Kontaktinformasjonen står som tekst.
            */}
            <div
              className={`flex flex-col rounded-2xl border border-cream/15 bg-cream/5 p-5 ${
                calendarOn ? "" : "lg:h-full lg:flex-1"
              }`}
            >
              <p className="meta-label text-sand">{contact.emailLabel}</p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-2 block text-lg font-bold leading-tight underline decoration-sand underline-offset-4"
              >
                {contactEmail}
              </a>
              <p className="meta-label mt-4 text-sand">{contact.addressLabel}</p>
              <p className="mt-2 text-sm text-sand">{postalAddressLine}</p>
              {CLIENT_PORTAL_URL ? (
                <div
                  className={`mt-4 border-t border-cream/15 pt-4 ${
                    calendarOn ? "" : "lg:mt-auto"
                  }`}
                >
                  <p className="meta-label text-sand">{contact.portalLabel}</p>
                  <p className="mt-2 text-sm text-sand">{contact.portalBody}</p>
                  <a
                    href={CLIENT_PORTAL_URL}
                    className="mt-2 inline-block text-sm text-sand underline decoration-sand underline-offset-4"
                  >
                    {contact.portalLink} <span aria-hidden>↗</span>
                  </a>
                </div>
              ) : null}
            </div>

            {calendarOn ? (
              <div className="flex min-h-0 flex-col lg:flex-1 [&>*]:h-full">
                <Suspense fallback={<AgendaSkeleton />}>
                  <AgendaWidget dict={dict} locale={locale} />
                </Suspense>
              </div>
            ) : null}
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
