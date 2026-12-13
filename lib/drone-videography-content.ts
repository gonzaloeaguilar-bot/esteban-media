/**
 * Drone videography in Fort Lauderdale (EN + ES twin), added 2026-11-30.
 *
 * Why: the 2026-11-29 search-term map found "drone videography fort
 * lauderdale" with no page targeting it, and the owner confirmed on
 * 2026-11-30 that drone is now a service delivered through a partner pilot.
 * GSC (2026-08-31..11-28, query contains "dron"): 0 rows; the only drone URL
 * with impressions was a guide (2 impressions). The existing drone pages sell
 * the EDIT of supplied footage; this pair sells the partner-flown shoot.
 *
 * Owner wording rule (vault feedback-esteban-drone-via-licensed-partner):
 * drone footage is always "flown by an FAA Part 107 licensed pilot partner"
 * ("volado por un piloto aliado con licencia FAA Part 107"). Never say or
 * imply Esteban flies, holds a Part 107 certificate or owns the drone. The
 * partner is never named. Airspace authorization and insurance are the
 * partner's responsibility; no certificate numbers are published.
 *
 * Prices: standalone drone shoots use DRONE_SHOOT_TIERS (owner decision 2026-12-13);
 * restricted airspace or mixed ground filming is still "quoted per project". The two published drone add-ons and the editing floor are read
 * from lib/pricing.ts; never hand-type a figure here. EXPANSION_SERVICES
 * .droneSessionFrom is deliberately NOT used (Part 107 boundary test).
 */
import type { CraftCard, DeepDiveSection, RelatedService, ServiceFaq } from "@/components/service-depth";
import { ON_SITE_ADD_ONS, REAL_ESTATE_DRONE_PHOTO_ADD_ON, SHORT_FORM, droneTiersText, usd } from "@/lib/pricing";

export const DRONE_VIDEOGRAPHY_PATHS = {
  en: "/services/drone-videography-fort-lauderdale",
  es: "/es/videografia-con-dron-fort-lauderdale",
} as const;

export const DRONE_PARTNER_PHRASE = {
  en: "flown by an FAA Part 107 licensed pilot partner",
  es: "volado por un piloto aliado con licencia FAA Part 107",
} as const;

const REAL_ESTATE_ADD_ON = usd(REAL_ESTATE_DRONE_PHOTO_ADD_ON);
const MARINE_ADD_ON = usd(ON_SITE_ADD_ONS.marineDrone);
const EDIT_FROM = usd(SHORT_FORM.perVideoFrom);

export type DroneQuestionSection = {
  id: string;
  question: string;
  paragraphs: readonly string[];
};

