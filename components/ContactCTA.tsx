import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import PlaceholderImage from "./PlaceholderImage";
import { LogoMark } from "./Logo";
import ContactForm, { type ContactFormFields } from "./ContactForm";
import { Suspense } from "react";
import AgendaWidget, { AgendaSkeleton } from "./AgendaWidget";
import { CLIENT_PORTAL_URL, contactEmail, postalAddressLine } from "@/lib/site";
import { agendaStatsVisible, publicCalendarVisible } from "@/lib/public-flags";
import { getAgendaData } from "@/lib/agenda/queries";
import { getSiteStats } from "@/lib/stats/queries";
import { resolveStatTiles } from "@/lib/stats/tiles";

/*
  Kalenderkortet. true viser fotoet av Kai foran Colosseum kino.
  Sett til false for å gå tilbake til logomerket.
*/
const CALENDAR_CARD_PHOTO = true;

/*
  Booking-seksjonen à la TON: portrett, tall og kalender til venstre,
  skjema til høyre. Mørk avslutning på alle sider (id="kontakt").
*/
export default async function ContactCTA({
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
  const calendarOn = publicCalendarVisible();
  const tiles =
    calendarOn && agendaStatsVisible()
      ? resolveStatTiles({
          stats: (await getAgendaData()).stats,
          labels: {
            assignments: contact.statsAssignments,
            clients: contact.statsClients,
            countries: contact.statsCountries,
          },
          admin: await getSiteStats(),
        })
      : [];

  return (
    <section id="kontakt" data-tone="dark" className="scroll-mt-24 relative overflow-hidden bg-ink text-cream">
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
      <div className="relative mx-auto max-w-[75rem] px-4 py-24 sm:px-6">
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
          <div className="flex min-w-0 flex-col gap-4 lg:h-full">
            {calendarOn ? (
              <>
                <figure className="relative aspect-video overflow-hidden rounded-2xl border border-cream/10 bg-ink">
                  {CALENDAR_CARD_PHOTO ? (
                    <>
                      <Image
                        src="/images/team/kai-colosseum.webp"
                        alt={
                          locale === "no"
                            ? "Kai Chen foran Colosseum kino med kamera på stativ"
                            : "Kai Chen in front of Colosseum cinema with a camera on a tripod"
                        }
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover"
                        style={{ objectPosition: "57% 52%" }}
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/85 to-transparent"
                      />
                    </>
                  ) : (
                    <>
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(232,220,196,0.16),transparent_58%)]"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-soft-light [background-image:radial-gradient(rgba(255,255,255,0.55)_0.6px,transparent_0.7px)] [background-size:3px_3px]"
                      />
                      <div className="absolute inset-0 flex items-center justify-center pb-10 text-cream/90">
                        <LogoMark className="size-28 sm:size-32" />
                      </div>
                    </>
                  )}
                  <figcaption className="absolute inset-x-4 bottom-4 text-cream">
                    <p className="text-lg font-bold leading-tight">
                      {contact.portraitName} {contact.portraitAccent}
                    </p>
                    <p className="mt-0.5 text-sm text-cream/90">{contact.portraitRole}</p>
                  </figcaption>
                </figure>

                {tiles.length > 0 ? (
                  <div
                    className={`grid gap-2 ${
                      tiles.length === 1
                        ? "grid-cols-1"
                        : tiles.length === 2
                          ? "grid-cols-2"
                          : "grid-cols-3"
                    }`}
                  >
                    {tiles.map((tile) => (
                      <StatTile key={tile.key} value={tile.value} label={tile.label} />
                    ))}
                  </div>
                ) : null}

                <div className="flex min-h-0 flex-col lg:flex-1 [&>*]:h-full">
                  <Suspense fallback={<AgendaSkeleton />}>
                    <AgendaWidget dict={dict} locale={locale} />
                  </Suspense>
                </div>
              </>
            ) : (
              <ContactCard dict={dict} stretch />
            )}
          </div>

          <div className="flex min-w-0 flex-col lg:h-full">
            <ContactForm dict={dict} locale={locale} fields={fields} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-cream/10 bg-cream/[0.04] px-2 py-3 text-center">
      <p className="text-2xl font-bold tabular-nums leading-none">{value}</p>
      <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wide text-sand">
        {label}
      </p>
    </div>
  );
}

function ContactCard({
  dict,
  stretch = false,
}: {
  dict: Dictionary;
  stretch?: boolean;
}) {
  const { contact } = dict;
  return (
    <div
      className={`flex flex-col rounded-2xl border border-cream/15 bg-cream/5 p-5 ${
        stretch ? "lg:h-full lg:flex-1" : ""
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
        <div className={`mt-4 border-t border-cream/15 pt-4 ${stretch ? "lg:mt-auto" : ""}`}>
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
  );
}
