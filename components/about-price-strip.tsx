import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/packages";
import { FILMING_RATES, PACKAGE_PRICES, SHORT_FORM, usd } from "@/lib/pricing";
import { site } from "@/lib/site";

/**
 * Published starting prices + a WhatsApp button on the About pages.
 *
 * 2026-12-14: /about is the second most clicked page in Search Console (7 clicks,
 * 277 impressions, 90 days to 2026-12-11) and the landing page of 7 of the 68 GA4
 * contact_click events (Sep 14-Dec 12), but it showed no price and no WhatsApp,
 * so a reader who decided to hire had to go find both. Same move as the portfolio
 * prices in #1032. Every figure is read from lib/pricing.ts. Server-rendered so the
 * first-touch script can add the "(vía X)" source tag to the WhatsApp link.
 */
type Locale = "en" | "es";

const growth = PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : "";
const weekly = SHORT_FORM.weekly[0];

const COPY = {
  en: {
    eyebrow: "Prices",
    heading: "What working with Esteban costs",
    items: [
      { label: "Edit one Reel, TikTok or Short", value: `From ${usd(SHORT_FORM.perVideoFrom)} per video` },
      { label: "Weekly editing", value: `${usd(weekly.pricePerWeek)} a week for ${weekly.videosPerWeek} video` },
      { label: "Monthly plan with content plan and report", value: `From ${growth} a month` },
      { label: "Filming on location", value: `${usd(FILMING_RATES.halfDay)} for a half day of up to ${FILMING_RATES.halfDayHours} hours` },
    ],
    note: "Starting prices. Esteban replies with a written quote before any work begins.",
    whatsapp: "Message Esteban on WhatsApp",
    whatsappText: "Hi Esteban, I read about you on your website and I want a quote.",
    all: "See all prices",
    allHref: "/pricing",
  },
  es: {
    eyebrow: "Precios",
    heading: "Cuánto cuesta trabajar con Esteban",
    items: [
      { label: "Editar un Reel, TikTok o Short", value: `Desde ${usd(SHORT_FORM.perVideoFrom)} por video` },
      { label: "Edición semanal", value: `${usd(weekly.pricePerWeek)} por semana por ${weekly.videosPerWeek} video` },
      { label: "Plan mensual con plan de contenido y reporte", value: `Desde ${growth} al mes` },
      { label: "Grabación en el lugar", value: `${usd(FILMING_RATES.halfDay)} por media jornada de hasta ${FILMING_RATES.halfDayHours} horas` },
    ],
    note: "Precios iniciales. Esteban responde con una cotización por escrito antes de empezar.",
    whatsapp: "Escríbele a Esteban por WhatsApp",
    whatsappText: "Hola Esteban, leí sobre ti en tu sitio web y quiero una cotización.",
    all: "Ver todos los precios",
    allHref: "/es/precios",
  },
} as const;

export function AboutPriceStrip({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <section className="border-t border-[#ddd4c8] py-10 sm:py-12" data-section="about-prices">
      <Container size="xl">
        <p className="text-xs font-medium uppercase text-[#5a6066]">{c.eyebrow}</p>
        <h2 className="mt-3 font-serif text-2xl sm:text-3xl">{c.heading}</h2>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((item) => (
            <div key={item.label} className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-4">
              <dt className="text-sm leading-6 text-[#3f4548]">{item.label}</dt>
              <dd className="mt-1 text-base font-semibold leading-6 text-[#101214]">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-6 text-[#3f4548]">{c.note}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={whatsappHref(site.phone.e164, c.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="about_prices_whatsapp"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#101214] px-5 text-sm font-semibold text-white transition hover:bg-[var(--em-accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9f3c27]"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {c.whatsapp}
          </a>
          <Link href={c.allHref} data-cta="about_prices_all" className="text-sm font-medium underline underline-offset-4 hover:text-[#9f3c27]">
            {c.all}
          </Link>
        </div>
      </Container>
    </section>
  );
}
