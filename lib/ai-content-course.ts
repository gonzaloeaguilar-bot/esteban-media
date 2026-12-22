import { COURSE_AI_CONTENT, courseLaunchPriceText, usd } from "@/lib/pricing";

/**
 * AI content course / Curso de contenido con IA (waitlist pages, 2026-12-13).
 *
 * Source: Esteban's WhatsApp voice note of 2026-12-13, approved by the
 * operator. The offer: a small, low-cost online course (about $10) that teaches
 * people to make AI content (AI models, visuals and videos) for their OWN
 * brand, showing what can be done, the results, how to use them and the
 * prompts. Promoted on Esteban's social channels for about 15 days.
 *
 * Update 2026-12-20 (Esteban's progress email, "Proyecto modelo IA"): the
 * project behind the course is named "Operación 5 Marcas": 15 days with the
 * same AI model working for 5 brands, Esteban teaching on camera, a comment
 * MODELO waitlist CTA on social, and a $10 course target opening of
 * January 3, 2027 ONLY if payment and delivery are proven first. Esteban
 * asked for no page changes that day ("Sin cambios pedidos hoy"), so this
 * update only brings the page current with those facts: no new design, no
 * checkout, waitlist stays manual via WhatsApp from the page. Day 1 was
 * published on Instagram, TikTok and YouTube Shorts (links in the project
 * section below). The project videos also live in the Drive folder
 * "Modelo IA - Esteban Moreno Media", shared only with Esteban and the
 * operator, so they are not publicly embeddable and are not embedded here.
 *
 * Demand note for the inventory gate: owner-requested offer, not a GSC query
 * (the 90-day GSC query+page export of 2026-12-13 has 0 rows for "curso",
 * "course" or "prompt" intent). The traffic comes from the social promotion,
 * so these pages exist to receive it and to collect "notify me" intent.
 *
 * THE COURSE DOES NOT EXIST YET (COURSE_AI_CONTENT.status === "waitlist"). Copy
 * rules: never sell it as available, never invent modules, durations, lesson
 * counts, dates, testimonials or student numbers, and describe what it will
 * cover only in the general terms of the note. The proof shown is Esteban's
 * own AI work already on the site, labelled as his work, never as a student's.
 */

export type CourseLocale = "en" | "es";

export const COURSE_PATHS = {
  en: "/ai-content-course",
  es: "/es/curso-de-contenido-con-ia",
} as const;

export type CourseFaq = { question: string; answer: string };
export type CourseCover = { id: string; title: string; body: string };
export type CourseProjectLink = { label: string; href: string; cta: string };

export type CourseContent = {
  metaTitle: string;
  metaDescription: string;
  crumbHome: string;
  crumb: string;
  courseName: string;
  h1: string;
  lead: string;
  status: string;
  priceLine: string;
  priceFigure: string;
  priceUnit: string;
  whatsappLabel: string;
  whatsappMessage: string;
  emailLabel: string;
  emailSubject: string;
  heroCaption: string;
  heroAlt: string;
  soundOn: string;
  soundOff: string;
  coverHeading: string;
  coverAnswer: string;
  cover: CourseCover[];
  coverNote: string;
  projectHeading: string;
  projectAnswer: string;
  projectBody: string;
  projectLinks: CourseProjectLink[];
  launchLine: string;
  reelCaption: string;
  reelAlt: string;
  priceHeading: string;
  priceAnswer: string;
  priceDetail: string;
  faqHeading: string;
  faqs: CourseFaq[];
  relatedHeading: string;
  relatedBody: string;
  relatedLink: string;
  relatedHref: string;
  servicesLink: string;
  servicesHref: string;
};

const price = usd(COURSE_AI_CONTENT.price);

