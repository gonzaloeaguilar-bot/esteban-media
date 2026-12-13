/**
 * Same-night event content / Contenido instantáneo para eventos (EN + ES twin),
 * added 2026-12-13 as a new owner-requested offer.
 *
 * The offer, in the owner's words (relayed by the project operator 2026-12-13):
 * phone filming through the whole event, Reels edited on the spot and delivered
 * the SAME NIGHT, plus organic behind-the-scenes content. It does NOT replace a
 * professional photographer or videographer (they deliver weeks later); it is the
 * fast complement so the client posts that same night, while the excitement is
 * alive.
 *
 * Why a page: same-night social content is a gap in the 2026-12-13 competitor
 * catalog (scratchpad competitor-price-catalog-2026-12-13.csv, vault
 * esteban-50-gaps-2026-12-13). No South Florida competitor publishes a priced
 * same-night Reel package for celebrations and local events. Candid Studios lists
 * a same-day 60-90 second "Event Hype Reel" on its corporate-event page with no
 * price (UNVERIFIED: read from a search snippet, the site returned HTTP 429);
 * Beverly Boy lists same-day social clips only as a scoped trade-show add-on, and
 * Fame (a crew-booking platform) shares clips mid-event for trade shows.
 * No competitor fact is published on the page.
 *
 * Rules held by app/__tests__/same-night-event-content.test.ts:
 *  - Prices are NOT confirmed. Every price line reads instantEventPriceText() /
 *    instantEventTierPriceText() from lib/pricing.ts, which say "price on request"
 *    while INSTANT_EVENT_CONTENT.pricesConfirmed is false. Never type a figure here.
 *  - The usage examples are illustrative scenarios, introduced as examples. They
 *    never name a client, a venue or a result.
 *  - Drone is only "flown by an FAA Part 107 licensed pilot partner", added
 *    separately. Never say Esteban flies.
 *  - The studio is "a small, AI-first studio", never one-person, solo or freelancer.
 *  - Delivery promise is exactly the owner's: the same night. No hour counts.
 */
import type { RelatedService, ServiceFaq } from "@/components/service-depth";
import { INSTANT_EVENT_CONTENT, instantEventPriceText } from "@/lib/pricing";

export const SAME_NIGHT_PATHS = {
  en: "/services/same-night-event-content",
  es: "/es/contenido-instantaneo-para-eventos",
} as const;

export const SAME_NIGHT_DRONE_PHRASE = {
  en: "flown by an FAA Part 107 licensed pilot partner",
  es: "volado por un piloto aliado con licencia FAA Part 107",
} as const;

const T = INSTANT_EVENT_CONTENT.tiers;

export type SameNightMarketId =
  | "weddings"
  | "quinceaneras"
  | "birthdays"
  | "corporate"
  | "open-houses"
  | "restaurants"
  | "conferences";

export type SameNightMarket = {
  /** Stable key shared by EN and ES (icon, image, schema). */
  key: SameNightMarketId;
  /** Page anchor, localized (e.g. #bodas, #weddings). */
  anchor: string;
  name: string;
  /** Schema Service name for this market. */
  serviceName: string;
  who: string;
  tonight: readonly string[];
  /** Illustrative scenario. Starts with "For example" / "Por ejemplo". */
  example: string;
  /** Deeper page for this market, when the site has one. */
  href: string;
  hrefLabel: string;
};

export type SameNightSection = { id: string; question: string; paragraphs: readonly string[] };

export type SameNightContent = {
  metaTitle: string;
  metaDescription: string;
  serviceName: string;
  serviceType: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  answer: string;
  tonightLabel: string;
  tonightItems: readonly string[];
  whatsappLabel: string;
  whatsappMessage: string;
  howLabel: string;
  phoneAlt: string;
  phoneBadge: string;
  phoneCaption: string;
  timeline: {
    eyebrow: string;
    heading: string;
    axis: readonly [string, string, string, string];
    ours: { label: string; detail: string; marks: readonly { at: 0 | 1 | 2 | 3; label: string }[] };
    theirs: { label: string; detail: string; marks: readonly { at: 0 | 1 | 2 | 3; label: string }[] };
    note: string;
  };
  sections: readonly SameNightSection[];
  stepsEyebrow: string;
  stepsHeading: string;
  steps: readonly { title: string; detail: string }[];
  marketsEyebrow: string;
  marketsHeading: string;
  marketsNavLabel: string;
  whoLabel: string;
  tonightListLabel: string;
  exampleSummary: string;
  markets: readonly SameNightMarket[];
  includedHeading: string;
  included: readonly { id: string; title: string; body: string }[];
  notIncludedHeading: string;
  notIncluded: readonly { id: string; title: string; body: string }[];
  tiersEyebrow: string;
  tiersHeading: string;
  tiersNote: string;
  tierNames: Record<keyof typeof T, string>;
  tierDetail: Record<keyof typeof T, string>;
  hoursLabel: (hours: number) => string;
  reelsLabel: (reels: number) => string;
  tierCtaLabel: string;
  tierWhatsapp: (tierName: string) => string;
  faqEyebrow: string;
  faqHeading: string;
  faqs: readonly ServiceFaq[];
  inquiry: { serviceName: string; goalPrompt: string; assetPrompt: string; proofLabel: string };
  contactEyebrow: string;
  contactHeading: string;
  contactText: string;
  callLabel: string;
  emailLabel: string;
  emailSubject: string;
  relatedHeading: string;
  relatedLinkLabel: string;
  related: readonly RelatedService[];
};

