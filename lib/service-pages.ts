import type { Locale } from "@/lib/i18n";
import { PHOTO_BASE_PATH } from "@/lib/photography";

type Text = Record<Locale, string>;

export type ServiceImage = {
  src: string;
  alt: Text;
  width: number;
  height: number;
  /** object-position for the wide hero crop */
  focal?: string;
  /** object-position when a landscape crop still cuts the sides */
  focalMobile?: string;
};

export type ServiceSection = {
  heading: Text;
  paragraphs: Text[];
  image?: ServiceImage;
};

export type ServiceCase = {
  title: Text;
  body: Text;
  image?: ServiceImage;
};

export type ServiceFaq = {
  q: Text;
  a: Text;
};

export type ServicePage = {
  slug: string;
  h1: Text;
  metaTitle: Text;
  metaDescription: Text;
  lead: Text;
  hero: ServiceImage;
  sections: ServiceSection[];
  casesHeading: Text;
  cases: ServiceCase[];
  faqHeading: Text;
  faq: ServiceFaq[];
  related: { href: string; label: Text }[];
  enquiryHeading: Text;
  video?: {
    filmId: string;
    label: Text;
  };
};

const img = (
  src: string,
  width: number,
  height: number,
  no: string,
  en: string,
  focal?: string,
  focalMobile?: string
): ServiceImage => ({ src, width, height, alt: { no, en }, focal, focalMobile });

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "konferanse-og-messe",
    h1: { no: "Konferanse og messe", en: "Conference and trade show" },
    metaTitle: {
      no: "Konferanse og messe | Foto og film | Chen Media",
      en: "Conference and trade show photography | Chen Media",
    },
    metaDescription: {
      no: "Konferansefotograf og messefotograf i Oslo, også til frokostmøte og seminar. Bildene kan leveres underveis eller til avtalt tid.",
      en: "Conference and trade show photographer in Oslo, including breakfast meetings and seminars. Images can be delivered during the event or at the agreed time.",
    },
    lead: {
      no: "En konferanse eller messe tar lang tid å planlegge, og selve dagene går fort. Vi fotograferer konferanser og messer i Oslo og resten av landet, etter en avtalt bildeliste.",
      en: "A conference or trade show takes a long time to plan, and the days themselves pass quickly. We photograph conferences and trade shows in Oslo and across Norway, from an agreed shot list.",
    },
    hero: img(
      "/portfolio/event/obf-1.webp",
      2048,
      1365,
      "Panelsamtale på scenen foran en fullsatt sal",
      "A panel discussion on stage in front of a full room",
      "42% 0%",
      "0% 20%"
    ),
    sections: [
      {
        heading: {
          no: "Konferansefoto: scene, sal og pauser",
          en: "Conference photography: stage, room and breaks",
        },
        paragraphs: [
          {
            no: "Gode konferansebilder handler om mer enn en foredragsholder bak en talerstol. På scenen følger vi innlegget og reaksjonen i salen. I pausene tar vi med samtalene, slik at sponsorene også blir synlige.",
            en: "Strong conference photography is about more than a speaker behind a lectern. On stage we follow the talk and the reaction in the room. During the breaks we include the conversations, so sponsors are visible too.",
          },
        ],
      },
      {
        heading: {
          no: "Messefoto for arrangører og utstillere",
          en: "Trade show photography for organisers and exhibitors",
        },
        paragraphs: [
          {
            no: "Som messearrangør trenger dere bilder som viser både hallen og møtene mellom mennesker. Som utstiller følger vi standen, fra oppsett før dørene åpner til samtalen med en besøkende. Vi tar oppdrag både for hele messen og for enkeltutstillere.",
            en: "As a trade show organiser you need images that show both the hall and the meetings between people. As an exhibitor we follow your stand, from setup before the doors open to a conversation with a visitor. We work for organisers covering the whole show and for individual exhibitors.",
          },
          {
            no: "Vi tilbyr 1–2 timer, halv dag, hel dag eller flere dager, også når dere bare vil ha dekket egen stand.",
            en: "We offer 1–2 hours, half a day, a full day or several days, including when you only want your own stand covered.",
          },
        ],
        image: img(
          "/portfolio/event/obf-4.webp",
          2400,
          1600,
          "Deltakere med navneskilt i samtale ved en utstillerstand",
          "Attendees with name badges talking at an exhibitor stand"
        ),
      },
      {
        heading: {
          no: "Frokostmøter og seminarer",
          en: "Breakfast meetings and seminars",
        },
        paragraphs: [
          {
            no: "Frokostmøter og seminarer er kortere enn en konferanse, men bildene skal fortsatt vise hvem som var der og hva som ble sagt. Én fotograf er ofte nok. Vi kommer før gjestene og leverer et utvalg som kan brukes i etterkant av møtet.",
            en: "Breakfast meetings and seminars are shorter than a conference, but the images still need to show who was there and what was said. One photographer is often enough. We arrive before the guests and deliver a selection you can use after the meeting.",
          },
        ],
      },
      {
        heading: {
          no: "Slik jobber vi før, under og etter",
          en: "How we work before, during and after",
        },
        paragraphs: [
          {
            no: "Når datoen er bekreftet, går vi gjennom kjøreplanen og avtaler hva som må prioriteres. Teamet settes sammen etter antall scener og parallelle sesjoner. På dagen er vi rigget før første gjest, og vi beveger oss diskret slik at programmet ikke blir forstyrret.",
            en: "Once the date is confirmed, we walk through the schedule and agree what needs to be prioritised. The team is put together according to the number of stages and parallel sessions. On the day we are ready before the first guest, and we move discreetly so the programme is not disturbed.",
          },
          {
            no: "Vi kan levere underveis i arrangementet, nesten i sanntid. Høydepunkter kommer kort tid etter, og hele galleriet samme dag eller innen tre virkedager. Bildene leveres i et nettgalleri, sortert og klargjort for nett og trykk.",
            en: "We can deliver during the event, close to real time. Highlights follow shortly afterwards, and the full gallery the same day or within three working days. Images are delivered in an online gallery, sorted and prepared for web and print.",
          },
        ],
      },
      {
        heading: {
          no: "Oppdrag i utlandet",
          en: "Assignments abroad",
        },
        paragraphs: [
          {
            no: "Vi tar også oppdrag utenfor Norge. På CIIE i Shanghai fotograferte vi standen og møtene på gulvet. I Stockholm har vi fotografert en Snap-konferanse, og for SNÖ har vi dokumentert Tech Excursion. Samme planlegging gjelder når teamet reiser, med diskret dekning og levering til avtalt tid.",
            en: "We also take assignments outside Norway. At CIIE in Shanghai we photographed the stand and the meetings on the floor. In Stockholm we have photographed a Snap conference, and for SNÖ we documented Tech Excursion. The same planning applies when the team travels, with discreet coverage and delivery at the agreed time.",
          },
        ],
        image: img(
          "/portfolio/tjenester/ciie-stand.webp",
          2000,
          1333,
          "Utstillerstand under CIIE i Shanghai",
          "An exhibitor stand at CIIE in Shanghai"
        ),
      },
      {
        heading: {
          no: "Foto og eventfilm fra samme dag",
          en: "Photo and event film from the same day",
        },
        paragraphs: [
          {
            no: "Mange arrangører vil ha både bilder og film. Vi kan stille med fotograf og videograf etter én felles plan, slik at stillbilder og eventfilm henger sammen. Chen Media holder til i Østerdalsgata 1B i Oslo og er medlem av Norges Fotografforbund. Dere får én fast kontaktperson fra første forespørsel til ferdig leveranse.",
            en: "Many organisers want both photography and film. We can provide a photographer and videographer working from one shared plan, so stills and event film hang together. Chen Media is based at Østerdalsgata 1B in Oslo and is a member of Norges Fotografforbund. You have one dedicated contact from the first enquiry to final delivery.",
          },
        ],
      },
    ],
    casesHeading: { no: "Utvalgte oppdrag", en: "Selected assignments" },
    cases: [
      {
        title: { no: "Oslo Business Forum, konferanse og expo", en: "Oslo Business Forum, conference and expo" },
        body: {
          no: "Fotografi fra konferansen, med scenen og salen i samme dekning.",
          en: "Photography from the conference, with the stage and the room in the same coverage.",
        },
      },
      {
        title: { no: "Startuplab, Oslo Innovation Week", en: "Startuplab, Oslo Innovation Week" },
        body: {
          no: "Bilder fra arrangementer under Oslo Innovation Week, blant annet Startuplab Summit.",
          en: "Images from events during Oslo Innovation Week, including Startuplab Summit.",
        },
      },
      {
        title: { no: "Oslo&Co, Career Day", en: "Oslo&Co, Career Day" },
        body: {
          no: "Foto og film fra Career Day, med panelsamtalen og minglingen etterpå.",
          en: "Photography and film from Career Day, covering the panel discussion and the networking afterwards.",
        },
      },
      {
        title: { no: "Snapchat, Snap Focus", en: "Snapchat, Snap Focus" },
        body: {
          no: "Konferanse fotografert fra scenen og salen.",
          en: "A conference photographed from the stage and the room.",
        },
      },
      {
        title: { no: "CIIE, Shanghai", en: "CIIE, Shanghai" },
        body: {
          no: "Messefoto fra standen under CIIE.",
          en: "Trade show photography of the stand at CIIE.",
        },
        image: img(
          "/portfolio/tjenester/ciie-stand.webp",
          2000,
          1333,
          "Stand på messeområdet under CIIE",
          "A stand on the exhibition floor at CIIE"
        ),
      },
      {
        title: { no: "Snapchat, Stockholm", en: "Snapchat, Stockholm" },
        body: {
          no: "Konferanse i Stockholm, fotografert fra salen mot scenen.",
          en: "A conference in Stockholm, photographed from the room towards the stage.",
        },
        image: img(
          "/portfolio/tjenester/snap-stockholm.webp",
          2048,
          1365,
          "Fullsatt sal under en Snap-konferanse i Stockholm",
          "A full room at a Snap conference in Stockholm"
        ),
      },
      {
        title: { no: "SNÖ, Tech Excursion", en: "SNÖ, Tech Excursion" },
        body: {
          no: "Innlegg under Tech Excursion for SNÖ.",
          en: "Talks during Tech Excursion for SNÖ.",
        },
        image: img(
          "/portfolio/tjenester/sno-tech-excursion.webp",
          2000,
          1333,
          "Foredragsholder med mikrofon under Tech Excursion",
          "A speaker with a microphone during Tech Excursion"
        ),
      },
    ],
    faqHeading: { no: "Ofte stilte spørsmål", en: "Frequently asked questions" },
    faq: [
      {
        q: {
          no: "Hvor mange fotografer trenger vi til en konferanse eller messe?",
          en: "How many photographers do we need for a conference or trade show?",
        },
        a: {
          no: "Det avhenger av programmet og om det er parallelle sesjoner. Vi vurderer kjøreplanen sammen med dere og foreslår én fotograf eller et større team.",
          en: "That depends on the schedule and whether there are parallel sessions. We review the programme with you and recommend one photographer or a larger team.",
        },
      },
      {
        q: {
          no: "Når får vi bildene etter konferansen?",
          en: "When do we receive the photos after the conference?",
        },
        a: {
          no: "Vi kan levere underveis i arrangementet, nesten i sanntid. Høydepunkter kommer kort tid etter, og hele galleriet samme dag eller innen tre virkedager. Tidspunktet avtaler vi i tilbudet.",
          en: "We can deliver during the event, close to real time. Highlights follow shortly afterwards, and the full gallery the same day or within three working days. We agree the timing in the quote.",
        },
      },
      {
        q: {
          no: "Kan dere fotografere bare vår stand på messen?",
          en: "Can you photograph only our stand at the trade show?",
        },
        a: {
          no: "Ja. Vi tar oppdrag for arrangører som vil dekke hele messen, og for enkeltutstillere. Vi tilbyr 1–2 timer, halv dag, hel dag eller flere dager, også når dere bare vil ha dekket egen stand.",
          en: "Yes. We work for organisers covering the whole trade show, and for individual exhibitors. We offer 1–2 hours, half a day, a full day or several days, including when you only want your own stand covered.",
        },
      },
      {
        q: {
          no: "Kan vi bestille både konferansefoto og eventfilm?",
          en: "Can we book both conference photography and event film?",
        },
        a: {
          no: "Ja. Fotograf og videograf kan jobbe samme produksjonsdag, etter samme plan og visuelle uttrykk.",
          en: "Yes. A photographer and videographer can work the same production day, from the same plan and visual approach.",
        },
      },
    ],
    related: [
      { href: "/fotografering/event", label: { no: "Eventfotografering", en: "Event photography" } },
      { href: "/fotografering/firmaevent", label: { no: "Firmaevent", en: "Corporate events" } },
      { href: "/videoproduksjon/eventfilm", label: { no: "Eventfilm", en: "Event film" } },
    ],
    enquiryHeading: {
      no: "Planlegger dere konferanse, messe eller seminar?",
      en: "Planning a conference, trade show or seminar?",
    },
  },
  {
    slug: "firmaevent",
    h1: { no: "Firmaevent", en: "Corporate events" },
    metaTitle: {
      no: "Fotograf til firmaevent, kick-off og julebord | Chen Media",
      en: "Corporate event photographer for kick-offs and parties | Chen Media",
    },
    metaDescription: {
      no: "Fotograf til firmaevent, kick-off, jubileum og julebord i Oslo. Stemning fra dag til kveld, med avtalt samtykke og levering til avtalt tid.",
      en: "Photographer for corporate events, kick-offs, anniversaries and Christmas parties in Oslo. Atmosphere from day to night, with agreed consent and delivery at the agreed time.",
    },
    lead: {
      no: "Firmaevent, som kick-off og julebord, handler om menneskene i bedriften og stemningen dere skaper sammen. Vi fotograferer i Oslo og omegn, fra den faglige delen på dagtid til festen om kvelden.",
      en: "A corporate event, such as a kick-off or Christmas party, is about the people in your company and the atmosphere you create together. We photograph in Oslo and the surrounding area, from the daytime programme to the evening party.",
    },
    hero: img(
      "/portfolio/event/obf-vip-kveld.webp",
      1800,
      1200,
      "Fullt festlokale med discokule og lilla lys under en VIP-kveld",
      "A full party venue with a disco ball and purple light during a VIP evening",
      "55% 42%",
      "0% 35%"
    ),
    sections: [
      {
        heading: {
          no: "Fra kick-off på dagtid til fest om kvelden",
          en: "From a daytime kick-off to the evening party",
        },
        paragraphs: [
          {
            no: "Mange firmaevent har flere deler. Et kick-off kan starte faglig og ende i fest. Vi tilpasser dekningen, enten dere trenger fotograf hele dagen eller bare til kvelden. På kvelden fanger vi dansegulvet, også når lyset blir dempet.",
            en: "Many corporate events have several parts. A kick-off can start with the work and end as a party. We adapt the coverage, whether you need a photographer all day or only for the evening. In the evening we capture the dance floor, even as the light drops.",
          },
        ],
      },
      {
        heading: {
          no: "Eventfoto uten at det føles oppstilt",
          en: "Event photography that does not feel staged",
        },
        paragraphs: [
          {
            no: "På en firmafest skal gjestene få slappe av. Vi jobber med lett hånd, slik at folk ikke føler seg avbrutt av kameraet. Når anledningen byr seg, tar vi gjerne et uformelt gruppebilde av kolleger. Bildene kan brukes i internkommunikasjon og i sosiale medier.",
            en: "At a corporate party, guests should be able to relax. We work with a light touch so people do not feel interrupted by the camera. When the moment fits, we are happy to take an informal group photo of colleagues. The images can be used in internal communication and on social media.",
          },
        ],
      },
      {
        heading: {
          no: "Samtykke og reservasjon på firmaevent",
          en: "Consent and opting out at corporate events",
        },
        paragraphs: [
          {
            no: "På sosiale bedriftsarrangementer avtaler vi på forhånd en rutine for samtykke og for dem som ikke vil bli fotografert. Vi følger retningslinjene deres for bruk av bilder, og vi unngår å fotografere personer som gir beskjed.",
            en: "At social company events we agree a routine in advance for consent and for anyone who does not want to be photographed. We follow your guidelines for how images are used, and we avoid photographing anyone who lets us know.",
          },
        ],
      },
      {
        heading: {
          no: "Levering og mulighet for film",
          en: "Delivery and the option of film",
        },
        paragraphs: [
          {
            no: "Før arrangementet går vi gjennom kjøreplanen, slik at talene blir fanget. Etterpå får dere et ferdig redigert utvalg i et nettgalleri. Ønsker dere også en stemningsfilm, kan fotograf og videograf jobbe samme dag. Chen Media holder til i Østerdalsgata 1B i Oslo og er medlem av Norges Fotografforbund.",
            en: "Before the event we walk through the schedule so the speeches are covered. Afterwards you receive an edited selection in an online gallery. If you also want a highlight film, a photographer and videographer can work the same day. Chen Media is based at Østerdalsgata 1B in Oslo and is a member of Norges Fotografforbund.",
          },
        ],
      },
    ],
    casesHeading: { no: "Utvalgte oppdrag", en: "Selected assignments" },
    cases: [
      {
        title: { no: "Snapchat, Snap Session Oslo", en: "Snapchat, Snap Session Oslo" },
        body: {
          no: "Arrangement for kunder og bransjepartnere, fotografert fra scenen og i minglingen.",
          en: "An event for clients and industry partners, photographed from the stage and during the networking.",
        },
      },
      {
        title: { no: "Oslo Business Forum, VIP-kveld", en: "Oslo Business Forum, VIP evening" },
        body: {
          no: "Kveldsarrangement i fullt lokale i tilknytning til Oslo Business Forum.",
          en: "An evening event in a full venue alongside Oslo Business Forum.",
        },
        image: img(
          "/portfolio/event/obf-vip-kveld.webp",
          1800,
          1200,
          "Feststemning under VIP-kvelden til Oslo Business Forum",
          "Party atmosphere at the Oslo Business Forum VIP evening"
        ),
      },
    ],
    faqHeading: { no: "Ofte stilte spørsmål", en: "Frequently asked questions" },
    faq: [
      {
        q: {
          no: "Hvor lenge er fotografen med på firmafest eller julebord?",
          en: "How long does the photographer stay at a corporate party or Christmas party?",
        },
        a: {
          no: "Det bestemmer dere. Mange vil ha fotografen gjennom middagen og talene. Vi tilpasser tidsrommet etter kjøreplanen.",
          en: "That is up to you. Many want the photographer through dinner and the speeches. We adapt the hours to your schedule.",
        },
      },
      {
        q: {
          no: "Hvordan håndterer dere ansatte som ikke vil bli fotografert?",
          en: "How do you handle employees who do not want to be photographed?",
        },
        a: {
          no: "Vi avtaler en rutine for samtykke og reservasjon før arrangementet. Vi tar alltid hensyn til dem som gir beskjed.",
          en: "We agree a routine for consent and opting out before the event. We always respect anyone who lets us know.",
        },
      },
      {
        q: {
          no: "Kan dere dekke både dagprogrammet og festen?",
          en: "Can you cover both the daytime programme and the party?",
        },
        a: {
          no: "Ja. Vi kan følge hele dagen, eller komme inn til den delen av programmet dere vil ha med.",
          en: "Yes. We can follow the whole day, or join for the part of the programme you want covered.",
        },
      },
      {
        q: {
          no: "Hva trenger dere for å gi et tilbud på firmaevent?",
          en: "What do you need to quote a corporate event?",
        },
        a: {
          no: "Dato, sted og hva slags firmaevent dere planlegger. Ut fra det lager vi et uforpliktende tilbud.",
          en: "The date, venue and the type of corporate event you are planning. From there we prepare a no-obligation quote.",
        },
      },
    ],
    related: [
      { href: "/fotografering/event", label: { no: "Eventfotografering", en: "Event photography" } },
      { href: "/fotografering/insentivtur-og-firmatur", label: { no: "Insentivtur og firmatur", en: "Incentive trips and corporate travel" } },
      { href: "/fotografering/konferanse-og-messe", label: { no: "Konferanse og messe", en: "Conference and trade show" } },
    ],
    enquiryHeading: {
      no: "Skal dere arrangere firmaevent, kick-off eller julebord?",
      en: "Planning a corporate event, kick-off or Christmas party?",
    },
  },
  {
    slug: "musikkfestival",
    h1: { no: "Musikkfestival", en: "Music festival" },
    metaTitle: {
      no: "Fotograf til musikkfestival og konsert | Chen Media",
      en: "Music festival and concert photographer | Chen Media",
    },
    metaDescription: {
      no: "Festivalfotograf og konsertfotograf i Oslo og hele Norge, med løpende levering under festivaldagene.",
      en: "Festival and concert photographer in Oslo and across Norway, with ongoing delivery during the festival days.",
    },
    lead: {
      no: "En musikkfestival lever av øyeblikkene mellom scenen og publikum. Vi fotograferer musikkfestivaler og konserter i Oslo og resten av Norge, etter kjøreplanen deres.",
      en: "A music festival lives on the moments between the stage and the crowd. We photograph music festivals and concerts in Oslo and across Norway, around your schedule.",
    },
    hero: img(
      "/portfolio/event/slottsfjell-3.webp",
      2048,
      1365,
      "Stort festivalpublikum foran Slottsfjell-skiltet",
      "A large festival crowd in front of the Slottsfjell sign",
      "50% 62%",
      "50% 62%"
    ),
    sections: [
      {
        heading: {
          no: "Festivalfoto av scene, publikum og område",
          en: "Festival photography of stage, crowd and grounds",
        },
        paragraphs: [
          {
            no: "Gode festivalbilder viser mer enn selve konserten. Fra scenekanten dokumenterer vi samspillet mellom artist og publikum. Ute på området tar vi med det som gir festivalen identitet. Sponsorer legger vi inn i bildelisten på forhånd når de skal dokumenteres.",
            en: "Strong festival images show more than the concert itself. From the pit we document the connection between artist and audience. Across the grounds we include what gives the festival its identity. Sponsors go into the shot list in advance when they need to be documented.",
          },
        ],
      },
      {
        heading: {
          no: "Konsertfoto i krevende lys og høyt tempo",
          en: "Concert photography in demanding light and at a fast pace",
        },
        paragraphs: [
          {
            no: "På en festival skjer mye samtidig, ofte fra sterkt dagslys til mørke kveldsscener med motlys og røyk. Vi planlegger dekningen ut fra spilletider og scener. Til en konsert kan én fotograf holde. Til en flerdagers festival med parallelle scener setter vi sammen et fototeam, med én fast kontaktperson hos Chen Media.",
            en: "At a festival a lot happens at once, often from bright daylight to dark evening stages with backlight and haze. We plan coverage around set times and stages. For a concert, one photographer may be enough. For a multi-day festival with parallel stages we put together a photo team, with one dedicated contact at Chen Media.",
          },
        ],
      },
      {
        heading: {
          no: "Samarbeid med festivalens presseteam",
          en: "Working with the festival press team",
        },
        paragraphs: [
          {
            no: "Vi jobber godt sammen med festivalens eksisterende medie- og presseteam. Før festivalen går vi gjennom akkreditering og tilgang med dem, slik at produksjonen glir fra portene åpner.",
            en: "We work well with the festival's existing media and press team. Before the festival we go through accreditation and access with them, so production runs smoothly from the gates opening.",
          },
        ],
      },
      {
        heading: {
          no: "Løpende levering under festivaldagene",
          en: "Ongoing delivery during the festival days",
        },
        paragraphs: [
          {
            no: "Vi leverer fortløpende under festivaldagene, slik at kommunikasjons- og presseteamet kan bruke bildene mens festivalen pågår. Etterpå får dere et ferdig redigert utvalg i et nettgalleri. Vi kan også stille med videograf etter samme plan. Chen Media holder til i Oslo og tar oppdrag i hele landet og i utlandet.",
            en: "We deliver continuously during the festival days, so the communications and press team can use the images while the festival is underway. Afterwards you receive an edited selection in an online gallery. We can also provide a videographer from the same plan. Chen Media is based in Oslo and takes assignments across Norway and abroad.",
          },
        ],
      },
    ],
    casesHeading: { no: "Utvalgte oppdrag", en: "Selected assignments" },
    cases: [
      {
        title: { no: "Slottsfjell, festival", en: "Slottsfjell, festival" },
        body: {
          no: "Festivalstemning fotografert fra scenen og området på Slottsfjell.",
          en: "Festival atmosphere photographed from the stage and the grounds at Slottsfjell.",
        },
        image: img(
          "/portfolio/event/slottsfjell-3.webp",
          2048,
          1365,
          "Festivalpublikum på Slottsfjell",
          "Festival crowd at Slottsfjell"
        ),
      },
      {
        title: { no: "KarpeWorld, konsert", en: "KarpeWorld, concert" },
        body: {
          no: "Konsert fotografert fra scenen og salen.",
          en: "A concert photographed from the stage and the crowd.",
        },
      },
    ],
    faqHeading: { no: "Ofte stilte spørsmål", en: "Frequently asked questions" },
    faq: [
      {
        q: {
          no: "Kan dere stille med flere fotografer på en flerdagers musikkfestival?",
          en: "Can you provide several photographers for a multi-day music festival?",
        },
        a: {
          no: "Ja. Vi setter sammen teamet ut fra antall scener og festivaldager, enten dere trenger én fotograf eller et større team.",
          en: "Yes. We put the team together according to the number of stages and festival days, whether you need one photographer or a larger team.",
        },
      },
      {
        q: {
          no: "Hvordan samarbeider dere med festivalens presseteam?",
          en: "How do you work with the festival press team?",
        },
        a: {
          no: "Vi jobber godt sammen med festivalens eksisterende medie- og presseteam, og avklarer akkreditering og tilgang med dem før festivalstart.",
          en: "We work well with the festival's existing media and press team, and we clarify accreditation and access with them before the festival starts.",
        },
      },
      {
        q: {
          no: "Kan vi få bilder underveis i festivalen?",
          en: "Can we receive photos during the festival?",
        },
        a: {
          no: "Ja. Vi leverer fortløpende under festivaldagene, slik at bildene kan brukes mens festivalen pågår.",
          en: "Yes. We deliver continuously during the festival days, so the images can be used while the festival is underway.",
        },
      },
      {
        q: {
          no: "Hva trenger dere for et tilbud på festivalfotografering?",
          en: "What do you need for a quote on festival photography?",
        },
        a: {
          no: "Datoer, sted og antall scener. Si også om dere ønsker bare foto, eller både foto og film.",
          en: "The dates, location and number of stages. Also say whether you want photography only, or both photography and film.",
        },
      },
    ],
    related: [
      { href: "/fotografering/event", label: { no: "Eventfotografering", en: "Event photography" } },
      { href: "/fotografering/firmaevent", label: { no: "Firmaevent", en: "Corporate events" } },
      { href: "/videoproduksjon/eventfilm", label: { no: "Eventfilm", en: "Event film" } },
    ],
    enquiryHeading: {
      no: "Planlegger dere musikkfestival eller konsert?",
      en: "Planning a music festival or concert?",
    },
  },
  {
    slug: "bedriftsportrett",
    h1: { no: "Bedriftsportrett", en: "Corporate portraits" },
    metaTitle: {
      no: "Bedriftsportrett i Oslo | Ansatte og ledelse | Chen Media",
      en: "Corporate portraits in Oslo | Staff and leadership | Chen Media",
    },
    metaDescription: {
      no: "Bedriftsportrett i Oslo. Mobilt studio på kontoret eller eget studio på Ensjø. Levering til avtalt tid.",
      en: "Corporate portraits in Oslo. A mobile studio at your office or our studio at Ensjø, delivered at the agreed time.",
    },
    lead: {
      no: "Bedriftsportrett er ofte det første folk ser på nettsiden eller på LinkedIn. Vi fotograferer bedriftsportrett i Oslo med kontrollert lys og et enhetlig uttrykk, og leverer til avtalt tid.",
      en: "A corporate portrait is often the first thing people see on your website or on LinkedIn. We photograph corporate portraits in Oslo with controlled light and a consistent look, and deliver at the agreed time.",
    },
    hero: img(
      "/portfolio/obr-laiout/obr-laiout-3.webp",
      1800,
      1200,
      "Bedriftsportrett av Wouter fra Laiout i miljø",
      "Corporate portrait of Wouter from Laiout on location",
      "50% 0%",
      "50% 12%"
    ),
    sections: [
      {
        heading: {
          no: "Portrettfoto av ansatte, ledelse og styre",
          en: "Portrait photography of staff, leadership and boards",
        },
        paragraphs: [
          {
            no: "Til nettsiden trengs ofte en jevn serie av alle ansatte. Et lederportrett trenger gjerne et stående og et liggende utsnitt, med rom for tekst. Før fotograferingen avklarer vi uttrykk og bakgrunn.",
            en: "A website often needs a consistent series of all staff. A leadership portrait often needs a vertical and a horizontal crop, with room for text. Before the shoot we agree the look and the backdrop.",
          },
        ],
      },
      {
        heading: {
          no: "Mobilt studio hos dere, eller studio på Ensjø",
          en: "A mobile studio at your office, or our studio at Ensjø",
        },
        paragraphs: [
          {
            no: "Vi tar med mobilt studio med lys og bakgrunn til kontoret deres, slik at flere ansatte kan fotograferes uten å reise bort. Vil dere ha helt kontrollert lys, fotograferer vi i vårt eget studio på Ensjø i Oslo. I forkant setter vi opp en enkel kjøreplan, slik at dagen går rolig.",
            en: "We bring a mobile studio with light and backdrop to your office, so several employees can be photographed without leaving work. If you want fully controlled light, we photograph in our own studio at Ensjø in Oslo. In advance we set a simple schedule so the day runs calmly.",
          },
        ],
      },
      {
        heading: {
          no: "Utvelgelse rett etter fotograferingen",
          en: "Selection right after the shoot",
        },
        paragraphs: [
          {
            no: "De fleste er ikke vant til å stå foran kamera i en vanlig arbeidsdag. Vi gir rolig veiledning på holdning og uttrykk. Rett etter fotograferingen velger hver ansatt sitt eget bilde. Deretter leverer vi ferdig redigerte filer i et nettgalleri.",
            en: "Most people are not used to standing in front of a camera on an ordinary workday. We give calm guidance on posture and expression. Right after the shoot, each employee picks their own image. We then deliver edited files in an online gallery.",
          },
        ],
      },
      {
        heading: {
          no: "Samme uttrykk når teamet vokser",
          en: "The same look as the team grows",
        },
        paragraphs: [
          {
            no: "Når nye ansatte begynner, dokumenterer vi lysoppsettet. Da kan nye portretter matche serien dere allerede har. Chen Media holder til i Østerdalsgata 1B i Oslo og er medlem av Norges Fotografforbund.",
            en: "When new employees join, we document the lighting setup. New portraits can then match the series you already have. Chen Media is based at Østerdalsgata 1B in Oslo and is a member of Norges Fotografforbund.",
          },
        ],
      },
    ],
    casesHeading: { no: "Utvalgte oppdrag", en: "Selected assignments" },
    cases: [
      {
        title: { no: "MFO, styrebilder", en: "MFO, board photography" },
        body: {
          no: "Gruppebilde av styret, med enkeltportretter av ledelsen.",
          en: "A group photograph of the board, with individual portraits of the leadership.",
        },
      },
      {
        title: { no: "Oslo Business Region, Laiout", en: "Oslo Business Region, Laiout" },
        body: {
          no: "Portretter av Wouter fra Laiout i miljø, til artikler og kampanje i sosiale medier.",
          en: "Portraits of Wouter from Laiout on location, for articles and a social media campaign.",
        },
        image: img(
          "/portfolio/obr-laiout/obr-laiout-3.webp",
          1800,
          1200,
          "Miljøportrett av Wouter fra Laiout",
          "Environmental portrait of Wouter from Laiout"
        ),
      },
      {
        title: { no: "Ellen Aabol, personlig merkevare", en: "Ellen Aabol, personal branding" },
        body: {
          no: "En bildeserie til nettside og sosiale medier, laget for å bygge en personlig merkevare.",
          en: "A series of images for website and social media, made to build a personal brand.",
        },
      },
    ],
    faqHeading: { no: "Ofte stilte spørsmål", en: "Frequently asked questions" },
    faq: [
      {
        q: {
          no: "Kan dere komme til kontoret med mobilt studio?",
          en: "Can you bring a mobile studio to our office?",
        },
        a: {
          no: "Ja. Vi tar med mobilt studio med lys og bakgrunn til kontoret. Vi har også eget studio på Ensjø i Oslo.",
          en: "Yes. We bring a mobile studio with light and backdrop to the office. We also have our own studio at Ensjø in Oslo.",
        },
      },
      {
        q: {
          no: "Hvordan velges bildene til bedriftsportrett?",
          en: "How are corporate portrait images selected?",
        },
        a: {
          no: "Hver ansatt velger sitt eget bilde rett etter fotograferingen.",
          en: "Each employee picks their own image right after the shoot.",
        },
      },
      {
        q: {
          no: "Hva bør ansatte ha på seg til bedriftsportrett?",
          en: "What should staff wear for corporate portraits?",
        },
        a: {
          no: "Vi sender gjerne en kort guide i forkant, med tips til klær som passer uttrykket og bakgrunnen.",
          en: "We are happy to send a short guide in advance, with tips on clothes that suit the look and the backdrop.",
        },
      },
      {
        q: {
          no: "Hva trenger dere for et tilbud på bedriftsportrett?",
          en: "What do you need for a quote on corporate portraits?",
        },
        a: {
          no: "Omtrentlig antall personer, om dere vil ha studio eller miljøportrett, og hvor bildene skal brukes.",
          en: "The approximate number of people, whether you want studio or environmental portraits, and where the images will be used.",
        },
      },
    ],
    related: [
      { href: "/fotografering", label: { no: "All fotografering", en: "All photography" } },
      { href: "/fotografering/firmaevent", label: { no: "Firmaevent", en: "Corporate events" } },
      { href: "/innholdsproduksjon", label: { no: "Innholdsproduksjon", en: "Content production" } },
    ],
    enquiryHeading: {
      no: "Trenger dere nye ansattbilder eller lederportretter?",
      en: "Need new staff portraits or leadership portraits?",
    },
  },
  {
    slug: "insentivtur-og-firmatur",
    h1: {
      no: "Insentivtur og firmatur",
      en: "Incentive trips and corporate travel in Norway",
    },
    metaTitle: {
      no: "Insentivtur og firmatur | Foto og film | Chen Media",
      en: "Incentive trips and corporate travel in Norway | Chen Media",
    },
    metaDescription: {
      no: "Fotograf til insentivtur og firmatur. Vi reiser med dere i Norge og utlandet, og leverer foto og recap-film.",
      en: "Photographer for incentive trips and corporate travel. We travel with you in Norway and abroad, and deliver photos and a recap film.",
    },
    lead: {
      no: "En insentivtur eller firmatur samler folk utenfor kontoret, ofte over flere dager. Vi fotograferer reisen slik at bildene viser hvordan det var å være med.",
      en: "An incentive trip or company trip brings people together away from the office, often over several days. We photograph the journey so the images show what it was like to be there.",
    },
    hero: img(
      "/portfolio/tjenester/alicante-gruppe.webp",
      2000,
      1333,
      "Gruppebilde på stranden under en firmatur i Alicante",
      "A group photo on the beach during a company trip in Alicante",
      "50% 0%",
      "8% 10%"
    ),
    sections: [
      {
        heading: {
          no: "Reisefoto fra program, aktivitet og kveld",
          en: "Travel photography of the programme, activities and evenings",
        },
        paragraphs: [
          {
            no: "På en firmatur skifter rammen flere ganger om dagen. Vi følger gruppen gjennom programmet, slik at både deltakerne og de som ble hjemme kan kjenne seg igjen i bildene.",
            en: "On a company trip the setting changes several times a day. We follow the group through the programme, so both participants and colleagues who stayed behind can recognise themselves in the images.",
          },
        ],
      },
      {
        heading: {
          no: "Vi reiser med dere",
          en: "We travel with you",
        },
        paragraphs: [
          {
            no: "Vi reiser med dere, i Norge og i utlandet. Fotografen følger gruppen gjennom dagene, ikke bare på ett stopp. Før avreise går vi gjennom programmet. Underveis tilpasser vi oss når planen endrer seg.",
            en: "We travel with you, in Norway and abroad. The photographer follows the group through the days, not only at one stop. Before departure we walk through the programme. Along the way we adapt when the plan changes.",
          },
        ],
      },
      {
        heading: {
          no: "Insentivtur i Norge",
          en: "Incentive trips in Norway",
        },
        paragraphs: [
          {
            no: "Når internasjonale gjester kommer til Norge på insentivtur, dokumenterer vi programmet og stedene dere tar dem med til. For Singlife fotograferte vi en insentivreise i Nord-Norge. Leveransen planlegges etter hvor bildene skal brukes når gjestene er hjemme igjen.",
            en: "When international guests come to Norway on an incentive trip, we document the programme and the places you take them. For Singlife we photographed an incentive journey in Northern Norway. Delivery is planned around where the images will be used once the guests are home.",
          },
        ],
      },
      {
        heading: {
          no: "Foto og recap-film fra samme reise",
          en: "Photos and a recap film from the same trip",
        },
        paragraphs: [
          {
            no: "Mange vil ha en kort film i tillegg til bildene. For Varner Brand Stores og Levi's dokumenterte vi kick-off i Alicante med foto og recap-film. Filmen under er recap fra den reisen.",
            en: "Many teams want a short film as well as the photos. For Varner Brand Stores and Levi's we documented a kick-off in Alicante with photography and a recap film. The film below is the recap from that trip.",
          },
        ],
      },
    ],
    casesHeading: { no: "Utvalgte oppdrag", en: "Selected assignments" },
    cases: [
      {
        title: {
          no: "Varner og Levi's, kick-off i Alicante",
          en: "Varner and Levi's, kick-off in Alicante",
        },
        body: {
          no: "Foto og recap-film fra salgskick-off for Varner Brand Stores og Levi's i Alicante.",
          en: "Photography and a recap film from the sales kick-off for Varner Brand Stores and Levi's in Alicante.",
        },
        image: img(
          "/portfolio/tjenester/alicante-mingling.webp",
          2000,
          1333,
          "Deltakere i samtale under kick-off i Alicante",
          "Participants talking during the kick-off in Alicante"
        ),
      },
      {
        title: { no: "Singlife, insentivtur i Norge", en: "Singlife, incentive trip in Norway" },
        body: {
          no: "Foto fra Singlife sin insentivreise i Nord-Norge, laget for gjester som reiste sammen gjennom programmet.",
          en: "Photography from Singlife's incentive journey in Northern Norway, made for guests travelling together through the programme.",
        },
      },
    ],
    faqHeading: { no: "Ofte stilte spørsmål", en: "Frequently asked questions" },
    faq: [
      {
        q: {
          no: "Reiser fotografen med gruppen hele turen?",
          en: "Does the photographer travel with the group for the whole trip?",
        },
        a: {
          no: "Ja, når det er det dere trenger. Vi reiser med dere og følger programmet, eller dekker de dagene dere vil ha med.",
          en: "Yes, when that is what you need. We travel with you and follow the programme, or cover the days you want included.",
        },
      },
      {
        q: {
          no: "Kan dere levere både foto og recap-film fra firmaturen?",
          en: "Can you deliver both photos and a recap film from the company trip?",
        },
        a: {
          no: "Ja. Vi kan levere stillbilder og en recap-film fra samme reise, slik at materialet henger sammen når dere deler det etterpå.",
          en: "Yes. We can deliver stills and a recap film from the same trip, so the material hangs together when you share it afterwards.",
        },
      },
      {
        q: {
          no: "Tar dere oppdrag på insentivtur i Norge for internasjonale gjester?",
          en: "Do you take incentive trips in Norway for international guests?",
        },
        a: {
          no: "Ja. Vi fotograferer insentivturer i Norge, også når gruppen kommer fra utlandet. Vi reiser også ut når turen går dit.",
          en: "Yes. We photograph incentive trips in Norway, including when the group comes from abroad. We also travel out when the trip goes there.",
        },
      },
      {
        q: {
          no: "Hva trenger dere for et tilbud på insentivtur eller firmatur?",
          en: "What do you need for a quote on an incentive trip or company trip?",
        },
        a: {
          no: "Datoer, reisemål og om dere ønsker foto, film eller begge.",
          en: "The dates, destination and whether you want photography, film or both.",
        },
      },
    ],
    related: [
      { href: "/fotografering/firmaevent", label: { no: "Firmaevent", en: "Corporate events" } },
      { href: "/fotografering/event", label: { no: "Eventfotografering", en: "Event photography" } },
      { href: "/videoproduksjon/eventfilm", label: { no: "Eventfilm", en: "Event film" } },
    ],
    enquiryHeading: {
      no: "Planlegger dere insentivtur eller firmatur?",
      en: "Planning an incentive trip or company trip?",
    },
    video: {
      filmId: "varner-levis-kickoff",
      label: {
        no: "Recap-film fra Varner og Levi's sitt kick-off",
        en: "Recap film from the Varner and Levi's kick-off",
      },
    },
  },
];

export function servicePagePath(page: ServicePage): string {
  return `${PHOTO_BASE_PATH}/${page.slug}`;
}

export function servicePageBySlug(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export const EVENT_HUB_LINKS = [
  { href: "/fotografering/konferanse-og-messe", label: { no: "Konferanse og messe", en: "Conference and trade show" } },
  { href: "/fotografering/firmaevent", label: { no: "Firmaevent", en: "Corporate events" } },
  { href: "/fotografering/musikkfestival", label: { no: "Musikkfestival", en: "Music festival" } },
  { href: "/fotografering/insentivtur-og-firmatur", label: { no: "Insentivtur og firmatur", en: "Incentive trips and corporate travel" } },
] as const;