export const COURSE_ES: CourseContent = {
  metaTitle: "Curso de contenido con IA para marcas",
  metaDescription: `Curso corto para crear contenido con IA para tu propia marca: visuales, modelos y videos, con los prompts. ${courseLaunchPriceText("es")}. Aún no sale: anótate.`,
  crumbHome: "Inicio",
  crumb: "Curso de contenido con IA",
  courseName: "Curso de contenido con IA para tu marca",
  h1: "Crea contenido con IA para tu marca",
  lead: "Un curso corto con ejemplos reales y los prompts que usa Esteban.",
  status: "Todavía no está disponible. Anótate y te avisamos cuando salga.",
  priceLine: courseLaunchPriceText("es"),
  priceFigure: `US${price}`,
  priceUnit: "al lanzamiento",
  whatsappLabel: "Avísame cuando salga",
  whatsappMessage: "Hola Esteban, avísame cuando salga el curso de contenido con IA.",
  emailLabel: "Prefiero por correo",
  emailSubject: "Avísame cuando salga el curso de contenido con IA",
  heroCaption: "Comercial de 18 segundos hecho con IA por Esteban para DuPont International Realty. Trabajo suyo, no de un alumno.",
  heroAlt: "Una pareja mira la nieve desde su casa, escena de un comercial hecho con IA por Esteban Moreno Media",
  soundOn: "Activar sonido",
  soundOff: "Silenciar",
  coverHeading: "¿Qué vas a aprender en el curso?",
  coverAnswer:
    "Vas a aprender a hacer contenido con IA para tu propia marca: qué se puede crear, cómo se ve terminado, con qué prompts se logra y cómo usarlo en tus redes.",
  cover: [
    {
      id: "que-se-puede",
      title: "Lo que puedes hacer con IA",
      body: "Modelos y visuales con IA para tu marca, y videos cortos hechos a partir de ellos.",
    },
    {
      id: "resultados",
      title: "Resultados reales",
      body: "Piezas terminadas, como el comercial de arriba, para que veas a dónde se llega antes de empezar.",
    },
    {
      id: "prompts",
      title: "Los prompts",
      body: "El texto que se escribe para cada resultado, listo para copiar y adaptar a tu negocio.",
    },
    {
      id: "redes",
      title: "Cómo usarlo en tus redes",
      body: "Qué hacer con cada pieza en Instagram, TikTok y tus otras redes para que trabaje por tu marca.",
    },
  ],
  coverNote: "El temario completo se publica el día del lanzamiento.",
  projectHeading: "Operación 5 Marcas: el proyecto detrás del curso",
  projectAnswer:
    "Durante 15 días, Esteban trabaja con la misma modelo creada con IA para 5 marcas distintas y enseña el proceso frente a cámara. Ese proyecto, paso a paso, es lo que el curso va a enseñar.",
  projectBody:
    "El día 1 ya está publicado. Míralo en tu red favorita y, para anotarte desde ahí, comenta MODELO en la publicación. También puedes anotarte aquí por WhatsApp: es gratis y no te compromete a nada.",
  projectLinks: [
    { label: "Día 1 en Instagram", href: "https://www.instagram.com/reel/DhMDu23gEhm/", cta: "ai_course_project_instagram" },
    { label: "Día 1 en TikTok", href: "https://www.tiktok.com/@estebanmorenomedia/video/7721532715455089951", cta: "ai_course_project_tiktok" },
    { label: "Día 1 en YouTube", href: "https://youtube.com/shorts/AUrQ4K5pFrU", cta: "ai_course_project_youtube" },
  ],
  launchLine:
    "Apertura prevista: 3 de enero de 2027, solo si el pago y la entrega están probados antes. Si no están listos para esa fecha, el curso abre cuando esté listo y te avisamos por la lista de espera. Hoy no se cobra nada.",
  reelCaption: "Del canal de Esteban: las tres preguntas que le hace a la IA antes de editar.",
  reelAlt: "Reel animado de Esteban Moreno Media: antes de abrir CapCut",
  priceHeading: "¿Cuánto cuesta y cuándo sale?",
  priceAnswer: `El curso costará US${price} cuando salga. Hoy no se vende ni se cobra nada.`,
  priceDetail:
    "Anotarte es gratis y no te compromete a comprar: le escribes a Esteban por WhatsApp y te avisa el día que el curso esté listo.",
  faqHeading: "Preguntas frecuentes",
  faqs: [
    {
      question: "¿Qué es el curso de contenido con IA?",
      answer:
        "Es un curso corto en línea de Esteban Moreno Media para crear contenido con inteligencia artificial para tu propia marca: modelos, visuales y videos. Muestra lo que se puede hacer, resultados reales, los prompts que se usan y cómo aprovechar cada pieza en tus redes.",
    },
    {
      question: "¿Cuándo sale el curso?",
      answer:
        "Pronto. La apertura prevista es el 3 de enero de 2027, solo si el pago y la entrega están probados antes. Si no están listos, abre cuando esté listo. Anótate por WhatsApp o por correo y Esteban te avisa.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer: `${courseLaunchPriceText("es")}. Hoy no se cobra nada: la lista de espera es gratis y no te obliga a comprar.`,
    },
    {
      question: "¿Para quién es?",
      answer:
        "Para dueños de negocio, emprendedores y creadores que manejan sus propias redes y quieren hacer su contenido con IA en vez de depender siempre de una agencia.",
    },
    {
      question: "¿Necesito experiencia?",
      answer:
        "El curso no está pensado para expertos: se apoya en ejemplos terminados y en prompts listos para adaptar. Si tienes una duda sobre tu caso, escríbele a Esteban por WhatsApp antes del lanzamiento.",
    },
  ],
  relatedHeading: "¿Prefieres que lo haga Esteban?",
  relatedBody: "Si no tienes tiempo de aprender, Esteban hace comerciales y Reels con IA para tu negocio.",
  relatedLink: "Ver comerciales con IA",
  relatedHref: "/es/reels-comerciales-con-ia-miami",
  servicesLink: "Todos los servicios",
  servicesHref: "/es/servicios",
};

