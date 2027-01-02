import type { NextConfig } from "next";

import consolidation from "./config/cohort-consolidation.json";
import gsc404 from "./config/gsc-404-redirects.json";
import aiReferral404 from "./config/ai-referral-404-redirects.json";

// Executed MERGE decisions (config/cohort-consolidation.json#merges). Each
// merged URL 301s to the same-language page that outperformed it. The
// 2026-11-26 prune added 66 zero-signal, indexed niche pages; see
// lib/consolidation.ts and prune20261126 in the JSON for the rule.
const mergeDecisions = consolidation.merges as { from: string; to: string }[];
// statusCode 301 (not permanent: true, which Next serves as 308) to match the
// quinceañera merges of PR #837. A "/path/" request is first normalised by
// Next's own trailing-slash 308, so only the bare form is needed.
const mergeRedirects = mergeDecisions.map((entry) => ({
  source: entry.from,
  destination: entry.to,
  statusCode: 301 as const,
}));

// URLs Search Console reported as Not found (404) on 2026-11-29. Most were
// `<real-page>-<number>`: a React key built as `${href}-${index}` was written
// into the RSC payload and Googlebot crawled it as a link (keys fixed in the
// same PR). The rest came from copy links to slugs that never existed. Each one
// 301s straight to its live page. See config/gsc-404-redirects.json.
const aiReferral404Redirects = (aiReferral404.redirects as { from: string; to: string }[]).map((entry) => ({
  source: entry.from,
  destination: entry.to,
  statusCode: 301 as const,
}));

const gsc404Redirects = (gsc404.redirects as { from: string; to: string }[]).map((entry) => ({
  source: entry.from,
  destination: entry.to,
  statusCode: 301 as const,
}));

