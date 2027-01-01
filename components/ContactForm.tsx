"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicPath } from "@/lib/i18n";
import type { Dictionary, Locale } from "@/lib/i18n";
import { contactEmail, privacyPath } from "@/lib/site";
import { submitEnquiry, type EnquiryState } from "@/app/[locale]/actions";

export type ContactFormFields = {
  message: string;
  messageHint: string;
  messagePh: string;
};

/*
  Skjemakort à la TONs kontaktseksjon: eget kort med skygge, TON-feltstil,
  grønne haker og fullbredde-knapp.

  Innsendingen går til en Server Action, som lagrer henvendelsen i Supabase og
  videresender den til HubSpot. Vi bruker med vilje IKKE HubSpots egen
  embed-snutt: den tegner sitt eget skjema og ville byttet ut designet her, i
  tillegg til å bryte script-src og connect-src i next.config.ts.

  Vanlig <form method="POST">, så skjemaet virker også uten JavaScript.
  action="" er Next sin Server Action: posten går til samme URL med
  action-id i skjulte felt, ikke til et manglende endepunkt. Lagring krever
  Supabase. Uten den får den besøkende feilmeldingen og e-postlenken under.
*/
/*
  Hvor besøket startet, fanget ved første sidevisning i fanen.

  Førstetreff, ikke sistetreff: kommer noen fra en annonselenke til
  /eventfoto og deretter klikker seg til forsiden før de sender inn, er det
  annonsen som skaffet henvendelsen. Uten sessionStorage ville vi bare sett
  at de kom fra vår egen forside, altså ingenting.

  Leses her og ikke med useSearchParams(): den hooken tvinger siden ut av
  statisk render, og de fem offentlige sidene skal forbli prerendret.

  sessionStorage er førsteparts, tømmes når fanen lukkes, og brukes kun til å
  tilskrive en henvendelse den besøkende selv sender. Den følger ingen på
  tvers av nettsteder. Kaster i privat modus i enkelte nettlesere, derfor
  try/catch: attribusjon skal aldri stå i veien for en innsending.
*/
const TOUCH_KEY = "chenmedia_attribution";

function firstTouch(): string {
  try {
    const stored = sessionStorage.getItem(TOUCH_KEY);
    if (stored) return stored;

    const params = new URLSearchParams(window.location.search);
    const data = {
      referrer: document.referrer || null,
      landingPath: window.location.pathname || null,
      utmSource: params.get("utm_source"),
      utmMedium: params.get("utm_medium"),
      utmCampaign: params.get("utm_campaign"),
    };
    const json = JSON.stringify(data);
    sessionStorage.setItem(TOUCH_KEY, json);
    return json;
  } catch {
    return "";
  }
}