export const COURSE_EN: CourseContent = {
  metaTitle: "AI Content Course for Your Brand",
  metaDescription: `A short course on making AI content for your own brand: visuals, AI models and videos, with the prompts. ${courseLaunchPriceText("en")}. Not out yet: join the list.`,
  crumbHome: "Home",
  crumb: "AI content course",
  courseName: "AI content course for your brand",
  h1: "Make AI content for your own brand",
  lead: "A short course with real examples and the prompts Esteban uses.",
  status: "Not available yet. Join the list and we will tell you when it launches.",
  priceLine: courseLaunchPriceText("en"),
  priceFigure: price,
  priceUnit: "at launch",
  whatsappLabel: "Notify me when it launches",
  whatsappMessage: "Hi Esteban, let me know when the AI content course launches.",
  emailLabel: "Email me instead",
  emailSubject: "Let me know when the AI content course launches",
  heroCaption: "An 18-second commercial Esteban made with AI for DuPont International Realty. His work, not a student's.",
  heroAlt: "A couple looks out at the snow from their home, a scene from an AI commercial by Esteban Moreno Media",
  soundOn: "Turn sound on",
  soundOff: "Mute",
  coverHeading: "What will the course teach?",
  coverAnswer:
    "You will learn to make AI content for your own brand: what you can create, what it looks like finished, which prompts get you there and how to use it on your channels.",
  cover: [
    {
      id: "what-you-can-make",
      title: "What you can make with AI",
      body: "AI models and visuals for your brand, and short videos made from them.",
    },
    {
      id: "results",
      title: "Real results",
      body: "Finished pieces, like the commercial above, so you see where it ends up before you start.",
    },
    {
      id: "prompts",
      title: "The prompts",
      body: "The text written for each result, ready to copy and adapt to your business.",
    },
    {
      id: "channels",
      title: "How to use it on your channels",
      body: "What to do with each piece on Instagram, TikTok and your other channels so it works for your brand.",
    },
  ],
  coverNote: "The full outline is published on launch day.",
  projectHeading: "Operación 5 Marcas: the project behind the course",
  projectAnswer:
    "For 15 days, Esteban works with the same AI-created model for 5 different brands and teaches the process on camera. That project, step by step, is what the course will teach.",
  projectBody:
    "Day 1 is already published. Watch it on your channel of choice and, to join from there, comment MODELO on the post. You can also join here on WhatsApp: joining is free and does not commit you to anything.",
  projectLinks: [
    { label: "Day 1 on Instagram", href: "https://www.instagram.com/reel/DhMDu23gEhm/", cta: "ai_course_project_instagram" },
    { label: "Day 1 on TikTok", href: "https://www.tiktok.com/@estebanmorenomedia/video/7721532715455089951", cta: "ai_course_project_tiktok" },
    { label: "Day 1 on YouTube", href: "https://youtube.com/shorts/AUrQ4K5pFrU", cta: "ai_course_project_youtube" },
  ],
  launchLine:
    "Target opening: January 3, 2027, only if payment and delivery are proven first. If they are not ready by then, the course opens when it is ready and the waitlist gets notified. Nothing is charged today.",
  reelCaption: "From Esteban's channel: the three questions he asks AI before he edits.",
  reelAlt: "Animated Reel by Esteban Moreno Media: before opening CapCut",
  priceHeading: "How much is it and when does it launch?",
  priceAnswer: `The course will cost ${price} when it launches. Nothing is sold or charged today.`,
  priceDetail:
    "Joining the list is free and does not commit you to buy: message Esteban on WhatsApp and he will tell you the day the course is ready.",
  faqHeading: "Common questions",
  faqs: [
    {
      question: "What is the AI content course?",
      answer:
        "A short online course from Esteban Moreno Media on making content with artificial intelligence for your own brand: AI models, visuals and videos. It shows what can be done, real results, the prompts used and how to put each piece to work on your channels.",
    },
    {
      question: "When does the course launch?",
      answer:
        "Soon. The target opening is January 3, 2027, only if payment and delivery are proven first. If they are not ready, it opens when it is ready. Sign up on WhatsApp or by email and Esteban will let you know.",
    },
    {
      question: "How much does it cost?",
      answer: `${courseLaunchPriceText("en")}. Nothing is charged today: the waitlist is free and does not oblige you to buy.`,
    },
    {
      question: "Who is it for?",
      answer:
        "Business owners, founders and creators who run their own social channels and want to make their content with AI instead of always relying on an agency.",
    },
    {
      question: "Do I need experience?",
      answer:
        "The course is not aimed at experts: it leans on finished examples and prompts ready to adapt. If you are unsure about your case, message Esteban on WhatsApp before launch.",
    },
  ],
  relatedHeading: "Rather have Esteban do it?",
  relatedBody: "If you do not have time to learn, Esteban makes AI commercials and Reels for your business.",
  relatedLink: "See AI commercials",
  relatedHref: "/services/ai-commercial-video-reels-miami",
  servicesLink: "All services",
  servicesHref: "/services",
};

export function courseContent(locale: CourseLocale): CourseContent {
  return locale === "es" ? COURSE_ES : COURSE_EN;
}

/** The short teaser shown on the AI commercial service pages. */
export const COURSE_TEASER = {
  es: {
    heading: "¿Quieres aprender a hacerlo tú?",
    body: `Esteban prepara un curso corto de contenido con IA para tu propia marca, ${courseLaunchPriceText("es")}. Todavía no sale.`,
    link: "Anotarme para el curso",
  },
  en: {
    heading: "Want to learn to do it yourself?",
    body: `Esteban is preparing a short AI content course for your own brand, ${courseLaunchPriceText("en")}. It is not out yet.`,
    link: "Join the course waitlist",
  },
} as const;
