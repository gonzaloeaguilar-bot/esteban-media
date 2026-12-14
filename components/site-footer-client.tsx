"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Music2, Phone, PlaySquare, Send } from "lucide-react";

import { getPairedLanguageRoute } from "@/lib/language-routes";

type FooterProps = {
  description: string;
  spanishDescription: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  directories: { label: string; href: string }[];
  domain: string;
  location: string;
  name: string;
};

export const englishGroups = [
  {
    title: "Services",
    items: [
      { href: "/services#editing", label: "Video editing" },
      { href: "/services/restaurant-promo-video-editing-miami", label: "Restaurant promo" },
      { href: "/services/same-night-event-content", label: "Same-night event content" },
      { href: "/ai-content-course", label: "AI content course" },
      { href: "/services#ai-content", label: "AI content" },
      { href: "/services#social-planning", label: "Social planning" },
      { href: "/services#on-location", label: "Local capture" },
    ],
  },
  {
    title: "Areas",
    items: [
      { href: "/areas#fort-lauderdale", label: "Fort Lauderdale" },
      { href: "/areas#broward-county", label: "Broward County" },
      { href: "/areas#miami-dade", label: "Miami-Dade" },
      { href: "/areas/palm-beach-county", label: "Palm Beach County" },
    ],
  },
  {
    title: "Plan a project",
    items: [
      { href: "/calculator", label: "Budget calculator" },
      { href: "/assessment", label: "Video strategy diagnostic" },
      { href: "/resources/social-video-kit", label: "Script & safe-zone kit" },
      { href: "/resources/video-project-brief-template", label: "Video brief template" },
      { href: "/resources/remote-editing-handoff-checklist", label: "Remote editing checklist" },
      { href: "/resources/ai-product-photo-truth-checklist", label: "AI photo checklist" },
    ],
  },
  {
    title: "Site",
    items: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/case-studies", label: "Case studies" },
      { href: "/portfolio/healthy-smile", label: "Healthy Smile Miami" },
      { href: "/portfolio/homeowners", label: "Homeowners edit" },
      { href: "/guides", label: "Video guides" },
      // 2026-12-13 gap #12: the daily publish prompt pair is noindexed, so indexed
      // pages stop linking it (scripts/verify-spanish-hub-indexability.py).
      { href: "/daily-hook-planner", label: "Daily video hook planner" },
      { href: "/daily-shot-list-planner", label: "Daily video shot list planner" },
      { href: "/daily-script-pacing-calculator", label: "Daily video script pacing calculator" },
      { href: "/daily-script-timer", label: "Daily video script timer" },
      { href: "/events", label: "Annual events" },
      { href: "/areas", label: "Areas" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/es", label: "Español" },
    ],
  },
];

export const spanishGroups = [
  {
    title: "Servicios",
    items: [
      { href: "/es/servicios#edicion", label: "Edición" },
      {
        href: "/es/edicion-de-video-promocional-para-restaurantes-miami",
        // Was a second "Video para restaurantes" (art direction pass 2): this
        // route is the promo-editing service, the other one is filming.
        label: "Edición de promos para restaurantes",
      },
      { href: "/es/contenido-instantaneo-para-eventos", label: "Contenido instantáneo para eventos" },
      { href: "/es/curso-de-contenido-con-ia", label: "Curso de contenido con IA" },
      { href: "/es/servicios#contenido-ia", label: "Contenido IA" },
      { href: "/es/servicios#planificacion-social", label: "Plan social" },
      { href: "/es/servicios#videografia", label: "Video" },
      { href: "/es/reels-para-negocios-miami", label: "Reels para negocios" },
      { href: "/es/video-para-restaurantes-miami", label: "Video para restaurantes" },
    ],
  },
  {
    title: "Áreas",
    items: [
      { href: "/es/areas#fort-lauderdale", label: "Fort Lauderdale" },
      { href: "/es/areas#broward-county", label: "Broward County" },
      { href: "/es/areas#miami-dade", label: "Miami-Dade" },
      { href: "/es/areas/palm-beach-county", label: "Palm Beach County" },
    ],
  },
  {
    title: "Planea tu proyecto",
    items: [
      { href: "/es/calculadora", label: "Calculadora de presupuesto" },
      { href: "/es/evaluacion", label: "Diagnóstico de estrategia" },
      { href: "/es/recursos/kit-video-social", label: "Kit de guiones y zonas seguras" },
    ],
  },
  {
    title: "Sitio",
    items: [
      { href: "/es", label: "Inicio" },
      { href: "/es/servicios", label: "Servicios" },
      { href: "/es/portafolio", label: "Portafolio" },
      { href: "/es/casos-de-estudio", label: "Casos de estudio" },
      { href: "/es/portafolio/healthy-smile", label: "Healthy Smile Miami" },
      { href: "/es/portafolio/homeowners", label: "Edición Homeowners" },
      { href: "/es/guias", label: "Guías de video" },
      { href: "/es/planificador-de-ganchos-de-video", label: "Planificador de ganchos de video" },
      { href: "/es/planificador-de-tomas-de-video", label: "Planificador de tomas de video" },
      { href: "/es/calculadora-de-ritmo-de-video", label: "Calculadora de ritmo de video" },
      { href: "/es/temporizador-de-guiones-de-video", label: "Temporizador de guiones de video" },
      { href: "/es/eventos", label: "Eventos anuales" },
      { href: "/es/areas", label: "Áreas" },
      { href: "/es/sobre-esteban", label: "Sobre Esteban" },
      { href: "/es/contacto", label: "Contacto" },
      { href: "/es/privacidad", label: "Privacidad" },
      { href: "/", label: "English" },
    ],
  },
];

