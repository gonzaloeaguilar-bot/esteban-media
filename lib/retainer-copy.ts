import {
  RETAINER_ADD_ONS,
  RETAINER_TERMS,
  SOCIAL_RETAINERS,
  YOUTUBE_LENGTH_LADDER,
  usd,
  type RetainerAddOnId,
} from "@/lib/pricing";

/**
 * The words that go with the retainer prices in lib/pricing.ts. Figures never
 * live here: every number is read from pricing.ts, so a price is edited in one
 * place (same split as lib/real-estate-plans.ts).
 */
export type RetainerLocale = "en" | "es";
export type RetainerFocus = "all" | "social" | "real-estate" | "youtube";

const ADD_ON_COPY: Record<Exclude<RetainerAddOnId, "extra-platform">, Record<RetainerLocale, { name: string; what: string }>> = {
  "ad-management": {
    en: { name: "Ad management", what: "Facebook and Instagram ads set up and run for you. Your ad budget is paid to Meta, not to us." },
    es: { name: "Gestión de anuncios", what: "Anuncios de Facebook e Instagram creados y administrados por nosotros. El presupuesto de anuncios se paga a Meta, no a nosotros." },
  },
  "follow-up-boss-basic": {
    en: { name: "Follow Up Boss setup, basic", what: "Leads from your forms and ads land in Follow Up Boss, tagged by platform, with tracking links and one follow-up plan. You pay the Follow Up Boss subscription." },
    es: { name: "Configuración de Follow Up Boss, básica", what: "Los contactos de tus formularios y anuncios llegan a Follow Up Boss, marcados por plataforma, con enlaces de seguimiento y un plan de seguimiento. La suscripción de Follow Up Boss la pagas tú." },
  },
  "follow-up-boss-full": {
    en: { name: "Follow Up Boss setup, full", what: "Everything in basic, plus up to 4 follow-up plans, leads sorted by topic and county, phone alerts, and 12 ready-to-use emails and texts." },
    es: { name: "Configuración de Follow Up Boss, completa", what: "Todo lo de la básica, más hasta 4 planes de seguimiento, contactos ordenados por tema y condado, alertas en tu teléfono y 12 correos y mensajes de texto listos para usar." },
  },
  "seller-email-weekly": {
    en: { name: "Weekly seller email", what: "One email a week to your seller list, written and sent for you." },
    es: { name: "Correo semanal para vendedores", what: "Un correo a la semana para tu lista de vendedores, escrito y enviado por nosotros." },
  },
  "market-update-twice-monthly": {
    en: { name: "Market update, twice a month", what: "Two market updates a month, designed and posted. You send or approve the numbers." },
    es: { name: "Actualización del mercado, dos al mes", what: "Dos actualizaciones del mercado al mes, diseñadas y publicadas. Tú envías o apruebas las cifras." },
  },
  "long-youtube-video": {
    en: { name: "Long YouTube video", what: `Edited and published, priced by finished length: ${youtubeLadderText("en")}. Longer videos are quoted.` },
    es: { name: "Video largo de YouTube", what: `Editado y publicado, con precio según la duración final: ${youtubeLadderText("es")}. Los videos más largos se cotizan.` },
  },
  "inbox-management": {
    en: { name: "Full inbox management", what: "Comments and messages answered on every platform, Monday to Friday, within 1 business day. Leads are sent to you." },
    es: { name: "Gestión completa de mensajes", what: "Comentarios y mensajes respondidos en todas las plataformas, de lunes a viernes, en 1 día hábil. Los contactos te los enviamos a ti." },
  },
  "extra-revision-round": {
    en: { name: "Extra round of changes", what: "One round of changes on each video and post is included. Send all your changes together in one list." },
    es: { name: "Ronda extra de cambios", what: "Una ronda de cambios en cada video y publicación está incluida. Envía todos tus cambios juntos en una lista." },
  },
};

/** "2 to 5 minutes $250, 5 to 10 minutes $450, 10 to 15 minutes $650" from YOUTUBE_LENGTH_LADDER. */
export function youtubeLadderText(locale: "en" | "es"): string {
  return YOUTUBE_LENGTH_LADDER.map((r) =>
    locale === "es"
      ? `${r.minMinutes} a ${r.maxMinutes} minutos ${usd(r.usd)}`
      : `${r.minMinutes} to ${r.maxMinutes} minutes ${usd(r.usd)}`,
  ).join("; ");
}

const FOCUS_IDS: Record<RetainerFocus, Exclude<RetainerAddOnId, "extra-platform">[]> = {
  all: ["ad-management", "follow-up-boss-basic", "follow-up-boss-full", "seller-email-weekly", "market-update-twice-monthly", "long-youtube-video", "inbox-management", "extra-revision-round"],
  social: ["ad-management", "inbox-management", "long-youtube-video", "market-update-twice-monthly", "extra-revision-round"],
  "real-estate": ["inbox-management", "follow-up-boss-basic", "follow-up-boss-full", "market-update-twice-monthly", "seller-email-weekly", "ad-management"],
  youtube: ["long-youtube-video", "extra-revision-round", "inbox-management"],
};

export function retainerPriceLabel(id: Exclude<RetainerAddOnId, "extra-platform">, locale: RetainerLocale): string {
  const a = RETAINER_ADD_ONS[id];
  const amount = usd(a.usd);
  if (id === "long-youtube-video") return locale === "es" ? `desde ${amount} por video` : `from ${amount} per video`;
  if (a.billing === "once") return locale === "es" ? `${amount} una sola vez` : `${amount} one time`;
  if (a.billing === "each") return locale === "es" ? `${amount} por ronda` : `${amount} per round`;
  return locale === "es" ? `${amount} al mes` : `${amount} a month`;
}