// Legacy bare slugs that never existed as routes but get requested in the wild:
// Spanish-first visitors (and AI assistants / old shares) type the un-prefixed
// Spanish slug, and the winner page is often linked without its /services/
// segment. Each of these 404'd while its canonical twin served 200, so we 301
// them to the real page. Both slash and non-slash forms are listed so a
// trailing-slash request lands in one hop instead of a 308 -> 301 chain.
const legacyRedirects = [
  { source: "/precios", destination: "/es/precios", permanent: true },
  { source: "/precios/", destination: "/es/precios", permanent: true },
  { source: "/contacto", destination: "/es/contacto", permanent: true },
  { source: "/contacto/", destination: "/es/contacto", permanent: true },
  { source: "/servicios", destination: "/es/servicios", permanent: true },
  { source: "/servicios/", destination: "/es/servicios", permanent: true },
  { source: "/portafolio", destination: "/es/portafolio", permanent: true },
  { source: "/portafolio/", destination: "/es/portafolio", permanent: true },
  { source: "/guias", destination: "/es/guias", permanent: true },
  { source: "/guias/", destination: "/es/guias", permanent: true },
  { source: "/calculadora", destination: "/es/calculadora", permanent: true },
  { source: "/calculadora/", destination: "/es/calculadora", permanent: true },
  { source: "/evaluacion", destination: "/es/evaluacion", permanent: true },
  { source: "/evaluacion/", destination: "/es/evaluacion", permanent: true },
  { source: "/sobre-esteban", destination: "/es/sobre-esteban", permanent: true },
  { source: "/sobre-esteban/", destination: "/es/sobre-esteban", permanent: true },
  { source: "/videografo-en-miami", destination: "/es/videografo-en-miami", permanent: true },
  { source: "/videografo-en-miami/", destination: "/es/videografo-en-miami", permanent: true },
  { source: "/pricing/all-inclusive", destination: "/pricing/all-in", permanent: true },
  { source: "/pricing/all-inclusive/", destination: "/pricing/all-in", permanent: true },
  { source: "/es/precios/all-inclusive", destination: "/es/precios/todo-incluido", permanent: true },
  { source: "/es/precios/all-inclusive/", destination: "/es/precios/todo-incluido", permanent: true },
  { source: "/video-shot-planner", destination: "/es/planificador-de-tomas-de-video", permanent: true },
  { source: "/video-shot-planner/", destination: "/es/planificador-de-tomas-de-video", permanent: true },
  { source: "/video-hook-planner", destination: "/es/planificador-de-ganchos-de-video", permanent: true },
  { source: "/video-hook-planner/", destination: "/es/planificador-de-ganchos-de-video", permanent: true },
  { source: "/video-script-timer", destination: "/es/temporizador-de-guiones-de-video", permanent: true },
  { source: "/video-script-timer/", destination: "/es/temporizador-de-guiones-de-video", permanent: true },
  {
    source: "/white-label-video-editing-for-agencies",
    destination: "/services/white-label-video-editing-for-agencies",
    permanent: true,
  },
  {
    source: "/white-label-video-editing-for-agencies/",
    destination: "/services/white-label-video-editing-for-agencies",
    permanent: true,
  },
  {
    source: "/es/servicios/edicion-de-video-para-reels",
    destination: "/es/editor-de-reels-fort-lauderdale",
    permanent: true,
  },
  {
    source: "/es/servicios/edicion-de-video-para-reels/",
    destination: "/es/editor-de-reels-fort-lauderdale",
    permanent: true,
  },
  {
    source: "/servicios/edicion-de-video-para-reels",
    destination: "/es/editor-de-reels-fort-lauderdale",
    permanent: true,
  },
  {
    source: "/servicios/edicion-de-video-para-reels/",
    destination: "/es/editor-de-reels-fort-lauderdale",
    permanent: true,
  },
  {
    source: "/es/edicion-de-predicas-youtube",
    destination: "/es/editor-de-videos-cristianos-youtube",
    permanent: true,
  },
  {
    source: "/es/edicion-de-predicas-youtube/",
    destination: "/es/editor-de-videos-cristianos-youtube",
    permanent: true,
  },
  {
    source: "/services/quinceanera-videographer-miami",
    destination: "/services/quinceanera-video-miami",
    statusCode: 301,
  },
  {
    source: "/services/quinceanera-videographer-miami/",
    destination: "/services/quinceanera-video-miami",
    statusCode: 301,
  },
  {
    source: "/es/videografo-de-quinceaneras-miami",
    destination: "/es/video-para-quinceaneras-miami",
    statusCode: 301,
  },
  {
    source: "/es/videografo-de-quinceaneras-miami/",
    destination: "/es/video-para-quinceaneras-miami",
    statusCode: 301,
  },
  // Portuguese (pt-BR) guide removed 2026-12-08 (no Portuguese reader on the
  // team); the query it targeted was served by the Spanish twin before it existed.
  {
    source: "/pt/guias/editor-de-video-freelance-vs-agencia-de-pos-producao",
    destination: "/es/guias/editor-de-video-freelance-vs-agencia-de-postproduccion",
    statusCode: 301,
  },
  {
    source: "/pt/guias/editor-de-video-freelance-vs-agencia-de-pos-producao/",
    destination: "/es/guias/editor-de-video-freelance-vs-agencia-de-postproduccion",
    statusCode: 301,
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  experimental: {
    globalNotFound: true,
  },
  // http://www.estebanmorenomedia.com/ costs two hops (http->https on www, then
  // www->apex). Vercel forces the first hop itself and it cannot be merged
  // (https://vercel.com/docs/cdn-security/encryption; vercel.com shows the same
  // 308 -> 308 chain). What we CAN do is let browsers skip it: Vercel's default
  // HSTS covers the apex only, so a visitor who has been here once still made a
  // network round trip for http://www. With includeSubDomains the browser
  // upgrades www to https internally and only the www->apex 308 remains. Every
  // subdomain we serve (apex, www) is HTTPS on Vercel, so nothing breaks.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 2026-12-16: the catalog PDF (Dec 3) still had old prices and AI answers
      // quoted it. The PDF address sends visitors to the live Spanish pricing
      // page until the PDF is regenerated. Restored 2027-01-02 after the Jan 1
      // direct deploy dropped the redirect.
      {
        source: "/deliverables/esteban-moreno-media-catalogo-servicios-tarifas-2026.pdf",
        destination: "/es/precios",
        permanent: false,
      },
      {
        source: "/portfolio/gonzalo-tech-chatbots",
        destination: "/portfolio/ai-lead-automation",
        permanent: true,
      },
      {
        source: "/es/portafolio/gonzalo-tech-chatbots",
        destination: "/es/portafolio/ai-lead-automation",
        permanent: true,
      },
      {
        source: "/es/servicios/produccion-video-bienes-raices-coral-gables",
        destination: "/es/editor-de-video-real-estate-miami",
        permanent: true,
      },
      {
        source: "/es/servicios/produccion-video-firmas-abogados-miami",
        destination: "/es/produccion-de-video-para-firmas-de-abogados-miami",
        permanent: true,
      },
      ...mergeRedirects,
      ...legacyRedirects,
      ...gsc404Redirects,
      ...aiReferral404Redirects,
    ];
  },
};

export default nextConfig;