export const SAME_NIGHT_EN: SameNightContent = {
  metaTitle: "Same-Night Event Content | Reels Delivered Tonight",
  metaDescription:
    "Same-night event content in South Florida: we film your event on a phone, edit Reels on the spot and deliver them that night, plus behind-the-scenes clips.",
  serviceName: "Same-night event content",
  serviceType: "Same-night event Reels and behind-the-scenes content",
  breadcrumbHome: "Home",
  breadcrumbServices: "Services",
  crumb: "Same-night event content",
  eyebrow: "Fort Lauderdale / Broward / Miami-Dade",
  h1: "Same-night event content.",
  answer:
    "We film your event on a phone from start to finish, edit the Reels right there and deliver them the same night, with behind-the-scenes clips, so you post while the excitement is still alive.",
  tonightLabel: "Tonight you get",
  tonightItems: ["Edited Reels", "Behind-the-scenes clips", "Ready to post"],
  whatsappLabel: "Quote my event on WhatsApp",
  whatsappMessage:
    "Hi Esteban, I want same-night content for my event. Type of event, date, place and how many hours:",
  howLabel: "See how it works",
  phoneAlt: "Miami skyline at night seen from the deck of a yacht, from an event Esteban filmed",
  phoneBadge: "Tonight",
  phoneCaption: "Reel ready to post",
  timeline: {
    eyebrow: "Tonight vs. weeks later",
    heading: "You post tonight. Your photographer's film still arrives later.",
    axis: ["During the event", "That night", "The next days", "Weeks later"],
    ours: {
      label: "Same-night content",
      detail: "Phone, vertical, made for social",
      marks: [
        { at: 0, label: "Filmed and edited on site" },
        { at: 1, label: "Reels delivered" },
      ],
    },
    theirs: {
      label: "Professional photographer or videographer",
      detail: "Cameras, full coverage, the long film",
      marks: [
        { at: 0, label: "Filmed" },
        { at: 2, label: "Edited" },
        { at: 3, label: "Photos and film delivered" },
      ],
    },
    note: "They do not compete. One covers tonight; the other covers the memory you keep for years.",
  },
  sections: [
    {
      id: "what-it-is",
      question: "What is same-night event content?",
      paragraphs: [
        "It is phone coverage made for social media: we film your event from start to finish, edit the Reels on the spot and hand them to you the same night, together with organic behind-the-scenes clips. The point is simple. You post while your guests are still talking about the night, not three weeks later when the moment has passed.",
        "Esteban Moreno Media is a small, AI-first studio in Fort Lauderdale that works across Broward and Miami-Dade, in English and Spanish. Same-night content fits weddings, quinceañeras, birthdays and baby showers, corporate events and brand launches, open houses, restaurant nights and conferences. You choose how many hours of coverage you need, we agree on the moments that cannot be missed, and the edited Reels arrive vertical, with music and on-screen text, ready to post from your phone.",
      ],
    },
    {
      id: "photographer",
      question: "Does it replace a professional photographer or videographer?",
      paragraphs: [
        "No. It complements them. A professional photographer or videographer works with cameras, lighting and full coverage, and delivers the edited photos and the long film weeks after the event. That work is the memory you keep. Same-night content solves something different: having something good to post tonight, while the excitement is alive and your guests are sharing their own stories.",
        "That is why we film on a phone, in vertical, and edit while the event is still going. We stay out of the way of the photographer and the videographer, we do not compete for their positions, and we can agree with them in advance on which moments each one covers. If you do not have a videographer and want a full film, the private celebration and wedding packages on this site cover that, and same-night content can be added on top.",
      ],
    },
    {
      id: "cost",
      question: "How much does same-night event content cost?",
      paragraphs: [
        `It is quoted on WhatsApp by hours of coverage. There are three options: ${T.esencial.hours} hours with ${T.esencial.sameNightReels} same-night Reels, ${T.completo.hours} hours with ${T.completo.sameNightReels} Reels, and ${T.premium.hours} hours with ${T.premium.sameNightReels} Reels, all with behind-the-scenes clips included. Prices for this new offer are being confirmed, so today the answer is the same for every option: ${instantEventPriceText("en")}.`,
        "Three things move the quote: how long the event runs, how many Reels you want that night, and where it is. Events in Fort Lauderdale, Broward and Miami-Dade need no extra travel; other parts of South Florida are quoted with travel. A drone shoot can be added, flown by an FAA Part 107 licensed pilot partner and quoted separately. Send the type of event, the date, the place and the hours, and you get a written quote that says exactly what you receive that night.",
      ],
    },
  ],
  stepsEyebrow: "How it works",
  stepsHeading: "From booking to posting, in four steps.",
  steps: [
    {
      title: "Book",
      detail: "Send the date, place, type of event and hours on WhatsApp. We agree on the moments that cannot be missed.",
    },
    {
      title: "Event coverage",
      detail: "We film on a phone from the start: the key moments, the details and what happens behind the scenes.",
    },
    {
      title: "Editing on the spot",
      detail: "While the event is still going, the Reels are cut right there, with music and on-screen text.",
    },
    {
      title: "Same-night delivery",
      detail: "You receive the Reels and the behind-the-scenes clips that same night, ready to post.",
    },
  ],
  marketsEyebrow: "Who it is for",
  marketsHeading: "Seven kinds of events, one promise: post it tonight.",
  marketsNavLabel: "Jump to your type of event",
  whoLabel: "Who it is for",
  tonightListLabel: "What you get that night",
  exampleSummary: "Example of how it is used",
  markets: [
    {
      key: "weddings",
      anchor: "weddings",
      name: "Weddings",
      serviceName: "Same-night wedding Reels",
      who: "Couples who already booked a photographer and a videographer and want something to share before the party ends.",
      tonight: [
        "Vertical Reels of the ceremony, the entrance and the first dance",
        "Behind-the-scenes clips of the getting ready, the toasts and the dance floor",
        "Everything ready for the couple and their families to post",
      ],
      example:
        "For example: the reception ends at midnight. Before leaving, the couple already has a Reel of the entrance and the first dance on their phones, and guests share it that same night. The videographer's long film still arrives weeks later, as planned.",
      href: "/services/wedding-packages",
      hrefLabel: "Wedding film packages",
    },
    {
      key: "quinceaneras",
      anchor: "quinceaneras",
      name: "Quinceañeras",
      serviceName: "Same-night quinceañera Reels",
      who: "Families celebrating a quinceañera who want the birthday girl to post her night while her friends are still at the party.",
      tonight: [
        "A Reel of the entrance, the waltz and the dance with her father",
        "Clips of the choreography, the surprise dance and the dress change",
        "Behind-the-scenes moments with the court of honor",
      ],
      example:
        "For example: right after the waltz and the choreography, the quinceañera receives a Reel with her entrance, the dance with her father and the toast. She posts it that night and her friends repost it from the dance floor.",
      href: "/services/quinceanera-video-miami",
      hrefLabel: "Quinceañera video",
    },
    {
      key: "birthdays",
      anchor: "birthdays-and-baby-showers",
      name: "Birthdays and baby showers",
      serviceName: "Same-night birthday and baby shower Reels",
      who: "Whoever is hosting a birthday, a surprise party or a baby shower and would rather enjoy it than spend the night filming on their own phone.",
      tonight: [
        "A Reel of the big moment: the cake, the surprise or the gender reveal",
        "Short vertical clips for Instagram stories and WhatsApp status",
        "Behind-the-scenes moments with family and friends",
      ],
      example:
        "For example: at a baby shower with a gender reveal, the family receives a Reel of the reveal and the parents' reaction that night, and sends it to the relatives who could not travel to be there.",
      href: "/services/private-party-videographer-south-florida",
      hrefLabel: "Private celebration packages",
    },
    {
      key: "corporate",
      anchor: "corporate-events",
      name: "Corporate events and brand launches",
      serviceName: "Same-night corporate event and brand launch Reels",
      who: "Companies and brands launching a product, opening a location or hosting clients, who want to post while the event is still fresh.",
      tonight: [
        "A recap Reel of the launch with the product and the guests",
        "Short clips of speakers, founders or guests",
        "Behind-the-scenes content for the brand's stories",
      ],
      example:
        "For example: a brand presents its new line at a showroom in Miami. That night the marketing team receives a Reel with the presentation and the guests' reactions, ready to post on the brand account before launch day is over.",
      href: "/services/corporate-event-videographer-fort-lauderdale",
      hrefLabel: "Corporate event video",
    },
    {
      key: "open-houses",
      anchor: "open-houses",
      name: "Open houses and realtor events",
      serviceName: "Same-day open house and realtor event Reels",
      who: "Realtors and brokers hosting an open house, a broker open or a building launch who want it on social the same day.",
      tonight: [
        "A walkthrough Reel of the property with the open-house atmosphere",
        "Clips of the agent presenting the home",
        "Stories to keep promoting the property over the weekend",
      ],
      example:
        "For example: the open house runs Saturday afternoon. That same day the agent posts a walkthrough Reel with visitors in it and uses it to invite people who could not make it to book a private showing.",
      href: "/services/real-estate-reels-video-editor-south-florida",
      hrefLabel: "Real estate Reels",
    },
    {
      key: "restaurants",
      anchor: "restaurants",
      name: "Restaurants and local businesses",
      serviceName: "Same-night restaurant and local business Reels",
      who: "Restaurants, bars, cafés and local businesses with a special night: an opening, a new menu, a theme night or an event with guests.",
      tonight: [
        "A Reel of the dishes, the drinks and the atmosphere",
        "Clips of the chef, the bartender or the owner",
        "Behind-the-scenes content from the kitchen or the bar",
      ],
      example:
        "For example: a restaurant launches its seasonal menu with a dinner for regulars. Before closing, the owner already has a Reel of the plates leaving the kitchen and the room toasting, and posts it that night to invite people to book for the weekend.",
      href: "/services/restaurant-promo-video-editing-miami",
      hrefLabel: "Restaurant promo video",
    },
    {
      key: "conferences",
      anchor: "conferences-and-networking",
      name: "Conferences and networking",
      serviceName: "Same-night conference and networking event Reels",
      who: "Conference organizers, chambers of commerce, networking groups and speakers who want to show the event while the conversation is still happening online.",
      tonight: [
        "A recap Reel of the day with speakers and attendees",
        "Short clips of each speaker's key line",
        "Content sponsors can post from their own accounts",
      ],
      example:
        "For example: a chamber of commerce holds its monthly networking event in Fort Lauderdale. That night it receives a Reel of the evening and a short clip of each speaker, and the sponsors share them from their own accounts the next morning.",
      href: "/services/conference-recap-video",
      hrefLabel: "Conference recap video",
    },
  ],
  includedHeading: "What is included",
  included: [
    {
      id: "coverage",
      title: "Phone filming through the event",
      body: "For the hours you book, from the first guest to the moment that closes the night.",
    },
    {
      id: "reels",
      title: "Reels edited on the spot",
      body: "Vertical, with music, cuts and on-screen text in English, Spanish or both, delivered the same night.",
    },
    {
      id: "bts",
      title: "Organic behind-the-scenes clips",
      body: "Unpolished vertical moments for stories, the kind people actually watch.",
    },
    {
      id: "ready",
      title: "Ready to post from your phone",
      body: "Everything arrives formatted for Instagram, TikTok and WhatsApp, with no extra steps.",
    },
  ],
  notIncludedHeading: "What is not included",
  notIncluded: [
    {
      id: "no-replacement",
      title: "It is not a photographer or videographer",
      body: "It does not replace professional photos or the cinematic film. It sits next to them.",
    },
    {
      id: "no-long-film",
      title: "No long-form film",
      body: "No full ceremony video or long highlight film. Those are separate wedding and celebration packages.",
    },
    {
      id: "no-drone",
      title: "No drone, unless you add it",
      body: "A drone shoot can be added, flown by an FAA Part 107 licensed pilot partner and quoted separately.",
    },
  ],
  tiersEyebrow: "Three options by hours",
  tiersHeading: "Choose how much of the night you want covered.",
  tiersNote:
    "Prices for this new offer are being confirmed. Send your date and you get a written quote on WhatsApp.",
  tierNames: { esencial: "Essential", completo: "Full", premium: "Premium" },
  tierDetail: {
    esencial: "The key moments of a short event or the peak of the night.",
    completo: "Most of the event, from arrival to the main moment and the party.",
    premium: "The whole event, with more Reels to post that night and the next day.",
  },
  hoursLabel: (hours) => `${hours} hours of coverage`,
  reelsLabel: (reels) => `${reels} Reels the same night`,
  tierCtaLabel: "Quote this option",
  tierWhatsapp: (tierName) =>
    `Hi Esteban, I want the ${tierName} same-night content option. Type of event, date and place:`,
  faqEyebrow: "Before you book",
  faqHeading: "Questions about same-night content",
  faqs: [
    {
      question: "How much does same-night event content cost?",
      answer: `${instantEventPriceText("en")}. There are three options by hours of coverage (${T.esencial.hours}, ${T.completo.hours} and ${T.premium.hours} hours, with ${T.esencial.sameNightReels}, ${T.completo.sameNightReels} and ${T.premium.sameNightReels} same-night Reels). Prices for this new offer are being confirmed; send the type of event, date, place and hours and you get a written quote.`,
    },
    {
      question: "When do I receive the Reels?",
      answer:
        "The same night. The Reels are edited while the event is going and delivered before the night is over, together with the behind-the-scenes clips, so you can post that night.",
    },
    {
      question: "Why a phone and not a professional camera?",
      answer:
        "Because speed is the point. A phone films in vertical, the format social media uses, and lets us edit on the spot without waiting to transfer cards. For a cinematic film with cameras and lighting, the wedding and private celebration packages are the right fit.",
    },
    {
      question: "Can I book it if I already have a photographer and a videographer?",
      answer:
        "Yes, that is what it is designed for. We stay out of their way, we do not take their positions, and we can agree with them beforehand on which moments each one covers.",
    },
    {
      question: "Does it include drone footage?",
      answer:
        "Not by default. A drone shoot can be added, flown by an FAA Part 107 licensed pilot partner, and is quoted separately. Some areas near airports need an authorization first.",
    },
    {
      question: "Which areas do you cover, and in which language?",
      answer:
        "Fort Lauderdale, Broward and Miami-Dade. Other parts of South Florida are quoted with travel. On-screen text can be in English, Spanish or both, and Esteban speaks both with you and your guests.",
    },
  ],
  inquiry: {
    serviceName: "same-night event content",
    goalPrompt: "post edited Reels from my event the same night",
    assetPrompt: "the type of event, the date, the place and how many hours I need",
    proofLabel: "See published work",
  },
  contactEyebrow: "Book your date",
  contactHeading: "Tell us about the event. You get the quote in writing.",
  contactText:
    "WhatsApp is the fastest way. You can also call or send an email with the type of event, the date, the place and the hours.",
  callLabel: "Call",
  emailLabel: "Email",
  emailSubject: "Same-night event content",
  relatedHeading: "Related services",
  relatedLinkLabel: "See the service",
  related: [
    {
      title: "Private celebration films",
      detail: "Filmed and edited highlight films for birthdays, anniversaries and private parties.",
      href: "/services/private-party-videographer-south-florida",
    },
    {
      title: "Corporate event video in Fort Lauderdale",
      detail: "Event coverage, recap videos and speaker clips for companies and conferences.",
      href: "/services/corporate-event-videographer-fort-lauderdale",
    },
    {
      title: "Drone videography",
      detail: "Aerials flown by an FAA Part 107 licensed pilot partner, planned and edited by Esteban.",
      href: "/services/drone-videography-fort-lauderdale",
    },
  ],
};