export function SiteFooterClient(props: FooterProps) {
  const pathname = usePathname();
  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");
  const languageHref = getPairedLanguageRoute(pathname);
  const groups = (isSpanish ? spanishGroups : englishGroups).map((group) => ({
    ...group,
    items: group.items.map((item) =>
      item.label === (isSpanish ? "English" : "Español")
        ? { ...item, href: languageHref }
        : item,
    ),
  }));

  return (
    <footer data-em-hides-sticky className="em-site-footer bg-[#101214] text-[#f6f1ea]">
      {/* Seasonal garland (lib/seasons.ts, app/seasons.css): hidden unless
          <html data-season> is set; decoration only. */}
      <span className="em-season-band em-season-band--footer" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-7xl gap-x-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-y-10 lg:px-8">
        <div className="mb-8 lg:mb-0">
          <p className="max-w-sm font-serif text-4xl leading-none">
            {isSpanish
              ? "Historias locales, editadas con una mirada tranquila."
              : "Local stories, cut with a calm hand."}
          </p>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#c9c1b8]">
            {isSpanish ? props.spanishDescription : props.description}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#f6f1ea]" data-section="footer-personal-partner">
            {isSpanish
              ? "Cuando escribes, hablas directamente con Esteban para decidir qué necesita tu proyecto."
              : "When you write, you speak directly with Esteban to decide what your project needs."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${props.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f6f1ea]/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              <Mail className="size-4" aria-hidden="true" />
              {isSpanish ? "Correo" : "Email"}
            </a>
            <a
              href={props.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f6f1ea]/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              <Phone className="size-4" aria-hidden="true" />
              {props.phoneDisplay}
            </a>
            <a
              href={props.instagram}
              rel="me"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f6f1ea]/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              <Send className="size-4" aria-hidden="true" />
              Instagram
            </a>
            <a
              href={props.tiktok}
              rel="me"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f6f1ea]/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              <Music2 className="size-4" aria-hidden="true" />
              TikTok
            </a>
            <a
              href={props.youtube}
              rel="me"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f6f1ea]/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              <PlaySquare className="size-4" aria-hidden="true" />
              YouTube
            </a>
          </div>
          <p className="mt-4 text-sm text-[#c9c1b8]">
            <span>{isSpanish ? "También en" : "Also on"}</span>{" "}
            {props.directories.map((directory, index) => (
              <span key={directory.href}>
                {index > 0 ? " · " : null}
                <a
                  href={directory.href}
                  rel="me"
                  className="underline decoration-[#f6f1ea]/30 underline-offset-4 hover:text-[#f6f1ea]"
                >
                  {directory.label}
                </a>
              </span>
            ))}
          </p>
        </div>

        {groups.map((group) => (
          <FooterList key={group.title} title={group.title} items={group.items} />
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-xs text-[#c9c1b8]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <span>
            © 2026 {props.name}. {props.location}.
          </span>
          <span>{props.domain}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  // A long list (the site index has 18 links) runs in columns and spans the
  // footer; one column of 18 links was two phone screens tall on a phone and
  // left two thirds of a desktop footer empty.
  const long = items.length > 8;
  // Each group is a native <details> (art direction pass 2, 2026-12-13): on a
  // phone the footer was four screens of links; folded it is four rows. From
  // lg up the groups render open (::details-content in cinema.css). The links
  // are in the served HTML either way.
  return (
    <details className={`em-footer-group border-t border-white/10 lg:border-t-0${long ? " lg:col-span-4 lg:border-t lg:border-white/10 lg:pt-8" : ""}`}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 lg:min-h-0 lg:cursor-default">
        <h2 className="text-sm font-medium text-[#9f978e]">{title}</h2>
        <span aria-hidden="true" className="em-footer-group__mark text-xl leading-none text-[#9f978e] lg:hidden">+</span>
      </summary>
      <ul className={long ? "mt-2 grid grid-cols-2 gap-x-4 pb-4 text-sm sm:gap-x-6 lg:mt-4 lg:grid-cols-4 lg:pb-0" : "mt-2 space-y-2 pb-4 text-sm lg:mt-4 lg:pb-0"}>
        {items.map((item) => (
          <li key={`${item.label}|${item.href}`}>
            <Link
              href={item.href}
              className="-ml-2 inline-flex min-h-11 items-center rounded-md px-2 text-[#f6f1ea] hover:text-[#ffb49e]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
