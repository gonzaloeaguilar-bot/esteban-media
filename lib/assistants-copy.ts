import { AI_ASSISTANTS, AI_ASSISTANT_PLANS, AI_COACHING, usd, type AssistantId } from "@/lib/pricing";
import type { RetainerLocale } from "@/lib/retainer-copy";

/** Words for the business assistants. Every figure is read from lib/pricing.ts. */
const COPY: Record<AssistantId, Record<RetainerLocale, { name: string; what: string }>> = {
  "seo-geo": {
    en: { name: "SEO and AI-search assistant", what: "Tracks your website and Google searches and tells you each week what to fix, so you also show up when people ask ChatGPT and other AI tools." },
    es: { name: "Asistente de SEO y búsqueda con IA", what: "Revisa tu sitio web y tus búsquedas en Google y te dice cada semana qué corregir, para que también aparezcas cuando la gente pregunta a ChatGPT y otras herramientas de IA." },
  },
  "social-media": {
    en: { name: "Social media assistant", what: "Drafts your posts for your approval and sends you a Metricool report of what worked." },
    es: { name: "Asistente de redes sociales", what: "Prepara borradores de tus publicaciones para tu aprobación y te envía un reporte de Metricool con lo que funcionó." },
  },
  "sales-crm": {
    en: { name: "Sales assistant with a managed CRM", what: "A customer list on your own domain with email and texts, so no new lead is forgotten. Your data stays yours and can be exported any time." },
    es: { name: "Asistente de ventas con CRM administrado", what: "Una lista de clientes en tu propio dominio con correo y mensajes de texto, para que ningún contacto nuevo se olvide. Tus datos son tuyos y puedes exportarlos cuando quieras." },
  },
  "paid-ads": {
    en: { name: "Paid ads assistant", what: "Sets up and watches your ads and tells you what to change. Your ad budget is paid straight to the ad platform." },
    es: { name: "Asistente de anuncios pagados", what: "Configura y vigila tus anuncios y te dice qué cambiar. Tu presupuesto de anuncios se paga directo a la plataforma." },
  },
  email: {
    en: { name: "Email assistant", what: "Sorts your inbox, drafts replies for you to approve and flags what needs you today." },
    es: { name: "Asistente de correo", what: "Ordena tu bandeja de entrada, prepara respuestas para que las apruebes y marca lo que necesita tu atención hoy." },
  },
  data: {
    en: { name: "Data assistant", what: "Brings all your numbers into one place so every other assistant works from the same facts." },
    es: { name: "Asistente de datos", what: "Reúne todas tus cifras en un solo lugar para que cada asistente trabaje con los mismos datos." },
  },
  "product-research": {
    en: { name: "Product research and competitor watch", what: "Watches your competitors and your market and sends you a short summary of what changed." },
    es: { name: "Investigación de productos y vigilancia de la competencia", what: "Vigila a tus competidores y tu mercado y te envía un resumen corto de lo que cambió." },
  },
};

const ORDER: AssistantId[] = ["seo-geo", "social-media", "sales-crm", "paid-ads", "email", "product-research", "data"];

export function assistantRows(locale: RetainerLocale) {
  return ORDER.map((id) => ({
    id,
    ...COPY[id][locale],
    price: locale === "es" ? `desde ${usd(AI_ASSISTANTS[id].usd)}` : `from ${usd(AI_ASSISTANTS[id].usd)}`,
  }));
}

export function assistantsAnswer(locale: RetainerLocale): string {
  const low = Math.min(...Object.values(AI_ASSISTANTS).map((a) => a.usd));
  return locale === "es"
    ? `Esteban Moreno Media construye asistentes de IA para tu negocio desde ${usd(low)} cada uno, un pago único que incluye el sistema en el que corre el asistente.`
    : `Esteban Moreno Media builds AI assistants for your business from ${usd(low)} each, one time, including the system the assistant runs on.`;
}