export function retainerAddOnRows(focus: RetainerFocus, locale: RetainerLocale) {
  return FOCUS_IDS[focus].map((id) => ({ id, ...ADD_ON_COPY[id][locale], price: retainerPriceLabel(id, locale) }));
}

/** The answer-first sentence: one fact, no preamble. */
export function retainerAnswer(locale: RetainerLocale): string {
  const a = usd(SOCIAL_RETAINERS.youFilm.usd);
  const b = usd(SOCIAL_RETAINERS.weFilm.usd);
  return locale === "es"
    ? `Esteban Moreno Media administra tus redes sociales desde ${a} al mes si grabas tú, o desde ${b} al mes si grabamos nosotros: 12 a 13 publicaciones al mes en 7 plataformas.`
    : `Esteban Moreno Media manages your social media from ${a} a month if you film, or from ${b} a month if we film: 12 to 13 posts a month on 7 platforms.`;
}

export function retainerPlanRows(locale: RetainerLocale) {
  const t = RETAINER_TERMS;
  return locale === "es"
    ? [
        { name: "Tú grabas", price: `${usd(SOCIAL_RETAINERS.youFilm.usd)} al mes`, what: "Grabas 1 a 2 horas al mes con tu teléfono. Nosotros escribimos, editamos y publicamos. La diferencia con Crecimiento: Crecimiento te da el plan, el calendario y los videos editados para que tú publiques; este plan además publica, escribe los textos y responde por ti." },
        { name: "Nosotros grabamos", price: `desde ${usd(SOCIAL_RETAINERS.weFilm.usd)} al mes`, what: `Una sesión de grabación al mes, de hasta ${SOCIAL_RETAINERS.weFilm.filmingSessionHours} horas y hasta 2 lugares en Broward o Miami-Dade.` },
      ]
    : [
        { name: "You film", price: `${usd(SOCIAL_RETAINERS.youFilm.usd)} a month`, what: "You record 1 to 2 hours a month on your phone. We write, edit and publish. The difference from Growth: Growth gives you the plan, the calendar and edited videos for you to post; this plan also posts, writes the captions and replies for you." },
        { name: "We film", price: `from ${usd(SOCIAL_RETAINERS.weFilm.usd)} a month`, what: `One filming session a month, up to ${SOCIAL_RETAINERS.weFilm.filmingSessionHours} hours and up to 2 locations in Broward or Miami-Dade.` },
      ];
}

export function retainerTermsLines(locale: RetainerLocale): string[] {
  const t = RETAINER_TERMS;
  return locale === "es"
    ? [
        `Ambos incluyen: una publicación en Google Business Profile por cada publicación, textos para cada plataforma, subtítulos y música, una ronda de cambios por pieza, respuestas a los comentarios de nuestras publicaciones de lunes a viernes, una llamada inicial de ${t.kickoffCallMinutes} minutos, una llamada mensual de ${t.monthlyCallMinutes} minutos y un reporte mensual.`,
        `Para empezar: ${t.depositPercentOfFirstMonth}% del primer mes por adelantado, que forma parte del mes uno. Inicio de ${t.startMonths} meses y luego mes a mes, con ${t.cancelNoticeDays} días de aviso. Lo que no esté escrito aquí se cotiza antes de empezar.`,
        `Antes del precio final hacemos una llamada de descubrimiento de ${t.discoveryCallMinutes} minutos, sin costo.`,
      ]
    : [
        `Both include: a Google Business Profile post for each post, captions for each platform, subtitles and music, one round of changes per piece, replies to comments on our posts Monday to Friday, a ${t.kickoffCallMinutes}-minute kickoff call, a ${t.monthlyCallMinutes}-minute call each month and a monthly report.`,
        `To start: ${t.depositPercentOfFirstMonth}% of the first month up front, which is part of month one. A ${t.startMonths}-month start, then month to month, with ${t.cancelNoticeDays} days' notice. Anything not written here is quoted before we start.`,
        `Before a final price we hold a free ${t.discoveryCallMinutes}-minute discovery call.`,
      ];
}

/** Spanish niche pages that show the monthly plans, and which add-ons each shows. */
export const SPANISH_RETAINER_PAGES: Record<string, RetainerFocus> = {
  "manejo-de-redes-sociales-fort-lauderdale-miami": "social",
  "retenedor-mensual-de-reutilizacion-de-video": "social",
  "produccion-masiva-de-video-para-redes-miami": "social",
  "reutilizacion-de-contenido-para-redes-miami": "social",
  "videografo-para-dia-de-contenido-miami": "social",
  "serie-de-video-para-linkedin-ejecutivo-miami": "social",
  "edicion-de-video-para-creadores-de-contenido-miami": "social",
  "edicion-de-clips-de-podcast-miami": "social",
  "editor-de-video-corto-para-redes-miami": "social",
  "edicion-de-video-largo-para-youtube": "youtube",
  "servicio-de-edicion-de-video-para-youtube-miami": "youtube",
  "video-inmobiliario-aventura-miami": "real-estate",
  "video-inmobiliario-coral-gables": "real-estate",
  "video-inmobiliario-sunny-isles": "real-estate",
  "edicion-de-video-aereo-inmobiliario-miami": "real-estate",
  "editor-de-video-real-estate-miami": "real-estate",
};