export default function ContactForm({
  dict,
  locale,
  fields,
}: {
  dict: Dictionary;
  locale: Locale;
  /** Overstyrer meldingsfeltet på tjenestesider. Forsiden bruker ordboken. */
  fields?: ContactFormFields;
}) {
  const { form } = dict.contact;
  const messageLabel = fields?.message ?? form.message;
  const messageHint = fields?.messageHint ?? form.messageHint;
  const messagePh = fields?.messagePh ?? form.messagePh;
  const [state, action, pending] = useActionState<EnquiryState, FormData>(
    submitEnquiry,
    {}
  );

  /*
    Tidsstempel for å avvise innsendinger som kommer for raskt til å være
    skrevet av et menneske.

    Settes på DOM-noden etter montering, ikke under render: serveren og
    klienten ville fått hvert sitt Date.now() og hydreringen hadde spriket.
    Via ref og ikke state, siden verdien aldri skal utløse en ny render.
    Uten JavaScript står feltet tomt, og sjekken hoppes over.
  */
  const renderedAt = useRef<HTMLInputElement>(null);
  const attribution = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (renderedAt.current) renderedAt.current.value = String(Date.now());
    if (attribution.current) attribution.current.value = firstTouch();
  }, []);

  // Serveren ser den interne stien etter rewriten i proxy.ts, ikke den offentlige.
  const sourcePath = publicPath(usePathname());

  const card =
    "flex flex-col gap-5 rounded-2xl border border-cream/[0.12] bg-ink/80 p-8 shadow-2xl shadow-black/40 backdrop-blur-md md:gap-8 lg:h-full";

  const field =
    "w-full rounded-lg border border-cream/20 bg-cream/10 px-4 py-3 text-sm text-cream placeholder:text-sand focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cream";

  if (state.ok) {
    return (
      <div id="kontaktskjema" role="status" className={`${card} items-center justify-center text-center`}>
        <p className="text-2xl" aria-hidden="true">
          <span className="text-green-400">✓</span>
        </p>
        <p className="text-lg font-bold text-cream">{form.successTitle}</p>
        <p className="max-w-sm text-sm text-sand">{form.successBody}</p>
      </div>
    );
  }

  return (
    <form id="kontaktskjema" action={action} className={card}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="sourcePath" value={sourcePath} />
      <input type="hidden" name="renderedAt" ref={renderedAt} defaultValue="" />
      <input type="hidden" name="formKey" value="contact" />
      <input type="hidden" name="attribution" ref={attribution} defaultValue="" />

      <div className="grid gap-5 sm:grid-cols-2 md:gap-8">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-cream">
            {form.name}
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            maxLength={200}
            placeholder={form.namePh}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="contact-org" className="mb-2 block text-sm font-medium text-cream">
            {form.org}
          </label>
          <input
            id="contact-org"
            name="org"
            required
            autoComplete="organization"
            maxLength={200}
            placeholder={form.orgPh}
            className={field}
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-cream">
          {form.email}
        </label>
        <input
          id="contact-email"
          name="email"
          required
          type="email"
          autoComplete="email"
          maxLength={320}
          placeholder={form.emailPh}
          className={field}
        />
      </div>
      <div className="flex flex-col lg:min-h-0 lg:flex-1">
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-cream">
          {messageLabel}{" "}
          <span className="text-sand">{messageHint}</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          placeholder={messagePh}
          rows={6}
          className={`${field} h-[180px] resize-none md:h-[252px] lg:h-auto lg:min-h-[252px] lg:flex-1`}
        />
      </div>

      {/*
        Honeypot mot spam-boter, skjult for mennesker. Utfylt felt gir en
        innsending som ser vellykket ut utenfra, men som ikke lagres. En
        feilmelding ville bare vært gratis opplæring for boten.
      */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs text-sand md:pt-2">
        {form.points.map((point) => (
          <span key={point} className="flex items-center gap-1">
            <span className="text-green-400">✓</span> {point}
          </span>
        ))}
      </div>

      {/*
        Samtykke til markedsføring. Valgfritt og uhuket fra start, og aldri en
        betingelse for å sende inn: dette gjelder e-post vi sender senere,
        ikke svaret på henvendelsen.
      */}
      <label className="flex items-start gap-2.5 text-xs text-sand">
        <input
          type="checkbox"
          name="marketingConsent"
          /*
            colorScheme: dark får nettleseren til å tegne den native boksen
            mørk. Uten den blir den hvit og roper høyere enn knappen på et
            kort som ellers er cream-på-ink.
          */
          style={{ colorScheme: "dark" }}
          className="mt-0.5 h-4 w-4 shrink-0 accent-cream"
        />
        <span>{form.consent}</span>
      </label>

      {state.error && (
        <p role="alert" className="text-center text-xs text-red-300">
          {form.errors[state.error]}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-cream py-4 text-base font-bold text-ink shadow-lg shadow-black/30 transition-colors hover:bg-bone disabled:opacity-60"
      >
        {pending ? form.sending : `${form.submit} →`}
      </button>

      <div className="flex flex-col items-center gap-2 pt-1">
        <p className="text-center text-xs leading-snug text-sand">
          {dict.contact.direct}{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream"
          >
            {contactEmail}
          </a>
        </p>
        <p className="text-center text-[11px] leading-snug text-sand">
          {form.privacy}{" "}
          <Link
            href={privacyPath(locale)}
            className="underline decoration-sand/50 underline-offset-2 transition-colors hover:text-cream"
          >
            {form.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