export function assistantTermsLines(locale: RetainerLocale): string[] {
  const p = AI_ASSISTANT_PLANS;
  return locale === "es"
    ? [
        `Plan del CRM administrado: ${usd(p.crmPerMonth)} al mes, con correo y mensajes de texto incluidos.`,
        `Cuidado opcional después de la entrega: ${usd(p.carePerMonth)} al mes para vigilar, corregir y actualizar herramientas, o ${usd(p.careSupportPerMonth)} al mes con solicitudes incluidas. Los arreglos que pidas se cubren durante ${p.warrantyDays} días después de la entrega.`,
        `Descuento: ${p.stackingPercent}% si compras ${p.stackingMinCount} o más asistentes en un mismo pedido.`,
        `Sesiones de trabajo en vivo para guiarte si prefieres construirlo tú: ${usd(p.sessionPerHour)} por hora, mínimo ${p.sessionMinimumHours} horas.`,
        "Las suscripciones a herramientas y el gasto en anuncios los pagas tú directamente, al costo, sin recargo.",
      ]
    : [
        `Managed CRM plan: ${usd(p.crmPerMonth)} a month, with email and texting covered.`,
        `Optional care after delivery: ${usd(p.carePerMonth)} a month to monitor, fix and update tools, or ${usd(p.careSupportPerMonth)} a month with requests included. Fixes you ask for are covered for ${p.warrantyDays} days after delivery.`,
        `Discount: ${p.stackingPercent}% off when you buy ${p.stackingMinCount} or more assistants in one order.`,
        `Live working sessions to guide you if you would rather build it yourself: ${usd(p.sessionPerHour)} an hour, ${p.sessionMinimumHours}-hour minimum.`,
        "Tool subscriptions and ad spend are paid by you directly, at cost, with no markup.",
      ];
}

/** AI coaching: start with an assistant of your own. Figures come from AI_COACHING in lib/pricing.ts. */
export function aiCoachingAnswer(locale: RetainerLocale): string {
  const start = usd(AI_COACHING.starterUsd);
  const hr = usd(AI_COACHING.perHour);
  return locale === "es"
    ? `Esteban Moreno Media te enseña a empezar con IA desde ${start} la primera sesión: trabajo en vivo para configurar tu propio asistente, y después ${hr} por hora.`
    : `Esteban Moreno Media teaches you to start with AI from ${start} for the first session: live working time to set up your own assistant, then ${hr} an hour.`;
}

export function aiCoachingLines(locale: RetainerLocale): { name: string; what: string }[] {
  return locale === "es"
    ? [
        { name: "Tu primer asistente personal", what: "Configuramos contigo tu asistente en Claude o ChatGPT: tus instrucciones, tus documentos y las tareas que quieres quitarte de encima. Tú lo construyes, nosotros te guiamos." },
        { name: "Aprender a pedirle a la IA", what: "Aprendes a escribir instrucciones claras y a revisar lo que la IA te devuelve, con ejemplos de tu propio trabajo." },
        { name: "Una rutina que puedas repetir", what: "Terminamos con una rutina semanal sencilla y una lista de instrucciones listas para usar." },
      ]
    : [
        { name: "Your first personal assistant", what: "We set up your assistant in Claude or ChatGPT with you: your instructions, your documents and the tasks you want off your plate. You build it, we guide you." },
        { name: "Learning to ask AI well", what: "You learn to write clear instructions and to check what the AI gives back, using examples from your own work." },
        { name: "A routine you can repeat", what: "We finish with a simple weekly routine and a list of ready-to-use prompts." },
      ];
}

export function aiCoachingTerms(locale: RetainerLocale): string[] {
  return locale === "es"
    ? [
        `Cada sesión termina a la hora acordada y recibes un resumen escrito con las instrucciones que usamos. Después de la primera sesión, el mínimo es de ${AI_COACHING.minimumHours} horas.`,
        "Si quieres capacitar a un equipo o a un grupo, lo cotizamos según el grupo; no tiene un precio fijo.",
        "Las suscripciones a Claude, ChatGPT u otras herramientas las pagas tú directamente, al costo.",
      ]
    : [
        `Each session ends on time and you get a written recap with the prompts we used. After the first session, the minimum is ${AI_COACHING.minimumHours} hours.`,
        "Training a team or a group is quoted for the group; it has no fixed price.",
        "Subscriptions to Claude, ChatGPT or other tools are paid by you directly, at cost.",
      ];
}
