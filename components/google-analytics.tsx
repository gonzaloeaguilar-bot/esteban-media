import Script from "next/script";

import sitemap from "@/app/sitemap";
import { NOINDEX_DECISIONS } from "@/lib/consolidation";
import { FirstTouchCapture } from "@/components/first-touch-capture";
import { buildGoogleAnalyticsScript } from "@/lib/google-analytics-script";
import { site } from "@/lib/site";

export function GoogleAnalytics() {
  const measurementId = site.googleAnalyticsMeasurementId;
  const canonicalHostname = site.domain;
  const instagramHostname = new URL(site.instagram).hostname;
  const allowedPaths = [
    ...sitemap().map((entry) => new URL(entry.url).pathname),
    "/privacy",
    "/es/privacidad",
    // Live public pages kept out of the sitemap by the cohort noindex decisions
    // (config/cohort-consolidation.json). Without them GA4 reported every visit
    // to one as "/not-found": 11 views in 90 days, with internal referrers such
    // as /es/sobre-esteban and /pricing/local-presence (round 2, 2026-10-14).
    ...NOINDEX_DECISIONS.map((entry) => entry.path),
    // Live pages that are in neither list. Before this, GA4 filed their visits
    // under "/not-found", which made real Gemini and Bing landings look like
    // 404s (2026-12-07 audit: 4 live routes). Genuine 404s still bucket there.
    "/card",
    "/content-opportunities",
    "/es/ideas-de-contenido",
    "/unsubscribe",
  ];

  return (
    <>
      <FirstTouchCapture />
      <Script
        id="google-tag-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        // lazyOnload, not afterInteractive: afterInteractive emits a
        // high-priority <link rel="preload"> for this 160 KB library, which
        // then competed with the stylesheets for the first second of a phone
        // connection and held first paint back (blocking it moved mobile FCP
        // by ~0.3s, measured 2026-10-14). Nothing is lost: the inline config
        // below defines window.gtag as a dataLayer queue, so every call made
        // before the library arrives is replayed when it does.
        strategy="lazyOnload"
      />
      {/* The shared cross-brand layer: section views, every button, the form
          lifecycle, media and on-page errors — none of which this site
          measured. Its sink is the GA script's own writer, so everything
          leaves through one place and carries the contract's parameter block.
          page_view, scroll_depth and the contact clicks the script already
          owns are disabled: one writer per event name. outbound_click stays
          ON here: the GA script never emits it (it only maps the name), so
          disabling it here left every non-contact outbound click silent
          (official event sites, portfolio hosts). Found in PR #842 review. */}
      <Script id="shared-analytics-lib" src="/track.js" strategy="afterInteractive" />
      <Script id="shared-analytics-init" strategy="afterInteractive">{`
        (function(){
          var tries = 0;
          (function boot(){
            if (!window.Analytics || !window.__estebanTrack) { if (++tries > 20) return; return setTimeout(boot, 300); }
            window.Analytics.init({
              brand: 'esteban',
              disable: ['page_view', 'scroll_depth', 'contact_click'],
              sink: function (e, p) { window.__estebanTrack(e, p); }
            });
          })();
        })();
      `}</Script>
      <Script id="google-analytics" strategy="afterInteractive">
        {buildGoogleAnalyticsScript({
          measurementId,
          canonicalHostname,
          instagramHostname,
          allowedPaths,
        })}
      </Script>
    </>
  );
}
