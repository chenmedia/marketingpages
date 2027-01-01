import type { Dictionary } from "./types";
import { REPLY_PROMISE } from "@/lib/claims";

export const en: Dictionary = {
  meta: {
    siteName: "Chen Media",
    home: {
      title: "Event photography and film for businesses in Oslo | Chen Media",
      description:
        "Chen Media documents conferences, kick-offs, launches and festivals with photography and film. Photographer and videographer in Oslo.",
    },
    film: {
      title: "Event film | Chen Media",
      description:
        "Event film for conferences, kick-offs and award shows. A main film and short cuts for social media, from Chen Media in Oslo.",
    },
    projects: {
      title: "Photography and film projects | Chen Media",
      description:
        "Selected photography and film assignments for businesses and events, from Chen Media in Oslo.",
    },
    news: {
      title: "News | Chen Media",
      description:
        "News from Chen Media. Projects, lessons and things we picked up along the way.",
    },
  },
  nav: {
    home: "Home",
    services: "Our services",
    photo: "Event photo",
    photoSub: "Conferences, launches and company events",
    film: "Event film",
    filmSub: "Main film and short cuts for social media",
    projects: "Projects",
    news: "News",
    about: "About",
    contact: "Contact",
    cta: "Request a quote",
  },
  hero: {
    badge: "Available in Norway, Europe and beyond",
    title: "Content that elevates",
    titleAccent: [
      "your event.",
      "your brand.",
      "your campaign.",
      "your collection.",
      "your property.",
      "your performance.",
    ],
    ctaPrimary: "Request a no obligation quote",
    ctaSecondary: "See the work",
    clientsLabel: "One photographer, one videographer or a full media team, as needed.",
    polaroidBadge: "",
  },
  clients: {
    label: "Some of the clients we have worked for",
  },
  services: {
    label: "What we do",
    heading: "Our services",
    lead: "Photography, video and digital marketing. Content that gets your brand seen, and the channels that carry it.",
    leadWithoutDigital:
      "Photography and film for businesses and events. Content that gets your brand seen.",
    cards: [
      {
        id: "fotografering",
        title: "Photography",
        body: "Images that lift your brand, from studio and campaigns to events, real estate, cars and sport.",
        points: [
          "Portrait and studio",
          "Event photography",
          "Fashion and online retail",
          "Interior and real estate photography",
          "Car photography",
          "Sports photography",
        ],
        linkLabel: "More about photography",
        slug: "fotografering",
      },
      {
        id: "videoproduksjon",
        title: "Video production",
        body: "Film that tells your story, from concept and directing to the final cut with color and sound.",
        points: [
          "Campaign and brand films",
          "Event films",
          "Interviews",
          "Concept development and directing",
          "Ad videos",
          "Editing, color grading and sound",
        ],
        linkLabel: "More about video production",
        slug: "videoproduksjon",
      },
      {
        id: "innholdsproduksjon",
        title: "Content production",
        body: "We come to you every month and create photos and films for your channels.",
        points: [
          "A regular monthly shoot at your place",
          "Photos and short films from the same shoot",
          "A content plan before every shoot",
          "Social media (Instagram and TikTok)",
          "Formats for web and social",
        ],
        linkLabel: "More about content production",
        slug: "innholdsproduksjon",
      },
      {
        id: "digital-markedsforing",
        title: "Digital marketing",
        body: "Content and channels that work together, from websites and newsletters to CRM and strategy.",
        points: [
          "Social media and content strategy",
          "Websites",
          "Newsletters and CRM",
          "Strategy and consulting",
        ],
        linkLabel: "Let's talk",
        slug: "#kontakt",
      },
    ],
  },
  liveOn: {
    label: "The value afterwards",
    heading: "Your event lives on long after the last photo is taken.",
    body: [
      "Most photographers hand over a folder of images and call it a day. We deliver content that is already usable, sorted by highlight and adapted to the channels you actually publish in.",
      "You pick what you want. Everything is ready for websites, social media and internal communication, without hours of extra work.",
    ],
    points: [
      "Edited selection, sorted by highlights",
      "Formats for web, social media and print",
      "Delivery on time",
    ],
    cta: "How we work",
    formatMain: "Edited selection",
    formats: [
      { name: "Social media", ratio: "9:16" },
      { name: "Web", ratio: "16:9" },
      { name: "Print", ratio: "A4" },
    ],
  },
  work: {
    label: "Our work",
    heading: "Selected work",
    lead: "Event photography, portraits, fashion, cars, interiors, sport and film for businesses in Oslo.",
    fact: "We have photographed and filmed for clients including Startuplab, Slottsfjell, Nordisk Film Kino, Voyah and OBOS.",
    tiles: [
      { label: "Event photography", client: "Startuplab · Oslo Innovation Week", category: "event" },
      { label: "Concerts and festivals", client: "Slottsfjell 2026", category: "event" },
      { label: "Portraits", client: "Oslo Business Region", category: "studio" },
      { label: "Fashion photography", client: "Shaping New Tomorrow", category: "fashion" },
      { label: "Car photography", client: "Voyah", category: "bil" },
      { label: "Interior photography", client: "Nordisk Film Kino, Colosseum", category: "interior" },
      { label: "Sports photography", client: "OBOS · Summer League 3x3", category: "sport" },
      { label: "Film", client: "ODA Network, winning film" },
    ],
    allProjects: "See all projects",
    swipeHint: "Swipe for more →",
    caseLink: "See the project",
  },
  process: {
    label: "The process",
    heading: "How we work",
    lead: "You tell us about the event. We take care of the rest, from planning to finished photos and film.",
    steps: [
      {
        number: "01",
        when: "When you get in touch",
        title: "Request",
        body: "Send us the date, venue and times. You get a suggested approach and a clear price.",
        promise: "No obligation quote",
      },
      {
        number: "02",
        when: "Before the event",
        title: "Planning",
        body: "Once the agreement is signed, we go through the programme together and list the moments, people and details we need to capture.",
        promise: "Shot list ready before the day",
      },
      {
        number: "03",
        when: "Event day",
        highlight: true,
        title: "On site",
        body: "We arrive in good time and are set up when the doors open. Then we capture what happens, without getting in the way.",
        promise: "Ready before the first guest",
      },
      {
        number: "04",
        when: "After the event",
        title: "Delivery",
        body: "You get a finished, edited selection in an online gallery that is easy to share. One round of feedback is included.",
        promise: "Delivery at the agreed time",
      },
    ],
    cta: "Request a quote",
  },
  about: {
    label: "Who is Chen Media",
    heading: "Every production.",
    headingAccent: "A handpicked team of specialists.",
    body: "Chen Media is led by Kai Chen with his experience up front, backed by a broad extended network of photographers, filmmakers and specialists. Each is an expert in their craft. Together we deliver from start to finish, from planning and production to final delivery.",
    workLabel: "The team around you",
    workLead:
      "You get one dedicated point of contact and a team scaled to the assignment, whether it's portraits, a launch event or a conference over several days. Explore ",
    projectsLink: "selected projects",
    workJoin: " or ",
    contactLink: "get in touch",
    workEnd: ".",
    portraitCaption: "Kai Chen, Oslo Business Forum",
    portraitAlt: "Kai Chen in a suit with two cameras and an event badge at Oslo Business Forum",
    photoCredit: "Photo: Marius Pettersen",
    footnote: ["Photography · film · editing", "From planning to final delivery"],
  },
  audience: {
    label: "Who we work for",
    heading: "Who is Chen Media for?",
    lead: "We work with people who know a good event also needs to be told well afterwards.",
    groups: [
      {
        title: "Conferences and seminars",
        items: ["Conference organisers", "Industry associations", "Courses and seminars"],
      },
      {
        title: "Company events and parties",
        items: ["Company parties and anniversaries", "Internal gatherings", "Team days and culture events"],
      },
      {
        title: "Launches and brands",
        items: ["Product launches", "In store brand events", "PR and press events"],
      },
      {
        title: "Agencies and organisations",
        items: ["Event agencies and production companies", "Organisations and associations", "Cultural institutions"],
      },
    ],
    cta: "Sound familiar? Get in touch",
  },
  contact: {
    label: "Contact",
    heading: "Get a quote tailored to",
    headingAccent: "your event",
    lead: "Date, venue and times are enough. We'll sort out the rest in a conversation.",
    photographerRole: "Event photographer · Chen Media",
    agenda: {
      label: "Upcoming agenda",
      confirmedLabel: "confirmed",
      pendingLabel: "pending",
      freeLabel: "available",
      freeOneLabel: "available",
      fullLabel: "fully booked",
      emptyLabel: "No dates published yet.",
      note: "The number on the right shows how many of us are still available on that date.",
      autoNote: "Public dates ahead. New bookings show up here automatically.",
    },
    form: {
      name: "Name",
      namePh: "Your name",
      org: "Organisation",
      orgPh: "Company name",
      email: "Email address",
      emailPh: "you@yourcompany.com",
      message: "Tell us about your event",
      messageHint: "(date, venue and times are enough)",
      messagePh: "E.g. annual conference on 12 March 2027, Oslo, 9am to 5pm",
      points: ["No obligation", REPLY_PROMISE.en, "Photo and film together"],
      submit: "Request a no obligation quote",
      sending: "Sending …",
      consent:
        "I'd like to receive emails from Chen Media about services and relevant content. You can unsubscribe at any time.",
      privacy:
        "When you submit, we store your details so we can reply to your enquiry.",
      successTitle: "Thanks, we have your enquiry.",
      successBody: `${REPLY_PROMISE.en}. If it is urgent, email kai@chenmedia.no.`,
      errors: {
        invalid: "Please check that your name, email and message are filled in correctly.",
        rate: "You have sent several enquiries just now. Please try again in a few minutes.",
        server:
          "Something went wrong on our end and the enquiry was not sent. Please try again, or email us directly.",
      },
    },
    direct: "Or email directly:",
    reply: `${REPLY_PROMISE.en}.`,
    emailLabel: "Email",
  },
  sticky: {
    available: "Available for your event",
    cta: "Request a quote",
    openNow: "We are in the office right now",
    closedNow: "Outside office hours",
  },
  footer: {
    tagline: "Event photography and film for businesses",
    rights: "All rights reserved.",
    orgLabel: "Chen Media AS",
    pagesLabel: "Pages",
    followLabel: "Follow us",
    location: "Based in Oslo. Working in Norway and abroad.",
  },
  filmPage: {
    kicker: "Event film",
    title: "Event film for conferences, kick-offs and award shows.",
    lead: "We film the event and cut a main film and short clips for social media, so the content can be used long after the lights go down.",
    craft: {
      label: "The craft",
      heading: "More than documentation",
      body: [
        "An event film should do more than prove the event took place. We combine dynamic footage, good storytelling and high production quality, so the film brings out the atmosphere and energy in the room.",
        "We plan camera positions and interviews in advance, film in the room and cut a film that can be used internally, externally and as an invitation to the next one.",
      ],
    },
    formats: {
      heading: "One production, several channels",
      items: [
        {
          title: "Main film",
          body: "The story of your event told in one film, for websites, presentations and next year's invitation.",
        },
        {
          title: "Short cuts for social media",
          body: "Vertical cuts from the same production, ready for Instagram, TikTok and LinkedIn while the event is still fresh.",
        },
        {
          title: "Raw footage by agreement",
          body: "If you need footage for your own use, we agree on scope and rights in the quote.",
        },
      ],
    },
    galleryLabel: "Work",
    galleryHeading: "From the productions",
    caseHighlights: [],
    faq: {
      label: "Questions we often get",
      heading: "Before you ask",
      items: [
        {
          q: "How long will the film be?",
          a: "We agree that in the quote, based on what the film will be used for. The main film and the short cuts can have different lengths.",
        },
        {
          q: "What about music and rights?",
          a: "Music and rights are settled in the quote, so the film can be used in the channels you need.",
        },
        {
          q: "Can we get short social media cuts quickly?",
          a: "Yes. Vertical cuts can be prioritised in the delivery. The deadline is agreed in the quote.",
        },
        {
          q: "Do you need a lot of equipment and space?",
          a: "Less than you'd think. We plan camera positions in advance based on the venue and the programme, and work discreetly. The event is the main character, not the production.",
        },
      ],
    },
    cta: {
      heading: "Have a production in mind?",
      lead: "Tell us about your event and we'll suggest a setup that fits the format and the budget.",
    },
  },
  projectsPage: {
    kicker: "Projects",
    title: "The work, collected.",
    lead: "A selection of our work, sorted by type of photography. From studio and runway to conferences, cars and sport.",
    filterAll: "All",
    items: [],
  },
  newsPage: {
    kicker: "News",
    title: "Notes from the work.",
    lead: "News from Chen Media: projects, lessons and things we picked up along the way.",
    readLabel: "From the assignment",
    entries: [
      {
        tag: "Event photo",
        title: "Snap Focus: the conference from the stage, the workshops and the room",
        body: "At Snap Focus we photographed the stage, the workshops and the room. The images show the talk and the people in the room.",
      },
      {
        tag: "Event film",
        title: "Event film: the feeling in the room, not only the programme",
        body: "An event film should show what it was like to be there. We film talks, people and the room, and edit highlights that can be shared afterwards.",
      },
      {
        tag: "Behind the camera",
        title: "A shot list before the event",
        body: "Before the event we go through the schedule and make a shot list of the moments, people and details that need to be secured.",
      },
    ],
  },
  ticker: { alt: "A selection of our work" },
};
