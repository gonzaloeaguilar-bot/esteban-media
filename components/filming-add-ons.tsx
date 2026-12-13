import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/packages";
import { usd } from "@/lib/pricing";
import { ON_SITE_PRODUCTION_RATES } from "@/lib/services-config";
import { site } from "@/lib/site";

/**
 * Published add-on menu for filmed jobs (2026-12-13). Every figure comes from
 * lib/pricing.ts through ON_SITE_PRODUCTION_RATES.addOns; this component holds no
 * price. Server-rendered plain HTML so crawlers that run no JavaScript, and AI
 * assistants, can quote each add-on. Priced under the Miami competitor menu found in
 * the vault catalog (second camera +$250, 3 social clips +$300, drone +$400).
 */
export function FilmingAddOns({ locale, source }: { locale: "en" | "es"; source: string }) {
  const es = locale === "es";
  return (
    <section className="bg-white py-10 text-[#101214] sm:py-14" data-section={`filming_add_ons_${source}`}>
      <Container size="xl">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl">
            {es ? "¿Cuánto cuestan los extras de una grabación?" : "What do filming add-ons cost?"}
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            {es
              ? "La grabación de medio día o día completo incluye el material en bruto. Cada extra tiene precio publicado y se suma a la grabación de medio día o día completo, sin cotización aparte."
              : "Half-day and full-day filming includes the raw footage. Every add-on has a published price and stacks on a half-day or full-day shoot, with no separate quote."}
          </p>
          <ul className="mt-6 divide-y divide-[#ddd4c8]">
            {ON_SITE_PRODUCTION_RATES.addOns.map((a) => (
              <li key={a.id} className="py-3">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 font-medium">
                  <span>{a.name[locale]}</span>
                  <span>+{usd(a.amount)}</span>
                </p>
              </li>
            ))}
          </ul>
          <a
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--em-accent-ink)] px-5 py-3 text-white"
            href={whatsappHref(site.phone.e164, es ? "Hola Esteban, quiero cotizar una grabación con extras." : "Hi Esteban, I'd like a quote for a shoot with add-ons.")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`filming_add_ons_${source}_whatsapp`}
          >
            {es ? "Cotizar una grabación" : "Get a shoot quote"}
          </a>
        </div>
      </Container>
    </section>
  );
}
