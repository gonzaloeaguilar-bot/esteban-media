import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { reviewSourceUrl } from "@/lib/client-reviews";
import { whatsappHref } from "@/lib/packages";
import { site } from "@/lib/site";
import { captionGuidePriceLine } from "@/lib/caption-guide-price";

type Locale = "en" | "es";

const copy = {
  en: {
    eyebrow: "Choose your next step",
    heading: "Are you styling the captions yourself or handing them off?",
    intro: "Both routes start with the same rule: words need to stay readable without covering the video or the app interface.",
    selfTitle: "I am styling them myself",
    selfDetail: "Use the three ready-to-copy presets and the quick safe-zone check below.",
    selfAction: "Choose a caption preset",
    doneTitle: "I want captions done for me",
    doneDetail: "Send the video type, language and platform. Esteban can scope reviewed captions for the edit.",
    doneAction: "Build a detailed video brief",
    doneFallback: "Or ask directly on WhatsApp",
    whatsappMessage: "Hi Esteban, I read your caption styles guide and want help with captions for my video. The platform is ____ and the language is ____. ",
    localProofLabel: "Read public Google reviews before you ask",
    serviceLabel: "Need the Reel edited too? See how Fort Lauderdale Reels editing works.",
    serviceHref: "/services/reels-editor-fort-lauderdale",
  },
  es: {
    eyebrow: "Elige el siguiente paso",
    heading: "¿Vas a preparar los subtítulos o prefieres delegarlos?",
    intro: "Ambos caminos empiezan con la misma regla: el texto debe leerse sin tapar el video ni la interfaz de la aplicación.",
    selfTitle: "Los voy a preparar yo",
    selfDetail: "Usa los tres presets y la revisión rápida de zona segura que aparecen abajo.",
    selfAction: "Elegir un preset",
    doneTitle: "Quiero que los hagan por mí",
    doneDetail: "Comparte el tipo de video, idioma y plataforma. Esteban puede definir subtítulos revisados para la edición.",
    doneAction: "Preparar un brief detallado",
    doneFallback: "O pedir directamente por WhatsApp",
    whatsappMessage: "Hola Esteban, leí tu guía de estilos de subtítulos y quiero ayuda con los subtítulos de mi video. La plataforma es ____ y el idioma es ____. ",
    localProofLabel: "Lee reseñas públicas en Google antes de consultar",
    serviceLabel: "¿También necesitas editar el Reel? Mira cómo funciona la edición de Reels en Fort Lauderdale.",
    serviceHref: "/es/editor-de-reels-fort-lauderdale",
  },
} as const;

/**
 * A server-rendered fork for a reader who has just received the guide's answer.
 * It is deliberately a pair of ordinary links: the useful self-serve route works
 * without JavaScript and the done-for-you route says exactly where it opens.
 * It also anchors directly to Esteban's verified Google Business Profile reviews
 * for instant local conversion proof.
 */
export function CaptionGuideNextStep({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section
      aria-labelledby="caption-guide-next-step-heading"
      data-section="caption_guide_next_step"
      className="mt-8 max-w-3xl rounded-2xl border border-[#d6ccc0] bg-[#fbf6ef] p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9f3c27]">{text.eyebrow}</p>
      <h2 id="caption-guide-next-step-heading" className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">
        {text.heading}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-[#3f4548]">{text.intro}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Link
          href="#caption-typography-title"
          data-cta="caption_guide_self_serve"
          className="group rounded-xl border border-[#ddd4c8] bg-white p-4 transition hover:border-[#9f3c27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9f3c27]"
        >
          <span className="block font-serif text-2xl leading-tight">{text.selfTitle}</span>
          <span className="mt-2 block text-sm leading-6 text-[#3f4548]">{text.selfDetail}</span>
          <span className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[#9f3c27]">
            {text.selfAction}<ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
        <div
          className="group rounded-xl border border-[#9f3c27] bg-[#9f3c27] p-4 text-white transition hover:bg-[#7f2f21] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9f3c27]"
        >
          <span className="block font-serif text-2xl leading-tight">{text.doneTitle}</span>
          <span className="mt-2 block text-sm leading-6 text-white/85">{text.doneDetail}</span>
          <span className="mt-2 block text-sm font-semibold leading-6 text-white" data-caption-guide-price="top">{captionGuidePriceLine(locale)}</span>
          <Link
            href={locale === "es" ? "/es/contacto?source=caption-guide#video-brief" : "/contact?source=caption-guide#video-brief"}
            data-cta="caption_guide_done_for_you_brief"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
          >
            {text.doneAction}<ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref(site.phone.e164, text.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="caption_guide_done_for_you_whatsapp"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/85 underline underline-offset-4 hover:text-white"
          >
            <MessageCircle className="size-4" aria-hidden="true" />{text.doneFallback}
          </a>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-[#d6ccc0]/60">
        <Link
          href={text.serviceHref}
          data-cta="caption_guide_reels_editing_service"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]"
        >
          {text.serviceLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <br />
        <a
          href={reviewSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="caption_guide_local_proof_gbp"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]"
        >
          {text.localProofLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
