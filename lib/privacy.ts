import type { Locale } from "./i18n";

/*
  Personvernerklæring. Kai har bekreftet innholdet. Dette er ikke juridisk
  rådgivning, men det er teksten som skal stå.

  Bekreftet av Kai:
    - Behandlingsansvarlig: Chen Media AS, org.nr. 830 162 232
      (kilde: Proff/Brønnøysundregistrene). Adresse: Østerdalsgata 1B, 0658 Oslo.
    - Kontakt: kai@chenmedia.no
    - Lagring: henvendelser beholdes uten fast slettefrist, som kundehistorikk.
      IP slettes etter 30 dager. Den registrerte kan be om sletting, med mindre
      vi er pålagt å beholde opplysningene (for eksempel bokføringsregler).
    - Databehandlere, navngitt i «Hvem som får tilgang»:
        Vercel (drift av nettstedet)
        Supabase (lagring av henvendelser)
        HubSpot (kundeoppfølging)
        Slack (internt varsel om nye henvendelser)
        Google (Google Workspace, inkludert Gmail og Google Disk: e-post og fillagring)
        Pixieset (levering av bilder og gallerier til kunder)
        Vimeo (filmspilleren, først når den besøkende trykker play)
    - Markedsføringssamtykke: den valgfrie avkrysningen i kontaktskjemaet
      beholdes slik den er.

  Ingen åpne punkter. PRIVACY_POLICY_IS_DRAFT er false, så siden ikke lenger
  merkes som utkast.
*/
export const PRIVACY_POLICY_IS_DRAFT = false;

export type PrivacySection = {
  heading: string;
  paragraphs: string[];
};

