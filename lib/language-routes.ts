import { resolveMergedPath } from "@/lib/consolidation";
import { eventLanguageAlternates } from "@/lib/events";
import { packageRoutes } from "@/lib/package-routes";
import { CREATOR_LANE_PAIRS } from "@/lib/creator-lane-pages";
import { TOOL_PAGE_PAIRS } from "@/lib/tool-answer-pages";
import { SMB_LANE_PAIRS } from "@/lib/smb-lane-pages";
import { SF_LANE_PAIRS } from "@/lib/spanish-first-lane-pages";

export const pairedLanguageRoutes: Record<string, string> = {
  ...Object.fromEntries(Object.values(packageRoutes).map((route) => [route.en, route.es])),
  // Annual-events section (2026-10-10): hub and per-event pairs from lib/events.ts.
  ...Object.fromEntries(
    Object.entries(eventLanguageAlternates())
      .filter(([path]) => !path.startsWith("/es"))
      .map(([path, langs]) => [path, langs["es-US"]]),
  ),
  ...CREATOR_LANE_PAIRS,
  ...TOOL_PAGE_PAIRS,
  ...SMB_LANE_PAIRS,
  ...SF_LANE_PAIRS,
  "/": "/es",
  "/services": "/es/servicios",
  "/real-estate": "/es/bienes-raices",
  "/pricing": "/es/precios",
  "/services/wedding-packages": "/es/paquetes-de-boda",
  "/services/conversion-websites": "/es/sitios-web-de-conversion",
  "/services/ai-lead-capture-automation": "/es/captura-y-automatizacion-de-clientes-con-ia",
  "/services/local-presence-seo": "/es/presencia-local-seo",
  "/services/creative-production": "/es/produccion-creativa",
  "/services/website-design-fort-lauderdale": "/es/diseno-web-fort-lauderdale",
  "/services/ai-chatbot-for-small-business": "/es/chatbot-con-ia-para-negocios",
  "/services/landing-page-design": "/es/landing-page-para-negocios",
  "/services/ai-coaching": "/es/coaching-de-ia",
  "/services/corporate-event-videographer-fort-lauderdale":
    "/es/videografo-para-eventos-corporativos-fort-lauderdale",
  "/services/networking-event-videographer-miami":
    "/es/videografo-para-eventos-de-networking-miami",
  "/services/event-attendee-interview-videographer-miami":
    "/es/videografo-para-entrevistas-a-asistentes-de-eventos-miami",
  "/services/ai-commercial-video-reels-miami":
    "/es/reels-comerciales-con-ia-miami",
  "/services/wedding-videographer-miami":
    "/es/videografo-de-bodas-miami",
  "/services/vlog-videographer-miami":
    "/es/videografo-para-vlogs-miami",
  "/services/conference-videographer-fort-lauderdale":
    "/es/videografo-para-conferencias-fort-lauderdale",
  "/services/executive-interview-videographer-miami":
    "/es/videografo-para-entrevistas-ejecutivas-miami",
  "/services/yacht-event-videographer-miami":
    "/es/videografo-para-eventos-en-yates-miami",
  "/services/content-day-videographer-miami":
    "/es/videografo-para-dia-de-contenido-miami",
  "/services/remote-video-editing-colombia":
    "/es/edicion-de-video-remota-colombia",
  "/services/bilingual-video-subtitling-service":
    "/es/servicio-de-subtitulado-bilingue-de-video",
  "/services/trade-show-booth-videographer-fort-lauderdale":
    "/es/videografo-para-ferias-comerciales-fort-lauderdale",
  "/services/corporate-gala-videographer-miami":
    "/es/videografo-para-galas-corporativas-miami",
  "/services/superyacht-charter-marketing-video-fort-lauderdale":
    "/es/marketing-de-video-para-superyates-fort-lauderdale",
  "/services/rehearsal-dinner-videographer-miami":
    "/es/videografo-para-cena-de-ensayo-miami",
  "/services/mastermind-event-videographer-miami":
    "/es/videografo-para-masterminds-miami",
  "/services/surprise-proposal-videographer-miami":
    "/es/videografo-para-propuestas-de-matrimonio-miami",
  "/services/speaker-sizzle-reel-production-miami":
    "/es/produccion-de-video-reel-para-conferencistas-miami",
  "/services/bar-mitzvah-videographer-south-florida":
    "/es/videografo-para-bar-mitzvah-south-florida",
  "/services/commercial-real-estate-video-miami":
    "/es/video-para-bienes-raices-comerciales-miami",
  "/services/luxury-penthouse-video-tour-miami":
    "/es/video-de-penthouses-de-lujo-miami",
  "/services/fine-dining-restaurant-videographer-miami":
    "/es/videografo-para-restaurantes-de-alta-cocina-miami",
  "/services/mixology-cocktail-videographer-miami":
    "/es/videografo-de-cocteleria-para-bares-miami",
  "/services/construction-progress-video-miami":
    "/es/video-de-progreso-de-construccion-miami",
  "/services/fashion-lookbook-video-miami":
    "/es/video-para-marcas-de-moda-miami",
  "/services/boat-listing-video-fort-lauderdale":
    "/es/video-para-venta-de-barcos-fort-lauderdale",
  "/services/luxury-watch-video-miami":
    "/es/video-para-relojes-de-lujo-miami",
  "/services/amazon-product-video-production-miami":
    "/es/video-para-productos-de-amazon-miami",
  "/services/cosmetics-product-video-miami":
    "/es/video-para-marcas-de-cosmeticos-miami",
  "/services/product-demo-video-production-miami":
    "/es/video-de-demostracion-de-producto-miami",
  "/services/ugc-ad-variation-video-editing":
    "/es/edicion-de-variaciones-de-anuncios-ugc",
  "/services/catering-company-video-miami":
    "/es/video-para-empresas-de-catering-miami",
  "/services/brewery-craft-distillery-video-miami":
    "/es/video-para-cervecerias-artesanales-miami",
  "/services/yacht-party-videographer-miami":
    "/es/videografo-para-fiestas-en-yates-miami",
  "/services/private-party-videographer-south-florida":
    "/es/videografo-para-fiestas-privadas-sur-de-florida",
  "/services/drone-videography-fort-lauderdale":
    "/es/videografia-con-dron-fort-lauderdale",
  "/services/same-night-event-content": "/es/contenido-instantaneo-para-eventos",
  "/ai-content-course": "/es/curso-de-contenido-con-ia",
  "/services/social-media-management-fort-lauderdale-miami":
    "/es/manejo-de-redes-sociales-fort-lauderdale-miami",
  "/services/monthly-video-partner-south-florida":
    "/es/socio-de-video-mensual-sur-de-florida",
  "/services/sportfishing-videographer-miami":
    "/es/videografo-de-pesca-deportiva-miami",
  "/services/hair-restoration-video-miami":
    "/es/video-para-restauracion-capilar-miami",
  "/services/chiropractic-video-marketing-miami":
    "/es/marketing-de-video-para-quiropracticos-miami",
  "/services/startup-pitch-video-production-miami":
    "/es/video-para-pitches-de-startups-miami",
  "/services/executive-video-bio-production-miami":
    "/es/video-de-biografia-ejecutiva-miami",
  "/services/food-and-places-creator-video-editing-miami":
    "/es/edicion-de-video-para-creadores-de-comida-y-lugares-miami",
  "/services/restaurant-promo-video-editing-miami":
    "/es/edicion-de-video-promocional-para-restaurantes-miami",
  "/portfolio": "/es/portafolio",
  "/areas": "/es/areas",
  "/areas/palm-beach-county": "/es/areas/palm-beach-county",
  "/about": "/es/sobre-esteban",
  "/contact": "/es/contacto",
  "/privacy": "/es/privacidad",
  "/guides": "/es/guias",
  "/guides/prepare-footage-for-video-editing":
    "/es/guias/preparar-material-para-edicion-de-video",
  "/guides/write-a-useful-video-brief":
    "/es/guias/como-escribir-un-brief-util-de-video",
  "/guides/vertical-horizontal-video-exports-and-safe-zones":
    "/es/guias/video-vertical-horizontal-y-zonas-seguras",
  "/guides/remote-video-editing-handoff":
    "/es/guias/entrega-para-edicion-remota-de-video",
  // Same pair as the hreflang map in lib/spanish-site.ts.
  "/services/short-form-video-editor-miami":
    "/es/editor-de-video-corto-para-redes-miami",
  "/daily-publish-prompt": "/es/prompt-de-publicacion-diaria",
  "/daily-hook-planner": "/es/planificador-de-ganchos-de-video",
  "/daily-shot-list-planner": "/es/planificador-de-tomas-de-video",
  "/daily-script-pacing-calculator": "/es/calculadora-de-ritmo-de-video",
  "/daily-script-timer": "/es/temporizador-de-guiones-de-video",
  "/reels-editing-cost-calculator": "/es/calculadora-de-costo-de-edicion-de-reels",
  // Row 30 (2026-10-14): ES twin (same pair as the hreflang map).
  "/services/hire-remote-video-editor": "/es/contratar-editor-de-video-remoto",
  // 2026-10-06 niche batch.
  "/services/medical-practice-video-marketing-miami":
    "/es/marketing-de-video-para-consultorios-medicos-miami",
  "/services/content-creator-video-editing-miami":
    "/es/edicion-de-video-para-creadores-de-contenido-miami",
  "/services/white-label-video-editing-for-agencies":
    "/es/edicion-de-video-marca-blanca-para-agencias",
  "/services/salon-barbershop-video-marketing-miami":
    "/es/marketing-de-video-para-salones-y-barberias-miami",
  "/services/auto-detailing-tint-wrap-video-marketing-miami":
    "/es/marketing-de-video-para-detallado-y-wraps-miami",
  // 2026-10-07 niche batch.
  "/services/real-estate-reels-video-editor-south-florida":
    "/es/editor-de-video-real-estate-miami",
  "/services/wealth-management-video-production-miami":
    "/es/produccion-de-video-para-asesores-financieros-miami",
  // 2026-10-11 niche wave 8 (owner-approved).
  "/services/pre-construction-condo-video-marketing-miami":
    "/es/video-para-preventa-de-condominios-miami",
  "/services/vacation-rental-video-marketing-fort-lauderdale":
    "/es/video-para-alquileres-vacacionales-fort-lauderdale",
  "/services/insurance-agency-video-marketing-miami":
    "/es/marketing-de-video-para-agencias-de-seguros-miami",
  "/services/mortgage-broker-video-marketing-miami":
    "/es/marketing-de-video-para-brokers-hipotecarios-miami",
  "/services/immigration-attorney-video-marketing-miami":
    "/es/marketing-de-video-para-abogados-de-inmigracion-miami",
  "/services/church-sermon-clip-editing-miami":
    "/es/edicion-de-clips-de-predicas-para-iglesias-miami",
  "/services/talking-head-video-editing":
    "/es/edicion-de-video-hablando-a-camara",
  "/services/christian-youtube-video-editor":
    "/es/editor-de-videos-cristianos-youtube",
  "/services/personal-brand-video-editor-founders-miami":
    "/es/editor-de-video-para-marca-personal-miami",
  "/services/podcast-clipping-service-miami":
    "/es/edicion-de-clips-de-podcast-miami",
  "/guides/miami-restaurant-instagram-study":
    "/es/guias/estudio-instagram-restaurantes-miami",
  "/services/quinceanera-video-miami":
    "/es/video-para-quinceaneras-miami",
  "/services/videographer-miami": "/es/videografo-en-miami",
  "/services/wedding-videographer-fort-lauderdale":
    "/es/videografo-de-bodas-fort-lauderdale",
  "/services/dance-studio-music-school-video-marketing-miami":
    "/es/video-para-academias-de-baile-y-musica-miami",
  "/services/med-spa-plastic-surgeon-video-miami":
    "/es/video-para-med-spas-y-cirujanos-plasticos-miami",
  "/services/contractor-video-marketing-florida":
    "/es/video-marketing-para-contratistas-florida",
  "/services/multicam-podcast-video-production-miami":
    "/es/produccion-de-podcast-con-multicamara-miami",
  "/services/personal-injury-lawyer-video-miami":
    "/es/video-para-abogados-de-lesiones-personales-miami",
  "/services/private-school-admissions-video-miami":
    "/es/video-de-admisiones-para-colegios-privados-miami",
  "/services/exotic-car-rental-video-miami":
    "/es/video-para-agencias-de-carros-exoticos-miami",
  "/services/car-dealership-video-marketing-south-florida":
    "/es/marketing-de-video-para-concesionarios-south-florida",
  "/services/boat-show-exhibitor-video-fort-lauderdale":
    "/es/video-para-expositores-del-boat-show-fort-lauderdale",
  "/services/art-basel-miami-art-week-video":
    "/es/cobertura-de-video-art-basel-miami-art-week",
  "/services/private-aviation-video-production-miami":
    "/es/video-para-aviacion-privada-y-jets-miami",
  "/services/equestrian-polo-videographer-wellington":
    "/es/videografo-de-polo-y-equitacion-wellington",
  "/services/yacht-refit-boatyard-video-fort-lauderdale":
    "/es/video-para-astilleros-y-reparacion-de-yates-fort-lauderdale",
  "/services/country-club-golf-community-video-palm-beach":
    "/es/video-para-clubes-de-golf-y-country-clubs-palm-beach",
  "/services/luxury-pool-builder-video-marketing-south-florida":
    "/es/video-marketing-para-constructores-de-piscinas-south-florida",
  "/services/regenerative-medicine-stem-cell-video-miami":
    "/es/video-para-clinicas-de-medicina-regenerativa-miami",
  "/services/b2b-client-case-study-video-production-miami":
    "/es/produccion-de-casos-de-estudio-en-video-para-empresas-miami",
  "/services/interior-design-millwork-video-miami":
    "/es/video-para-disenadores-de-interiores-y-ebanisteria-miami",
  "/services/estate-planning-attorney-video-boca-raton":
    "/es/video-para-abogados-de-planificacion-patrimonial-boca-raton",
  "/services/boutique-hotel-resort-video-miami-beach":
    "/es/video-marketing-para-hoteles-boutique-miami-beach",
  "/services/multicam-panel-discussion-video-miami":
    "/es/video-para-paneles-y-conferencias-multicamara-miami",
  "/services/corporate-town-hall-video-south-florida":
    "/es/video-para-asambleas-corporativas-south-florida",
  "/services/executive-retreat-videographer-florida-keys":
    "/es/videografo-para-retiros-ejecutivos-florida-keys",
  "/services/brand-activation-videographer-miami":
    "/es/videografo-para-activacion-de-marca-miami",
  "/services/pre-construction-sales-gallery-video-miami":
    "/es/video-para-salas-de-ventas-de-preventa-miami",
  "/services/commercial-office-leasing-video-south-florida":
    "/es/video-para-alquiler-de-oficinas-comerciales-south-florida",
  "/services/cosmetic-dentistry-veneers-video-miami":
    "/es/video-para-odontologia-cosmetica-y-carillas-miami",
  "/services/concierge-doctor-video-palm-beach":
    "/es/video-para-medicos-concierge-y-clinicas-privadas-palm-beach",
  "/services/bar-bat-mitzvah-videographer-boca-raton":
    "/es/video-para-bar-y-bat-mitzvah-boca-raton",
  "/services/destination-wedding-videographer-palm-beach":
    "/es/videografo-para-bodas-de-destino-palm-beach",
  "/services/online-course-video-production-miami":
    "/es/produccion-de-video-para-cursos-online-miami",
  "/services/vsl-direct-response-video-editing":
    "/es/edicion-de-video-para-cartas-de-venta-vsl",
  "/services/monthly-video-repurposing-retainer":
    "/es/retenedor-mensual-de-reutilizacion-de-video",
  "/services/b2b-saas-explainer-video-miami":
    "/es/video-explicativo-de-software-saas-miami",
  "/services/executive-linkedin-video-series-miami":
    "/es/serie-de-video-para-linkedin-ejecutivo-miami",
  "/services/youtube-long-form-video-editing":
    "/es/edicion-de-video-largo-para-youtube",
  "/services/product-unboxing-demo-video-south-florida":
    "/es/video-de-unboxing-y-demostracion-de-producto-south-florida",
  "/services/airbnb-luxe-vacation-rental-video-miami-beach":
    "/es/video-para-alquileres-de-lujo-y-airbnb-luxe-miami-beach",
  "/services/waterfront-restaurant-video-fort-lauderdale":
    "/es/video-para-restaurantes-frente-al-agua-fort-lauderdale",
  "/services/marina-facility-video-fort-lauderdale":
    "/es/video-comercial-para-marinas-fort-lauderdale",
};

