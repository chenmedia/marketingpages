import type { NextConfig } from "next";
import { SHOW_NEWS } from "./lib/public-flags";

/*
  Content-Security-Policy.

  script-src tillater 'unsafe-inline' med vilje. Next legger inn egne
  bootstrap-skript i hver side, og den eneste måten å slippe unna på er en
  nonce per forespørsel. En nonce kan ikke bakes inn i en statisk side, så det
  ville tvunget alle fem offentlige sidene fra prerendret til server-rendret
  ved hvert treff. Valgt bort: siden rendrer ingen brukergenerert tekst, så
  det finnes ingen vei inn for et injisert skript i utgangspunktet.

  Resten håndheves fullt ut, og det er der verdien ligger:
    frame-ancestors  hindrer at siden legges i en iframe og klikkes for deg
    base-uri         hindrer at en injisert <base> flytter alle relative URL-er
    form-action      hindrer at et skjema postes til et fremmed domene
    connect-src      låser fetch/XHR til vårt eget og Supabase
    object-src       stenger <object> og <embed> helt
    frame-src        kun Bunny-spilleren, som lastes først når noen trykker play

  blob: og data: på img-src trengs av next/image.
*/
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "frame-src https://player.mediadelivery.net",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  /*
    React bruker eval i utvikling for å gjenskape kallstakker. Uten
    unsafe-eval hydrerer ikke klientkomponentene, og fanene i kalenderen
    kan ikke klikkes. Produksjon bruker ikke eval, så det slippes ikke inn
    der.
  */
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "connect-src 'self' https://*.supabase.co",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Overflødig ved siden av frame-ancestors, men gratis for gamle nettlesere
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/*
  Bildene fra Supabase Storage må godkjennes eksplisitt, ellers nekter
  next/image å ta URL-en.

  Merk samspillet med CSP-en over: img-src er 'self', og det holder kun fordi
  next/image serverer gjennom /_next/image på vårt eget domene. Settes
  `unoptimized`, går nettleseren rett til Supabase og CSP-en blokkerer bildet.
*/
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : "*.supabase.co";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: supabaseHost,
        pathname: "/storage/v1/object/public/site-images/**",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  /*
    Eventfoto og eventfilm ble slått sammen i /fotografering og
    /videoproduksjon. Gamle lenker og søkeresultater sendes videre. Disse
    kjøres før proxy.ts, så språk-rewriten ser bare den nye adressen.
  */
  async redirects() {
    /*
      Kategori-nøkler som ikke er URL-en. /fotografering/interior er den
      kjente 404-en. De andre er samme type avvik (nøkkel eller kortnavn
      mot ekte slug). Interne lenker bruker slug-en fra lib/photography.ts
      og lib/video.ts.
    */
    const alias = (source: string, destination: string) => [
      { source, destination, permanent: true as const },
      { source: `/en${source}`, destination: `/en${destination}`, permanent: true as const },
    ];

    return [
      { source: "/eventfoto", destination: "/fotografering/event", permanent: true },
      { source: "/en/eventfoto", destination: "/en/fotografering/event", permanent: true },
      { source: "/eventfilm", destination: "/videoproduksjon", permanent: true },
      { source: "/en/eventfilm", destination: "/en/videoproduksjon", permanent: true },
      ...alias("/fotografering/interior", "/fotografering/interior-og-eiendom"),
      ...alias("/fotografering/fashion", "/fotografering/fashion-og-ecommerce"),
      ...alias("/fotografering/studio", "/fotografering/bedriftsportrett"),
      {
        source: "/fotografering/kampanje-og-studio",
        destination: "/fotografering/bedriftsportrett",
        statusCode: 301,
      },
      {
        source: "/en/fotografering/kampanje-og-studio",
        destination: "/en/fotografering/bedriftsportrett",
        statusCode: 301,
      },
      ...alias("/videoproduksjon/event", "/videoproduksjon/eventfilm"),
      ...alias("/videoproduksjon/innhold", "/videoproduksjon/merkevarefilm"),
      {
        source: "/videoproduksjon/innholdsproduksjon",
        destination: "/videoproduksjon/merkevarefilm",
        statusCode: 301,
      },
      {
        source: "/en/videoproduksjon/innholdsproduksjon",
        destination: "/en/videoproduksjon/merkevarefilm",
        statusCode: 301,
      },
      ...alias("/videoproduksjon/mat", "/videoproduksjon/mat-og-drikke"),
      { source: "/privacy", destination: "/personvern", permanent: true },
      { source: "/en/personvern", destination: "/en/privacy", permanent: true },
      ...(SHOW_NEWS
        ? [
            { source: "/news", destination: "/nyheter", permanent: true },
            { source: "/en/nyheter", destination: "/en/news", permanent: true },
          ]
        : [
            { source: "/news", destination: "/", permanent: false },
            { source: "/nyheter", destination: "/", permanent: false },
            { source: "/en/news", destination: "/en", permanent: false },
            { source: "/en/nyheter", destination: "/en", permanent: false },
          ]),
      /*
        Gamle Squarespace-adresser. chenphoto.space og chenmedia.no sendte
        undersidene videre med samme sti.
      */
      { source: "/contact", destination: "/#kontakt", statusCode: 301 },
      { source: "/about", destination: "/#om", statusCode: 301 },
      { source: "/selected-clients", destination: "/prosjekter", statusCode: 301 },
      { source: "/events", destination: "/fotografering/event", statusCode: 301 },
      { source: "/cars", destination: "/fotografering/bil", statusCode: 301 },
      { source: "/portraits", destination: "/fotografering/bedriftsportrett", statusCode: 301 },
      { source: "/audi-q7", destination: "/fotografering/bil", statusCode: 301 },
      { source: "/audi-etron", destination: "/fotografering/bil", statusCode: 301 },
      { source: "/hongqi-ehs9", destination: "/fotografering/bil", statusCode: 301 },
      { source: "/marcusbil", destination: "/fotografering/bil", statusCode: 301 },
      { source: "/new-gallery-2", destination: "/fotografering/event", statusCode: 301 },
      { source: "/oslo-business-forum-2022", destination: "/fotografering/event", statusCode: 301 },
      { source: "/mfo-kanalbattle-2022", destination: "/fotografering/event", statusCode: 301 },
      { source: "/black-lives-matter-demonstrasjon-oslo-2020", destination: "/fotografering/event", statusCode: 301 },
      { source: "/lga-sommerfest-2019", destination: "/fotografering/event", statusCode: 301 },
      { source: "/lanseringsfest-1054-entertainement", destination: "/fotografering/event", statusCode: 301 },
      { source: "/mangfoldsledelse-2018", destination: "/fotografering/event", statusCode: 301 },
      { source: "/venture-cup-2018-oslo-local-finale", destination: "/fotografering/event", statusCode: 301 },
      { source: "/matoma-one-in-a-million-documentary-premiere", destination: "/fotografering/event", statusCode: 301 },
      { source: "/science-for-society", destination: "/fotografering/event", statusCode: 301 },
      { source: "/sensibel-panasound-intimkonsert", destination: "/fotografering/event", statusCode: 301 },
      { source: "/opplevoslo2018-oslo-bymiljetaten", destination: "/fotografering/event", statusCode: 301 },
      { source: "/oslo-bymiljetaten", destination: "/fotografering/event", statusCode: 301 },
      { source: "/festival-uten-navn-2019", destination: "/fotografering/event", statusCode: 301 },
      { source: "/hvalstrandfestivalen-2019", destination: "/fotografering/event", statusCode: 301 },
      { source: "/pepsi-max-x-yafestivalen-ringnes-as", destination: "/fotografering/event", statusCode: 301 },
      { source: "/start-challenge", destination: "/fotografering/event", statusCode: 301 },
      { source: "/awan-the-plus-runway-show-2022", destination: "/fotografering/fashion-og-ecommerce", statusCode: 301 },
      { source: "/nmwushu2018", destination: "/fotografering/sport", statusCode: 301 },
      { source: "/asif-portrait", destination: "/fotografering/bedriftsportrett", statusCode: 301 },
      { source: "/asif-fazli-portrait", destination: "/fotografering/bedriftsportrett", statusCode: 301 },
      { source: "/iselin-angelika-tale-portrait", destination: "/fotografering/bedriftsportrett", statusCode: 301 },
      { source: "/jasmin-portrait", destination: "/fotografering/bedriftsportrett", statusCode: 301 },
      { source: "/turab-awan", destination: "/fotografering/bedriftsportrett", statusCode: 301 },
      { source: "/new-gallery", destination: "/prosjekter", statusCode: 301 },
      { source: "/new-gallery-1", destination: "/prosjekter", statusCode: 301 },
      { source: "/aker-brygge-by-day", destination: "/prosjekter", statusCode: 301 },
      { source: "/aker-brygge-by-night", destination: "/prosjekter", statusCode: 301 },
      { source: "/golden-hour-frognerfrognerparken", destination: "/prosjekter", statusCode: 301 },
      { source: "/london-january-2018", destination: "/prosjekter", statusCode: 301 },
      { source: "/stre-july-2018", destination: "/prosjekter", statusCode: 301 },
      { source: "/opera-sunny-shoot", destination: "/prosjekter", statusCode: 301 },
      { source: "/smoke-effects", destination: "/prosjekter", statusCode: 301 },
      { source: "/stilyagi-team-shoot", destination: "/prosjekter", statusCode: 301 },
    ];
  },
};

export default nextConfig;