export type PrivacyCopy = {
  title: string;
  description: string;
  intro: string;
  sections: PrivacySection[];
  contactHeading: string;
  contactBody: string;
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  no: {
    title: "Personvernerklæring",
    description:
      "Slik behandler Chen Media AS i Oslo personopplysninger fra kontaktskjemaet på nettstedet. Erklæringen gjelder besøkende og deg som tar kontakt.",
    intro:
      "Her står det hvordan Chen Media behandler personopplysninger når du bruker nettstedet og kontaktskjemaet. Erklæringen gjelder deg som besøker siden, og deg som tar kontakt med oss.",
    sections: [
      {
        heading: "Hvem som er ansvarlig",
        paragraphs: [
          "Chen Media AS, org.nr. 830 162 232, er behandlingsansvarlig for personopplysningene som samles inn via dette nettstedet. Vi er et fotofirma basert i Oslo, og vi jobber med foto og film.",
        ],
      },
      {
        heading: "Hva vi samler inn",
        paragraphs: [
          "Når du sender inn kontaktskjemaet, ber vi om navn, organisasjon, e-postadresse og en melding om oppdraget. Hvis du krysser av for det, lagrer vi også at du vil motta e-post fra oss om tjenester og relevant innhold. Avkrysningen er frivillig. Du kan sende inn skjemaet uten å krysse av.",
          "Vi lagrer også tidspunkt, språk og hvilken side henvendelsen kom fra. Fulgte det med en henvisningsadresse eller kampanjekoder i lenken du kom fra, kan de bli lagret sammen med henvendelsen.",
          "For å begrense misbruk lagrer vi IP-adressen din. Den slettes etter 30 dager. Vi ber ikke om fødselsnummer, betalingsinformasjon eller andre særlige kategorier av personopplysninger i skjemaet.",
        ],
      },
      {
        heading: "Hvorfor vi gjør det",
        paragraphs: [
          "Vi bruker opplysningene for å svare på henvendelsen din og følge opp forespørselen, for eksempel med et tilbud.",
          "Rettslig grunnlag for å behandle henvendelsen er personvernforordningen artikkel 6 nr. 1 bokstav b, fordi du ber oss om noe før en eventuell avtale. Der det passer bedre, bruker vi artikkel 6 nr. 1 bokstav f, berettiget interesse i å svare på henvendelser til virksomheten.",
          "E-post du selv har samtykket til, sender vi med grunnlag i samtykke, artikkel 6 nr. 1 bokstav a. Du kan trekke samtykket tilbake når som helst. Det påvirker ikke svaret på henvendelsen du allerede har sendt.",
        ],
      },
      {
        heading: "Hvor lenge vi lagrer",
        paragraphs: [
          "Vi lagrer henvendelsen uten en fast slettefrist, som en del av kundehistorikken og for å følge opp kundeforholdet. Du kan når som helst be oss slette henvendelsen, og det gjør vi, med mindre vi er pålagt å beholde den, for eksempel etter bokføringsreglene. IP-adressen slettes etter 30 dager.",
        ],
      },
      {
        heading: "Hvem som får tilgang",
        paragraphs: [
          "Opplysningene brukes av Chen Media for å svare deg. Disse leverandørene behandler dem på våre vegne: Vercel drifter nettstedet. Supabase lagrer henvendelsene. HubSpot brukes til kundeoppfølging av henvendelser. Slack varsler oss internt når en ny henvendelse kommer inn. Google (Google Workspace, med Gmail og Google Disk) brukes til e-post og fillagring. Pixieset leverer bilder og gallerier til kundene.",
          "Når du trykker play på en film, henter nettleseren spilleren fra Vimeo. Da mottar Vimeo tekniske opplysninger, blant annet IP-adressen din, og kan sette egne informasjonskapsler. Spilleren lastes ikke før du trykker play. Vi ber Vimeo om ikke å bruke avspillingen til sporing.",
          "Noen av disse leverandørene kan behandle opplysninger utenfor EU/EØS. Overføringen bygger da på EUs standardkontraktsklausuler eller et annet lovlig grunnlag for overføring.",
          "Vi selger ikke opplysningene. Vi bruker dem ikke til markedsføring med mindre du selv har bedt om å høre fra oss.",
        ],
      },
      {
        heading: "Informasjonskapsler",
        paragraphs: [
          "Vi setter én informasjonskapsel, chenmedia_locale, som husker språkvalget ditt i nettleseren. Den brukes ikke til annonsering.",
          "Når du fyller ut skjemaet, kan nettleseren midlertidig huske hvilken side du kom fra, i denne fanen, slik at vi kan se hvor henvendelsen startet. Det slettes når fanen lukkes, og det sendes bare med hvis du selv sender inn skjemaet.",
          "Slik nettstedet er bygget nå, setter vi ikke informasjonskapsler for analyse eller annonsering.",
          "Vi bruker Vercel Web Analytics til aggregert besøksstatistikk. Tjenesten setter ikke informasjonskapsler.",
          "Vimeo-spilleren lastes først når du trykker play. Da kan Vimeo sette egne informasjonskapsler i nettleseren din. Vi setter dem ikke selv.",
        ],
      },
      {
        heading: "Rettighetene dine",
        paragraphs: [
          "Du kan be om innsyn i opplysningene vi har om deg, og du kan be oss rette eller slette dem. Du kan også be om begrensning av behandlingen, protestere mot behandling som bygger på berettiget interesse, og be om å få utlevert opplysninger du selv har gitt oss.",
          "Du kan klage til Datatilsynet hvis du mener vi behandler opplysningene dine feil.",
        ],
      },
    ],
    contactHeading: "Kontakt",
    contactBody: "Vil du bruke rettighetene dine, eller har du spørsmål om personvern, skriv til oss på",
  },
  en: {
    title: "Privacy policy",
    description:
      "How Chen Media in Oslo handles personal data from the contact form on this website. The policy applies to visitors and to people who get in touch.",
    intro:
      "This page explains how Chen Media handles personal data when you use the website and the contact form. It applies to people who visit the site and to people who get in touch.",
    sections: [
      {
        heading: "Who is responsible",
        paragraphs: [
          "Chen Media AS, organisation number 830 162 232, is the controller for personal data collected through this website. We are an Oslo-based photo and film company.",
        ],
      },
      {
        heading: "What we collect",
        paragraphs: [
          "When you submit the contact form, we ask for your name, organisation, email address and a message about the job. If you tick the box, we also store that you would like emails from us about services and relevant content. The box is optional. You can submit the form without ticking it.",
          "We also store the time, the language and the page the enquiry came from. If the link you arrived from included a referrer or campaign parameters, those can be stored with the enquiry.",
          "To limit abuse we store your IP address. It is deleted after 30 days. The form does not ask for a national identity number, payment details or other special categories of personal data.",
        ],
      },
      {
        heading: "Why we do it",
        paragraphs: [
          "We use the details to reply to your enquiry and follow it up, for example with a quote.",
          "The legal basis for handling the enquiry is GDPR Article 6(1)(b), because you are asking us to do something before a possible contract. Where that fits less well, we rely on Article 6(1)(f), a legitimate interest in replying to enquiries sent to the business.",
          "Emails you have agreed to receive are sent on the basis of consent, Article 6(1)(a). You can withdraw that consent at any time. Withdrawing it does not affect the reply to the enquiry you already sent.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep the enquiry without a fixed deletion period, as part of our customer history and to follow up the customer relationship. You can ask us to delete your enquiry at any time, and we will do so unless we are required to keep it, for example under bookkeeping rules. The IP address is deleted after 30 days.",
        ],
      },
      {
        heading: "Who can see it",
        paragraphs: [
          "Chen Media uses the details to reply to you. These suppliers process them on our behalf: Vercel hosts the website. Supabase stores the enquiries. HubSpot is used for customer relationship management and follow-up of enquiries. Slack sends an internal notification when a new enquiry comes in. Google (Google Workspace, including Gmail and Google Drive) is used for email and file storage. Pixieset delivers photos and galleries to clients.",
          "When you press play on a film, the browser loads the player from Vimeo. Vimeo then receives technical data, including your IP address, and may set its own cookies. The player is not loaded until you press play. We ask Vimeo not to use the playback for tracking.",
          "Some of these suppliers may process data outside the EU/EEA. In that case, transfers are based on the EU standard contractual clauses or another lawful transfer basis.",
          "We do not sell the details. We do not use them for marketing unless you have asked to hear from us.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We set one cookie, chenmedia_locale, which remembers your language choice in the browser. It is not used for advertising.",
          "While you fill in the form, the browser can temporarily remember which page you came from, in this tab, so we can see where the enquiry started. That is cleared when the tab closes, and it is only sent if you submit the form yourself.",
          "As the site is built today, we do not set cookies for analytics or advertising.",
          "We use Vercel Web Analytics for aggregated visit statistics. It does not set cookies.",
          "The Vimeo player loads only when you press play. Vimeo may then set its own cookies in your browser. We do not set those cookies ourselves.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask for a copy of the personal data we hold about you, and you can ask us to correct or delete it. You can also ask us to restrict the processing, object to processing based on legitimate interest, and ask for a copy of the information you gave us.",
          "You can complain to the Norwegian Data Protection Authority (Datatilsynet) if you believe we are handling your data wrongly.",
        ],
      },
    ],
    contactHeading: "Contact",
    contactBody: "To use your rights, or if you have a question about privacy, email us at",
  },
};