for (const [englishPath, spanishPath] of Object.entries({
  ...pairedLanguageRoutes,
})) {
  pairedLanguageRoutes[spanishPath] = englishPath;
}

// Secondary Spanish demand pages that share one English counterpart. The forward
// English -> Spanish direction stays owned by the canonical pair declared above;
// these only declare Spanish -> English so the page still resolves a counterpart.
pairedLanguageRoutes["/es/video-para-restaurantes-miami"] =
  "/services/restaurant-promo-video-editing-miami";
pairedLanguageRoutes["/es/reels-para-negocios-miami"] =
  "/services/short-form-video-editor-miami";


export function getPairedLanguageRoute(pathname: string) {
  const exactMatch = pairedLanguageRoutes[pathname];

  if (exactMatch) {
    // A counterpart that was merged away 301s; link straight to where it
    // landed so the language switcher never spends a redirect hop.
    return resolveMergedPath(exactMatch);
  }

  const englishPortfolioMatch = pathname.match(/^\/portfolio\/([^/]+)$/);

  if (englishPortfolioMatch) {
    return `/es/portafolio/${englishPortfolioMatch[1]}`;
  }

  const spanishPortfolioMatch = pathname.match(/^\/es\/portafolio\/([^/]+)$/);

  if (spanishPortfolioMatch) {
    return `/portfolio/${spanishPortfolioMatch[1]}`;
  }

  return pathname === "/es" || pathname.startsWith("/es/") ? "/" : "/es";
}
