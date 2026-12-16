# Pricing basis — budget estimator bands

**Last reviewed: 2026-08-12.**

Esteban does not yet have a confirmed internal price list. Until he does, the
budget estimator publishes **indicative ranges derived from South Florida market
rates for comparable work, less a standing 10% introductory discount**, and every
output is framed as an estimate requiring a scoped quote.

This file exists so the numbers are **sourced rather than invented**, which is what
`AGENTS.md` requires. Do not change a band without updating this file.

## The comparable that matters

Esteban's model is **editing-led**: remote post-production on client-supplied
footage, with selectively scoped on-location capture. The correct comparable is a
freelance editor / small studio.

It is **not** a Miami full-service production company. Those quote **$4,500–20,000**
for a corporate video because the figure assumes a full crew, shoot days, and
specialised equipment. Anyone benchmarking this estimator against that number will
conclude the bands are far too low; they are not, because it is the wrong model.

South Florida also carries a **0.80–0.90× cost multiplier against Los Angeles** as
the baseline market, so national rate guides are, if anything, slightly generous
for this area.

## Bands

Market band is the published 2026 range for comparable freelance work. Applied
band is that range narrowed to Esteban's typical scope, less 10%, rounded to $25.

| Service | Market band (2026) | Applied band | In market range? |
|---|---|---|---|
| Short-form social | $100–500 per video | **from $100 per video; $85/week (1 video) or $160/week (2 videos)** | 2026-12-16: back to $100 / $85 / $160 the same day at the owner's request ("Regrésalos como estaban"); the audit had raised them to $175 / $115 / $220. 2026-10-08: priced like Starter (owner: "Starter is really just 1 video edit"); the old $350–675 band contradicted it. 5-pack = 5 × $100; no 15/30-a-month short-form price is published. See `SHORT_FORM` in lib/pricing.ts |
| YouTube edit | $300–1,500 | **$300–850** (ladder: $300 for 2-5 min, $500 for 5-10, $700 for 10-15, longer quoted; raised 2026-12-16) | yes |
| Corporate / explainer | $500–2,500 | **$900–1,800** (raised 2026-12-16 from $725–1,450) | yes |
| Real-estate video | $250–1,200 | **$350–750** (multi-cut paid-ad package; the listing reel $199 and walkthrough $349 are filmed and edited listing media) | yes |
| Ecommerce / product | $250–1,200 | **$250–500** (UGC pack of 5 at $1,250 is $250 each) | yes |
| On-location capture add-on | $300–1,000 half-day | **+$500–900** (owner filming rates 2026-11-26: $500 half day up to 4 h, $900 full day up to 8 h, $150 extra hour) | owner-set |

Volume multipliers (5-video pack, 15/month, 30/month) and the 1.25× express
multiplier are unchanged — they describe scope, not market position.

## Rules this must keep satisfying

1. **Output stays a range, never a fixed quote.** The UI must continue to require a
   scoped quote before any commitment.
2. **No competitor's price list is copied.** Bands come from aggregate published
   rate guides, not from any single South Florida provider.
3. **The cost guides stay price-free.** `/guides/how-much-does-product-photography-cost`
   and its siblings deliberately assert no figure — they say there is no responsible
   one-price answer before scope is defined. That editorial stance is intentional and
   is not changed by this file.
4. **Replace this basis as soon as Esteban confirms real prices.** These are market
   proxies standing in for a price list that does not exist yet.

## Sources