export type DroneVideographyContent = {
  metaTitle: string;
  metaDescription: string;
  serviceName: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  answer: string;
  whatsappLabel: string;
  whatsappMessage: string;
  sendFirstLabel: string;
  proofEyebrow: string;
  proofHeading: string;
  proofText: string;
  proofHref: string;
  proofLabel: string;
  sections: readonly DroneQuestionSection[];
  useCasesHeading: string;
  useCases: readonly CraftCard[];
  deepDiveTitle: string;
  deepDiveDestinations: string;
  deepDive: readonly DeepDiveSection[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: readonly ServiceFaq[];
  inquiry: {
    serviceName: string;
    goalPrompt: string;
    assetPrompt: string;
    proofLabel: string;
  };
  relatedHeading: string;
  relatedLinkLabel: string;
  related: readonly RelatedService[];
};

export const DRONE_VIDEOGRAPHY_EN: DroneVideographyContent = {
  metaTitle: "Drone Videography Fort Lauderdale | Partner-Flown Aerials",
  metaDescription:
    "Drone videography Fort Lauderdale and South Florida: aerials flown by an FAA Part 107 licensed pilot partner, directed and edited by Esteban Moreno Media.",
  serviceName: "Drone videography in Fort Lauderdale",
  breadcrumbHome: "Home",
  breadcrumbServices: "Services",
  crumb: "Drone videography",
  eyebrow: "Fort Lauderdale / Broward / Miami",
  h1: "Drone videography in Fort Lauderdale.",
  answer: `Yes, Esteban Moreno Media books drone videography in Fort Lauderdale, Broward, Miami and the rest of South Florida. The aerial footage is ${DRONE_PARTNER_PHRASE.en}. Esteban plans the shot list, directs the shoot, combines the aerials with ground footage and edits the finished video. Standalone shoots start at the Starter tier; a shoot in restricted airspace or one that mixes in ground filming is quoted per project.`,
  whatsappLabel: "Ask about a drone shoot",
  whatsappMessage:
    "Hi Esteban, I need drone video. Location, date, what the video is for, and whether I already have footage:",
  sendFirstLabel: "What to send first",
  proofEyebrow: "Published edit with an aerial shot",
  proofHeading: "See how an aerial opens a home tour.",
  proofText:
    "In the Davie real-estate Reel, an aerial view of the neighborhood places the house before the camera goes inside. Esteban Moreno Media edited it; the case study does not claim who flew that shot.",
  proofHref: "/case-studies/real-estate-reels-davie",
  proofLabel: "Read the real-estate Reels case study",
  sections: [
    {
      id: "who-flies",
      question: "Who flies the drone, and who makes the video?",
      paragraphs: [
        `Two roles, kept separate on purpose. The drone is ${DRONE_PARTNER_PHRASE.en}, who handles the aircraft, the flight plan on the day, the airspace authorization and the flight insurance. Esteban Moreno Media handles everything that turns those flights into a video: the shot list, directing what the aerials need to show, filming the ground footage, combining both, and the edit, color and captions.`,
        "Esteban Moreno Media is a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, with more than 8 years of video work, a regular second camera operator and a vetted partner network. The licensed pilot is part of that network. You get one point of contact and one written quote, and you never have to brief the pilot and the editor separately.",
      ],
    },
    {
      id: "near-fll",
      question: "Can a drone fly near Fort Lauderdale-Hollywood International Airport (FLL)?",
      paragraphs: [
        "Often yes, but not without permission. Much of Fort Lauderdale, including the beach, the port and the neighborhoods around FLL, sits inside controlled airspace. Flying there requires an FAA authorization, usually requested through LAANC, the FAA's Low Altitude Authorization and Notification Capability, which can approve a flight up to a set altitude for a specific area and time.",
        "The partner pilot checks the location before the date and requests LAANC authorization when it is required. Some spots, such as areas very close to a runway or under a temporary flight restriction, can be limited or closed. When that happens you hear about it before the shoot, together with what can be filmed instead, so nobody arrives on the day to find out the drone cannot go up.",
      ],
    },
    {
      id: "cost",
      question: "How much does drone videography cost in Fort Lauderdale?",
      paragraphs: [
        `${droneTiersText("en")} A shoot in restricted airspace, with several flights or with ground footage is quoted per project, because the price depends on the location, the airspace work and how much editing the video needs. Two drone add-ons are already published. On a monthly real-estate content plan, drone photography is a ${REAL_ESTATE_ADD_ON} add-on on the Essential and Plus plans and is included on Premium. On a yacht shoot, over-water drone aerials are a ${MARINE_ADD_ON} add-on.`,
        `If you already have aerial footage, the edit alone starts at ${EDIT_FROM} per video. Every quote states, in writing, what is filmed, who flies, how many finished videos you receive and in which formats, before you pay a deposit.`,
      ],
    },
  ],
  useCasesHeading: "What can a drone shoot cover in South Florida?",
  useCases: [
    {
      title: "Real estate and listing aerials",
      detail:
        "Aerials that show the lot, the street, the water or the skyline around a listing, cut together with the interior walkthrough so a buyer understands the location in a few seconds.",
    },
    {
      title: "Yachts and marinas",
      detail:
        "Running shots of a vessel on the water, arrivals at the marina and wide views of the dock, planned with the captain and combined with deck and cabin footage from the ground camera.",
    },
    {
      title: "Events and venues",
      detail:
        "Establishing shots of a venue, the arrival of guests or the scale of an outdoor setup, filmed where the venue and the airspace allow it, then woven into the event recap.",
    },
    {
      title: "Construction progress",
      detail:
        "Repeatable aerial angles of a site, flown from the same points at each visit, so the progress video shows real change over weeks or months for owners and investors.",
    },
    {
      title: "Brand and hospitality",
      detail:
        "Hotels, restaurants with a view, beach clubs and attractions: an aerial opening that sets the place, followed by the ground footage that shows the service and the people.",
    },
    {
      title: "Combined drone and ground shoots",
      detail:
        "One shoot day planned as one story: the aerial and ground shots are listed together, filmed in the right order, and edited into finished horizontal and vertical versions.",
    },
  ],
  deepDiveTitle: "How a combined drone and ground shoot runs",
  deepDiveDestinations: "Planning, the shoot day, the edit, what you receive",
  deepDive: [
    {
      heading: "What happens before the shoot day?",
      paragraphs: [
        "It starts with the purpose of the video and where it will be published. From there Esteban writes a shot list that marks which shots are aerial and which are filmed from the ground, so the flights are short and every one has a job. The partner pilot reviews the location, the airspace and the timing, and requests any authorization that is needed.",
        "Light and weather matter more for aerials than for ground footage. Early morning and late afternoon usually give the best color over water and buildings, and strong wind or rain can move a flight. The written quote says how a weather or airspace change is handled before the date.",
      ],
    },
    {
      heading: "How is the footage edited into one video?",
      paragraphs: [
        "Aerials work best as the moments that explain place and scale: an opening, a transition between locations, a closing wide shot. The ground footage carries the detail, the people and the message. In the edit Esteban matches the color of both cameras, stabilizes and trims the aerials, adds captions and music, and cuts the versions each platform needs, for example a horizontal video for a website and vertical Reels for Instagram.",
      ],
    },
    {
      heading: "What do you receive at the end?",
      paragraphs: [
        "The finished videos agreed in the quote, in the formats you will publish, plus the selected aerial clips when the quote includes them. Raw footage, extra versions and rush delivery are separate items, listed in the quote when you ask for them, so nothing is assumed.",
      ],
    },
  ],
  faqEyebrow: "Before you book a drone shoot",
  faqHeading: "Drone videography questions.",
  faqs: [
    {
      question: "Do you fly the drone yourself?",
      answer: `No. Every drone shot is ${DRONE_PARTNER_PHRASE.en}. Esteban Moreno Media plans the shots, directs the shoot, films the ground footage and edits the video. The pilot is responsible for the aircraft, the flight, the airspace authorization and the flight insurance.`,
    },
    {
      question: "Can you film near FLL airport?",
      answer:
        "Many locations near Fort Lauderdale-Hollywood International Airport are in controlled airspace. The partner pilot requests LAANC authorization from the FAA when it is required. If a spot cannot be approved, you are told before the shoot and the shot list changes, for example to a different angle, a lower altitude or ground footage.",
    },
    {
      question: "Is the drone flight insured?",
      answer:
        "Flight insurance is the partner pilot's responsibility. If your venue, marina or property manager needs a certificate of insurance, say so in your first message so it can be requested before the shoot date.",
    },
    {
      question: "Can you edit drone footage I already have?",
      answer: `Yes. Editing aerial footage you already have starts at ${EDIT_FROM} per video, and no flight is needed. Send the original files, not clips downloaded from social media, so the color and stabilization work has the full image to work with.`,
    },
    {
      question: "Which areas do you cover?",
      answer:
        "Fort Lauderdale, Broward County, Miami and the rest of South Florida. The studio is a service-area business with no public studio address; you meet the team at your location.",
    },
  ],
  inquiry: {
    serviceName: "drone videography in Fort Lauderdale",
    goalPrompt: "say what the video is for and where it will be published",
    assetPrompt: "the location, the date, and any aerial or ground footage that already exists",
    proofLabel: "See an edit with an aerial shot",
  },
  relatedHeading: "Related services.",
  relatedLinkLabel: "Read more",
  related: [
    {
      title: "Drone video editing",
      detail: "Already have aerial footage? Get it stabilized, color-matched and edited for web and Reels.",
      href: "/services/drone-video-editing-service-miami",
    },
    {
      title: "Real estate video",
      detail: "Listing videos, Reels and monthly plans for South Florida agents, with a drone add-on.",
      href: "/real-estate",
    },
    {
      title: "Yacht and hospitality video",
      detail: "Charter, marina and hospitality video in Fort Lauderdale, on the water and on deck.",
      href: "/services/yacht-hospitality-video-fort-lauderdale",
    },
    {
      title: "Corporate event videographer",
      detail: "Conferences, galas and company events in Fort Lauderdale, with recap edits.",
      href: "/services/corporate-event-videographer-fort-lauderdale",
    },
    {
      title: "Construction progress video",
      detail: "Repeatable progress videos for owners, investors and pre-sales.",
      href: "/services/construction-progress-video-miami",
    },
    {
      title: "Video production Fort Lauderdale",
      detail: "Business video production across Fort Lauderdale and Broward.",
      href: "/services/video-production-fort-lauderdale",
    },
  ],
};

export const DRONE_VIDEOGRAPHY_ES: DroneVideographyContent = {
  metaTitle: "Videografía con Dron Fort Lauderdale | Piloto Part 107",
  metaDescription:
    "Videografía con dron Fort Lauderdale y sur de Florida: tomas aéreas de un piloto aliado con licencia FAA Part 107; Esteban Moreno Media dirige y edita.",
  serviceName: "Videografía con dron en Fort Lauderdale",
  breadcrumbHome: "Inicio",
  breadcrumbServices: "Servicios",
  crumb: "Videografía con dron",
  eyebrow: "Fort Lauderdale / Broward / Miami",
  h1: "Videografía con dron en Fort Lauderdale.",
  answer: `Sí, Esteban Moreno Media hace videografía con dron en Fort Lauderdale, Broward, Miami y el resto del sur de Florida. El material aéreo es ${DRONE_PARTNER_PHRASE.es}. Esteban planifica la lista de tomas, dirige la grabación, combina las tomas aéreas con las de tierra y edita el video final. Las grabaciones por separado parten del nivel Inicial; una grabación en espacio aéreo restringido o con grabación en tierra se cotiza por proyecto.`,
  whatsappLabel: "Preguntar por una grabación con dron",
  whatsappMessage:
    "Hola Esteban, necesito video con dron. Lugar, fecha, para qué es el video y si ya tengo material:",
  sendFirstLabel: "Qué enviar primero",
  proofEyebrow: "Edición publicada con una toma aérea",
  proofHeading: "Mira cómo una toma aérea abre un recorrido.",
  proofText:
    "En el Reel inmobiliario de Davie, una vista aérea del vecindario ubica la casa antes de entrar. Esteban Moreno Media lo editó; el caso de estudio no afirma quién voló esa toma.",
  proofHref: "/es/casos-de-estudio/real-estate-reels-davie",
  proofLabel: "Ver el caso de los Reels inmobiliarios",
  sections: [
    {
      id: "quien-vuela",
      question: "¿Quién vuela el dron y quién hace el video?",
      paragraphs: [
        `Son dos funciones separadas a propósito. El dron es ${DRONE_PARTNER_PHRASE.es}, que se encarga de la aeronave, del plan de vuelo del día, de la autorización del espacio aéreo y del seguro del vuelo. Esteban Moreno Media se encarga de todo lo que convierte esos vuelos en un video: la lista de tomas, dirigir lo que deben mostrar las tomas aéreas, grabar en tierra, combinar ambas cosas y la edición, el color y los subtítulos.`,
        "Esteban Moreno Media es un estudio pequeño que trabaja con IA desde el inicio, dirigido por Esteban Moreno en Fort Lauderdale, con más de 8 años de experiencia en video, un segundo camarógrafo habitual y una red de aliados verificados. El piloto con licencia forma parte de esa red. Tienes un solo contacto y una sola cotización escrita, sin tener que explicarle el proyecto por separado al piloto y al editor.",
      ],
    },
    {
      id: "cerca-de-fll",
      question: "¿Se puede volar un dron cerca del aeropuerto de Fort Lauderdale (FLL)?",
      paragraphs: [
        "Muchas veces sí, pero no sin permiso. Gran parte de Fort Lauderdale, incluida la playa, el puerto y los barrios alrededor de FLL, está dentro de espacio aéreo controlado. Volar ahí exige una autorización de la FAA, que normalmente se pide por LAANC, el sistema de la FAA que puede aprobar un vuelo hasta cierta altura en una zona y un horario concretos.",
        "El piloto aliado revisa el lugar antes de la fecha y solicita la autorización LAANC cuando hace falta. Algunos puntos, como zonas muy cerca de una pista o bajo una restricción temporal de vuelo, pueden estar limitados o cerrados. Si eso pasa, lo sabes antes de la grabación, junto con lo que sí se puede grabar, para que nadie llegue el día y descubra que el dron no puede despegar.",
      ],
    },
    {
      id: "precio",
      question: "¿Cuánto cuesta la videografía con dron en Fort Lauderdale?",
      paragraphs: [
        `${droneTiersText("es")} Una grabación en espacio aéreo restringido, con varios vuelos o con grabación en tierra se cotiza por proyecto, porque el precio depende del lugar, del trámite del espacio aéreo y de cuánta edición necesita el video. Hay dos adicionales de dron ya publicados. En un plan mensual de contenido inmobiliario, la fotografía con dron cuesta ${REAL_ESTATE_ADD_ON} en los planes Essential y Plus y viene incluida en Premium. En una grabación en yate, las tomas aéreas sobre el agua son un adicional de ${MARINE_ADD_ON}.`,
        `Si ya tienes material aéreo, solo la edición empieza en ${EDIT_FROM} por video. Cada cotización dice por escrito qué se graba, quién vuela, cuántos videos finales recibes y en qué formatos, antes de pagar un depósito.`,
      ],
    },
  ],
  useCasesHeading: "¿Qué puede cubrir una grabación con dron en el sur de Florida?",
  useCases: [
    {
      title: "Inmobiliaria y propiedades en venta",
      detail:
        "Tomas aéreas que muestran el terreno, la calle, el agua o la ciudad alrededor de una propiedad, unidas al recorrido interior para que el comprador entienda la ubicación en pocos segundos.",
    },
    {
      title: "Yates y marinas",
      detail:
        "Tomas de la embarcación navegando, llegadas a la marina y vistas amplias del muelle, planificadas con el capitán y combinadas con lo grabado en cubierta y cabina desde tierra.",
    },
    {
      title: "Eventos y lugares",
      detail:
        "Tomas de ubicación de un lugar, la llegada de invitados o el tamaño de un montaje al aire libre, grabadas donde el lugar y el espacio aéreo lo permiten, y luego integradas al resumen del evento.",
    },
    {
      title: "Avance de construcción",
      detail:
        "Ángulos aéreos repetibles de una obra, volados desde los mismos puntos en cada visita, para que el video de avance muestre el cambio real durante semanas o meses a dueños e inversionistas.",
    },
    {
      title: "Marca y hotelería",
      detail:
        "Hoteles, restaurantes con vista, clubes de playa y atracciones: una apertura aérea que presenta el lugar y después las tomas de tierra que muestran el servicio y a las personas.",
    },
    {
      title: "Grabación combinada de dron y tierra",
      detail:
        "Un día de grabación planificado como una sola historia: las tomas aéreas y de tierra van en la misma lista, se graban en el orden correcto y se editan en versiones horizontales y verticales.",
    },
  ],
  deepDiveTitle: "Cómo funciona una grabación combinada de dron y tierra",
  deepDiveDestinations: "Planificación, el día de grabación, la edición, lo que recibes",
  deepDive: [
    {
      heading: "¿Qué pasa antes del día de grabación?",
      paragraphs: [
        "Empieza con el propósito del video y dónde se va a publicar. Con eso Esteban escribe una lista de tomas que marca cuáles son aéreas y cuáles se graban desde tierra, para que los vuelos sean cortos y cada uno tenga una función. El piloto aliado revisa el lugar, el espacio aéreo y el horario, y solicita la autorización que haga falta.",
        "La luz y el clima pesan más en las tomas aéreas que en tierra. Temprano en la mañana y al final de la tarde suelen dar el mejor color sobre el agua y los edificios, y el viento fuerte o la lluvia pueden mover un vuelo. La cotización escrita dice cómo se maneja un cambio por clima o espacio aéreo antes de la fecha.",
      ],
    },
    {
      heading: "¿Cómo se edita todo en un solo video?",
      paragraphs: [
        "Las tomas aéreas funcionan mejor como los momentos que explican el lugar y la escala: una apertura, una transición entre lugares, una toma amplia de cierre. Las tomas de tierra llevan el detalle, las personas y el mensaje. En la edición Esteban iguala el color de ambas cámaras, estabiliza y recorta las tomas aéreas, agrega subtítulos y música, y corta las versiones que pide cada plataforma, por ejemplo un video horizontal para la web y Reels verticales para Instagram.",
      ],
    },
    {
      heading: "¿Qué recibes al final?",
      paragraphs: [
        "Los videos finales acordados en la cotización, en los formatos donde vas a publicar, más los clips aéreos seleccionados cuando la cotización los incluye. El material en bruto, versiones extra y la entrega urgente son partidas aparte, listadas en la cotización cuando las pides, para que nada se dé por hecho.",
      ],
    },
  ],
  faqEyebrow: "Antes de reservar una grabación con dron",
  faqHeading: "Preguntas sobre videografía con dron.",
  faqs: [
    {
      question: "¿Tú vuelas el dron?",
      answer: `No. El material de dron siempre es ${DRONE_PARTNER_PHRASE.es}. Esteban Moreno Media planifica las tomas, dirige la grabación, graba en tierra y edita el video. El piloto responde por la aeronave, el vuelo, la autorización del espacio aéreo y el seguro del vuelo.`,
    },
    {
      question: "¿Pueden grabar cerca del aeropuerto FLL?",
      answer:
        "Muchos lugares cerca del Aeropuerto Internacional de Fort Lauderdale-Hollywood están en espacio aéreo controlado. El piloto aliado solicita la autorización LAANC a la FAA cuando hace falta. Si un punto no se puede aprobar, te avisamos antes de la grabación y la lista de tomas cambia, por ejemplo a otro ángulo, a menor altura o a tomas de tierra.",
    },
    {
      question: "¿El vuelo del dron tiene seguro?",
      answer:
        "El seguro del vuelo es responsabilidad del piloto aliado. Si tu lugar, marina o administrador de la propiedad pide un certificado de seguro, dilo en tu primer mensaje para solicitarlo antes de la fecha.",
    },
    {
      question: "¿Pueden editar material de dron que ya tengo?",
      answer: `Sí. La edición de material aéreo que ya tienes empieza en ${EDIT_FROM} por video, y no hace falta volar. Envía los archivos originales, no clips descargados de redes, para que el color y la estabilización trabajen con la imagen completa.`,
    },
    {
      question: "¿Qué zonas cubren?",
      answer:
        "Fort Lauderdale, el condado de Broward, Miami y el resto del sur de Florida. El estudio atiende por zona de servicio y no tiene una dirección pública; el equipo va a tu ubicación.",
    },
  ],
  inquiry: {
    serviceName: "videografía con dron en Fort Lauderdale",
    goalPrompt: "para qué es el video y dónde se va a publicar",
    assetPrompt: "el lugar, la fecha y cualquier material aéreo o de tierra que ya exista",
    proofLabel: "Ver una edición con toma aérea",
  },
  relatedHeading: "Servicios relacionados.",
  relatedLinkLabel: "Ver más",
  related: [
    {
      title: "Edición de video con dron",
      detail: "¿Ya tienes tomas aéreas? Estabilización, color y edición para la web y Reels.",
      href: "/es/edicion-de-video-con-dron-miami",
    },
    {
      title: "Video inmobiliario",
      detail: "Videos de propiedades, Reels y planes mensuales para agentes del sur de Florida, con adicional de dron.",
      href: "/es/bienes-raices",
    },
    {
      title: "Video para yates y hospitalidad",
      detail: "Video de charters, marinas y hospitalidad en Fort Lauderdale, en el agua y en cubierta.",
      href: "/es/video-para-yates-y-hospitalidad-fort-lauderdale",
    },
    {
      title: "Videógrafo para eventos corporativos",
      detail: "Conferencias, galas y eventos de empresa en Fort Lauderdale, con video resumen.",
      href: "/es/videografo-para-eventos-corporativos-fort-lauderdale",
    },
    {
      title: "Video de avance de construcción",
      detail: "Videos de avance repetibles para dueños, inversionistas y preventas.",
      href: "/es/video-de-progreso-de-construccion-miami",
    },
  ],
};
