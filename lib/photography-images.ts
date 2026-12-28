import type { Locale } from "@/lib/i18n";

/*
  GENERERT fra manifestene som ble laget da bildene ble valgt ut fra
  Dropbox (Marketing Pages Assets - Folder structure). Rediger gjerne
  alt-tekst og fokuspunkt for hånd. Bildet nummer én i hver liste er cover.

  Filene ligger i public/portfolio/<kategori>/ som WebP, maks 2400 px.
*/
export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  /** Fokuspunkt [x, y] fra 0 til 1, blir object-position */
  focal: readonly [number, number];
  alt: Record<Locale, string>;
}

export const PROJECT_IMAGES: Record<string, ProjectImage[]> = {
  "karpeworld": [
    {
      "src": "/portfolio/karpeworld-karpe-vocalist.jpg",
      "width": 2048,
      "height": 1365,
      "focal": [0.5, 0.4],
      "alt": {
        "no": "Vokalist på scenen under en konsert",
        "en": "A vocalist on stage during a concert"
      }
    },
    {
      "src": "/portfolio/karpeworld-karpe-lightshow.jpg",
      "width": 1365,
      "height": 2048,
      "focal": [0.5, 0.45],
      "alt": {
        "no": "Lysshow over publikum under en konsert",
        "en": "A light show over the crowd at a concert"
      }
    },
    {
      "src": "/portfolio/karpeworld-karpe-meet-crowd.jpg",
      "width": 2048,
      "height": 1365,
      "focal": [0.5, 0.45],
      "alt": {
        "no": "Artist møter publikum foran scenen",
        "en": "An artist meeting the crowd in front of the stage"
      }
    },
  ],
  "awan": [
    {
      "src": "/portfolio/fashion/awan-1.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.5,
        0.55
      ],
      "alt": {
        "no": "Fire modeller i minimalistiske kjoler poserer på en rød benk i en industrihall",
        "en": "Four models in minimalist dresses posing on a red bench in an industrial hall"
      }
    },
    {
      "src": "/portfolio/fashion/awan-2.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.5,
        0.4
      ],
      "alt": {
        "no": "Tatovert modell i lang hvit kjole og svarte støvler foran maskiner på rødt gulv",
        "en": "Tattooed model in a long white dress and black boots beside machinery on a red floor"
      }
    },
    {
      "src": "/portfolio/fashion/awan-3.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.6,
        0.4
      ],
      "alt": {
        "no": "Modell i svart drapert kjole med belte lener seg mot stablede trepaller",
        "en": "Model in a belted black draped dress leaning on stacked wooden pallets"
      }
    }
  ],
  "ellen-aabol": [
    {
      "src": "/portfolio/studio/ellen-aabol-1.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.45,
        0.3
      ],
      "alt": {
        "no": "Smilende kvinne med rødt krøllete hår og hvit skjorte i mykt vinduslys",
        "en": "Smiling woman with red curly hair and a white shirt in soft window light"
      }
    }
  ],
  "handmadedresses": [
    {
      "src": "/portfolio/fashion/handmadedresses-4.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.5,
        0.35
      ],
      "alt": {
        "no": "Modell i lyseblå enskulderkjole i sateng lener seg mot en lys steinvegg",
        "en": "Model in a light-blue one-shoulder satin dress leaning against a pale stone wall"
      }
    },
    {
      "src": "/portfolio/fashion/handmadedresses-3.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.55,
        0.4
      ],
      "alt": {
        "no": "Modell i hvit kjole med perledetaljer snakker i telefon i en rød telefonkiosk",
        "en": "Model in a white pearl-detailed dress holding the receiver inside a red phone booth"
      }
    },
    {
      "src": "/portfolio/fashion/handmadedresses-1.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.48,
        0.3
      ],
      "alt": {
        "no": "Modell i hvit brudekjole med høy hals, blondedetaljer og vide gjennomsiktige ermer",
        "en": "Model in a high-neck white bridal gown with lace detailing and wide sheer sleeves"
      }
    },
    {
      "src": "/portfolio/fashion/handmadedresses-2.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.5,
        0.55
      ],
      "alt": {
        "no": "Brud i voluminøs tyllkjole står på en hagetrapp foran en glassfasade",
        "en": "Bride in a voluminous tulle gown standing on a garden staircase in front of a glass building"
      }
    }
  ],
  "hongqi": [
    {
      "src": "/portfolio/bil/hongqi-1.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.55,
        0.6
      ],
      "alt": {
        "no": "Hvit Hongqi EHS7 elbil parkert på brostein foran mørk bygning med trær",
        "en": "White Hongqi EHS7 electric SUV parked on cobblestones in front of a dark building with trees"
      }
    },
    {
      "src": "/portfolio/bil/hongqi-2.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.74,
        0.62
      ],
      "alt": {
        "no": "Hongqi EHS7 sett bakfra på en gate omgitt av moderne boligblokker i Oslo",
        "en": "Hongqi EHS7 seen from the rear on a street surrounded by modern Oslo apartment blocks"
      }
    },
    {
      "src": "/portfolio/bil/hongqi-3.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.4,
        0.5
      ],
      "alt": {
        "no": "Nærbilde av Hongqi-logoen og rødt baklys med regndråper på hvit lakk",
        "en": "Close-up of the Hongqi badge and red tail light with raindrops on white paint"
      }
    },
    {
      "src": "/portfolio/bil/hongqi-4.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.5,
        0.62
      ],
      "alt": {
        "no": "Ratt og digitalt dashbord i interiøret til Hongqi EHS7",
        "en": "Steering wheel and digital dashboard inside the Hongqi EHS7"
      }
    }
  ],
  "nio-foma": [
    {
      "src": "/portfolio/bil/nio-foma-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.33,
        0.58
      ],
      "alt": {
        "no": "Blå NIO EL7 elbil utstilt i lyst showroom i NIO House mens gjester snakker i bakgrunnen",
        "en": "Blue NIO EL7 electric SUV on display in the bright NIO House showroom as guests talk in the background"
      }
    },
    {
      "src": "/portfolio/bil/nio-foma-2.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.6,
        0.5
      ],
      "alt": {
        "no": "Tre gjester i samtale ved et ståbord foran en blå NIO-bil i showroomet",
        "en": "Three guests talking at a cocktail table in front of a blue NIO car in the showroom"
      }
    },
    {
      "src": "/portfolio/bil/nio-foma-3.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.45,
        0.6
      ],
      "alt": {
        "no": "Inngangen til NIO House på Karl Johans gate pyntet med rosa ballongsøyler",
        "en": "Entrance to NIO House on Karl Johans gate decorated with pink balloon columns"
      }
    },
    {
      "src": "/portfolio/bil/nio-foma-4.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.6,
        0.6
      ],
      "alt": {
        "no": "Publikum sitter på trappen under NIO-logoen og følger med på foredrag",
        "en": "Audience seated on the staircase beneath the NIO logo listening to a talk"
      }
    }
  ],
  "nkf-studio": [
    {
      "src": "/portfolio/studio/nkf-studio-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.45,
        0.5
      ],
      "alt": {
        "no": "To utøvere i hvite drakter griper hverandre foran et rødt stoffbånd i hvitt studio",
        "en": "Two martial artists in white gis grappling in front of a flowing red fabric in a white studio"
      }
    },
    {
      "src": "/portfolio/studio/nkf-studio-2.webp",
      "width": 2048,
      "height": 2048,
      "focal": [
        0.55,
        0.45
      ],
      "alt": {
        "no": "Taekwondo-utøver med hjelm sparker høyt mot motstander i rød vest, rødt stoff i bakgrunnen",
        "en": "Taekwondo athlete in helmet throwing a high kick at an opponent in a red chest guard, red fabric behind"
      }
    },
    {
      "src": "/portfolio/studio/nkf-studio-3.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.5,
        0.5
      ],
      "alt": {
        "no": "Tre smilende karateutøvere med svart belte slår et slag synkront i hvitt studio",
        "en": "Three smiling black-belt karateka punching in unison in a white studio"
      }
    },
    {
      "src": "/portfolio/studio/nkf-studio-4.webp",
      "width": 2048,
      "height": 1366,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Taekwondo-utøver i luften med flyvende spark mot hvit studiobakgrunn",
        "en": "Taekwondo athlete mid-air performing a flying kick against a white studio backdrop"
      }
    }
  ],
  "nkf-talent": [
    {
      "src": "/portfolio/sport/nkf-talent-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.55,
        0.45
      ],
      "alt": {
        "no": "Ung utøver slår et høyt spark mot treningspartner som dekker seg på matta",
        "en": "Young athlete throwing a high kick at a training partner covering up on the mat"
      }
    },
    {
      "src": "/portfolio/sport/nkf-talent-2.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.55,
        0.45
      ],
      "alt": {
        "no": "To utøvere i svarte t-skjorter trener på garde og slag",
        "en": "Two athletes in black T-shirts drilling guard and punches"
      }
    },
    {
      "src": "/portfolio/sport/nkf-talent-3.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.5,
        0.65
      ],
      "alt": {
        "no": "Utøvere står på rekke på rød og blå matte i lys idrettshall med trepanel",
        "en": "Athletes lined up on a red and blue mat in a bright wood-panelled sports hall"
      }
    },
    {
      "src": "/portfolio/sport/nkf-talent-4.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.55,
        0.45
      ],
      "alt": {
        "no": "Trener går gjennom øvelser med tre unge utøvere foran store vinduer",
        "en": "Coach going over drills with three young athletes in front of large windows"
      }
    }
  ],
  "obf": [
    {
      "src": "/portfolio/event/obf-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.35,
        0.55
      ],
      "alt": {
        "no": "Panelsamtale på scenen under Oslo Business Forum foran en fullsatt sal i blått lys",
        "en": "Panel discussion on stage at Oslo Business Forum in front of a packed, blue-lit hall"
      }
    },
    {
      "src": "/portfolio/event/obf-2.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.47,
        0.6
      ],
      "alt": {
        "no": "Kvinnelig foredragsholder gestikulerer på hovedscenen med ordet «Leadership» på skjermen bak",
        "en": "Female speaker gesturing on the main stage with the word “Leadership” on the screen behind her"
      }
    },
    {
      "src": "/portfolio/event/obf-3.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.6,
        0.6
      ],
      "alt": {
        "no": "Tusenvis av deltakere strømmer gjennom konferansehallen sett ovenfra",
        "en": "Thousands of attendees streaming through the conference concourse, seen from above"
      }
    },
    {
      "src": "/portfolio/event/obf-4.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.62,
        0.6
      ],
      "alt": {
        "no": "Deltakere med navneskilt i samtale ved en utstillerstand på messeområdet",
        "en": "Attendees with name badges chatting at an exhibitor stand in the expo area"
      }
    }
  ],
  "obos-3x3": [
    {
      "src": "/portfolio/sport/obos-3x3-1.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.45,
        0.55
      ],
      "alt": {
        "no": "Basketballspiller driver mot kurven forbi forsvarer på utendørsbane med OBOS-flagg",
        "en": "Basketball player driving past a defender on an outdoor court lined with OBOS flags"
      }
    },
    {
      "src": "/portfolio/sport/obos-3x3-2.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.4
      ],
      "alt": {
        "no": "Spillere strekker seg etter returen under kurven i 3x3-finale i parken",
        "en": "Players reaching for a rebound under the hoop during a 3x3 final in the park"
      }
    },
    {
      "src": "/portfolio/sport/obos-3x3-3.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Lag jubler og ler sammen på banen etter en avgjørende kurv",
        "en": "Team cheering and laughing together on court after a decisive basket"
      }
    },
    {
      "src": "/portfolio/sport/obos-3x3-4.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.65,
        0.6
      ],
      "alt": {
        "no": "Spiller fra Asker Aliens henter ball fra ballstativet foran publikum",
        "en": "Asker Aliens player taking a ball from the ball rack in front of spectators"
      }
    }
  ],
  "shaping-new-tomorrow": [
    {
      "src": "/portfolio/fashion/shaping-new-tomorrow-1.webp",
      "width": 720,
      "height": 1080,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Mann i hvit langermet genser sitter på en steinsokkel i lavt kveldslys",
        "en": "Man in a white long-sleeve top sitting on a stone plinth in low evening sun"
      }
    },
    {
      "src": "/portfolio/fashion/shaping-new-tomorrow-2.webp",
      "width": 720,
      "height": 1080,
      "focal": [
        0.5,
        0.4
      ],
      "alt": {
        "no": "Mann i grønn genser og mørke bukser går ned trappen foran store steinsøyler",
        "en": "Man in a green top and dark trousers walking down steps in front of large stone columns"
      }
    }
  ],
  "slottsfjell": [
    {
      "src": "/portfolio/event/slottsfjell-1.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.5,
        0.55
      ],
      "alt": {
        "no": "Grønne laserstråler over et tettpakket publikum under Broiler-konserten på Slottsfjell 2025",
        "en": "Green laser beams over a packed crowd during Broiler's show at Slottsfjell 2025"
      }
    },
    {
      "src": "/portfolio/event/slottsfjell-2.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.45,
        0.45
      ],
      "alt": {
        "no": "Tyla opptrer på Slottsfjell-scenen foran en knallrød skjerm",
        "en": "Tyla performing on the Slottsfjell stage in front of a bright red screen"
      }
    },
    {
      "src": "/portfolio/event/slottsfjell-3.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.6,
        0.55
      ],
      "alt": {
        "no": "Stort festivalpublikum foran Slottsfjell-skiltet med grønne trær bak",
        "en": "Large festival crowd in front of the Slottsfjell sign with green trees behind"
      }
    },
    {
      "src": "/portfolio/event/slottsfjell-4.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.4
      ],
      "alt": {
        "no": "Glad festivalgjest med armene i været på festivalområdet",
        "en": "Joyful festival-goer with arms raised on the festival grounds"
      }
    }
  ],
  "snap-focus": [
    {
      "src": "/portfolio/event/snap-focus-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.52,
        0.45
      ],
      "alt": {
        "no": "Snapchat-scene med gule lyskastere og statistikk på storskjerm foran fullt publikum på Vulkan Arena",
        "en": "Snapchat stage with yellow light beams and stats on the big screen in front of a full audience at Vulkan Arena"
      }
    },
    {
      "src": "/portfolio/event/snap-focus-2.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.48,
        0.4
      ],
      "alt": {
        "no": "Snap Focus-banner under Vulkan Arena-skiltet, fotografert gjennom grønne blader",
        "en": "Snap Focus banner below the Vulkan Arena sign, photographed through green leaves"
      }
    },
    {
      "src": "/portfolio/event/snap-focus-3.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.55
      ],
      "alt": {
        "no": "Foredragsholder presenterer en skaperprofil på Snapchat under Snap School",
        "en": "Speaker presenting a creator's Snapchat profile at Snap School"
      }
    },
    {
      "src": "/portfolio/event/snap-focus-4.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.48,
        0.5
      ],
      "alt": {
        "no": "Smilende kvinne i publikum stiller spørsmål med mikrofon under Q&A",
        "en": "Smiling woman in the audience asking a question with a microphone during the Q&A"
      }
    }
  ],
  "via-vika": [
    {
      "src": "/portfolio/interior/via-vika-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.5,
        0.55
      ],
      "alt": {
        "no": "Village Bar med lilla neonskilt, trehyller med flasker og bartendere bak disken",
        "en": "Village Bar with a purple neon sign, wooden shelving full of bottles and bartenders behind the counter"
      }
    },
    {
      "src": "/portfolio/interior/via-vika-2.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.5,
        0.6
      ],
      "alt": {
        "no": "Full mathall med gjester ved lange trebord under hengende planter og lyslenker",
        "en": "Packed food hall with guests at long wooden tables under hanging plants and string lights"
      }
    },
    {
      "src": "/portfolio/interior/via-vika-3.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.55,
        0.45
      ],
      "alt": {
        "no": "Venner skåler med cocktails ved et bord under et tre med papirlykter i mathallen",
        "en": "Friends toasting with cocktails at a table beneath a tree hung with paper lanterns in the food hall"
      }
    },
    {
      "src": "/portfolio/interior/via-vika-4.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.5,
        0.5
      ],
      "alt": {
        "no": "To venninner deler retter fra flere kjøkken ved et fullt dekket bord",
        "en": "Two friends sharing dishes from several kitchens at a fully laden table"
      }
    }
  ],
  "vpt": [
    {
      "src": "/portfolio/sport/vpt-1.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.5,
        0.6
      ],
      "alt": {
        "no": "Padelspillere jubler med racketer i været på blå innendørsbane",
        "en": "Padel players cheering with rackets raised on a blue indoor court"
      }
    },
    {
      "src": "/portfolio/sport/vpt-2.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.5
      ],
      "alt": {
        "no": "Padelspiller slår forehand bak nettet på innendørsbane",
        "en": "Padel player hitting a forehand behind the net on an indoor court"
      }
    },
    {
      "src": "/portfolio/sport/vpt-3.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.4
      ],
      "alt": {
        "no": "Kvinnelig padelspiller i svart antrekk gjør seg klar til slag",
        "en": "Female padel player in black getting ready to hit the ball"
      }
    },
    {
      "src": "/portfolio/sport/vpt-4.webp",
      "width": 2048,
      "height": 1365,
      "focal": [
        0.5,
        0.6
      ],
      "alt": {
        "no": "Gruppebilde av alle deltakerne på padelarrangementet med racketer på banen",
        "en": "Group photo of all the padel event participants with rackets on court"
      }
    }
  ],
  "wineandbarrels": [
    {
      "src": "/portfolio/interior/wineandbarrels-1.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.42,
        0.5
      ],
      "alt": {
        "no": "Glassvegg med opplyste vinreoler i restaurant på Sommerro, med sjakkrutet gulv og lenestoler foran",
        "en": "Glass-fronted, backlit wine wall in a Sommerro restaurant, with a checkered floor and armchairs in front"
      }
    },
    {
      "src": "/portfolio/interior/wineandbarrels-2.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.55,
        0.55
      ],
      "alt": {
        "no": "Vinkjeller med flaskeholdere langs veggene, marmorbenk i midten og lysstriper i taket",
        "en": "Wine cellar with bottle racks along the walls, a marble tasting island and linear ceiling lights"
      }
    },
    {
      "src": "/portfolio/interior/wineandbarrels-3.webp",
      "width": 2400,
      "height": 1600,
      "focal": [
        0.72,
        0.45
      ],
      "alt": {
        "no": "Bar på Hotel Continental med buet marmordisk og innebygde vinskap med glassdører",
        "en": "Bar at Hotel Continental with a curved marble counter and built-in glass-door wine cabinets"
      }
    },
    {
      "src": "/portfolio/interior/wineandbarrels-4.webp",
      "width": 1600,
      "height": 2400,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Nærbilde av opplyst vinreol i svart metall med liggende flasker og trekasse",
        "en": "Close-up of a lit black metal wine rack with bottles lying on their sides and a wooden case"
      }
    }
  ],
  "startuplab-oiw": [
    {
      "src": "/portfolio/startuplab-oiw/startuplab-oiw-1.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Fullsatt sal og balkong under et arrangement i Oslo Innovation Week",
        "en": "A full hall and balcony during an event at Oslo Innovation Week"
      }
    },
    {
      "src": "/portfolio/startuplab-oiw/startuplab-oiw-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.48,
        0.5
      ],
      "alt": {
        "no": "To foredragsholdere på den røde scenen, sett bakfra mot balkongene",
        "en": "Two speakers on the red stage, seen from behind toward the balconies"
      }
    },
    {
      "src": "/portfolio/startuplab-oiw/startuplab-oiw-3.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Pitch på scenen under Oslo Innovation Week",
        "en": "A pitch on stage during Oslo Innovation Week"
      }
    },
    {
      "src": "/portfolio/startuplab-oiw/startuplab-oiw-4.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Mingling i expo-området under Oslo Innovation Week",
        "en": "Networking in the expo area during Oslo Innovation Week"
      }
    },
    {
      "src": "/portfolio/startuplab-oiw/startuplab-oiw-5.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Deltakere i samtale under Oslo Innovation Week",
        "en": "Attendees talking during Oslo Innovation Week"
      }
    }
  ],
  "osloco-careerd": [
    {
      "src": "/portfolio/osloco-careerd/osloco-careerd-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Velkomst og sal under Oslo&Co Career Day",
        "en": "Welcome and audience at Oslo&Co Career Day"
      }
    },
    {
      "src": "/portfolio/osloco-careerd/osloco-careerd-1.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Velkomst under Oslo&Co Career Day",
        "en": "Welcome at Oslo&Co Career Day"
      }
    },
    {
      "src": "/portfolio/osloco-careerd/osloco-careerd-3.webp",
      "width": 1800,
      "height": 1012,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Panelsamtale under Oslo&Co Career Day",
        "en": "Panel discussion at Oslo&Co Career Day"
      }
    },
    {
      "src": "/portfolio/osloco-careerd/osloco-careerd-4.webp",
      "width": 1600,
      "height": 900,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Mingling under Oslo&Co Career Day",
        "en": "Networking at Oslo&Co Career Day"
      }
    },
    {
      "src": "/portfolio/osloco-careerd/osloco-careerd-5.webp",
      "width": 1600,
      "height": 900,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Salen under Oslo&Co Career Day",
        "en": "The room at Oslo&Co Career Day"
      }
    }
  ],
  "mfo-styret-2026": [
    {
      "src": "/portfolio/mfo-styret-2026/mfo-styret-2026-1.webp",
      "width": 1686,
      "height": 1161,
      "focal": [
        0.5,
        0.42
      ],
      "alt": {
        "no": "Gruppebilde av MFOs styre",
        "en": "Group portrait of the MFO board"
      }
    },
    {
      "src": "/portfolio/mfo-styret-2026/mfo-styret-2026-6.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Gruppebilde av MFOs styre",
        "en": "Group portrait of the MFO board"
      }
    },
    {
      "src": "/portfolio/mfo-styret-2026/mfo-styret-2026-2.webp",
      "width": 1800,
      "height": 2404,
      "focal": [
        0.5,
        0.32
      ],
      "alt": {
        "no": "Portrett av et styremedlem i MFO",
        "en": "Portrait of an MFO board member"
      }
    },
    {
      "src": "/portfolio/mfo-styret-2026/mfo-styret-2026-3.webp",
      "width": 1800,
      "height": 2700,
      "focal": [
        0.5,
        0.3
      ],
      "alt": {
        "no": "Portrett av et styremedlem i MFO",
        "en": "Portrait of an MFO board member"
      }
    },
    {
      "src": "/portfolio/mfo-styret-2026/mfo-styret-2026-4.webp",
      "width": 1800,
      "height": 2700,
      "focal": [
        0.5,
        0.3
      ],
      "alt": {
        "no": "Portrett av et styremedlem i MFO",
        "en": "Portrait of an MFO board member"
      }
    },
    {
      "src": "/portfolio/mfo-styret-2026/mfo-styret-2026-5.webp",
      "width": 1800,
      "height": 2700,
      "focal": [
        0.5,
        0.3
      ],
      "alt": {
        "no": "Portrett av et styremedlem i MFO",
        "en": "Portrait of an MFO board member"
      }
    }
  ],
  "snap-session-carls": [
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-4.webp",
      "width": 1800,
      "height": 1200,
      "focal": [0.5, 0.55],
      "alt": {
        "no": "Fullsatt sal sett ovenfra under Snap Session på Carls",
        "en": "A full room seen from above during Snap Session at Carls"
      }
    },
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-1.webp",
      "width": 1800,
      "height": 2700,
      "focal": [0.5, 0.45],
      "alt": {
        "no": "Snapchat Café-disk på Carls",
        "en": "Snapchat Café counter at Carls"
      }
    },
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [0.45, 0.5],
      "alt": {
        "no": "Gule Snapchat-kopper stablet på bardisken",
        "en": "Yellow Snapchat cups stacked on the bar"
      }
    },
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-3.webp",
      "width": 1800,
      "height": 1200,
      "focal": [0.55, 0.4],
      "alt": {
        "no": "Foredragsholder på scenen foran publikum under Snap Session",
        "en": "A speaker on stage in front of the audience at Snap Session"
      }
    },
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-5.webp",
      "width": 1800,
      "height": 1200,
      "focal": [0.5, 0.45],
      "alt": {
        "no": "Salen før start, med Snapchat på storskjermen",
        "en": "The room before the start, with Snapchat on the big screen"
      }
    },
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-6.webp",
      "width": 1800,
      "height": 1199,
      "focal": [0.42, 0.35],
      "alt": {
        "no": "Foredragsholder på scenen under Snap Session",
        "en": "A speaker on stage at Snap Session"
      }
    },
    {
      "src": "/portfolio/snap-session-carls/snap-session-carls-7.webp",
      "width": 1800,
      "height": 1200,
      "focal": [0.5, 0.45],
      "alt": {
        "no": "Mingling rundt et bord under Snap Session på Carls",
        "en": "Networking around a table at Snap Session at Carls"
      }
    }
  ],
  "obr-laiout": [
    {
      "src": "/portfolio/obr-laiout/obr-laiout-1.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Portrett av Wouter fra Laiout på en takterrasse",
        "en": "Portrait of Wouter from Laiout on a roof terrace"
      }
    },
    {
      "src": "/portfolio/obr-laiout/obr-laiout-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Portrett av Wouter fra Laiout i miljø",
        "en": "Portrait of Wouter from Laiout on location"
      }
    },
    {
      "src": "/portfolio/obr-laiout/obr-laiout-3.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Portrett av Wouter fra Laiout i miljø",
        "en": "Portrait of Wouter from Laiout on location"
      }
    },
    {
      "src": "/portfolio/obr-laiout/obr-laiout-4.webp",
      "width": 1365,
      "height": 2048,
      "focal": [
        0.5,
        0.35
      ],
      "alt": {
        "no": "Stående portrett av Wouter fra Laiout",
        "en": "Standing portrait of Wouter from Laiout"
      }
    }
  ],
  "rebus": [
    {
      "src": "/portfolio/rebus/rebus-1.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør av en REBUS-eiendom på Bjølsen",
        "en": "Exterior of a REBUS property at Bjølsen"
      }
    },
    {
      "src": "/portfolio/rebus/rebus-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør av en REBUS-eiendom på Bjølsen",
        "en": "Exterior of a REBUS property at Bjølsen"
      }
    },
    {
      "src": "/portfolio/rebus/rebus-3.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør av en REBUS-eiendom på Sørenga",
        "en": "Exterior of a REBUS property at Sørenga"
      }
    },
    {
      "src": "/portfolio/rebus/rebus-4.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør av en REBUS-eiendom på Sørenga",
        "en": "Exterior of a REBUS property at Sørenga"
      }
    }
  ],
  "obos-storoykilen-2": [
    {
      "src": "/portfolio/obos-storoykilen-2/obos-storoykilen-2-1.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Boligbygg og uteområde i Storøykilen 2 på Fornebu",
        "en": "Apartment buildings and outdoor area at Storøykilen 2 in Fornebu"
      }
    },
    {
      "src": "/portfolio/obos-storoykilen-2/obos-storoykilen-2-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør fra Storøykilen 2 på Fornebu",
        "en": "Exterior at Storøykilen 2 in Fornebu"
      }
    },
    {
      "src": "/portfolio/obos-storoykilen-2/obos-storoykilen-2-3.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør fra Storøykilen 2 på Fornebu",
        "en": "Exterior at Storøykilen 2 in Fornebu"
      }
    },
    {
      "src": "/portfolio/obos-storoykilen-2/obos-storoykilen-2-4.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør fra Storøykilen 2 på Fornebu",
        "en": "Exterior at Storøykilen 2 in Fornebu"
      }
    },
    {
      "src": "/portfolio/obos-storoykilen-2/obos-storoykilen-2-5.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Eksteriør fra Storøykilen 2 på Fornebu",
        "en": "Exterior at Storøykilen 2 in Fornebu"
      }
    }
  ],
  "voyah-forde": [
    {
      "src": "/portfolio/voyah-forde/voyah-forde-1.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Svart Voyah parkert foran hus og fjell",
        "en": "A black Voyah parked in front of houses and mountains"
      }
    },
    {
      "src": "/portfolio/voyah-forde/voyah-forde-2.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Voyah fotografert på turen til Førde",
        "en": "A Voyah photographed on the trip to Førde"
      }
    },
    {
      "src": "/portfolio/voyah-forde/voyah-forde-3.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Voyah fotografert på turen til Førde",
        "en": "A Voyah photographed on the trip to Førde"
      }
    },
    {
      "src": "/portfolio/voyah-forde/voyah-forde-4.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Voyah fotografert på turen til Førde",
        "en": "A Voyah photographed on the trip to Førde"
      }
    },
    {
      "src": "/portfolio/voyah-forde/voyah-forde-5.webp",
      "width": 1800,
      "height": 1200,
      "focal": [
        0.5,
        0.45
      ],
      "alt": {
        "no": "Voyah fotografert på turen til Førde",
        "en": "A Voyah photographed on the trip to Førde"
      }
    }
  ]
};
