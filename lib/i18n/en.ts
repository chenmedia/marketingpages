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
    cards: [
      {
        title: "Photography",
        body: "Images that lift your brand, from studio and campaigns to events, real estate, cars and sport.",
        points: [
          "Campaign and studio photography",
          "Event photography",
          "Fashion and eCommerce",
          "Interior and real estate photography",
          "Car photography",
          "Sports photography",
        ],
        linkLabel: "More about photography",
        slug: "fotografering",
      },
      {
        title: "Video production",
        body: "Film that tells your story, from concept and directing to the final cut with color and sound.",
        points: [
          "Campaign and brand films",
          "Event films",
          "Interviews",
          "Concept development and directing",
          "Social media (Instagram and TikTok)",
          "Ad videos",
          "Editing, color grading and sound",
        ],
        linkLabel: "More about video production",
        slug: "videoproduksjon",
      },
      {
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
    heading: "From big brands to small breakfast seminars",
    lead: "See the work by service, or every project in one place.",
    cards: [
      { title: "Photography", sub: "Snapchat · DNT · OBOS · JCP", slug: "fotografering" },
      {
        title: "Video production",
        sub: "Av-og-til · ODA Awards · OBOS",
        slug: "videoproduksjon",
      },
      { title: "All projects", sub: "Photo and film in one place", slug: "prosjekter" },
    ],
    linkLabel: "See the work",
    caseLink: "See the project",
  },
  process: {
    label: "The process",
    heading: "How we work",
    // NB: the timings below are a starting point. Kai adjusts them to what he actually promises.
    lead: "Our promise is simple: every step should be easier for you than the one before it.",
    steps: [
      {
        number: "01",
        when: "When you get in touch",
        title: "Request",
        body: "Give us the date, venue and times. Then we'll tell you what we would do with it, and what it costs.",
        promise: REPLY_PROMISE.en,
      },
      {
        number: "02",
        when: "About a month before",
        title: "Planning",
        body: "About a month ahead we go through your schedule and build a shot list of the moments, people and details that must be secured.",
        promise: "Shot list ready before the event",
      },
      {
        number: "03",
        when: "Event day",
        highlight: true,
        title: "On site",
        body: "We arrive in good time and are set up before the doors open. Then we document the event as it happens, without getting in its way.",
        promise: "Set up and ready before the first guest",
      },
      {
        number: "04",
        when: "After the event",
        title: "Delivery and evaluation",
        body: "We select and edit the best of it, deliver in a private album you can easily share, and catch up for an evaluation the week after.",
        promise: "Delivery on time, every time",
      },
    ],
    note: "We never say goodbye. We say see you again.",
    cta: "Start with step 01",
  },
  about: {
    label: "Who is Chen Media",
    heading: "Every production.",
    headingAccent: "A handpicked team of specialists.",
    body: "Chen Media is led by Kai Chen with his experience up front, backed by a broad extended network of photographers, filmmakers, and specialists — each an expert in their craft. Together we deliver from start to finish, from planning and production to final delivery.",
    workLabel: "How we work",
    workLead:
      "You get one dedicated point of contact and a team scaled to the assignment — whether portraits, a launch event, or a multi-day conference. Explore ",
    projectsLink: "selected projects",
    workJoin: " or ",
    contactLink: "get in touch",
    workEnd: ".",
    portraitCaption: "Oslo Business Forum 2022, behind the scenes",
    portraitAlt: "Kai Chen behind the scenes at Oslo Business Forum",
    photoCredit: "Photo: Max Emanuelson",
    footnote: ["Photography · film · post-production", "From planning to final delivery"],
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
