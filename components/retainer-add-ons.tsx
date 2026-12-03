import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/packages";
import { site } from "@/lib/site";
import {
  retainerAddOnRows,
  retainerAnswer,
  retainerPlanRows,
  retainerTermsLines,
  type RetainerFocus,
  type RetainerLocale,
} from "@/lib/retainer-copy";

/**
 * Monthly social media plans and their add-ons. Every figure comes from
 * lib/pricing.ts (via lib/retainer-copy.ts); this component holds no price.
 * Server-rendered plain HTML so the answer and the prices exist for crawlers
 * that run no JavaScript.
 */
export function RetainerAddOns({ locale, focus = "all", source }: { locale: RetainerLocale; focus?: RetainerFocus; source: string }) {
  const es = locale === "es";
  const plans = retainerPlanRows(locale);
  const addOns = retainerAddOnRows(focus, locale);
  const terms = retainerTermsLines(locale);
  return (
    <section className="bg-[#f6f1ea] py-10 text-[#101214] sm:py-14" data-section={`retainer_add_ons_${source}`}>
      <Container size="xl">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl">{es ? "¿Cuánto cuesta administrar tus redes sociales cada mes?" : "What does monthly social media management cost?"}</h2>
          <p className="mt-4 text-lg leading-relaxed">{retainerAnswer(locale)}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {plans.map((p) => (
              <div key={p.name} className="rounded-xl border border-[#ddd4c8] bg-white/60 p-5">
                <h3 className="font-serif text-xl">{p.name}</h3>
                <p className="mt-1 text-lg font-medium">{p.price}</p>
                <p className="mt-2 leading-relaxed text-[#40474d]">{p.what}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-10 font-serif text-2xl">{es ? "Extras que puedes sumar" : "Add-ons you can add"}</h3>
          <ul className="mt-3 divide-y divide-[#ddd4c8]">
            {addOns.map((a) => (
              <li key={a.id} className="py-3">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 font-medium">
                  <span>{a.name}</span>
                  <span>{a.price}</span>
                </p>
                <p className="mt-1 leading-relaxed text-[#40474d]">{a.what}</p>
              </li>
            ))}
          </ul>
          <details className="mt-6 py-2">
            <summary className="cursor-pointer font-medium">{es ? "Qué incluye y cómo trabajamos" : "What is included and how we work"}</summary>
            <div className="mt-3 space-y-3 leading-relaxed text-[#40474d]">
              {terms.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </details>
          <a
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--em-accent-ink)] px-5 py-3 text-white"
            href={whatsappHref(site.phone.e164, es ? "Hola Esteban, quiero cotizar un plan mensual de redes sociales." : "Hi Esteban, I'd like a quote for a monthly social media plan.")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`retainer_${source}_whatsapp`}
          >
            {es ? "Cotizar un plan mensual" : "Get a monthly plan quote"}
          </a>
        </div>
      </Container>
    </section>
  );
}
