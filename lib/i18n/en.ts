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
    badge: "Oslo · assignments in Norway and abroad",
    title: "Photography and film for businesses and events",
    titleAccent: "",
    lead: "We photograph conferences, film talks and edit the highlights your team wants to share. Kai brings together the right crew for each project.",
    ctaPrimary: "Tell us about your project",
    ctaSecondary: "Explore our work",
    clientsLabel: "One photographer, one videographer or a full media team, as needed.",
    polaroidBadge: "",
  },
  clients: {
    label: "Some of the clients we have worked for",
  },
  services: {
    label: "What we do",
    heading: "Our services",
    lead: "Event photography and event film are what we do most. If you also need campaign images, portraits, interiors, cars or sport, we deliver that from the same team.",
    cards: [
      {
        title: "Photography",
        body: "From conferences and festivals to campaigns, portraits, interiors, cars and sport. Fully edited images, ready to use.",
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
        body: "Event film, interviews and content for social media, from concept and directing to the final cut with colour and sound.",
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
    ],
  },
  liveOn: {
    label: "The value afterwards",
    heading: "Your event lives on long after the last photo is taken.",
    body: [
      "An event lasts a day, but the content can be used in the months afterwards. We deliver an edited selection, sorted by highlight, in the formats you need.",
      "The selection is ready for your website, social media and internal communication.",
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
    heading: "Selected projects",
    lead: "Oslo Business Forum, Snap Session and Startuplab.",
    cards: [
      { title: "Photography", sub: "Conference, festival and portrait", slug: "fotografering" },
      {
        title: "Video production",
        sub: "Event film and content",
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
    lead: "From the first conversation to delivery.",
    steps: [
      {
        number: "01",
        when: "When you get in touch",
        title: "Request",
        body: "Give us the date, the place and the times, and tell us what the content will be used for. Then we'll send a proposal and a quote.",
        promise: REPLY_PROMISE.en,
      },
      {
        number: "02",
        when: "Before the event",
        title: "Planning",
        body: "Before the event we go through the schedule and build a shot list of the moments, the people and the details that have to be covered.",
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
        title: "Delivery",
        body: "We select and edit the best of it, deliver it in a private online gallery you can share, and follow up afterwards.",
        promise: "Delivery at the agreed time",
      },
    ],
    note: "Tell us what the content will be used for, and we'll take it from there.",
    cta: "Start with step 01",
  },
  about: {
    label: "About Chen Media",
    heading: "Hi, I'm Kai Chen.",
    body: [
      "I photograph events, commercial work, concerts and portraits in a bold, lively and honest style. Chen Media AS is the company behind it, and we put the team together for what the job needs.",
      "I want the photos and films to stay useful long after the event is over. That's why we plan around what the content will be used for, and deliver edited files in the formats you need.",
    ],
    quote: "Most events last a day. The content can last for months.",
    facts: [
      { value: "2022", caption: "Chen Media AS founded" },
      { value: "Oslo", caption: "Based in Oslo, working in Norway and abroad" },
      { value: "Photo and film", caption: "The same team, on the same production day" },
    ],
    portraitCaption: "From an event",
    cta: "Talk to Kai",
  },
  audience: {
    label: "Who we work for",
    heading: "Events we document",
    lead: "We work with organisers and companies who want the event to be seen and used afterwards too.",
    groups: [
      {
        title: "Conferences and trade shows",
        items: ["Conferences and seminars", "Trade shows and expos", "Breakfast meetings and seminars"],
      },
      {
        title: "Company events",
        items: ["Kick-offs and client events", "Pitch nights", "Event agencies and networks"],
      },
      {
        title: "Launches and press",
        items: ["Product launches", "Brand and press events", "Partner evenings"],
      },
      {
        title: "Festivals and live",
        items: ["Festivals", "Concerts", "Cultural events"],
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
      pendingLabel: "reserved",
      freeLabel: "free",
      freeOneLabel: "free",
      fullLabel: "fully booked",
      emptyLabel: "No upcoming dates published yet.",
      note: "Open places are shown only when the assignment says how many are booked, out of {team}.",
      autoNote: "New confirmed assignments update automatically from our calendar.",
      tabsLabel: "Calendar",
      tabUpcoming: "Upcoming",
      tabYear: "This year",
      tabAvailability: "Availability",
      yearSummary: "delivered public events in {year}",
      yearSummaryOne: "delivered public event in {year}",
      yearEmpty: "No public assignments are recorded as delivered this year yet.",
      availEyebrow: "Capacity",
      availTitle: "Room for your event",
      availBody:
        "Kai puts the team together from photographers and videographers based on what the assignment needs. Add the date, venue and times in the form, and we will tell you whether we can take it.",
      availCta: "Check your date",
      statusConfirmed: "Confirmed",
      statusPending: "Reserved",
      statusDelivered: "Delivered",
      photoLabel: "photos",
      photoLabelOne: "photo",
      videoLabel: "videos",
      videoLabelOne: "video",
      scrollHint: "scroll ▾",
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
      messagePh: "E.g. a kick-off in Oslo on Friday 12 March 2027, 9am to 5pm",
      points: ["No obligation", REPLY_PROMISE.en, "Photo and film together"],
      submit: "Request a no-obligation quote",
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