- [Video Editor Rates in 2026: What to Charge (and Pay)](https://krock.io/blog/stay-creative/how-much-video-editor-should-charge/)
- [Video Editing Pricing Guide 2026: Freelance Rates That Work](https://pixflow.net/blog/freelance-video-editing-rates/)
- [How Much Does Video Editing Cost in 2026?](https://vidico.com/news/video-editor-cost/)
- [Video Editing Rates 2026: What to Charge](https://www.sidestackers.com/blog/video-editing-rates)
- [How Much Does Video Production Cost in Miami? (2026 Guide)](https://www.mu2pro.com/2026/07/07/how-much-does-video-production-cost-in-miami-a-2026-breakdown)
- [What a Corporate Video Actually Costs in Miami in 2026](https://www.miamilivingmagazine.com/post/what-a-corporate-video-actually-costs-in-miami-in-2026)
- [Product Photography Pricing 2026: $25–$500/Image & Packages](https://larsmillermedia.com/product-photography-pricing/)
- [How Much Does a Commercial Photographer Cost in Miami?](https://makphotodesign.com/2026/07/06/how-much-does-a-commercial-photographer-cost-in-miami/)

## Market-context figures cited in the cost guides

`/es/guias/cuanto-cuesta-la-fotografia-de-producto` and its English sibling cite
**published market rates for South Florida** to explain what drives cost. These
are explicitly labelled on-page as market context and **not** as an Esteban
Moreno Media price. They must stay traceable to the sources below.

| Figure cited | Source |
|---|---|
| $25–50 per image, simple white-background catalog | Lars Miller Media 2026 product photography pricing |
| ~$35 per image entry rate, Miami studios | Squareshot Miami ecommerce product photography |
| Styled lifestyle quoted materially higher per image | Lars Miller Media ($150–500+ per image) |
| $300–1,000 half-day session, Miami | MAK Photo & Design, commercial photographer cost in Miami |

Corrected 2026-08-13 during verification: the dispatched build originally cited
"$35–150 per image" for basic catalog work and "$800–2,500 per day" for styled
lifestyle. Neither traced to a source — $150 is the *floor* of the styled range
in the cited guide, not the ceiling of basic catalog, and the day-rate figure
exceeded the published Miami half-day and producer day rates. Replaced with the
sourced ranges above.

Additional sources:
- [Product Photography Pricing 2026: $25–$500/Image & Packages](https://larsmillermedia.com/product-photography-pricing/)
- [Squareshot | Product photography in Miami](https://www.squareshot.com/ecommerce-product-photography-service-miami)
- [How Much Does a Commercial Photographer Cost in Miami?](https://makphotodesign.com/2026/07/06/how-much-does-a-commercial-photographer-cost-in-miami/)

## Owner-authorized starting prices (2026-08-28)

Gonzalo authorized publishing "Starts at" / "Desde" floors, derived from fair
market Florida rates less 20%. These are floors for conversion clarity, never
fixed quotes; every project still gets a scoped quote.

| Offer | Starting price |
|---|---|
| Video editing (short social clips) | $100 |
| Restaurant promo video | $240 |
| Product photography session | $280 |
| Monthly social content package | $640/mo |
| On-location production (day) | $800 |

Published at: `lib/site.ts` / `lib/spanish-site.ts` (`startingPrice` on canonical
services, both derived from `PACKAGE_PRICES.arranque` in `lib/pricing.ts`), `/services/restaurant-promo-video-editing-miami`, the Spanish
restaurant niche pages, and the Spanish product-photography pricing guide
("Desde $280 por sesión"). Do not change a figure without updating this table.

2026-10-13: the restaurant promo floor ($240, re-confirmed by Gonzalo: "$240 +") and the
product photography session floor ($280) now live in `lib/pricing.ts` as
`RESTAURANT_PROMO` and `PRODUCT_PHOTO_SESSION`. The restaurant pages, the Spanish
product-photo guide and the niche cost answers (`lib/niche-answers.ts`) read them;
no page types these figures any more.

## Commercial video production & product demos (2026-10-19)

Gonzalo authorized the 3-tier commercial rate architecture aligned with South Florida 2026 production costs:
1. **Tier 1 (Basic / Founder-Led Demo)**: from **$1,000** (60–90 seconds on client location).
2. **Tier 2 (Premium Brand Narrative Film)**: from **$3,000** (up to 2 minutes, 2-person crew, 3 ad hooks).
3. **Tier 3 (Full Commercial with Professional Actors & Studio)**: from **$6,500 to $8,500+** (studio/cyc rental, 1–2 actors + buyout, HMUA, 3–4 person crew, custom sound mix). Quoted per project based on talent casting and commercial distribution rights.