export const SAME_NIGHT_ES: SameNightContent = {
  metaTitle: "Contenido instantáneo para eventos | Reels esa noche",
  metaDescription:
    "Contenido instantáneo para eventos en el sur de Florida: grabamos con celular, editamos los Reels ahí mismo y te los entregamos esa misma noche.",
  serviceName: "Contenido instantáneo para eventos",
  serviceType: "Reels y contenido detrás de cámaras entregados la misma noche del evento",
  breadcrumbHome: "Inicio",
  breadcrumbServices: "Servicios",
  crumb: "Contenido instantáneo para eventos",
  eyebrow: "Fort Lauderdale / Broward / Miami-Dade",
  h1: "Contenido instantáneo para eventos.",
  answer:
    "Grabamos tu evento con el celular de principio a fin, editamos los Reels ahí mismo y te los entregamos esa misma noche, con contenido detrás de cámaras, para que publiques mientras la emoción sigue viva.",
  tonightLabel: "Esta noche recibes",
  tonightItems: ["Reels editados", "Clips detrás de cámaras", "Listo para publicar"],
  whatsappLabel: "Cotizar mi evento por WhatsApp",
  whatsappMessage:
    "Hola Esteban, quiero contenido instantáneo para mi evento. Tipo de evento, fecha, lugar y cuántas horas:",
  howLabel: "Ver cómo funciona",
  phoneAlt: "El skyline de Miami de noche desde la cubierta de un yate, en un evento que grabó Esteban",
  phoneBadge: "Esta noche",
  phoneCaption: "Reel listo para publicar",
  timeline: {
    eyebrow: "Esta noche vs. semanas después",
    heading: "Tú publicas esta noche. La película de tu fotógrafo llega después, como siempre.",
    axis: ["Durante el evento", "Esa noche", "Los días siguientes", "Semanas después"],
    ours: {
      label: "Contenido instantáneo",
      detail: "Celular, vertical, hecho para redes",
      marks: [
        { at: 0, label: "Se graba y se edita ahí mismo" },
        { at: 1, label: "Reels entregados" },
      ],
    },
    theirs: {
      label: "Fotógrafo o videógrafo profesional",
      detail: "Cámaras, cobertura completa, la película larga",
      marks: [
        { at: 0, label: "Se graba" },
        { at: 2, label: "Se edita" },
        { at: 3, label: "Fotos y película entregadas" },
      ],
    },
    note: "No compiten. Uno cubre esta noche; el otro, el recuerdo que vas a guardar por años.",
  },
  sections: [
    {
      id: "que-es",
      question: "¿Qué es el contenido instantáneo para eventos?",
      paragraphs: [
        "Es una cobertura con celular pensada para redes sociales: grabamos tu evento de principio a fin, editamos los Reels ahí mismo y te los entregamos esa misma noche, junto con clips detrás de cámaras. La idea es sencilla. Publicas mientras tus invitados todavía están hablando de la fiesta, y no tres semanas después, cuando el momento ya pasó.",
        "Esteban Moreno Media es un estudio pequeño enfocado en IA, con base en Fort Lauderdale, que cubre Broward y Miami-Dade en español y en inglés. El contenido instantáneo sirve para bodas, quinceañeras, cumpleaños y baby showers, eventos corporativos y lanzamientos de marca, open houses, noches especiales de restaurantes y conferencias. Tú eliges cuántas horas de cobertura necesitas, acordamos los momentos que no pueden faltar y los Reels llegan en formato vertical, con música y textos en pantalla, listos para subir desde tu celular.",
      ],
    },
    {
      id: "fotografo",
      question: "¿Reemplaza a un fotógrafo o videógrafo profesional?",
      paragraphs: [
        "No. Lo complementa. Un fotógrafo o videógrafo profesional trabaja con cámaras, luces y cobertura completa, y entrega las fotos editadas y la película larga semanas después del evento. Ese trabajo es el recuerdo que se guarda. El contenido instantáneo resuelve otra cosa: tener algo bueno para publicar esta misma noche, mientras la emoción está viva y tus invitados están subiendo sus propias historias.",
        "Por eso grabamos con celular, en vertical, y editamos mientras el evento sigue. No le estorbamos al fotógrafo ni al videógrafo, no peleamos por sus puestos y podemos ponernos de acuerdo con ellos antes del evento sobre qué momentos cubre cada uno. Si no tienes videógrafo y quieres una película completa, los paquetes de celebraciones privadas y de bodas de este sitio cubren eso, y el contenido instantáneo se puede sumar encima.",
      ],
    },
    {
      id: "costo",
      question: "¿Cuánto cuesta el contenido instantáneo para eventos?",
      paragraphs: [
        `Se cotiza por WhatsApp según las horas de cobertura. Hay tres opciones: ${T.esencial.hours} horas con ${T.esencial.sameNightReels} Reels esa misma noche, ${T.completo.hours} horas con ${T.completo.sameNightReels} Reels y ${T.premium.hours} horas con ${T.premium.sameNightReels} Reels, todas con clips detrás de cámaras incluidos. Los precios de este servicio nuevo se están confirmando, así que hoy la respuesta es la misma para las tres opciones: ${instantEventPriceText("es")}.`,
        "Tres cosas cambian la cotización: cuánto dura el evento, cuántos Reels quieres esa noche y dónde es. Los eventos en Fort Lauderdale, Broward y Miami-Dade no llevan traslado adicional; en otras zonas del sur de Florida se suma el traslado. Se puede agregar una grabación con dron, volado por un piloto aliado con licencia FAA Part 107, que se cotiza aparte. Mándanos el tipo de evento, la fecha, el lugar y las horas, y recibes una cotización por escrito que dice exactamente qué te llega esa noche.",
      ],
    },
  ],
  stepsEyebrow: "Cómo funciona",
  stepsHeading: "De la reserva a la publicación, en cuatro pasos.",
  steps: [
    {
      title: "Reservas",
      detail: "Nos escribes por WhatsApp con la fecha, el lugar, el tipo de evento y las horas. Acordamos los momentos que no pueden faltar.",
    },
    {
      title: "Cobertura del evento",
      detail: "Grabamos con el celular desde que empieza: los momentos clave, los detalles y lo que pasa detrás de cámaras.",
    },
    {
      title: "Edición en el sitio",
      detail: "Mientras el evento sigue, los Reels se editan ahí mismo, con música y textos en pantalla.",
    },
    {
      title: "Entrega esa misma noche",
      detail: "Recibes los Reels y los clips detrás de cámaras esa misma noche, listos para publicar.",
    },
  ],
  marketsEyebrow: "Para quién es",
  marketsHeading: "Siete tipos de eventos, una promesa: publícalo esta noche.",
  marketsNavLabel: "Ir a tu tipo de evento",
  whoLabel: "Para quién es",
  tonightListLabel: "Qué recibes esa noche",
  exampleSummary: "Ejemplo de cómo se usa",
  markets: [
    {
      key: "weddings",
      anchor: "bodas",
      name: "Bodas",
      serviceName: "Reels de boda entregados la misma noche",
      who: "Parejas que ya contrataron fotógrafo y videógrafo y quieren algo para compartir antes de que se acabe la fiesta.",
      tonight: [
        "Reels verticales de la ceremonia, la entrada y el primer baile",
        "Clips detrás de cámaras de los preparativos, los brindis y la pista",
        "Todo listo para que los novios y sus familias lo publiquen",
      ],
      example:
        "Por ejemplo: la recepción termina a medianoche. Antes de irse, los novios ya tienen en el celular un Reel de la entrada y del primer baile, y los invitados lo comparten esa misma noche. La película larga del videógrafo llega semanas después, como estaba previsto.",
      href: "/es/paquetes-de-boda",
      hrefLabel: "Paquetes de video de boda",
    },
    {
      key: "quinceaneras",
      anchor: "quinceaneras",
      name: "Quinceañeras",
      serviceName: "Reels de quinceañera entregados la misma noche",
      who: "Familias que celebran los quince y quieren que la quinceañera publique su noche mientras sus amigos siguen en la fiesta.",
      tonight: [
        "Un Reel de la entrada, el vals y el baile con su papá",
        "Clips de la coreografía, el baile sorpresa y el cambio de vestido",
        "Momentos detrás de cámaras con las damas y los chambelanes",
      ],
      example:
        "Por ejemplo: justo después del vals y la coreografía, la quinceañera recibe un Reel con su entrada, el baile con su papá y el brindis. Lo sube esa misma noche y sus amigas lo comparten desde la pista.",
      href: "/es/video-para-quinceaneras-miami",
      hrefLabel: "Video para quinceañeras",
    },
    {
      key: "birthdays",
      anchor: "cumpleanos-y-baby-showers",
      name: "Cumpleaños y baby showers",
      serviceName: "Reels de cumpleaños y baby showers entregados la misma noche",
      who: "Quien organiza un cumpleaños, una fiesta sorpresa o un baby shower y prefiere disfrutarlo en vez de pasarse la noche grabando con su propio celular.",
      tonight: [
        "Un Reel del gran momento: la torta, la sorpresa o la revelación de género",
        "Clips cortos en vertical para historias de Instagram y estados de WhatsApp",
        "Momentos detrás de cámaras con la familia y los amigos",
      ],
      example:
        "Por ejemplo: en un baby shower con revelación de género, la familia recibe esa noche un Reel del momento y de la reacción de los papás, y se lo manda a los familiares que no pudieron viajar para estar ahí.",
      href: "/es/videografo-para-fiestas-privadas-sur-de-florida",
      hrefLabel: "Paquetes para celebraciones privadas",
    },
    {
      key: "corporate",
      anchor: "eventos-corporativos",
      name: "Eventos corporativos y lanzamientos de marca",
      serviceName: "Reels de eventos corporativos y lanzamientos de marca entregados la misma noche",
      who: "Empresas y marcas que lanzan un producto, abren un local o reciben clientes, y quieren publicar mientras el evento sigue fresco.",
      tonight: [
        "Un Reel resumen del lanzamiento, con el producto y los invitados",
        "Clips cortos de voceros, fundadores o invitados",
        "Contenido detrás de cámaras para las historias de la marca",
      ],
      example:
        "Por ejemplo: una marca presenta su nueva línea en un showroom de Miami. Esa noche el equipo de mercadeo recibe un Reel con la presentación y las reacciones de los invitados, listo para subir a la cuenta de la marca antes de que termine el día del lanzamiento.",
      href: "/es/videografo-para-eventos-corporativos-fort-lauderdale",
      hrefLabel: "Video para eventos corporativos",
    },
    {
      key: "open-houses",
      anchor: "open-houses",
      name: "Open houses y eventos de realtors",
      serviceName: "Reels de open houses y eventos de realtors entregados el mismo día",
      who: "Realtors y brokers que hacen un open house, un broker open o el lanzamiento de un edificio y quieren mostrarlo en redes el mismo día.",
      tonight: [
        "Un Reel del recorrido por la propiedad, con el ambiente del open house",
        "Clips del agente presentando la propiedad",
        "Historias para seguir promocionándola durante el fin de semana",
      ],
      example:
        "Por ejemplo: el open house es el sábado en la tarde. Ese mismo día la agente publica un Reel del recorrido con los visitantes y lo usa para invitar a quienes no pudieron ir a agendar una visita privada.",
      href: "/es/editor-de-video-real-estate-miami",
      hrefLabel: "Reels para real estate",
    },
    {
      key: "restaurants",
      anchor: "restaurantes",
      name: "Restaurantes y negocios locales",
      serviceName: "Reels de restaurantes y negocios locales entregados la misma noche",
      who: "Restaurantes, bares, cafés y negocios locales con una noche especial: una inauguración, un menú nuevo, una noche temática o un evento con invitados.",
      tonight: [
        "Un Reel de los platos, los tragos y el ambiente",
        "Clips del chef, el bartender o el dueño",
        "Contenido detrás de cámaras de la cocina o la barra",
      ],
      example:
        "Por ejemplo: un restaurante lanza su menú de temporada con una cena para sus clientes frecuentes. Antes de cerrar, el dueño ya tiene un Reel de los platos saliendo de la cocina y del brindis en el salón, y lo publica esa noche para invitar a reservar el fin de semana.",
      href: "/es/video-para-restaurantes-miami",
      hrefLabel: "Video para restaurantes",
    },
    {
      key: "conferences",
      anchor: "conferencias-y-networking",
      name: "Conferencias y networking",
      serviceName: "Reels de conferencias y eventos de networking entregados la misma noche",
      who: "Organizadores de conferencias, cámaras de comercio, grupos de networking y conferencistas que quieren mostrar el evento mientras la conversación sigue en redes.",
      tonight: [
        "Un Reel resumen del día con conferencistas y asistentes",
        "Clips cortos con la frase clave de cada conferencista",
        "Contenido que los patrocinadores pueden publicar en sus propias cuentas",
      ],
      example:
        "Por ejemplo: una cámara de comercio hace su encuentro mensual de networking en Fort Lauderdale. Esa noche recibe un Reel del evento y un clip corto de cada conferencista, y los patrocinadores los comparten desde sus cuentas a la mañana siguiente.",
      href: "/es/video-resumen-de-conferencias",
      hrefLabel: "Video resumen de conferencias",
    },
  ],
  includedHeading: "Qué incluye",
  included: [
    {
      id: "coverage",
      title: "Grabación con celular durante el evento",
      body: "Las horas que reserves, desde el primer invitado hasta el momento que cierra la noche.",
    },
    {
      id: "reels",
      title: "Reels editados ahí mismo",
      body: "Verticales, con música, cortes y textos en español, inglés o los dos, entregados esa misma noche.",
    },
    {
      id: "bts",
      title: "Clips detrás de cámaras",
      body: "Momentos naturales, sin producción, para historias: lo que la gente de verdad se queda viendo.",
    },
    {
      id: "ready",
      title: "Listo para publicar desde tu celular",
      body: "Todo llega en formato para Instagram, TikTok y WhatsApp, sin pasos adicionales.",
    },
  ],
  notIncludedHeading: "Qué no incluye",
  notIncluded: [
    {
      id: "no-replacement",
      title: "No es un fotógrafo ni un videógrafo",
      body: "No reemplaza las fotos profesionales ni la película cinematográfica. Va al lado de ellas.",
    },
    {
      id: "no-long-film",
      title: "Sin película larga",
      body: "No incluye el video completo de la ceremonia ni una película larga. Eso son los paquetes de bodas y celebraciones.",
    },
    {
      id: "no-drone",
      title: "Sin dron, salvo que lo agregues",
      body: "Se puede sumar una grabación con dron, volado por un piloto aliado con licencia FAA Part 107, que se cotiza aparte.",
    },
  ],
  tiersEyebrow: "Tres opciones por horas",
  tiersHeading: "Elige cuánto de la noche quieres cubrir.",
  tiersNote:
    "Los precios de este servicio nuevo se están confirmando. Mándanos tu fecha y recibes una cotización por escrito por WhatsApp.",
  tierNames: { esencial: "Esencial", completo: "Completo", premium: "Premium" },
  tierDetail: {
    esencial: "Los momentos clave de un evento corto o el punto alto de la noche.",
    completo: "Casi todo el evento, desde la llegada hasta el momento principal y la fiesta.",
    premium: "El evento completo, con más Reels para publicar esa noche y al día siguiente.",
  },
  hoursLabel: (hours) => `${hours} horas de cobertura`,
  reelsLabel: (reels) => `${reels} Reels esa misma noche`,
  tierCtaLabel: "Cotizar esta opción",
  tierWhatsapp: (tierName) =>
    `Hola Esteban, me interesa la opción ${tierName} de contenido instantáneo. Tipo de evento, fecha y lugar:`,
  faqEyebrow: "Antes de reservar",
  faqHeading: "Preguntas sobre el contenido instantáneo",
  faqs: [
    {
      question: "¿Cuánto cuesta el contenido instantáneo para eventos?",
      answer: `${instantEventPriceText("es")}. Hay tres opciones según las horas de cobertura (${T.esencial.hours}, ${T.completo.hours} y ${T.premium.hours} horas, con ${T.esencial.sameNightReels}, ${T.completo.sameNightReels} y ${T.premium.sameNightReels} Reels esa misma noche). Los precios de este servicio nuevo se están confirmando; mándanos el tipo de evento, la fecha, el lugar y las horas y recibes una cotización por escrito.`,
    },
    {
      question: "¿Cuándo recibo los Reels?",
      answer:
        "Esa misma noche. Los Reels se editan mientras el evento sigue y se entregan antes de que termine la noche, junto con los clips detrás de cámaras, para que puedas publicar esa noche.",
    },
    {
      question: "¿Por qué con celular y no con una cámara profesional?",
      answer:
        "Porque lo importante es la rapidez. El celular graba en vertical, el formato de las redes, y nos deja editar ahí mismo sin esperar a pasar tarjetas. Si quieres una película cinematográfica con cámaras y luces, lo indicado son los paquetes de bodas y de celebraciones privadas.",
    },
    {
      question: "¿Lo puedo contratar si ya tengo fotógrafo y videógrafo?",
      answer:
        "Sí, para eso está pensado. No les estorbamos, no ocupamos sus puestos y podemos ponernos de acuerdo con ellos antes del evento sobre qué momentos cubre cada uno.",
    },
    {
      question: "¿Incluye tomas con dron?",
      answer:
        "No viene incluido. Se puede sumar una grabación con dron, volado por un piloto aliado con licencia FAA Part 107, que se cotiza aparte. Algunas zonas cerca de los aeropuertos necesitan una autorización previa.",
    },
    {
      question: "¿En qué zonas trabajan y en qué idioma?",
      answer:
        "Fort Lauderdale, Broward y Miami-Dade. En otras zonas del sur de Florida se suma el traslado. Los textos en pantalla pueden ir en español, en inglés o en los dos, y Esteban habla los dos idiomas contigo y con tus invitados.",
    },
  ],
  inquiry: {
    serviceName: "contenido instantáneo para mi evento",
    goalPrompt: "publicar Reels editados de mi evento esa misma noche",
    assetPrompt: "el tipo de evento, la fecha, el lugar y cuántas horas necesito",
    proofLabel: "Ver trabajos publicados",
  },
  contactEyebrow: "Reserva tu fecha",
  contactHeading: "Cuéntanos de tu evento. La cotización te llega por escrito.",
  contactText:
    "Lo más rápido es WhatsApp. También puedes llamar o mandar un correo con el tipo de evento, la fecha, el lugar y las horas.",
  callLabel: "Llamar",
  emailLabel: "Correo",
  emailSubject: "Contenido instantáneo para eventos",
  relatedHeading: "Servicios relacionados",
  relatedLinkLabel: "Ver el servicio",
  related: [
    {
      title: "Películas de celebraciones privadas",
      detail: "Grabación y película de momentos destacados para cumpleaños, aniversarios y fiestas privadas.",
      href: "/es/videografo-para-fiestas-privadas-sur-de-florida",
    },
    {
      title: "Video para eventos corporativos en Fort Lauderdale",
      detail: "Cobertura, video resumen y clips de conferencistas para empresas y conferencias.",
      href: "/es/videografo-para-eventos-corporativos-fort-lauderdale",
    },
    {
      title: "Videografía con dron",
      detail: "Tomas aéreas de un piloto aliado con licencia FAA Part 107, planeadas y editadas por Esteban.",
      href: "/es/videografia-con-dron-fort-lauderdale",
    },
  ],
};

export function sameNightContent(locale: "en" | "es"): SameNightContent {
  return locale === "es" ? SAME_NIGHT_ES : SAME_NIGHT_EN;
}
