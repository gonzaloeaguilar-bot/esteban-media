## 2026-12-24 — AI work portfolio page (branch feat/ai-work-portfolio-2026-12-24, PR pending merge)

- New /portfolio/ai-work: the nine AI examples Esteban approved for public use on 2026-12-23 (shared board), green-lit 2026-12-24. Data in lib/ai-work.ts (approved titles/descriptions only, Drive source id per file); media self-hosted in public/portfolio/ai-work/ (web copies from the approved Drive folder: videos transcoded to max 720 wide, .MOV converted to mp4, PNGs to jpg) because Drive preview embeds are unreliable and .MOV does not play in browsers. All nine Drive files verified publicly downloadable on 2026-12-24.
- The restoration brand is never named: its piece runs as "Hidden Mold, AI Restoration Reel" (guard in app/__tests__/ai-work.test.ts).
- Design follows /portfolio: warm paper, ink hero, serif display, one rust accent, Container + PageUpdated, CollectionPage/ItemList schema with VideoObject/ImageObject. Inbound link: /ai-video-services proof block now points here.
- Sitemap 638 -> 639: freeze count + sha updated with an ownerOrderedAdditions entry (follow-up 2027-01-24), WATCH_URLS + watch/cohort/prune baselines +1, page-lastmod rule in scripts/page-lastmod.mjs excludes the static ai-work slug from the [id] watch rule.
- Gates: rail-kit, rail-adoption, lint, typecheck, all 4,966 tests, build, and the Spanish hub check pass. pnpm text-parity fails with the same 892 problems on clean origin/main (stale Spanish baseline, pre-existing; verified by building origin/main separately).
- Mobile QA (390x844, local prod server): hero, featured video, grid, images, and CTA screenshot-checked; all 6 video posters and 3 images render, no horizontal overflow.

## 2026-12-21 — AI course page brought current with Esteban's Dec 20 Modelo IA email

- Source: Esteban's email of 2026-12-20 ("Proyecto modelo IA, avance del 20 de diciembre"): strategy named "Operación 5 Marcas" (15 days, same AI model, 5 brands, Esteban teaching on camera), comment MODELO waitlist CTA, $10 course target opening Jan 3, 2027 only if payment and delivery are proven first. His page note was "Sin cambios pedidos hoy", so no design or new copy beyond those facts.
- `/ai-content-course` + `/es/curso-de-contenido-con-ia`: new Operación 5 Marcas section (EN + ES parity) with the Day 1 published links (Instagram reel, TikTok, YouTube Short) and the MODELO comment CTA beside the existing WhatsApp waitlist; price section and FAQ now carry the Jan 3, 2027 target as conditional, never guaranteed. Still waitlist only: no checkout, no payment link, no Offer in schema.
- Drive folder "Modelo IA - Esteban Moreno Media" videos are shared only with Esteban and Gonzalo (checked 2026-12-21), so they are not publicly embeddable and are not embedded; the published Day 1 posts are linked instead.
- Payment and delivery proof still open: the only live Stripe Payment Link in the repo (`site.pay`, /pay) is customer-set amount with a $25 minimum, so it cannot collect $10; no course-specific Stripe product or link and no course delivery method exist in the repo. A $10 fixed link plus a delivery method need Esteban/Gonzalo's decision before the course can open.
- `scripts/page-lastmod.mjs`: new declared source for the course pages (copy lives in lib/ai-content-course.ts), so both pages' lastmod moved to 2026-12-21. No frozen page.tsx touched (the copy lives in lib + the shared component).

## 2026-12-15 — Pain-point guides: blurry Reels + business-account music (branch feat/pain-point-guides-blurry-music, draft PR, not merged)

- Gonzalo's ask (Dec 15): catalog creators' editing and production pain points and use them so Esteban shows up more. Research in the project folder `esteban-media/creator-pain-points/` (70 pain points with quotes, Google autocomplete 2026-12-15) and the Claude Doc "Dolores de edición de creadores y cómo hacer que Esteban aparezca más".
- New `lib/guide-pain-points.ts` (registered in `lib/guides.ts`): `/guides/why-are-my-reels-blurry-on-instagram` + `/es/guias/por-que-mis-reels-se-ven-borrosos` (upload-quality switches, 1080x1920 export, iPhone HDR) and `/guides/music-for-instagram-reels-business-account` + `/es/guias/musica-para-reels-cuenta-de-empresa` (Meta Sound Collection, TikTok Commercial Music Library, YouTube Shorts claimed music). Prices only through `F` (lib/pricing.ts).
- PENDING ESTEBAN: `ESTEBAN_MUSIC_LIBRARY` is null, so no page says which music library his edits use. Set it once he names it; `musicLine()` then adds one clause EN/ES.
- Sitemap 603 -> 607: freeze count/sha + approvedAdditions (follow-up 2027-01-15), GSC watch set, count pins, guide counts 60 -> 62, lastmod. No frozen page (config/page-freeze.json) touched.
- Sister drafts from the same research: buyer checklist guide (stacked on this branch), "where AI editing still gets it wrong" section, speed + 3:4 grid additions.

## 2026-12-15 — Page freeze until 2027-01-11 (branch seo/freeze-titles-until-jan-11, draft PR)

- Gonzalo's ask ("tu haz los 4", Dec 15): leave the pages changed Dec 12-14 (PRs 1013-1046) alone until Jan 11, so the Dec 28 and Jan 11 checks measure those changes cleanly. The reels editor Fort Lauderdale page had been retitled 5 times since Oct 28.
- `config/page-freeze.json`: sha256 of 41 page files (every `app/**/page.tsx` changed since Dec 12, minus the event pages and the hidden case pages, which wait on Esteban). Guard: `app/__tests__/page-freeze.test.ts` fails while the freeze is on if one changes; it passes by itself from Jan 11 (Miami date).
- Before proposing or making a change to a frozen page: don't, unless it is a real fix (broken link, wrong price, content Esteban sent). Then `node scripts/page-freeze.mjs release "<file>" "<reason>"`; the reason stays in `releases` so the Jan 11 read knows what moved. Titles that live in lib files (city pages, lib/spanish-site.ts) are not hashed; the same rule applies to them by hand.

## 2026-12-14 — Price history for Esteban (branch docs/historial-de-precios, draft PR)

- Gonzalo's ask: every price or product change marked in the files, so Esteban always sees what a price was, what it is, when and why.
- `docs/historial-de-precios.md` (Spanish, newest first, one entry per PR with "Por qué") + `docs/historial-de-precios.csv` (one row per field: fecha, pr, commit, producto, campo, tipo, unidad, anterior, nuevo, motivo). Built from all 38 commits that touched `lib/pricing.ts` since #187 (2026-09-16); reasons from each PR description, "motivo no registrado" where the PR gives none.
- `lib/price-history.ts`: flattens every exported figure of pricing.ts (numbers, unit/status/billing words, booleans), diff, replay, CSV.
- Guard `app/__tests__/price-history.test.ts`: replaying the CSV must equal pricing.ts today. Update with `PRECIO_MOTIVO="..." PRECIO_PR=<n> pnpm precios:registrar` (same pattern as lastmod:update).

## 2026-12-14 — "Video editor for food influencers Miami" (branch feat/food-influencer-editor-geo, draft PR, not merged)

- Trigger: Gonzalo's screenshot, logged-out ChatGPT for "video editor for food influencers miami" listed Mad Freddy (food content agency, Doral) and Lorenzo Franco (@lollofranco, Instagram). Our page had zero hits for "food influencer", "Reels", "TikTok" or "video editor" in title/H1/copy (repo grep), and no GSC impressions in 90d.
- EN `/services/food-and-places-creator-video-editing-miami`: title + H1 "Video editor for food influencers in Miami" (old line kept in the lead), Service schema name/alternateName/serviceType/audience, answer-first PageQuestion "Who edits videos for food influencers in Miami?" (Starter price from shortFormPriceText; proof = Bar Door Monkey, Juanchis Burguer, Portosole, labelled as venue work not influencer accounts), one FAQ.
- ES mirror in lib/spanish-site.ts: h1, lead, new first section + FAQ; metadataTitle "Edición para Influencers de Comida" (37-char limit from the brand-suffix test).
- llms-base.txt: service line renamed + one Q line. Guard: app/__tests__/food-influencer-query.test.ts. lastmod moved for both routes only.
- Not checked from the cloud: Bing index (Bing results empty for every query in the cloud browser, control included), ChatGPT/Perplexity rerun (blocked here).

## 2026-12-14 — Monthly content plan on both home pages (branch feat/home-monthly-plan, draft PR, not merged)

- Gonzalo's ask ("Draft the PR"), from the 2026-12-06 gap plan against a done-for-you short-form agency: lead with one flagship offer. New `components/home-monthly-plan.tsx` (EN + ES), placed after `PortfolioTeaser` and before `HomeProjectPath` on `/` and `/es`: film once a month, edit, publish, review; "who it is for" (realtors, restaurants, clinics, bilingual / LatAm brands) in a native `<details>`, each line linking to a published case study or page; terms line; link to the social media management page.
- Figures only from `SOCIAL_RETAINERS.weFilm` + `RETAINER_TERMS`. Only the we-film price ($1,600) is printed, because it is already a home JSON-LD Offer; the phone-filmed plan stays on the social pages. No view, result, follower or guarantee claim; no review ask.
- Guard: `app/__tests__/home-monthly-plan.test.ts`. `config/page-lastmod.json` moved for `/` and `/es` only.
- Page-height gate (11.5 screens at 390x844): main was / 9,561 px, /es 9,645 px; the first version of this section put them at 10,766 / 10,850. Fix: steps are a phone swipe row, terms sit inside the "Who it is for" <details>, and `HomeAiWork` moved into the KeepReading fold (still in the served HTML; the fold summary now names AI-made work). Recheck the gate numbers on CI.


## 2026-12-14 — Four lateral moves from GA4/GSC (branch feat/lateral-moves-2026-12-14, draft PR #1032, not merged)

- Lead source: `components/found-via-field.tsx` is a required radio group drawn as chips (`FOUND_VIA_QUICK_CHOICES` in lib/lead-responder.ts: Google, ChatGPT, Gemini, other AI, Instagram, Yelp/directory, referral, other). Used by contact CTA, hero intake, website intake, brief builder and now the home path funnel (it never asked). Reason: found_via empty on all 4 real web leads Oct 14-Dec 9. The DB column only fills when `ESTEBAN_LEAD_OUTCOME_SCHEMA_V1=1` (Vercel env); its CHECK lacked linkedin/directory until `migrations/20261215_found_via_linkedin_directory.sql`; until that is applied, insertLead retries once as "other" (exact slug stays in the notes tag).
- Portfolio: `lib/portfolio-offers.ts` maps each piece to a service price from lib/pricing.ts; `components/portfolio-item-offer.tsx` (grid, both featured blocks, watch pages) adds a WhatsApp link naming the piece (the first-touch script adds "(vía X)"). Animation/narrative = "quoted in writing". Guard: app/__tests__/portfolio-offers.test.ts (every item mapped).
- Tool: budget calculator already exists (/calculator, /es/calculadora), so `components/caption-line-splitter.tsx` + `lib/caption-lines.ts` on the caption-styles guide pair (no new URL): two-line captions, 24/32/42 chars, optional timing + SRT copy, subtitling price, WhatsApp (static text so the via tag survives), link to the FTL Reels page.
- Reels FTL: answer-first leads with price (ES lead keeps the phrases pinned by one-owner-per-query and es-us-spanish-money-pages tests), turnaround FAQ, Homeowners proof on ES.
- page-lastmod updated with node + scripts/page-lastmod.mjs. `pnpm text-parity` baseline is stale against main (hundreds of unrelated diffs); not refreshed here. prospect-auditor-verifier test fetches a live third-party site and fails behind the cloud proxy.
## 2026-12-14 — Case pages by niche, hidden (branch feat/niche-case-pages, PR #1030)

- New pairs, **noindex, not in the sitemap, not linked** until Esteban confirms: `/case-studies/industry/{real-estate,restaurants,auto-dealers-and-repair-shops,fitness-coaches,weddings}` and `/es/casos-de-estudio/sector/{bienes-raices,restaurantes,concesionarios-y-talleres,entrenadores-fitness,bodas}`.
- Data `lib/niche-cases.ts`, renderer `components/niche-case-page.tsx` (ServiceFaqs, FAQPage + CollectionPage + BreadcrumbList JSON-LD). Examples are read from published case studies / portfolio messages; prices from lib/pricing.ts, labelled as today's starting prices, never what a client paid.
- Each example carries `result`, `pricePaid`, `namePermission` = "pending"; the page shows dashed "Pendiente: Esteban confirma" boxes. `isNichePublishable` needs `confirmed` + nothing pending.
- To publish a niche: fill the three fields, flip `confirmed`, add both paths to the sitemap + freeze, add `<NicheCaseLink niche=... />` to the two service pages in `service` (kept out of this PR so live pages' dates do not move), `pnpm lastmod:update`.
- GOTCHA: a line like `id: "real-estate",` in any lib file is read by scripts/page-lastmod.mjs as a content block for every page whose slug is `real-estate` (/real-estate, /pricing/real-estate). The niche id is `realtors` for that reason.
- Guard: `app/__tests__/niche-cases.test.ts`. No restoration, mortgage or event (non-wedding) niche: the site has no published client work for them yet.

## 2026-12-14 — Seasonal touches round 2 (branch feat/seasonal-touches-2, draft PR, not merged)

- Gonzalo's ask: seasonal versions of the phone shortcut-bar icons, more small details/animations on the home and most-visited pages, all date-driven.
- `--em-season-mark` per season in `app/seasons.css`; shortcut bar (`.em-appnav .rail-bottomnav__icon::after`) gets a corner mark (Christmas: hat on Home, bow on Packages, ornament on Search, star on Work, snowflake on Talk); eyebrows (`.em-eyebrow`, `.rail-eyebrow`, `.rail__eyebrow`, new hook `.em-season-eyebrow` on the geo-service hero eyebrow and two guide eyebrows) get an inline mark; the header band is repeated along the top of the footer (`.em-season-band--footer`). Marks sway / breathe only under `prefers-reduced-motion: no-preference`.

## 2026-12-14 — Seasonal touches, whole year (branch feat/seasonal-touches, draft PR, not merged)

- Owner ask (Gonzalo): small holiday details like Amazon's, all year. Calendar + resolver in `lib/seasons.ts` (10 seasons, first match wins); inline boot `SEASON_BOOT_SCRIPT` in `components/site-chrome.tsx` sets `<html data-season>` from today's date in America/New_York before the header paints. Styles in `app/seasons.css` (imported by both root layouts): a band hanging under the header (`.em-season-band`, absolute, top:100%, takes no space) + a mark on the "e" chip (`.em-season-badge::after`) + chip colour and header border (Christmas keeps the brand-red chip, gold border: the no-green brand test). Inline SVG data URIs only, no images or libraries; Christmas lights twinkle only under `prefers-reduced-motion: no-preference`; hidden in forced-colors and print.
- Christmas also adds a light snowfall over the home hero footage (`.em-season-snow` in components/hero-video.tsx, z 1: over footage, under HUD and credit; two transform-only tiled layers; only under `prefers-reduced-motion: no-preference`). Added on Gonzalo's ask "Pon una ligera nieve en el Hero".
- No copy, price, schema or layout change; no lastmod. Preview any season: `?season=<id>` (kept per tab), `?season=off`, `?season=auto`.
- Guard: `lib/__tests__/seasons.test.ts` (dates incl. Easter/nth-Sunday rules, Miami timezone, preview param, every selector scoped to `html[data-season`, chip contrast >= 4.5 with white).
- Obsidian notes not updated from the cloud session (no access).

## 2026-12-14 — Art direction pass 4 fixes (branch feat/art-round-4, worktree ../esteban-media-art4)

- Home + /es "How it works" fold (hero caption, not the video): circled 01/02/03 removed (`em-cine-caption__step-number` gone from TSX + CSS; test pinned to its absence).
- Instant page phone frame: "Reel listo para publicar" is now a plain caption (no check badge, no card), not a fake notification.
- Pricing: real-estate plans use frames from listing reels Esteban edited (reel-02/04/05, cover crop via `objectPosition` in lib/real-estate-plan-visuals.ts, label "A frame from a listing reel Esteban edited"); a la carte "Product or real estate photography" uses reel-03. AI cards keep labelled renders. `IllustratedScene` takes `photoPosition` (cover, no drawn flight path).
- Reels FTL "In short": `answerFold: true` keeps 2 sentences visible, rest in native <details> "Read more" (`splitAnswerLead` in service-depth.tsx).
- /es review band: each English quote gets lang="en" + "Reseña original en inglés" (no translation).
- Length at 390x844 (local prod build): home 10,009 px = 11.86 screens, /es 10,093 = 11.96, pricing 10,005 = 11.85. Levers: home case-study cards in <details>, pricing rates note + "Every plan includes" in <details>, review roll 34vh->28vh, contact py-16->py-12 on phone, em-fold margin 28->12, personal-craft image 4/3->16/10 on phone, small gaps.

## 2026-12-14 — Art direction pass 3 fixes (branch feat/art-round-3, worktree ../esteban-media-art3)

- Home chooser: "SEO, GEO and landing pages" now shows The Great Reviewer site UI (`/portfolio/great-reviewer-current-ui.png`), "Websites and ecommerce" shows the Front Line Auto site (`/portfolio/front-line-auto.jpg`); 8 cards, 8 distinct images (DOM probe).
- Home + /es length: camera bench moved into the KeepReading fold; AI-edited photo list and the closing hub links folded into native `<details>` (text still in served HTML). 390 px: home 10,624 px = 12.59 screens, /es 10,757 = 12.75 (was 13.8).
- "01/02/03" step counters removed from PersonalCraftExperience (live has them, build does not: `|01|` text check).
- Reels FTL lead proof: ML Colombia (soft, edge-variance 154) -> Homeowners (sharp, 381), copy from messages/en.json (300 Bees supplied footage).
- Short landscape (`orientation: landscape and max-height: 500px`): hero h1 35px, actions ordered before the lead via flex `order` (DOM order unchanged). Pricing/precios get a landscape-only "See the packages" jump link (no data-cta). First screen at 844x390 now holds a button on pricing, instant and reels.
- Sentence case: ES hub labels, camera bench eyebrows, about-teaser labels, published-project/service-depth eyebrows, "Copy this".
- Accents on tokens: Parties price -> cream; home contact WhatsApp -> accent-ink + white; instant toast/included checks -> accent-ink.
- Not touched: hero video, REC viewfinder, Canon T5i card, second reviews block on reels.

## 2026-12-13 — AI content course waitlist pages (branch feat/curso-ia-10, PR #1016, not merged)

- New pair: `/es/curso-de-contenido-con-ia` + `/ai-content-course` (hreflang). The owner asked for it in a voice note: a ~$10 course on making AI content for your own brand. **The course does not exist yet**, so the pages only take notify-me requests (WhatsApp prefill + email); no checkout, Course schema without offers.
- Price: `COURSE_AI_CONTENT = { price: 10, status: "waitlist" }` + `courseLaunchPriceText()` in `lib/pricing.ts`. Copy and the demand note are in `lib/ai-content-course.ts`; renderer `components/ai-content-course-page.tsx` (+ `CourseTeaser` on the EN/ES AI commercial pages); loop `components/course-loop-video.tsx`; styles `app/ai-content-course.css` (Hallmark stamp, `.emc-*`).
- GOTCHA: rail-kit `--rail-muted` defaults to white-on-dark; on cream the RailBenefits body text was invisible. Overridden inside `.emc-benefits`. The site's motion layer adds `rail-reveal` to sections, so full-page screenshots need a scroll pass first.
- Sitemap 599 -> 601, freeze sha 3ab5a210..., demand entry (follow-up 2027-01-13). Guard: `app/__tests__/ai-content-course.test.ts`.
- When the course goes on sale: flip `status`, add the real checkout, revisit schema (Offer) and the "Todavía no está disponible" copy. If it is dropped: noindex/301 both URLs.

## 2026-12-08 — Portuguese page removed; yacht party/charter split kept (branch fix/remove-pt-page)

- Removed `/pt/guias/editor-de-video-freelance-vs-agencia-de-pos-producao`, `app/(portuguese)/layout.tsx`, its copy/renderer/test, the pt-BR hreflang alternates, the sitemap entry, the freeze approval (sitemap 597 -> 596) and the 2027-01-07 GSC follow-up. Reason: nobody at Esteban Moreno Media reads Portuguese, so the team cannot review it or answer Portuguese leads; the daily "Production SEO verify" also failed on `lang=pt-BR; expected en-US`. The site is English + Spanish only again.
- Kept from #981: `/services/yacht-party-videographer-miami` stays party-only and links to the charter page; losing-query-answers test updates unchanged. Re-read GSC for "miami yacht videography" after 2027-01-07.
- Also fixed so "Production SEO verify" passes locally against the build: `/real-estate` and `/es/bienes-raices` now declare `en-US` / `es-US` / `x-default` (they declared bare `en` / `es`); the Central Florida guide pair (`/guides/central-florida-footage-editing`, `/es/guias/edicion-remota-central-florida`) now carries reciprocal sitemap alternates and a BreadcrumbList. `/pt/...` 301s to the Spanish guide (next.config.ts legacyRedirects). Earlier daily failures on 12-04..12-06 were fetch timeouts (runner/network), thresholds untouched.

## 2026-12-07 — Platform reach hub: Spanish twins (branch feat/platform-hub-es, stacked on feat/platform-changes-playbooks / PR #969)

- New, Spanish: `/es/guias/cambios-de-plataformas-confirmados-vs-reportados`, `/es/guias/alcance-reels-instagram-lo-que-dice-instagram`, `/es/guias/alcance-tiktok-lo-que-dice-tiktok`, `/es/guias/alcance-youtube-shorts-lo-que-dice-youtube`. Copy in `lib/platform-hub-es.ts` (faithful translations of `lib/platform-hub.ts`: same status labels confirmado / reportado, same official links, same dates, no new facts), routes under `app/(spanish)/es/guias/<slug>/`, rendered by the existing `GuideDetailPage`.
- Reciprocal hreflang (en-US, es-US, x-default = English) through `PLATFORM_GUIDE_ES_SLUGS` + `platformGuideAlternates` (page metadata) and `platformHubHreflang` in `lib/spanish-site.ts` (sitemap alternates). `Guide.companionPath` drives the "Leer en español" / "Read in English" link both ways. The Spanish LinkedIn video section was added to `/es/guias/estrategia-de-embudo-de-video-marketing-b2b` (translation of the English section) and a Spanish answer to the `/es/guias` hub.
- Evidence for the intent gap: Spanish growth queries are owned by vendor blogs; AI engines did not name the site for the Spanish creator prompts (6 of 6 lost on Perplexity 2026-12-07). No GSC rows claimed.
- Sitemap 592 -> 596, freeze count/sha + approvedAdditions entry, GSC watch set +4. Follow-up 2027-01-07. Guard: `app/__tests__/platform-hub-es.test.ts` (mirrors the English structure, same URLs, no new numbers, reciprocal hreflang).


## 2026-12-07 — Money-page SERP rewrite + review link (branch feat/money-page-serp-rewrite, local)

- Titles/descriptions rewritten for EN+ES Fort Lauderdale Reels, EN+ES Miami Reels, EN Miami short-form, ES Miami short-form (description unchanged there, pinned by its CTR test). No new URL, sitemap/freeze untouched. ES FTL title stays the exact query: adding the price makes title+brand 70 chars (cap 60 in lib/__tests__/site.test.ts); price is in the description.
- Diagnosis: ES FTL page is technically sound (reciprocal hreflang, exact-query title/H1, 21 inbound link files); pos 75 predates the 2026-11-24 retitle. Re-check GSC after 2027-01-07.
- `ReviewRequestLink` (Google write-review text link, outbound_click) on /about only via `askForReview`; off by default.

## 2026-12-07 — Spanish page for LatAm brands entering the US (branch feat/latam-brand-us-entry-es)

- New: `/es/video-para-marcas-colombianas-que-entran-a-estados-unidos` (Spanish only, no English twin; component `components/latam-us-entry-page.tsx`, copy `lib/latam-us-entry-content.ts`). Buyer prompt: ChatGPT answered "Somos una marca de Colombia que entra al mercado de Estados Unidos..." without naming us. No GSC signal claimed.
- Every claim is reused from published pages: prices from `lib/pricing.ts`, the only proof is the owner-approved FITCE booking in `lib/verified-bookings.ts`, drone is partner-flown. Guard: `app/__tests__/latam-us-entry.test.ts`.
- Sitemap 587 -> 588, freeze count/sha + approvedAdditions, GSC watch set. Follow-up 2027-01-07. Inbound links: ES trade-show page, ES remote editing Colombia page, /es/areas.

## 2026-12-04 — Remote editor content-depth refinement (growth starvation, local-only)

- Existing route `/es/contratar-editor-de-video-remoto` now leads with the concrete outcome: material the visitor already recorded becomes publishable Reels, Shorts, YouTube videos, ads, or site clips. The compact branded search title is `Editor Remoto: Videos Listos`; the visible H1 retains the fuller outcome without exceeding the title-length guard.
- Added one server-rendered decision section, `¿Edición remota o grabación nueva?`, so the reader can choose between using supplied footage and arranging a separately scoped shoot. It links to the existing delivery and editor-vs-videographer guides. The FAQ now asks for the practical quote handoff instead of making an unsupported “best editor” claim. Existing structured data renders it as `FAQPage`.
- Evidence: `pnpm lastmod:update` updated only `/es/contratar-editor-de-video-remoto` to 2026-12-04; `npm run typecheck --silent`, `npm test`, `pnpm rail-adoption:check`, and `pnpm build` passed. A production-build server raw-HTML read returned the title, H1, opening answer, decision heading, FAQ, both guide links, and `FAQPage`. Local candidate only: not committed, pushed, merged, deployed, or outcome-measured.
- Next: `cto-qa-lead` independently reviews this exact diff. After an authorized release, verify the canonical production raw HTML and compare the same GSC page/query row after an adequate observation window; clicks and inquiries are unmeasured.
## 2026-12-03 — Monthly video partner pair (branch feat/b2b-agreements-page)

- New: `/services/monthly-video-partner-south-florida` + `/es/socio-de-video-mensual-sur-de-florida` (component `components/monthly-video-partner-page.tsx`, copy `lib/monthly-video-partner-content.ts`, answer-first block in `lib/buyer-question-answers.ts` id `monthly-video-partner`). Audience: company-level buyer signing a recurring agreement. No company price and no contract terms are published: "set in a written quote".
- Every number is read from `lib/pricing.ts` / `lib/verified-bookings.ts`; guarded by `app/__tests__/monthly-video-partner.test.ts`.
- Sitemap 533 -> 535, freeze count/sha + approvedAdditions, GSC watch set. Follow-up 2027-01-04: check the two neighbour pages (repurposing retainer, white-label) did not lose impressions.
- Inbound links: /services fast-path card and /es/servicios line only. More sibling links can follow in a second PR (review packet cap).

## 2026-11-30 — Drone videography inbound links + wording cleanup (branch feat/drone-ftl-links)

- Follows PR #890 (merged 7fc223b3; both URLs live 200, analytics gate PASS, IndexNow 200). Links to the pair from: EN/ES drone editing pages, /services fast path, /es/servicios, real-estate hub EN+ES plans note, yacht hospitality FTL, corporate event FTL.
- `lib/llms-base.txt` drone line (line 136, separate hunk from PR #888) now states the partner-pilot fact; `lib/__tests__/llms-txt.test.ts` updated.
- Owner rule applied to older copy: DRONE_NEAR_ME, the EN drone editing hero and the Banacol case study (EN+ES) no longer say Esteban flew/shot/captured the aerials; Banacol now says he delivered the aerial footage and that South Florida flights are flown by the partner pilot. `overnight-round-5` role phrase moved from "aerial capture only" to "aerial footage only". Guard: `app/__tests__/drone-ftl-links.test.ts` (with a negative control).
- text-parity baseline refreshed for 3 changed ES routes only (761 vs 772 on main).

## 2026-11-30 — Drone videography Fort Lauderdale pair (branch feat/drone-videography-ftl)

- New: `/services/drone-videography-fort-lauderdale` + `/es/videografia-con-dron-fort-lauderdale` (component `components/drone-videography-page.tsx`, copy `lib/drone-videography-content.ts`). Demand: 2026-11-29 search-term map; owner confirmed drone as a partner service 2026-11-30. GSC 2026-08-31..11-28 query contains "dron": 0 rows.
- Owner wording rule guarded by `app/__tests__/drone-videography-ftl.test.ts`: "flown by an FAA Part 107 licensed pilot partner" / "volado por un piloto aliado con licencia FAA Part 107"; Esteban never flies, is licensed or owns the drone; partner unnamed; LAANC and insurance are the partner's. Shoot quoted per project; only lib/pricing.ts add-ons cited.
- Sitemap 529 -> 531, freeze count/sha + approvedAdditions, GSC watch set. Follow-up 2026-12-30.
- Inbound links, llms-base line and drone-wording cleanup on older pages ship in a follow-up PR (review packet cap).

## 2026-11-29 — Priority-growth owned-site CTR candidate (local-only)

- Work ID: `priority-growth:2026-11-29:esteban`; immutable brief SHA-256 `b7e70625ff061a181cad006fd13a43f46829557db8b00f2eeaf8d8b71f33db8d`.
- Evidence: GSC window ending 2026-11-25 recorded 0 clicks from 7 impressions for `editor de videos cortos miami` on `/es/editor-de-video-corto-para-redes-miami`, despite position 1. The existing result title did not expose the published starting price.
- Change: the existing Spanish short-video owner page now emits `Editor de Videos Cortos Miami | $100`; its description retains the editor role and Miami-Dade, and states Reels, TikTok, Shorts, supplied clips, Spanish attention, readable captions, and the published `desde $100 por video` price from `SHORT_FORM`. No new page, schema claim, or price source was added. `app/__tests__/page-metadata.test.ts` locks the served title, description length, and canonical route.
- Date ledger: `pnpm lastmod:update` refreshed only `/es/editor-de-video-corto-para-redes-miami` to 2026-11-29.
- Checks before commit: `npm test` 237 files / 4,115 tests PASS; `pnpm typecheck` PASS; `pnpm lint` PASS; `pnpm rail-adoption:check` PASS; `pnpm build` PASS; `git diff --check` PASS. Initial title exceeded the effective 60-character search-title budget (full suite caught it); replaced with the 59-character branded title rather than weakening the guard.
- Next: create exactly one candidate commit, run `priority-growth-project-verify.sh --site esteban --repo . --baseline 37a851dd8d47f481f8d838122e70959dec92a2c0 --require-commit`, then hand the commit to the adapter for independent review/release. Candidate only: not pushed, merged, deployed, or measured.

## 2026-11-26 — Prune follow-up: one survivor per zero-signal cluster (branch seo/prune-followup)

- 24 more indexed zero-signal pages 301 (statusCode 301) to a cluster survivor; sitemap 551 -> 527 (533 after #851 added 6 case-study URLs); freeze count/sha, lastmod ledger, GSC watch set (-24), llms-base and text-parity baseline (203 routes) follow. Fresh evidence: GSC 90d 2026-08-28..11-26 (0 impressions on every source), GA4 0 sessions / 0 lead events, URL Inspection: every source Submitted and indexed.
- Survivors: ES medical -> /es/marketing-de-video-para-consultorios-medicos-miami (cosmetic dentistry -> /es/marketing-de-video-para-dentistas-miami, kept because the Healthy Smile case study links it); ES law -> /es/marketing-de-video-para-abogados-miami; hotels -> /services/hotel-hospitality-video-production-miami + /es/produccion-de-video-para-hoteles-miami (an hreflang pair); ES restaurants/bars -> /es/edicion-de-video-promocional-para-restaurantes-miami; automotive -> /services/automotive-video-marketing-miami + /es/marketing-de-video-automotriz-miami (an hreflang pair). Each survivor got a page-specific answer-first with prices from lib/pricing.ts, a proof link and an updated date.
- Re-judged holds: 3 merged (ES TikTok ads, ES yacht parties, ES unboxing); the rest stay held (event/boat-show pages link them, target not indexed, or a hub card would self-link). Full list: config/cohort-consolidation.json#prune20261126Followup.held.
- Two survivors are not indexed yet (ES restaurant promo, EN automotive: discovered-not-indexed). 2027-01-07: reverse a cluster whose survivor is still not indexed or lost impressions.
- Test: app/__tests__/prune-followup-2026-11-26.test.ts (negative controls: one merge row removed -> 3 red; survivor price changed -> red).

## 2026-11-26 — Case-study batch (branch feat/case-studies-batch)

- New bilingual case studies built on self-hosted Reels: `/case-studies/real-estate-reels-davie` (reel-08/09/10, owner-cleared 2026-11-25, role = edit only, agents unnamed) and `/case-studies/ai-edit-prep-reel` (own-brand CapCut/AI Reel, 1,202 IG views read live in Metricool 2026-11-26, labelled as made with AI tools). Content in `lib/case-studies-reels.ts`; `CaseStudy.videos` renders native `<video>` (media_play via `data-media-id`) + one VideoObject each with `creator` Esteban Moreno Media.
- Banacol rewritten to what Esteban said in his 2026-07-21 voice notes (docs/respuestas-audio-...): aerial shots, 3 days Urabá, flights from a boat, export to the US. Dropped unsourced 4K / hand-catch / GPS / ND / "millions of boxes" / Port Everglades. Part 107 boundary in a section (not the answer; overnight-round-5 test). Service link -> drone video editing.
- Removed "Port Everglades in Fort Lauderdale" from the venue proof line on two money pages: it was never a venue, the test passed only because old Banacol prose mentioned the port.
- Every case-study contact CTA now carries `?source=case-study` (registered in LEAD_SOURCES + both contact querySources). Price line beside the CTA comes from lib/pricing.ts (`lib/case-study-pricing.ts`); case copy itself stays currency-free.
- Linked from /portfolio + /es/portafolio (`CaseStudyRail`, LATEST_CASE_STUDY_IDS), the case hub (automatic), the real-estate Reels EN/ES pages, the Reels FTL EN/ES pages and the ES drone page. Sitemap 551 -> 555 (one 4-URL allowance; no portfolio item pages added on purpose). Parity baseline refreshed for 5 changed ES routes only.
- Test: `app/__tests__/case-studies-batch-2026-11-26.test.ts` (negative controls: removing ?source, the portfolio rail, or the lead source turns it red).
- Owner order (same day): `/case-studies/dupont-ai-commercial` EN+ES. 18-s AI commercial master from Esteban's Drive "AI Portfolio" (same scenes as his IG repost DftF1MONgBd, poster frame matches the IG cover); DuPont jet-ski reel IG Df5zAMrMH9T (file "Dupont Real Estate.mp4", cover = last frame) cited, not embedded: 3,157 views / 2,071 reach / 25 shares, Metricool read 2026-11-26; DuPont "POV" reel (1,886) NOT attributed (no source file). Rail on the AI commercial pages (EN directly under the answer block). Sitemap 555 -> 557 as a separate owner-ordered entry.
- Gotcha: one `pnpm build` prerendered `/case-studies/dupont-ai-commercial` as status 404 while data resolved fine; a clean rebuild fixed it. After merge, curl every new URL for 200, do not trust a single build.

## 2026-11-26 — Official event dates + near-me answers (branch geo/events-nearme)

- `lib/events.ts`: Art Basel Miami Beach 2026-12-04..06 and Miami International Boat Show 2027-02-10..14 now `organizerConfirmed` with `sourceUrl` (read on artbasel.com/miami-beach and miamiboatshow.com on 2026-11-26; evidence in vault `esteban-events-nearme-checks-2026-11-26`). Pages say "Official dates", not "listed dates".
- `eventBookingAnswer()` (lib/event-content.ts): answer-first booking sentence from events.ts + pricing.ts; returns null for guide-listed or ended editions. Event pages show it in the hero instead of the pricing box (Art Basel EN visible words 748 < 750 guard — tight). `components/event-booking-answer.tsx` renders it as a question-H2 section on the Art Basel and boat-show service pages (EN + ES via `EVENT_BOOKING_BY_SLUG` in spanish-niche-page.tsx); those 4 pages also got the #837 "Need someone this week?" block.
- Near-me (no new routes): `lib/near-me-answers.ts` + `components/near-me-answer.tsx` on drone (`droneSessionFrom` $300, proof Banacol case study), Fort Lauderdale video production (via `GeoServicePageContent.nearMe`, proof Healthy Smile) and dance studio (recital, proof Diana & Jack labelled as a wedding). Drone page proof card no longer cites Homeowners (an edit of agency footage) as drone work.
- Text-parity baseline refreshed for the 2 changed Spanish routes only (733 -> 725 problems; rest of the baseline is stale on main).
- Next: after merge, `node ~/.claude/durable/analytics-gate.mjs` on the 12 changed URLs (GA is hostname-gated, so localhost/preview cannot pass) and IndexNow.
## 2026-11-26 — Zero-signal page prune (branch seo/prune-zero-impression)

- 52 indexed pages with 0 Google impressions, 0 GA4 sessions and 0 lead events in 2026-08-27..2026-11-25 now 301 (statusCode 301) to a same-language, same-intent page that earns signal. Sitemap 601 -> 549; freeze count/sha updated; GSC watch set and lastmod ledger follow.
- Mechanism: `config/cohort-consolidation.json#merges` (was empty) + `prune20261126` block; `lib/consolidation.ts` adds `resolveMergedPath`; the language switcher, sibling rings and niche-answer list now skip merged pages; hreflang pairs with a merged half dissolve (existing filter).
- Held: never-crawled / discovered / crawled-not-indexed (81), guides, core offers, tools, pages younger than 35 days, anything linked from a page edited today by #831/#836/#837/#821/#830/#779. Full table: vault `esteban-page-prune-2026-11-26`.
- Test: `app/__tests__/zero-signal-prune-2026-11-26.test.ts` (negative control verified: dropping one merge or the redirect wiring turns it red).
- text-parity still red as on main (783 vs 762 on main); the additions are lost links to merged pages and the merged pages themselves.

## 2026-11-26 — Commercial-intent package (branch geo/commercial-intent-package)

- Strategy: vault `esteban-commercial-intent-lateral-strategy-2026-11-26` (approved by Gonzalo 2026-11-26).
- Money wall: Reels price index guide (EN+ES) opens with "How much does a video editor charge per video?" from lib/pricing.ts plus a "when not to pay for an editor yet" sentence; removed the invented "24-hour turnaround" FAQ claim (now the 7-day floor).
- New ES-only page `/es/cuanto-cobra-un-videografo-en-miami` (SpanishNichePage entry; no EN twin, so no hreflang pair). Filming is FILMING_HOURLY ($125/h, 4h minimum), not the $80 the brief quoted.
- Hire wording on `/services/hire-remote-video-editor` and `/es/contratar-editor-de-video-remoto`; PR #831 lead and answer block untouched.
- Quinceañera: owners `/services/quinceanera-video-miami` + `/es/video-para-quinceaneras-miami`; the videographer pair 301s to them (next.config.ts, statusCode 301). Sitemap 602 -> 601.
- `components/need-someone-this-week.tsx` on events hub, all event pages and 7 event service pages (EN+ES).
- Tracking: contact_click carries `lead_type` (whatsapp/phone/email/form/instagram/booking) and `landing_page` (first page of the session, path only); `lead` carries `landing_page`. GA4 custom dimension `landing_page` registered (customDimensions/16423960564).
- Text-parity baseline refreshed for the 9 Spanish routes changed here only. The rest of the baseline is stale on main since 2026-10-29 (~690 drifted routes, e.g. 21ee59f0); a full refresh trips the services-config ladder guard ($150/$225/$300 aggregate), so it was not done here.

## 2026-11-25 — Priority-growth owned_site_ctr: HVAC & Contractor Video Production Florida (priority-growth:2026-11-25:esteban)

- Priority-growth action brief: recommended action `owned_site_ctr` for round 2026-11-25 (work id: `priority-growth:2026-11-25:esteban`).
- Source scope: `app/(english)/services/contractor-video-marketing-florida/page.tsx`, `app/__tests__/contractor-hvac-ctr-optimization.test.ts`, `config/page-lastmod.json`, `backlog.md`, and `.ai/handoff.md`.
- Identified top query opportunity: "hvac video production fl" reaching `/services/contractor-video-marketing-florida` (position 50.8, 8 impressions, 0 clicks).
- Improved SERP CTR & on-page conversion:
  - Aligned page title to "HVAC & Contractor Video Production Florida | Esteban Moreno Media" and meta description to explicitly highlight HVAC alongside roofing and solar companies.
  - Added specialized ServiceAnswerFirst override detailing jobsite video production for Florida HVAC, compressor changeouts, duct installations, and emergency storm repairs.
  - Added `ClientReviews` component with compact Google review proof (5.0 rating, verified reviews) to build conversion trust for commercial & residential contractors.
- Verification: `pnpm lastmod:update`, `pnpm lint`, `pnpm typecheck`, `pnpm rail-adoption:check`, `pnpm build`, full vitest suite (222 files, 3,972 tests passing), and `priority-growth-project-verify.sh`.

## 2026-11-24 — Warmer lead receipt in Esteban's voice (branch claude/kind-euler-lkz6ep)

- Operator order after PR #804 went live (production deployment READY for `a5dcfdca`): replace the stiff receipt with a warmer one. `lib/lead-email.ts` now greets the lead by first name, speaks in first person (EN "I", ES "tú" voice), invites a reply with goal/date/location/references, and signs as Esteban Moreno with the canonical email and phone.
- Guardrail kept: the receipt still confirms no price, scope or availability ("I'll confirm ... in writing once I've seen the details") and promises no response time.
- The first name is used only when the whole name field is letters, spaces, hyphens, apostrophes or periods (max 60 chars); anything else falls back to a neutral greeting so free text is not relayed from `info@`.
- Not verified: a real receipt in a lead's inbox, and Esteban has not reviewed the Spanish wording.

## 2026-11-23 — Website leads get an automatic receipt from info@ (branch claude/kind-euler-lkz6ep)

- Owner order: every web lead is answered automatically from `info@estebanmorenomedia.com`. Cause of the gap: `lib/lead-email.ts` only sent the receipt when `LEAD_AUTOREPLY_ENABLED=1`; the production value could not be read from this session (Vercel env list returned 403).
- Change: the receipt is now on by default once Esteban's alert is accepted. It always sends From `Esteban Moreno Media <info@estebanmorenomedia.com>` with Reply-To `info@estebanmorenomedia.com`, regardless of `RESEND_FROM_EMAIL`, and carries a signature with the canonical email and phone. `LEAD_AUTOREPLY_ENABLED=0` is the off switch. Test rows (`x-esteban-test: 1`) still send nothing. `/api/lead` logs `Lead acknowledgement failed` (no contact data) when the receipt is rejected.
- Receipt wording is unchanged: confirms receipt only, asks for goal/date/location/references, confirms no price, scope or availability.
- Checks: `lib/__tests__/lead-email.test.ts` and `app/__tests__/lead-route.test.ts` updated; rail-kit, rail-adoption, lint, typecheck, full test suite, build and the Spanish hub indexability check passed. `pnpm text-parity` failed on page-copy drift against its baseline; this diff touches no page.
- Not verified: a real receipt landing in a lead's inbox. Resend must accept `info@estebanmorenomedia.com` as a sender for external recipients; after deploy, submit one real lead and check the inbox, or the Vercel log for `Lead acknowledgement failed`.

## 2026-11-23 — Caption-guide local proof and source attribution release candidate

- Scope: `components/caption-guide-next-step.tsx`, `components/guide-pages.tsx`, both existing contact routes, focused tests, and `config/page-lastmod.json`; it combines the 2026-11-23 verified Google Business Profile proof with the source-preserving inquiry repair.
- Evidence: the priority-growth brief identified `/guides/best-caption-styles-for-instagram-reels` for the query "how to style captions for better readability on instagram reels" (pos 6.3–7.3, 14 impressions, 0 clicks across its recorded window). The guide now keeps a server-rendered link to Esteban's verified public Google review source under `data-cta="caption_guide_local_proof_gbp"` in both languages.
- Repair: the caption guide's done-for-you card and fixed mobile action now open `/contact?source=caption-guide#video-brief` (Spanish equivalent on `/es/contacto`). Both contact pages keep their server-rendered native `<details id="video-brief">`; a tiny client component opens it only for that exact source and fragment. The card retains its direct WhatsApp link as a visibly secondary fallback. No field contents were added to analytics and no customer action occurred.
- State: release candidate; gates and independent review are rerun after rebase. After deployment, verify canonical production raw HTML and rendered contact disclosure, then `cto-growth-lead` owns the T+7 source-tagged qualified-inquiry read. Lead outcomes remain unmeasured.

## 2026-11-22 — Local GBP conversion proof on Spanish Fort Lauderdale Reels Editor page (priority-growth:2026-11-22:esteban)

- Priority-growth action brief: recommended action `local_gbp_conversion` for round 2026-11-22 (work id: `priority-growth:2026-11-22:esteban`).
- Source scope: `app/(spanish)/es/editor-de-reels-fort-lauderdale/page.tsx`, `app/__tests__/spanish-reels-editor-conversion-proof.test.ts`, and `config/page-lastmod.json`; addresses `local_gbp_conversion` recommendation for top opportunity query "editor de reels fort lauderdale" (pos 4.3, 8 impressions, 0 clicks).
- Renders verified Google reviews (`ClientReviews` 5.0 rating, verified Google review count, verbatim client quotes, and Google Business Profile link) directly on `/es/editor-de-reels-fort-lauderdale`, bridging local Spanish searchers to live Google reviews and local conversion proof matching `/services/reels-editor-fort-lauderdale`.
- Regression test `app/__tests__/spanish-reels-editor-conversion-proof.test.ts` asserts `ClientReviews` is imported and rendered on `/es/editor-de-reels-fort-lauderdale`.
- Local verification: `pnpm lastmod:update`, `npm test`, and `priority-growth-project-verify.sh`. Next owner: `cto-qa-lead` reviews candidate commit.

## 2026-11-21 — Event handoff and bilingual exhibitor brief candidate

- Branch/PR: `feat/esteban-daily-ship`, [PR #799](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/799); candidate commit `fc5357b6` before this handoff note.
- Scope: shared factual original-footage decision section on `/events`, `/es/eventos`, and all event detail routes; English/Spanish exhibitor message template on `/contact` and `/es/contacto`.
- Fact boundary: delivery method, access, and editing remain confirmed in a written quote. No client, organizer, turnaround, or event-endorsement claim was added.
- Checks: targeted 15/15; full `pnpm test` 218 files / 3,949 tests; typecheck; lint 0 errors / 26 existing warnings; rail adoption; analytics gate. Antigravity visual review APPROVE: `~/.claude/state/cto-decisions/20261122T000855Z-cto-web-lead-esteban-media-1795306136835616000-28061-ef2707c11e34632f.json`.
- Current release state: pushed candidate only. GitHub Vercel preview was pending immediately after `fc5357b6`; re-read checks, merge only when the PR is clean/green, then verify raw canonical HTML on `/events`, `/contact`, `/es/eventos`, and `/es/contacto`.
- Permission: the FITCE booking is internal attribution only. The prepared permission request lives in `client-esteban-media/wiki/esteban-fitce-proof-permission-request-2026-11-21.md`; do not publish a case study until written client approval specifies public facts/assets.

## 2026-11-20 — Content-depth refinement for Gains From Geebs Shorts (local only)

- Scope: `/portfolio/gains-from-geebs-shorts` and `/es/portafolio/gains-from-geebs-shorts`.
- Reframed the EN/ES H1 and metadata around the actual visitor intent: short-form fitness video editing for social. Added a project-specific, server-rendered context section and three native-details FAQ answers sourced only from the two named public uploads (31 seconds and 36 seconds). The page keeps its existing full case study, related short-form editing service, and social-content portfolio links.
- `pnpm lastmod:update` refreshed both page ledger hashes in `config/page-lastmod.json` on 2026-11-20.
- Local verification: `npm run typecheck --silent`; `npm test` (213 files, 3,932 tests); `npm run build`; raw production-build HTML at `http://localhost:3100/portfolio/gains-from-geebs-shorts` contained the revised answer, all three FAQ questions, `/services/short-form-video-editor-miami`, and `/case-studies/gains-from-geebs-shorts`. The browser-free HTTP check is local build evidence, not a production deployment or measured outcome.
- The first full suite saw one transient live-fixture mismatch in `prospect-auditor-verifier` (`Unknown` vs `Squarespace`). Isolated rerun passed; live `curl -I https://www.eatatpetesaplace.com/` returned `server: Squarespace`, and the final full suite passed.
- Local-only state: modified `components/portfolio-watch-page.tsx`, `lib/portfolio-watch.ts`, `messages/en.json`, `messages/es.json`, and `config/page-lastmod.json`. No commit, PR, deployment, production rendering, click impact, or inquiry impact is claimed. Next: `cto-qa-lead` reviews the exact diff; after an authorized release, verify canonical raw HTML and remeasure a like-for-like GSC window.

## 2026-11-20 — Priority-growth owned_site_ctr refinement for Gains From Geebs Shorts

- Work ID: `priority-growth:2026-11-20:esteban` (round `2026-11-20`).
- Scope: `/portfolio/gains-from-geebs-shorts` and `/es/portafolio/gains-from-geebs-shorts` in `messages/en.json` and `messages/es.json`.
- Targeted constraint: `organic_ctr_opportunity` from immutable brief `03d35d95bd34c8da80c93ed1e60c7ed96c0878c75d79af409ca888f94451d9de` (12 impressions, 0 clicks on query `gainsfromgeebs` at pos 10-10.5).
- Added dedicated `metaDescription` strings to both EN and ES portfolio items replacing generic un-targeted description fallback with concrete, search-quotable snippet specifying two short-form fitness videos published by Kris Oddo for Gains From Geebs, edited for vertical social reels and YouTube Shorts.
- Updated `config/page-lastmod.json` via `pnpm lastmod:update`.
- Verification: `npm test` passed (213 files, 3,932 tests), `priority-growth-project-verify.sh` passed cleanly with 0 regressions.

## 2026-11-19 — Talking-head, Christian YouTube video editing, and About entity enrichment (JOB=ai-unlock)

- Branch: `feat/ai-unlock-talking-head-20261119` off `origin/main`.
- Implemented talking-head video editing pages (`/services/talking-head-video-editing` and `/es/edicion-de-video-hablando-a-camara`): zero-jargon workflow for client-supplied recordings via Drive/Dropbox, audio remastering, subtitle styling, and vertical Shorts repurposing.
- Implemented Christian YouTube video editor pages (`/services/christian-youtube-video-editor`, `/es/editor-de-videos-cristianos-youtube`, and 301 redirect `/es/edicion-de-predicas-youtube` -> `/es/editor-de-videos-cristianos-youtube`) for pastors, ministries, and devotional creators recording at home.
- Enriched `/about` and `/es/sobre-esteban` body copy with factual entity lines linking to `/events`, talking-head remote editing, and AI commercial Reels while strictly preserving exact page title and 160-char meta description per `app/__tests__/about-brand-metadata.test.ts`.
- Sourced all pricing from `lib/pricing.ts` ($100 Starter, $85/wk 1 video, $160/wk 2 videos, $400 half-day / $700 full-day filming). Zero emojis. Dual-audience answer-first structure with native server-rendered `<details>`.
- Registered inventory expansion in `app/sitemap.ts` (588 -> 592), `config/indexable-inventory-freeze.json` (SHA-256 updated), `scripts/search-console-index-watch.mjs`, and `config/page-lastmod.json` via `pnpm lastmod:update`.
- Validation gates passed cleanly: `pnpm typecheck`, `pnpm lint` (0 errors), `npm test` (212 test files, 3,918 tests passing), and `analytics-gate.py`.

## 2026-11-19 — Spanish Miami Reels page content-depth refinement (growth starvation)

- Scope: `/es/editor-de-reels-miami` only, through the existing `SpanishNichePage` data entry in `lib/spanish-site.ts`.
- Changed the title to `Editor de Reels Miami: clips claros` (58 characters including the site suffix), and the H1/opening now answer the outcome and boundary first: supplied clips become clear, captioned short videos; remote editing is the default and Miami-Dade filming remains project-scoped.
- Added the server-rendered decision section `¿Qué debes enviar para empezar a editar Reels?` with an actionable intake checklist, a contextual link to `/es/editor-de-video-corto-para-redes-miami`, and one matching scope-and-quote FAQ. No prices, outcomes, credentials, testimonials, or availability claims were invented.
- `pnpm lastmod:update` changed `/es/editor-de-reels-miami` in `config/page-lastmod.json` to `2026-11-19` (hash `35c3949db3329cf8`).
- Verification: `npm run typecheck --silent`, `npm test`, `pnpm lint` (0 errors; 26 pre-existing warnings), `pnpm rail-adoption:check`, and `pnpm build` passed. Raw production-build artifact `.next/server/app/es/editor-de-reels-miami.html` contains the new opening, new section, new FAQ, contextual internal link, and title.
- Local-only state: modified `lib/spanish-site.ts` and `config/page-lastmod.json`; no commit, PR, deploy, or production measurement has occurred. `cto-qa-lead` should independently review the exact diff; after an authorized release, verify the canonical raw HTML and then let `cto-seo-lead` compare a later like-for-like GSC window. Click and inquiry impact are unmeasured.

## 2026-11-19 — Extend events hub with FITCE, Boca Raton, and Pompano Beach pages (JOB=events-extend)

- Branch: `feat/events-extend-20261119` off `origin/main`.
- Extended the `/events` and `/es/eventos` hub with 3 new bilingual event pairs (6 URLs):
  - `/events/fitce-fort-lauderdale-video` <-> `/es/eventos/video-para-fitce-fort-lauderdale` (FITCE at Broward County Convention Center)
  - `/events/boca-raton-events-video` <-> `/es/eventos/video-para-eventos-en-boca-raton` (Boca Raton business & cultural festivals)
  - `/events/pompano-beach-events-video` <-> `/es/eventos/video-para-eventos-en-pompano-beach` (Pompano Beach annual seaside & civic celebrations)
- Extended the events hub (`/events` and `/es/eventos`) with an explicit Broward County events section and coverage FAQs.
- Prices derived strictly from `lib/pricing.ts` via canonical `RAW_FILMING_RATES` ($400 half-day, $700 full-day raw filming) and `SHORT_FORM.perVideoFrom` ($100/video editing). Zero emojis. Dual-audience answer-first structure with server-rendered `<details>` for FAQs and honest proof disclaimers (Esteban has not filmed these events; on-location filming is a paid add-on).
- Inventory updated: sitemap 582 -> 588, `config/indexable-inventory-freeze.json` (hash updated, owner-ordered batch registered), `scripts/search-console-index-watch.mjs` (588 URLs), `config/page-lastmod.json` updated via `pnpm lastmod:update`.
- Gates passed: `pnpm lint` (0 errors), `pnpm typecheck` (passed), `npm test` (212 test files / 3,906 tests passed), `analytics-gate.py` passed. Next step: push branch and open pull request (do not merge).

## 2026-11-19 — Trimmed Event Attendee Interviews & AI Commercial Reels (feat/interview-ai-20261119)

- Replaced duplicate events calendar from PR #775 with trimmed bilingual pairs (4 URLs total):
  1. `/services/event-attendee-interview-videographer-miami` and `/es/videografo-para-entrevistas-a-asistentes-de-eventos-miami`
  2. `/services/ai-commercial-video-reels-miami` and `/es/reels-comerciales-con-ia-miami`
- Linked attendee-interview page to existing canonical `/events` and `/es/eventos` hub rather than creating redundant calendar routes.
- Kept strictly to owner-confirmed pricing in `lib/pricing.ts` ($400 half-day raw capture floor, corporate editing band, $100/video editing floor) with "price on request, quoted per reel" and line-item add-ons.
- Kept platform AI-disclosure and labeling compliance strictly factual and unsourced claims out.
- Dual-audience structure: one-sentence answer-first, concise 100-180 word question-headed sections, and native details FAQs.
- Updated indexable inventory freeze from 588 to 592 (4 URLs within demand allowance), updated search console index watch registry, and refreshed `config/page-lastmod.json`.
- Verification gates passed: `pnpm typecheck`, `pnpm lint`, `pnpm rail-adoption:check`, `npm test` (212 test files / 3908 tests passed), and `analytics-gate.py`.
- Branch: `feat/interview-ai-20261119`

## 2026-11-15 — Local GBP conversion proof on Miami Reels Editor page (priority-growth:2026-11-15:esteban)

- Priority-growth action brief: recommended action `local_gbp_conversion` for round 2026-11-15 (work id: `priority-growth:2026-11-15:esteban`).
- Source scope: `app/(english)/services/reels-editor-miami/page.tsx`, `app/__tests__/reels-editor-miami-conversion-proof.test.ts`, and `config/page-lastmod.json`.
- Renders verified Google reviews (`ClientReviews` 5.0 rating, 19 reviews, Google Business Profile link, and verbatim reviews) directly on `/services/reels-editor-miami`, providing local Miami searchers with direct social proof and Google profile conversion access matching `/services/reels-editor-fort-lauderdale`.
- Regression test `app/__tests__/reels-editor-miami-conversion-proof.test.ts` asserts `ClientReviews` is imported and rendered on `/services/reels-editor-miami`.
- Local verification: `pnpm lastmod:update`, `npm test` (212 test files, 3,894 tests passing), and `priority-growth-project-verify.sh`. Next owner: `cto-qa-lead` reviews candidate commit.

## 2026-11-14 — Local GBP conversion proof and short-form intent parity (priority-growth:2026-11-14:esteban)

- Priority-growth action brief: recommended action `local_gbp_conversion` for round 2026-11-14 (work id: `priority-growth:2026-11-14:esteban`).
- Source scope: `app/(english)/services/reels-editor-fort-lauderdale/page.tsx`, `app/(english)/services/short-form-video-editor-miami/page.tsx`, `app/__tests__/conversion-resources.test.ts`, and `config/page-lastmod.json`.
- Restores verified Google reviews (`ClientReviews` 5.0 rating, 19 reviews, Google Business Profile link) and food creator choice conversion paths on `/services/reels-editor-fort-lauderdale`.
- Restores reciprocal intent linkage between `/services/short-form-video-editor-miami` and `/services/reels-editor-miami`, removes hard-typed pricing figures in favor of canonical `lib/pricing.ts` imports, and keeps conversion review proof test expectations aligned with `<ClientReviews locale="en" compact />`.
- Local verification: `pnpm lastmod:update`, `npm test` (211 test files, 3,893 tests passing), and `priority-growth-project-verify.sh`.

## 2026-11-11 — Remote editor + Gemini entity rebuild (re-author of PRs #705 and #708, both dirty / needs-reauthor)

- Rebuilds the missing scope of #705 (remote video editor exact-query FAQPage schema EN and ES) and #708 (entity knowsAbout + Gemini category signals) on current main, as one combined PR: both PRs touch the same remote FAQ lines, so splitting them would conflict.
- EN `/services/hire-remote-video-editor` and ES `/es/contratar-editor-de-video-remoto` gain the exact-query first FAQ ("Who is the best remote video editor for small businesses?" / "¿Cuál es el mejor editor de video remoto para creadores?"), priced from the Arranque variable ($100 per video), with 24 to 48-hour short-form turnaround. Regression test `app/__tests__/remote-video-editor-faq.test.ts` locks both.
- `lib/entity-schema.ts`: person `knowsAbout` gains TikTok, Reels, Shorts, bilingual subtitling, remote, real estate, and content day categories; `localBusinessEntityJsonLd` gains a matching `knowsAbout` array. `lib/llms-base.txt` gains the TikTok ad/organic editor and content day batch videography core questions.
- Already landed, not rebuilt: bilingual subtitling exact-query FAQs EN and ES plus `bilingual-subtitling-faq.test.ts` (PR #701 scope), and the three #755 hubs (merged tonight, verified live).
- Correction to the #705/#708 handoff text: it claimed "$240/video" as the per-video price. That is wrong; $240 is the weekly 3-video price. The code uses `SHORT_FORM.perVideoFrom`, which is the Arranque $100 per video, and the rebuilt copy renders $100.

## 2026-11-11 — Local GBP conversion proof on Fort Lauderdale Reels Editor page (priority-growth candidate)

- Source scope: `app/(english)/services/reels-editor-fort-lauderdale/page.tsx`, `app/__tests__/reels-editor-conversion-proof.test.ts`, and `config/page-lastmod.json`; addresses `local_gbp_conversion` recommendation for the top opportunity query/page "editor de reels fort lauderdale" -> `/services/reels-editor-fort-lauderdale`.
- Renders `ClientReviews` (5.0 rating, verified Google review count, verbatim client quotes, and verified Google Business Profile link) directly on `/services/reels-editor-fort-lauderdale` below the main service content and showcase, bridging local business searchers to live Google reviews and local conversion proof.
- Local verification: `pnpm lastmod:update`, `npm test` (210 files / 3,882 tests passing), and `priority-growth-project-verify.sh`. Next owner: `cto-qa-lead` reviews candidate commit.

## 2026-11-05 — Demand wave: consolidate Miami Reels intent (PR #728, open; not production)

- Fresh authenticated Search Console live API, 2026-10-06 through 2026-11-02: `editor de reels miami` earned 8 impressions split across `/services/short-form-video-editor-miami` (6, position 11.5), `/es/editor-de-reels-fort-lauderdale` (1, position 10), and `/services/restaurant-promo-video-editing-miami` (1, position 9).
- The dedicated Spanish Miami Reels destination already exists. The English restaurant page already linked its matching general Reels page; the Spanish restaurant page now adds the matching server-rendered route to `/es/editor-de-reels-miami`, separating general Reels work from restaurant-specific promotion without adding a URL or a claim.
- Commit `92160ac4`; PR #728. Local validation: lint (0 errors, 23 existing warnings), typecheck, full test suite (200 files, 3,832 tests), rail adoption, lastmod update, and diff check. Not merged, deployed, visually reviewed, or measured.
- Next: `cto-qa-lead` reviews PR #728. If merged by the authorized path, verify the Spanish restaurant page's raw canonical HTML contains the new link, then compare the exact GSC query-page split in a later settled window. No ranking, click, or inquiry effect is claimed before that read.

## 2026-11-04 — Demand wave: caption styles guide FAQ depth and EN/ES parity (feat/demand-wave-best-caption-styles-depth)

- Resolved EN/ES parity gap on top demand guide `/guides/best-caption-styles-for-instagram-reels` (155 impressions at pos 8.4 in fresh 28-day review-2026-11-04):
  - English guide had only 3 FAQs while Spanish counterpart `/es/guias/mejores-estilos-de-subtitulos-para-reels` had 5 FAQs.
  - Added matching English FAQs addressing automatic captions and recommended font types in `lib/guides.ts`.
  - Both locales now serve 5 comprehensive FAQs with valid Schema.org FAQPage structured data via `buildGuideStructuredData`.
- Added unit test `app/__tests__/caption-styles-guide-depth.test.ts` verifying FAQ parity and structured data across locales.
- Updated `lib/__tests__/guides.test.ts` to assert 5 FAQs for both EN and ES caption guides.
- Updated `config/page-lastmod.json` via `pnpm lastmod:update`.
- Validation gates passed: `pnpm lint`, `pnpm typecheck`, `pnpm test` (all 198 test files / 3811 tests pass), and `git diff --check`.

## 2026-11-03 — Niche-specific answer-first openers on 8 service pages (feat/niche-answer-openers)

- Replaced shared "In short" boilerplate paragraph with distinct 100-180 word answer-first openers on 8 service pages:
  - `/services/webinar-clip-editing-service` (answers webinar clipping into LinkedIn & 9:16 cuts, mentions LinkedIn in H1/lead, links `/services/executive-linkedin-video-series-miami`, points proof card to portfolio index instead of Healthy Smile, Starter from $100)
  - `/services/product-demo-video-production-miami` (answers walkthroughs/unboxing, points proof card to portfolio index instead of Bar Door Monkey, Starter from $100, Local Presence from $1,600)
  - `/services/amazon-product-video-production-miami` (answers Amazon marketplace compliance and video specs, Starter from $100, Local Presence from $1,600)
  - `/services/crowdfunding-video-editor-miami` (answers Kickstarter/Indiegogo pitch edits, corporate calculator band $725–$1,450, Starter from $100)
  - `/services/ugc-ad-variation-video-editing` (answers paid social creative variation batching, Starter from $100, 5-pack variations $1,250)
  - `/services/video-podcast-editing-service-miami` (answers podcast video editing and multi-camera post-production, long-form band $450–$850, Starter from $100)
  - `/services/executive-interview-videographer-miami` (answers corporate interview videography with $125/hr filming rate and 4-hr minimum call, Starter from $100, Local Presence from $1,600)
  - `/services/video-production-doral-miami` (answers B2B commercial video in Doral, local production from $1,600, remote editing from $100, transparent Fort Lauderdale base travel boundary)
- Price discipline: figures are referenced directly from `lib/pricing.ts` constants via `usd()`, ensuring parity with `app/__tests__/price-single-source.test.ts`.
- Added regression test `app/__tests__/niche-openers-distinct.test.ts` verifying all 8 openers are distinct from each other and the generic text, meet 100-180 word bounds, and adhere to specific niche linking/content requirements.
- Updated `config/page-lastmod.json` via `pnpm lastmod:update`.
- Validation gates passed: `pnpm typecheck`, `pnpm test` (196/196 test files, 3,802 tests), analytics gate (`python3 /Users/gonzalo/.claude/durable/analytics-gate.py --repo .`), and `pnpm rail-adoption:check`.

## 2026-11-02 — Bilingual subtitling exact query phrasing FAQPage schema retry (spark-2026-11-02-001)

- Diagnosed gate exit 127 from previous run (#228): worktree `node_modules` was missing/unlinked, causing `sh: vitest: command not found` (exit 127). Resolved via symlink to shared repository `node_modules`.
- Added exact query phrasing FAQ in English (`PORTED_SERVICE_FAQS["/services/bilingual-video-subtitling-service"]` in `lib/service-depth-content.ts`):
  - Question: "Who provides a bilingual English Spanish video subtitling service?"
  - Emits FAQPage schema via `buildServiceFaqSchema` while preserving PR 696 intro/answer blocks and satisfying audit claim discipline.
- Added exact query phrasing FAQ in Spanish (`faqs` in `lib/spanish-site.ts` for slug `servicio-de-subtitulado-bilingue-de-video`):
  - Question: "¿Quién ofrece servicio de subtitulado bilingüe inglés español para videos?"
  - Emits FAQPage schema via `buildSpanishNicheStructuredData` while preserving existing answers and format.
- Added regression test `app/__tests__/bilingual-subtitling-faq.test.ts` asserting exact query matching in FAQPage schema for both EN and ES routes.
- Updated `config/page-lastmod.json` via `pnpm lastmod:update`.
- Gates: `npm test` (194 test files / 3,799 tests passed), `pnpm typecheck` passed, analytics gate passed, and `esteban-geo-nightly-subtitling-faq-retry-2026-11-02.txt` created.

## 2026-10-30 — GEO citation push: the two empty terms (spark/geo-citation-push)

Built at Gonzalo's direct order ("continue getting Esteban ranked on geo" / "make Esteban Moreno Media get more citations for leads") after the evening sweep (logged at goals/esteban-moreno-media-geo-seo/hidden_files/esteban-geo-sweep-2026-10-30-evening.md): 4 of 10 cited; TikTok up to #1 on his own domain, ES reels up to #1, real estate out after #1 on Oct 29, Shorts down to #2; remote editor and bilingual subtitling still empty.

- lib/llms-base.txt: bilingual subtitling service added to the hand-written Core Pages (EN) and Spanish Pages (ES) lists, plus two target questions (EN + ES) in the Core questions list. The subtitling service was absent from the facts file entirely.
- /services/bilingual-video-subtitling-service: filler intro replaced with quotable facts; specific answer-first override (human line-by-line translation, SRT or burned-in in safe zones, shorts 24-48h, longer per minute of audio, Spanish-first honesty, written quote).
- /services/hire-remote-video-editor: specific answer-first override (upload footage and brand assets, cut/color/audio/captions, no shoot or visit, US-wide, weekly creator plans, written quotes, Spanish-first).

Gates: full suite green after lastmod refresh (3,797 tests), typecheck clean, lint 0 errors, rail-adoption pass, build green; built llms.txt carries the new subtitling entries (8 mentions).

Also found the same night, separate thread: ChatGPT's local card for "La Familia Media" (a real, different Fort Lauderdale agency) carries Esteban Moreno Media's description text verbatim; logged at goals/esteban-moreno-media-geo-seo/hidden_files/esteban-entity-confusion-la-familia-2026-10-30.md. Fix needs his listing URLs/access, outstanding since Oct 17.

## 2026-10-30 — Spanish site-wide pass, chunk 1 (spark/spanish-pass)

Owner standard applied: español lindo (clear professional Latin American Spanish, tú forms, no calques) extended beyond the homepage.

- es/contacto: FAQ answers rewritten in one-person tú voice, same facts; Brief Builder fold moved to first, mirroring /contact.
- es/servicios: growth deck section rewritten ("Sitios web, chatbots y sistemas", human heading and scoping); metadata and pillar copy de-calqued ("funnel" and "handoffs" gone).
- lib/spanish-site.ts: corporate machinery removed across niche data: "se evalúa de manera selectiva" (12) becomes "se confirma caso por caso"; the "material suministrado" family (18) becomes "el material que ya tienes"; "flujo de postproducción remota" answers and headings rewritten. Factual alignment: the náutica niche promised edited cuts in 3 to 5 business days; now "desde los 7 días" per the unified turnaround floor. The subtitling niche keeps its own scope (shorts 24-48h, long-form 3-5 days).
- KEPT on purpose: the Sunny Isles entry's "material suministrado por el cliente" strings; they are a guarded factual-proof boundary (sunny-isles tests) where the exact client-supplied-footage wording is load-bearing.

Gates: full suite green (3,797 tests), typecheck clean, lint 0 errors, rail-adoption pass, build green. Lastmod: 16 pages updated.

Not in this chunk: the remaining usted-form guide sentence, /es/portafolio.

# 2026-10-30 — Human-QA wave 1: top pages lead with the person (branch spark/wave1-home, on current main)

- /es homepage in the owner's Spanish standard (clear, professional Latin American Spanish): the chooser heading "Empieza por la meta. Elige el oficio que te ayuda." now reads "Empieza por la meta. Elige el camino que te sirve." (steps Propósito / Método / Siguiente paso); the chooser's real-estate card is titled "Bienes raíces" instead of the English "Real Estate"; the Premium perk "flexibilidad de rollover" now says "flexibilidad para pasar videos al mes siguiente"; the camera-kit eyebrow "LA MESA DE CÁMARA" now reads "EL EQUIPO DE CÁMARA"; the crowdfunding note's "Brand film" is "Video de marca"; the same oficio calque on portfolio watch pages became "qué servicio le sirve mejor".
- /about and /es/sobre-esteban: the link-stuffed entity paragraphs that opened both pages are replaced by one human paragraph ("you talk to the person who edits your video" / "hablas con la persona que edita tu video"); every removed link survives in a quiet closing section ("Directories, Spanish pages and guides" / "Áreas de servicio y portafolio"), so the internal-link graph is unchanged and the person now leads.
- /contact: the Brief Builder fold moved from last to first among the help folds; the Spanish-first note now sits directly under the intro instead of inside an FAQ answer; the two corporate-voice FAQ answers (on-location availability, how quotes work) rewritten in the one-person voice with the same facts.
- /services: the folded business-systems section lost the agency voice ("0→1 Growth Systems" eyebrow and "one accountable system" deck copy now read "Websites, chatbots and systems" and plain first-person scoping). The 100+ link directory stays folded on this page for now: it is shared with the areas pages and four test suites pin its current placement, so moving it to its own index page is its own change, not folded into this wave.
- 404: beyond Home it now offers the routes people actually want, See the work (/portfolio), a WhatsApp quote button, and the top Spanish routes (/es, /es/portafolio, /es/contacto).
- Not in this wave, named honestly: /portfolio's category order and the ML Colombia / Banacol listings (the items back case studies and live niche proof links, so removal is a data decision for the owner), and the Healthy Smile / Bar Door Monkey page pair (word-count gates on case pages make the cut its own careful change).
- Gates on this machine: full vitest green in chunks (508 + 1,267 + 1,859 + 184), typecheck clean, lint 0 errors / 15 warnings, rail-adoption pass, build green. Built HTML re-read: every marker above verified present and every removed string verified absent. Merged under the owner's 2026-10-30 standing rule (Spark PRs merge automatically once gates pass).

---
# 2026-10-30 — Human-QA wave 4: conversion cluster (branch spark/wave4-conversion, stacked on spark/wave3-en, PR open, not production)

- Diagnóstico/Assessment: the tool now asks the 5 questions its intro promises (new Q5, who edits today). Nothing is pre-answered, so the panel no longer opens at 100/100; the score appears only when all five are answered, and the result names the weakest area, links the matching service, and offers a WhatsApp next step prefilled with the score and the weak point. Q3 jargon removed in both languages; "bases solidas" accent and "batching mensual" fixed.
- Turnaround unified: the budget estimator's standard delivery reads the owner floor from lib/pricing.ts TURNAROUND (from 7 days) instead of "3 - 5 business days", which contradicted /pricing and /about. Weekly-plan 48-72h and express 24-48h remain as labeled exceptions. The estimate result gained a WhatsApp send-this-estimate action.
- Case studies: production cases list before web/AI systems on the index in both languages; the answers and limits section moved below the projects. The five thin published-media cases no longer repeat the answer paragraph verbatim as the first paragraph of "What the public record confirms" (both languages); the section opens with a shorter distinct statement.
- Caption guides: EN and ES caption-styles guides gained a done-for-you bilingual subtitling offer block with a WhatsApp action. No price figure, deliberately: the subtitling starting price still has two live sources and waits on the owner's ruling, the same call wave 2 made.
- "$750per month" bug fixed at the source: RailPrice puts a space before word units in the accessible name and in extracted text (slash units unchanged). Arrived via a rail-kit checkout at the pinned ref plus the fix, re-synced with scripts/sync-rail-kit.mjs; only RailPrice.tsx differs among the 100 vendored files. A matching upstream rail-kit PR carries the fix for the other consumer sites.
- Gates on this machine: full vitest green in chunks (486 + 201 + 104 targeted + 1,279 + 1,846), typecheck clean, lint 0 errors / 23 pre-existing warnings, rail-adoption pass, rail-kit:check pass, build BUILD_ID 18d-sS13GLdWti_IQx-MQ. Built HTML re-read: spaced prices in EN and ES, unanswered Diagnóstico panel with Q5, 7-day calculator floor, case-study order and single common paragraph, both guide offer blocks. Not merged; not production.
---
# 2026-10-30 — Human-QA wave 3: English service pages end on the human close (branch spark/wave3-en, stacked on spark/wave2-es, PR open, not production)

- GeoServicePage template: the page now ends on the ServiceInquiryRail. Order is FAQs, related services, NicheAnswers, PriorityLinks, then the quote rail last, so no answer block, directory or second contact pitch follows the human close on any of the 7 pages using this template (the real-estate page's reported "restart after Ask for a quote" disease).
- Per-page "In short" answers via the answerOverride added in wave 2: Reels editor Fort Lauderdale and real-estate Reels now state their own answers in the page's voice; the price in the Reels answer interpolates from lib/pricing.ts (the price-single-source test caught a hand-typed figure during this branch's gates and it was fixed, not ledgered).
- Restaurant promo page: "Tell us the location" and "Our portfolio project" voice slips fixed to the one-person voice; the colour mechanics paragraph in Editing approach no longer repeats the craft section's colour article nearly verbatim (it now points to the craft notes and keeps its unique local-brief content); the repeated opening-detail list was trimmed the same way; the tail was reordered so the page ends on the Get Started close instead of on EventSeasonLinks, SeasonalAnswer, NicheAnswers and PriorityLinks.
- The "Who does it / Who can help" fold concatenation was already fixed at template level in wave 2 (both languages) and is inherited here.
- Gates on this machine: full vitest green in chunks (670 + 1,279 + 1,845, plus the price-single-source re-run), typecheck clean, lint 0 errors / 23 pre-existing warnings, rail-adoption pass, rail-kit:check pass, build BUILD_ID DQoqzU6LjiYIv-tw_sMPPh. Built HTML re-read: new In short answers live on both GeoService pages, bottom order verified by marker position, restaurant voice and dedupe verified. Not merged; not production.
---
# 2026-10-30 — Human-QA wave 2: Spanish service pages in Esteban's voice (branch spark/wave2-es, PR open, not production)

- Owner standard set this day: every Spanish page reads in clear, professional Latin American Spanish, written in Spanish rather than translated. This branch applies it to the three wave-2 service pages, /es/precios and /es/sobre-esteban.
- Per-page "En corto" answers: ServiceAnswerFirst takes an `answerOverride`; subtitulado and editor remoto state their own answers (subtitling reviewed line by line against the audio; remote editing from the client's own footage). The ES reels page keeps the generic answer on purpose: its opening is the cited GEO text behind the ChatGPT wins, guardrail is trim later repetition only.
- Subtitulado: the "dominio nativo de inglés y español" claim is gone (honest position: español primero, inglés intermedio, cada línea revisada), "sincronización milimétrica" hype removed from the lead, usted forms (consulte/visite/revise) unified to tú. The page and the remote-editor page gained ServiceInquiryRail entries, so both now carry the "Copia esto" first message they were missing.
- Template fixes: the niche fold summary no longer concatenates ("Quién lo hace y cuánto cuesta" + "La persona que hace el trabajo, los precios publicados y cómo empezar."); the Spanish niche closing block now reads "Cuéntame qué quieres lograr." with a written-quote promise instead of the anti-sales "sin asumir formatos..." line; remote editor's sections heading no longer says "video corto" on a page that sells long YouTube edits.
- /es/precios: the identical "Todos los planes incluyen" block renders once after the three real-estate plans instead of inside each plan's fold (test now asserts exactly one render); "Media de propiedad" calque rewritten; the "¿Listo para crear algo increíble?" hype close replaced in both languages ("¿Listo para empezar?" / "Ready to start?" with a written-quote lead).
- /es/sobre-esteban: the defensive "Lo que falta publicar también queda claro" section reframed to "Prueba real, publicada."; "en el scope" anglicism removed from the trust answers.
- Checked and NOT changed: the "English footer business block" from the QA read does not exist in the built HTML (zero matches with scripts stripped); it lives only in the entity JSON-LD, where English is the schema convention. The "$750per month" concatenation is real but its root is the vendored RailPrice sr-only string, hash-pinned to the shared rail-kit repo; the vendored file was left untouched (rail-kit:check green) and the fix belongs upstream in rail-kit, then a sync.
- Gates on this machine: full vitest green in chunks (3,775+ tests; illustrated-commercial updated to assert the single every-plan render), typecheck clean, lint 0 errors / 23 pre-existing warnings, rail-adoption pass, rail-kit:check pass, build BUILD_ID xABAmSUqt4b-5p3VO1l_r. Built HTML re-read page by page: every fix above is present and the reels opening is byte-identical. Not merged; not production.
---
# 2026-10-28 — Vertical video fills the rail phone and opens in a 9:16 stage (branch fix/vertical-video-fill-rail-and-modal-20261028, PR open, not production)

- Owner screenshots ("todo tiene el problema"): every rail clip sat in one 16:9 strip in the top third of the phone card, and the player cropped a vertical Reel to a slice. Each portfolio item now declares `orientation` (lib `mediaOrientation()` from the declared aspect; the teaser sets it per source). Evidence: ffprobe gives 720x1280/576x1024 for all eight local MP4s; `youtube.com/shorts/<id>` answers 200 for Hm-mI-RgvUY, YTJW6zn14S8, poIo-VCBeAw, B4d_bFQV6T0 (now `9:16`) and 303-redirects for BDRru8eXaj4 and the other films (`16:9`).
- Rail: `.em-phone-video[data-orientation]` — portrait owns the whole phone screen (video/poster cover, YouTube iframe as a centred 9:16 box), landscape keeps a whole 16:9 frame centred. Player: phone stage is a true 9:16 box `min(100%, 86svh*9/16)`, `object-fit: contain`, panel below; desktop keeps the #611 two-column layout, landscape stage is now a true 16:9 (was 663x336). Portfolio-page players (`PortfolioVideo`, its modal, watch page) take the same `orientation`.
- Gates: typecheck, lint (0 errors / 22 pre-existing warnings), full vitest 182 files after `pnpm lastmod:update`, analytics gate PASS, `pnpm build` BUILD_ID `RzFLUY5F3Y2McercFGVte`. Playwright at 390x844 and 1280x800: portrait stage 358x636 and 419x744 (0.5625) with video 576x1024, aspect delta 0%; landscape stage 358x201 and 597x336 (1.7778); Sony card screen = figure (fill 1.0). Not merged; not production.

---
# 2026-10-28 — GEO daily execution selector (local, ready for review)

- Added the deterministic draft-only selector at `scripts/esteban-geo-execution-queue.mjs`, its 5-test suite, a zero-cost daily `fleet-slot.sh` launchd template, and the governed executor contract in `docs/geo-execution-queue.md`.
- Live-ledger acceptance selected `esteban:es:editor-de-reels-fort-lauderdale` for `/es/editor-de-reels-fort-lauderdale`; the selector records this as `eligible`, explicitly not as a successful executor dispatch. A cluster is suppressed for 28 days only after a valid executor-owned `dispatched` receipt. Citation and outcome evidence remain source-bound; no outcome is inferred.
- Local checks: focused Vitest 5/5, full `pnpm test` completed with no failures, `node --check`, `plutil -lint launchd/com.esteban-media.geo-execution-selector.plist`, and `git diff --check` passed. This is local only: no launch agent was installed, site was not edited, and no production change or business outcome is claimed.
- Next: `cto-qa-lead` independently reviews the selector/state contract. After governed release, install the template through the normal fleet process and verify a selector receipt before any executor consumes a brief.

# 2026-10-28 — Camera Bench film-strip correction (local, ready for PR)

- Owner rejected the tilted cream-paper camera cards as accidental-looking Polaroids. Branch `fix/camera-filmstrip-20261028` replaces only the desktop presentation with a straight, dark two-frame film strip and visible top/bottom sprocket holes. The confirmed Sony and Canon images, native specification disclosures, wording, and phone/tablet swipe shelf remain unchanged.
- Local checks: focused camera-kit test `5/5`, full `pnpm test`, `pnpm typecheck`, `pnpm lint` (0 errors; 22 existing warnings), `pnpm build` (`BUILD_ID=3ao6XPl2Aquat59Q45DAS`), `pnpm rail-adoption:check` (`3/3`), and `git diff --check`. Local visual reads passed at `1440×900` and `390×844`: desktop frames are straight with sprockets; mobile remains a single clean swipe card with no horizontal page overflow.
- Next: open the scoped PR, obtain the governed review, merge under the owner’s existing production authority, and re-read canonical phone and desktop rendering. No business effect is claimed.

# 2026-10-28 — Personal creative-partner GEO answers (local candidate)

Branch `feat/personal-geo-guides-20261028` adds two EN/ES guide pairs: the first helps a small business decide whether the first need is clearer messaging, useful footage, or a page/contact path; the second tells a prospective client what to send before asking Esteban for a quote. Both point readers to existing service, work, price, and contact pages and explicitly avoid universal packages, performance promises, or an invented fixed deliverable. Sitemap inventory is 573 routes, four new watched URLs are declared, and each guide has its server-rendered FAQ and visible update date through the existing guide renderer.

Local evidence: full `pnpm test` passed; `pnpm lint` had 0 errors and 22 existing warnings; `pnpm typecheck`, `pnpm build` (BUILD_ID `lRxkdZZ3tWzNbvIkJLIGM`), `pnpm rail-kit:check`, `pnpm rail-adoption:check`, `pnpm text-parity`, and `git diff --check` passed. Built raw HTML contains the EN and ES titles. A local browser read of the first EN guide confirmed answer-first copy, table of contents, bilingual route link, raw facts/links, and collapsed FAQs. This candidate has not been committed, reviewed, opened as a PR, deployed, or checked in production. Next verifier: `cto-qa-lead`.

# 2026-10-28 — Bilingual personal craft homepage interlude (local candidate; not production)

- Added `components/personal-craft-experience.tsx` to `/` and `/es`, immediately after the work rail and before `HomeProjectPath`. It keeps the approved hero untouched and presents the source-bounded direct-partnership promise, three short commitments, existing chooser anchor, and a server-rendered native `<details>` with only existing service and portfolio links.
- Local evidence: `pnpm test --run app/__tests__/personal-craft-experience.test.ts` passed 3/3; `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm rail-adoption:check`, `pnpm lastmod:update`, `git diff --check`, the experience-contract validator, and `analytics-gate.py` passed. Local EN and ES raw HTML each returned 200 and contained their promise and disclosure. Browser keyboard activation expanded the English disclosure and exposed its existing links.
- `human-consumption-gate.mjs --site esteban-media` has no configured site entry, so it returned `--site esteban-media not in config`; this is unavailable, not a passing visual result. The production build was started but has no terminal receipt in this constrained session. Independent visual review, a complete build receipt, PR/merge/deployment, real phone/desktop production rendering, and the T+7/T+14 comparable inquiry read remain required before any production or outcome claim.

---

# 2026-10-28 — Desktop polaroid and player repair (PR #579, not production)

- Commit `27ed763f` repairs two visual regressions found during the follow-up desktop/tablet pass: the camera contact sheet's late phone styles had erased the intended paper prints and left dark title text on dark cards; the Great Reviewer widescreen YouTube source was filling a tall vertical desktop canvas with black.
- The desktop Camera Bench now reasserts the two paper-reference prints after phone-first rules. The Great Reviewer source retains its iPhone-shaped carousel card but opens in a 16:9 in-place desktop player; the call-to-action column scrolls independently when needed.
- Local evidence: focused tests 10/10, typecheck, `pnpm build` (`BUILD_ID=l8bU0B_hbhdIkcSNQkCuv`) and diff check passed. Browser pass at 1440×900 verified closed/open camera states and the running muted player; 1180×820, 1024×768 and 834×1194 were also inspected. Push this commit to PR #579, await terminal remote checks and independently verify the deployed canonical page before calling any of it production.

---

# 2026-10-28 — Great Reviewer carousel autoplay and phone-frame consistency (PR #579, not production)

- The homepage work rail now treats every vertical property Reel and the featured The Great Reviewer iPhone Reel as an explicit phone-framed card. The seven property clips already carry local MP4 sources; The Great Reviewer is a published YouTube video, so its previous click followed the fallback portfolio link instead of opening the player.
- The featured card now opens the existing in-place Reel sheet with `https://www.youtube-nocookie.com/embed/BDRru8eXaj4?autoplay=1&mute=1&playsinline=1&rel=0`. It starts muted, inline, and automatically after the visitor selects the card; local MP4 Reels remain unchanged. The sheet's iframe has no default border, so it uses the same clean 9:16 player slot as local video.
- Local checks: `pnpm vitest run components/__tests__/portfolio-teaser.test.ts components/__tests__/reel-funnel-escape.test.ts` passed 6/6; `pnpm typecheck`, `git diff --check`, and `pnpm build` passed (BUILD_ID `DqD2YlS-FWKrFMQ-K9PxC`). Commit `155d3b89` is pushed to PR #579. The pre-existing 3005 development server had a stale Next chunk error, so it is not visual evidence for this change.
- This is an added candidate on PR #579, not a production result. A fresh preview plus canonical phone/tablet/desktop interaction check remains required after independent quality evidence is available.

---

# 2026-10-28 — Tablet route-card repair (PR #579, not production)

- Commit `7fced5d4` on `fix/desktop-camera-polaroids-20261028` is pushed to PR #579. It keeps the seven homepage buyer paths in one readable column through a 1024px landscape tablet and starts the two-column layout at 1100px. At that wider layout, the seventh card and an opened card span both columns; this removes the orphan final half-row and the empty stretched neighbor.
- Local browser matrix after the change: 768×1024, 820×1180, 834×1194 and 1024×768 render one route column; their digital-card reading fields measure 291px, 298px, 298px and 399px respectively. At 1180×820, the grid uses two 539px columns, the final card measures 1088px, and an opened route measures 1088px while the next two closed cards remain 539px each. All tested viewports reported document scroll width no greater than the viewport's scrollbar-adjusted layout width.
- Local deterministic check: `pnpm vitest run app/__tests__/home-packaging-human.test.ts` passed 34/34; `git diff --check` passed. The Node 26 engine warning is pre-existing environment compatibility noise; the test exited 0. No production claim: required independent review, PR checks, merge and canonical phone/tablet/desktop production render remain open.

---

# 2026-10-28 — Commercial local GEO answer units (review evidence complete; PR pending)

# 2026-10-28 — Private celebrations PR #580 (open; not production)

- PR #580 head `510488f9` expands the paired private-event pages to the owner-requested complete social-celebration list, keeps Spanish-first Colombian/Latin family context without a specialization claim, and preserves Fort Lauderdale base, quote-based distant transport and no public studio.
- `pnpm test` passed 177 files / 3,696 tests after `pnpm lastmod:update` refreshed exactly the two changed page hashes. Lint and typecheck passed. First suite pass found and the follow-up fixed missing WebPage/BreadcrumbList schema plus 567→569 sitemap/watch-set lock drift.
- Do not call it released. The fresh governed Antigravity and Claude reviewer attempts failed without a verdict; Claude fallback stopped at a zero-budget OpenRouter key limit. Wait for a terminal independent review, PR evidence drain, merge/deploy, raw canonical EN/ES HTML and 390x844 proof before IndexNow.

- Branch `feat/commercial-geo-guides-20261028`, commits `7015724f`, `6fdd9040`, and `f7a8d386`, strengthens only six existing English/Spanish commercial routes: Fort Lauderdale Reels, Fort Lauderdale video production, and Miami restaurant editing. It adds decision-first, server-rendered sections and contextual links; it adds no URL, price, client, review, ranking, citation, availability promise, or outcome claim.
- Live source: `python3 /Users/gonzalo/code/portfolio-ops/scripts/esteban_gsc_snapshot.py --output-dir /tmp/esteban-gsc-commercial-20261028 --days 90` on 2026-10-28 returned data through 2026-10-25: Reels 11 impressions / 0 clicks / 9.09; production 3 / 0 / 5.33; restaurant 17 / 0 / 7.24, each against its canonical English route.
- Gates: `pnpm test` 177 files / 3,690 tests; `pnpm typecheck`; `pnpm lint` 0 errors / 22 existing warnings; `pnpm rail-adoption:check`; `pnpm lastmod:update`; `git diff --check`. The full production build compiled and passed lint/type validation, but the 608-page static generation exceeded this terminal's 30-second execution ceiling; do not describe a full build pass without a new receipt.
- Link receipt: the handoff checklist, restaurant ideas guide, Bar Door Monkey case, and the three Spanish counterparts each returned production HTTP 200. Independent provider review attempts one and two rejected an incomplete evidence packet; attempt three was blocked by the dispatcher after its three-attempt work-id limit. The exact packet is `.ai/commercial-geo-guides-review-2026-10-28.md`. Next: push/open PR, get a fresh independent reviewer under a new governed review work-id, capture full build/preview, merge after valid checks, verify six canonical raw-HTML markers and 390×844/1440×900 renders, then call production.

---

# 2026-10-26 — Full-card digital scenes (locally verified, not public)

- Commit `56f8dffb055fa34a4255c5135a6b7ff381405ab2` on `codex/full-card-scenes-20261026` replaces small right-side illustrations with full-card working scenes: the approved AI robot squad in an original office/courier environment, an animated ChatGPT-style SEO/GEO conversation, and the current Gains From Geebs desktop hero scrolling behind a dark reading field.
- Evidence: `pnpm test` 172 files / 3,677 tests, `pnpm typecheck`, `pnpm build`, and `git diff --check` passed; lint had 0 errors / 22 existing warnings. Playwright inspected 390px and desktop renders. Reduced-motion emulation returned `animationName: none` for the courier. CTO visual review `20261026T142548Z-cto-design-lead-esteban-media-1793024749124926000-76904-46cb9cc2b2c61bb7` approved and reran the full suite plus analytics gate.
- Remote release is blocked only by GitHub's own internal-server error: `git push` and PR creation were rejected at 2026-10-26T14:28Z. Do not call this live. Retry push/PR, wait for checks, then verify canonical `/es` raw markers and 390px public rendering.

---

# 2026-10-24 — Digital chooser-card composition candidate

- Scoped files: `components/home-project-path.tsx`, `app/illustrated-commercial.css`, `app/__tests__/home-packaging-human.test.ts`, and `docs/digital-route-card-composition.md`. The three digital card visuals now use the actual Gains From Geebs desktop hero (web), the existing SNES-style companion with one assistant prompt (AI), and one clear query-to-business-result composition (SEO/GEO). Real Estate's Brickell loop and the Content Creator card are unchanged.
- Local evidence: focused packaging suite 32/32; `pnpm lint` reported 0 errors / 22 pre-existing warnings; `pnpm typecheck` and `pnpm rail-adoption:check` passed; `git diff --check` passed. A full `pnpm test` run reached its final test groups before the tool output window closed, but its terminal exit receipt was not captured, so remote validation remains required. Browser review at 390x844 and 1440x900 found all three cards readable, the plus controls visible, and no horizontal overflow. CDP reduced-motion emulation yielded `animationName: none` for the companion, chat bubble and orbit.
- `pnpm build` was attempted twice after a prior concurrently-started build left Next's compiler waiting with no progress; the final standalone attempt was manually stopped after more than three minutes without compilation output. Do not call this candidate released locally. Next: commit, open the scoped PR, and use its fresh remote build/visual evidence before merge; after deployment, check the public Spanish card composition at 390px.

---

# 2026-10-24 — Homepage filming-area and process copy (PR #554, release pending)

- Owner correction: the homepage process must plainly say that Esteban films throughout Miami-Dade, Broward, and West Palm Beach; remote editing is available anywhere for supplied footage. The old wording's "selected filming projects" and Fort Lauderdale-only production link made the service area feel narrower than it is.
- The refreshed three steps are: tell me what you need, choose your starting point, and get a clear plan. The last step promises written price, timing, and deliverables before work begins. English and Spanish are covered by regression tests.
- Local verification on commit `0640defd` plus the pending parity-test repair: focused process/parity/ranking tests 23/23, full `pnpm test` passed, `pnpm typecheck` passed, `pnpm lint` had 0 errors / 22 existing warnings, analytics gate passed, and `git diff --check` passed. Wait for the current production build and remote checks, attach the genuine quality record, complete independent review, merge, then verify the exact live raw HTML and mobile expanded section before calling this production.

---

# 2026-10-24 — 360px hero CTA clipping repair (PR #543 update, not released)

- Human phone review reproduced the homepage hero overflow at 360px: the secondary WhatsApp action ended at x=366.75 on a 360px viewport, and the price/location line clipped at the same edge. The repair stacks the two actions and permits the support line to wrap at 389px and below; it preserves the inline composition from 390px up.
- Local visual verification: at 360x667, the primary action rendered x=20..188.22, the secondary action x=20..186.53 below it, and the support line occupied x=20..325 across two readable lines. At 375x667 the action group is 320px wide and 102px tall; at 390x844 the inline group stays within x=20..366.75. No horizontal clipping observed in these checked states.
- Commit `082299ef` is the current PR head. Gates: focused Vitest 4/4, `pnpm typecheck`, `pnpm lint` (0 errors; 22 existing warnings), `pnpm build` (BUILD_ID `mW6PVg1tgfB6rwYSF4v4_`), and `git diff --check`. PR #543 was pushed; wait for remote checks and independent review, then confirm the canonical production mobile hero before calling it released.

---

# 2026-10-24 — Homepage AI, web and visibility chooser candidate

- The homepage now gives AI, website, local SEO and AI-search visibility their own fifth buyer card instead of hiding them inside “Local businesses.” The Spanish card is “IA, web y visibilidad”; the English equivalent is “AI, web and visibility.” It opens the existing All-In package plus the existing AI-assisted content, local SEO/AI-search visibility, website/funnel audit, and operations-automation services. The package and services remain in the server-rendered HTML; nothing is revealed only through motion.
- “Local businesses” now contains only its existing monthly content and local-presence packages, so the All-In package appears once in its more relevant route. The new card uses the documented published AI lead-capture case image and one restrained sparkle signal; all card motion is decorative and disabled under reduced motion.
- Local verification: targeted chooser test passed (32 assertions), `pnpm typecheck` passed, `pnpm lint` exited 0 with 22 existing warnings, full `pnpm test` exited 0, optimized `pnpm build` completed, `pnpm rail-adoption:check` passed (3 assertions), `analytics-gate.py` passed (12 emit sites / 11 event names), `git diff --check` passed. Browser review opened the card at 390x844 and 375x667 and checked the desktop card at 1440x900; the expanded Spanish card visibly contained Todo Incluido, IA, SEO/AI-search visibility, audit, and automation. Next: commit, independent review, scoped PR, merge on required checks, then public `/es` visual and raw-HTML verification.

---

# 2026-10-24 — Homepage chooser card motion candidate

- The repeating Content Creator heart/count feedback remains unchanged. The other three homepage chooser cards now have their own small, service-specific loops: a settling property pin with a soft ring, a recording dot with three frame marks, and a rising local-business signal sparkle. They are decorative only; no audience, recording, or business-performance data is asserted.
- Changed files: `components/home-project-path.tsx`, `app/illustrated-commercial.css`, and `app/__tests__/home-packaging-human.test.ts`. Motion is `aria-hidden`, does not gate card copy or expansion, and the reduced-motion rule disables every newly added animation.
- Local evidence: full `pnpm test` passed (168 files / 3,497 tests); `pnpm typecheck` passed; `pnpm lint` completed with 0 errors and 22 pre-existing warnings; `pnpm build` completed; `git diff --check` passed. Browser review at 390x844 showed the property pin, recording frames, and local signal clear of the cards' plus controls and reading copy. Next: open the scoped PR, wait for required checks, merge, and verify the public Spanish homepage.

---

# 2026-10-24 — Carousel verification and generated-date repair (PR #526, not released)

- The homepage `PortfolioTeaser` intentionally derives the work rail from every live, non-web portfolio item. Local rendered English and Spanish home HTML each contain all five new case links (Gains From Geebs Shorts, Exatlón, Juanchis Burguer, Portosole, and Punto de Giro); they follow the seven property Reels in the horizontal rail. Desktop browser inspection found the rail clear and touchable with its existing Prev/Next controls. No separate carousel implementation was needed.
- Remote `validate` initially failed only at `page-lastmod.test.ts`: the 10 newly added EN/ES project pages had stale generated dates/hashes after the rebase. `pnpm lastmod:update` regenerated those exact ten records in `config/page-lastmod.json` (10 changed, 542 total). Commit and push this ledger repair, then wait for the rerun before merge.

---

# 2026-10-24 — Rebased portfolio proof cases (PR #526, not released)

- PR #526 now rebases cleanly on `main` as `4d6bc218`; it carries five bilingual source-backed project cases: Gains From Geebs Shorts, Exatlón, Juanchis Burguer, Portosole and Punto de Giro. The rebase retains the newer Great Reviewer portfolio pair, so the post-merge sitemap baseline is 542 URLs.
- Rebase verification: 53 focused portfolio, sitemap, inventory and cohort tests passed across 7 files; `git diff --check` passed. The public site remains unchanged until remote checks, merge and deployment complete.
# 2026-10-24 — Local GBP conversion proof on Contact page (priority-growth candidate)

- Source scope: `app/(english)/contact/page.tsx`, `app/__tests__/contact-conversion-proof.test.ts`, `config/page-lastmod.json`, `backlog.md`, and `.ai/handoff.md`; addresses `local_gbp_conversion` recommendation for the top query/page opportunity "esteban moreno media" -> `/contact`.
- Renders `ClientReviews` (5.0 rating, verified Google review count, verbatim client quotes, and verified Google Business Profile link) directly on `/contact` beneath the main brief section, bridging brand query searchers to live Google reviews and local conversion proof.
- Local verification: `pnpm lastmod:update`, `npm test` (168 test files / 3,492 tests passing), and `priority-growth-project-verify.sh`. Next owner: `cto-qa-lead` reviews the candidate commit; after authorized release, verify `/contact` on production.

---

# 2026-10-23 — Content creator own-route candidate

## 2026-10-24 — Homepage Content Creator floating like-hearts (local candidate)

- The content creator route now has four decorative Lucide hearts that float upward from its existing heart icon in a staggered, TikTok-like burst. The existing heart pulse and `+1` feedback remain; the burst is `aria-hidden` and `pointer-events:none`.
- Changes are limited to `components/home-project-path.tsx`, `app/illustrated-commercial.css`, and regression coverage in `app/__tests__/home-packaging-human.test.ts`.
- Local evidence: lint 0 errors (22 existing warnings), typecheck passed, targeted packaging test 32/32 passed, `git diff --check` passed, and a local browser read of `/es#start` confirmed 4 burst hearts with `em-reel-heart-float`. Reduced-motion CSS disables all three animations.
- Branch remains `fix/home-rail-great-reviewer-repair`; no commit, independent review, deployment, or production visual verification exists. Next: `cto-qa-lead` reviews this narrow diff; authorized release must inspect the expanded Content Creator card at phone size in normal and reduced-motion states.

- Owner correction: a person who creates content could not recognize themselves in the generic “Video editing” route. That route is now “Content creator” / “Creador de contenido,” with a direct promise: edit clips, publish weekly, or film a content day. It contains the established one-off/weekly editing choices first, a creator-only filming choice (`From $400/half-day`, raw footage for the next edit), then a long/custom-project disclosure. On-location raw capture was removed from Events so the same service does not appear in two buyer paths; Productions now contains multicamera, yacht, and commercial work only.
- Local visual evidence: at 390×664 the open route showed the creator title and editing choices without horizontal overflow; at 375×667 the opened “Film content with me” card ran from `172px` to `528px` with its quote button visible. Desktop at 1440×900 retained a 704px route column without overflow. Screenshots: `/tmp/esteban-content-creator-mobile-local.png`, `/tmp/esteban-content-creator-film-mobile-local.png`, `/tmp/esteban-content-creator-desktop-local.png` (local-only artifacts).
- Gates passed: focused routing tests 46/46; `pnpm typecheck`; `pnpm lint` (0 errors, 22 existing warnings); `pnpm test` (166 files / 3,481 tests); `pnpm rail-adoption:check` (3); and `pnpm build` (569 static pages). Commit and add to PR #522; production remains unchanged until remote checks pass.

# 2026-10-23 — Production option-card and commercial-scope clarity candidate

- Owner phone QA found the production route mixing two card systems and presenting the commercial price ladder as if three conflicting prices applied at once. The route now says "Choose the production you need" / "Elige la producción que necesitas" and uses the same expandable card grammar as packages. Every production has its starting price and one-line fit on the closed card; the commercial card has only `From $1,000` until opened, where it explains that basic demo, brand film, and actors/studio are scope levels, then offers one quote action.
- Local mobile evidence: `agent-browser` at 390×664 opened the commercial card with no horizontal overflow. Its closed summary reads `Commercial video or product demo · From $1,000 · Demo, brand film, or a production with actors and studio`; its open content explains the scope tiers and keeps one `Request a quote` button. Screenshot: `/tmp/esteban-commercial-clarity-local.png` (local-only artifact).
- Gates passed: focused chooser tests 37/37; `pnpm typecheck`; `pnpm rail-adoption:check` (3); `pnpm lint` (0 errors, 22 existing warnings); `pnpm test` (166 files / 3,481 tests); and `pnpm build` (569 static pages). Add the commit to PR #522. Production remains unchanged until its self-hosted remote font-download failure is repaired and required remote checks pass.

# 2026-10-23 — Editing route: remove the ambiguous Starter package card candidate

- Owner phone QA identified “Starter” as an unclear package name because it repeated the same $100 single-video choice shown immediately beneath it. The home Editing route now opens straight into three buyer choices: one video, recurring weekly editing (one or two videos), or a longer/custom project. “Starter” remains an internal/pricing-page identifier, not a visible package card in this route.
- Local mobile evidence: browser at 390×664 showed `Video editing` → `How often do you need videos?` → Just once / Every week, then the custom-project disclosure. The editing card rendered zero `.em-path-offer` cards, no visible “Starter” string, and zero horizontal overflow. Screenshot: `/tmp/esteban-editing-clarity-local.png` (local-only artifact).
- Gates passed on this added diff: focused chooser tests 35/35; `pnpm rail-adoption:check` (3); typecheck; lint (0 errors, 22 existing warnings); full `pnpm test` (166 files / 3,479 tests); and `pnpm build`. Add this commit to PR #522; production remains unchanged until the previously documented self-hosted runner font-network failure is resolved.

# 2026-10-23 — Real Estate monthly-plan terms clarity candidate

- Scope: moved the Real Estate terms immediately below the monthly plan cards and above the individual photography and AI-enhancement services. The disclosure is now explicitly titled "Monthly Real Estate plan terms" / "Condiciones de los planes mensuales" and says it applies only to those monthly plans, not the individual services. No price, deliverable, or eligibility rule changed.
- Local visual evidence: Spanish mobile browser at 390×664 showed Essential, Plus and Premium followed by the renamed disclosure and then "También puedes pedir" with the individual photo and AI items. DOM geometry confirmed the terms begin above the individual-services label (`821 < 872`) and horizontal overflow is zero. Screenshot: `/tmp/esteban-real-estate-terms-local-position.png` (local-only artifact).
- Gates passed on this diff: `pnpm vitest run app/__tests__/home-packaging-human.test.ts` (26), `pnpm rail-adoption:check` (3), `pnpm typecheck`, `pnpm lint` (0 errors; 22 pre-existing warnings), `pnpm test` (166 files / 3,479 tests), and `pnpm build`. PR #522 is open. Its self-hosted GitHub `validate` passed lint, typecheck and tests twice but both builds failed while fetching all Google fonts through `next/font` (first `TypeError`, then `ETIMEDOUT`); no changed file touches font loading. Keep it unmerged until the runner's font-network fault is repaired and the required quality record passes. Production remains unchanged.

# 2026-10-23 — Homepage lens idle-focus loop published

- Scope: the decorative lens in `HomeProjectPath` now performs one brief focus-and-glint breath every 8 seconds only while at least 35% of its chooser panel is visible. The interaction uses `IntersectionObserver`; it does not alter copy, pricing, buttons, or route expansion. `prefers-reduced-motion: reduce` returns no animation.
- Local visual/behavior evidence: `agent-browser` at 390×844 found the lens panel has `data-lens-idling="true"` with `em-camera-idle-focus` and `em-camera-idle-iris` active while on screen; after scrolling it out, the attribute was false and the computed animation was `none`; after `set media reduced-motion`, it was visible but computed animation remained `none`. Screenshot: `/tmp/esteban-lens-motion-mobile.png` (local-only artifact).
- Gates passed on this diff: `pnpm vitest run app/__tests__/home-packaging-human.test.ts app/__tests__/home-single-projects-in-chooser.test.ts` (33), `pnpm rail-adoption:check` (3), `pnpm test` (166 files / 3,477 tests), `pnpm typecheck`, `pnpm lint` (0 errors, 22 pre-existing warnings), and `pnpm build`. PR #521 merged as `bf4dc1494d17991393a2a3647e6a801bac6fdbdb`; Vercel deployment `dpl_BHqvNAmLmoUsinudpff2oQKg8zd4` is Ready and aliases the canonical domain. Production browser at 390×844 confirmed `em-camera-idle-focus` and `em-camera-idle-iris` while in view, `animation:none` under reduced motion, and no horizontal overflow. No inquiry or revenue outcome is measured.

# 2026-10-23 — Human-route homepage chooser candidate (PR #519)

- Follow-up human QA repair is local and uncommitted: nested package/service disclosures are now named exclusive groups, so only one choice remains open; closing a buyer route clears its nested choice. When a choice opens, it scrolls its title, price and action into the 390×600 safe reading area, and the generic route quote hides while that contextual quote is active. Weekly editing now has one compact, explicit quote link for `$85/semana · 1 video` and another for `$160/semana · 2 videos`; neither uses the other plan's WhatsApp text, and the weekly-process link is gone. Productions uses distinct semantic thumbnails (video, clapperboard, ship wheel, rocket) rather than one repeated image. Local browser evidence on `http://localhost:3015/es#start` at 390×600: after opening Local Business then Growth/Local Presence, state was `[false,true,false]`, generic CTA was `display:none`, selected card top was `172px`; closing/reopening reset to `[false,false,false]`. Yacht selection likewise had only Yacht open, generic CTA hidden, card top `171px`; the two weekly anchors decoded to their matching $85/$160 messages. Tests: `pnpm vitest run app/__tests__/home-packaging-human.test.ts app/__tests__/arranque-weekly.test.ts` = 37 passed; `pnpm typecheck` passed; `pnpm lint` 0 errors / 22 pre-existing warnings; `pnpm build` compiled and generated 569 static pages, then exited without an error. No commit, PR update, deployment, or production verification.

- Editing follow-up: the open **Edición de video** route now exposes every published way to buy editing together—one edit for $100/video, weekly editing at $85 for one video or $160 for two, and a separate native disclosure for a longer/custom project quoted by duration, footage, and deliverables. Editing remains priced per video or project, never by an unbounded hourly rate; only filming is time-scoped. Local source tests (31 focused assertions), typecheck, lint (0 errors), and a 390×664 phone interaction passed. The production build was manually stopped after it stalled while generating static pages, so remote build status remains the release gate.
- Owner clarification after the first local mobile pass: a local business must find its content plan, on-site filming, and broader digital package together. `Presencia Local` now belongs to **Negocios locales** beside `Crecimiento` and `Todo Incluido`; **Producciones y eventos** starts directly with conference, yacht, multicamera, and commercial-production services. `Todo Incluido` also now renders its actual website, AI chat/capture, local-presence, content/editing, and cross-channel-reporting inclusions rather than production-day bullets. Targeted route tests (38 assertions), typecheck, lint (0 errors), and production build passed locally. This is still PR-only, not production.
- Commit `cec21ca5` replaces the homepage billing-unit selector with four native expandable buyer routes: Real Estate, Video Editing, Productions and Events, and Local Businesses. Each keeps its package(s) and related individual services together. The standalone one-off card is gone.
- Local evidence: `pnpm test` 166 files / 3,472 tests, `pnpm typecheck`, `pnpm lint` (0 errors), `pnpm build`, and analytics gate passed. At 390×844, opening Producciones y eventos expanded in place and exposed Presencia Local, on-site filming, multicamera/conferences, yacht production and commercial video.
- PR #519 is open. Vercel preview passed. At last check, CI validate remained in progress and the re-triggered Cortex quality record was queued; do not call production live until those clear and the public Spanish route is checked.

---

# 2026-10-23 — Local GBP conversion proof on About page (priority-growth candidate)

- Source scope: `app/(english)/about/page.tsx`, `app/__tests__/about-conversion-proof.test.ts`, and `config/page-lastmod.json`; addresses `local_gbp_conversion` recommendation for the top query/page opportunity "esteban moreno media" -> `/about`.
- Renders `ClientReviews` (5.0 rating, verified Google review count, verbatim client quotes, and verified Google Business Profile link) directly on `/about` above the WhoIs section, bridging brand query searchers to live Google reviews and local conversion proof.
- Local verification: `pnpm lastmod:update`, `pnpm check` (all 6 gates: rail-kit, rail-adoption, lint, typecheck, test, build, text-parity, and verify-spanish-hub-indexability) passed with 166 test files / 3,472 tests passing. Next owner: `cto-qa-lead` reviews the candidate commit; after authorized release, verify `/about` on production.

---

# 2026-10-23 — English caption-styles guide content-depth candidate (local branch)

- Source scope: `lib/guides.ts` and the generated existing ledger `config/page-lastmod.json`; no route, dependency, analytics, price, or factual business claim changed.
- Updated `/guides/best-caption-styles-for-instagram-reels` with an outcome-specific title and H1, a two-sentence answer-first introduction, expanded safe-zone guidance, and contextual links to the existing safe-zone guide, Reels-for-business guide, and restaurant-editing service. The existing FAQ, FAQPage schema, route, and established restaurant-service link remain in place.
- Local verification: `pnpm lastmod:update`, `npm run typecheck --silent`, `npm test`, and `git diff --check` completed without failures. Not committed, independently reviewed, deployed, or production-verified. Next owner: `cto-qa-lead` reviews the exact diff; after authorized release, verify the production title, H1, answer, raw FAQ HTML, contextual links, and updated date. `cto-seo-lead` owns a comparable later GSC read; no click, ranking, citation, or inquiry impact is claimed.

---

# 2026-10-22 — Miami corporate-video cost guide content-depth candidate (local branch)

- Source scope: `lib/guides.ts`, its existing metadata test, and the generated existing ledger `config/page-lastmod.json`; no route, dependency, analytics, or unsupported price/business claim changed.
- Updated `/guides/corporate-video-production-cost-miami` with a budget-and-comparison H1, a concise intent-matched metadata title and description, a two-sentence answer-first opening that distinguishes a filming starting price from an all-in quote, and two additional server-rendered FAQ answers about comparing same-day quotes and requesting a quote before every detail is known. Existing contextual links to remote editing and on-location production remain in the guide.
- Local verification: `pnpm lastmod:update`, `npm run typecheck --silent`, `npm test`, and `git diff --check` passed. The full suite reported 165 test files and 3,469 tests passing. Not committed, independently reviewed, deployed, or production-verified. Next owner: `cto-qa-lead` reviews the exact diff; after an authorized release, verify the title, H1, answer, FAQ HTML, contextual links, and updated date on production. `cto-seo-lead` owns a comparable later GSC read; no click, ranking, citation, or inquiry impact is claimed.

---

# 2026-10-22 — Spanish video-pacing calculator content-depth candidate (local branch)

- Source scope: `app/(spanish)/es/calculadora-de-ritmo-de-video/page.tsx`, its existing calculator component, its existing metadata assertion, and the generated ledger `config/page-lastmod.json`; no new route, dependency, analytics, pricing, or business claim changed.
- The page now leads with the specific 30/60-second words-and-duration outcome in title, H1, and answer-first copy. It adds three server-rendered native-`details` answers about calculating words, trimming a long script, and estimating Reel/Short duration, plus contextual links to the existing Spanish script timer and Reels-editing cost calculator.
- Local verification: `pnpm lastmod:update` refreshed this route to `2026-10-22`; `pnpm typecheck` and `npm test` passed. The literal `npm run typecheck --silent` acceptance form is a repository command-wrapper defect: npm forwards `--silent` to `tsc`, which exits with `TS5023 Unknown compiler option '--silent'`; `pnpm typecheck` runs the same configured `tsc --noEmit` command cleanly. `pnpm build` compiled and emitted `.next/server/app/es/calculadora-de-ritmo-de-video.html`, but its terminal completion status was not captured; rerun it as a release gate before merge.
- Not committed, independently reviewed, deployed, or production-verified. Next owner: `cto-qa-lead` reviews the exact diff, confirms the build completion and raw HTML; after an authorized release, verify title, H1, FAQs, canonical links, and the updated date on production. `cto-seo-lead` owns the comparable later GSC read; no click, ranking, citation, or inquiry effect is claimed.

---

# 2026-10-22 — Spanish caption-styles guide content-depth candidate (local branch)

- Source scope: `lib/guides.ts` and the generated existing ledger `config/page-lastmod.json`; no route, dependency, analytics, pricing, or factual business claim changed.
- Updated `/es/guias/mejores-estilos-de-subtitulos-para-reels` with an outcome-specific H1, concise metadata, a two-sentence answer-first introduction, and a reading-need comparison (complete captions versus short emphasis text) that links to the existing Spanish safe-zone guide and Reels service page.
- Local verification: `pnpm lastmod:update`, `git diff --check`, `npm run typecheck --silent`, and `npm test` passed. The full suite reported 165 test files and 3,469 tests passing. No deployment or production verification has occurred.
- Next owner: `cto-qa-lead` independently reviews the exact diff and, after an authorized release, verifies the production raw HTML, rendered page, canonical links, and date ledger. `cto-seo-lead` owns a later comparable GSC observation; this change does not establish click, ranking, or citation impact.

---

# 2026-10-21 — Large-video transfer guide content-depth candidate (local branch)

- Source scope: `lib/guides.ts` and the generated existing ledger `config/page-lastmod.json`; no route, dependency, analytics, pricing, or factual business claim changed.
- The English guide at `/guides/fastest-way-to-send-large-video-files-to-editor` now opens with the transfer decision a searcher needs: cloud folder when it can finish in time, proxies when originals are too slow, or a physical drive for a very large archive. A server-rendered question section provides the short decision path, verification reminder, and contextual links to the existing footage-preparation guide and short-form editing service. The existing FAQ, structured data, related-guide surface, and canonical metadata contract remain in place.
- Local evidence: `pnpm lastmod:update` updated the route ledger to `2026-10-21`; `npm run typecheck --silent` passed; the initial `npm test` exposed only the required stale page-date ledger, which passed after the generated update. The subsequent full suite was started after that update; use `npm test` again in a release review to capture a fresh terminal summary before merge. Not committed, reviewed, deployed, or production-verified. Next owner: cto-qa-lead reviews the exact diff and, if released, checks canonical production raw HTML; cto-seo-lead rereads the settled query/page window without attributing a CTR or ranking outcome to this local change.

---

# 2026-10-21 — Fort Lauderdale Reels page content-depth candidate (local branch)

- Source scope: `app/(english)/services/reels-editor-fort-lauderdale/page.tsx` and the generated existing ledger `config/page-lastmod.json`; no route, schema contract, analytics, price, or factual business claim changed.
- The H1 and metadata now state the supplied-clips outcome directly: a focused social video with readable captions and one action. A new server-rendered question-shaped section distinguishes editing supplied footage from planning a scoped local shoot. The route already retains its visible FAQ, FAQPage JSON-LD, and related links to the Miami, Fort Lauderdale production, Spanish reciprocal, and content-repurposing services.
- Local evidence: `pnpm lastmod:update` updated this route to `2026-10-21`; `npm run typecheck --silent` passed; `npm test` passed 165 files / 3,469 tests; `npm run lint --silent` completed with 0 errors and 22 existing warnings; `pnpm rail-adoption:check` passed 3/3; `pnpm build` rendered 569 static pages and its generated route HTML contained the new title, description, H1, decision section, and updated date. Not committed, reviewed by a sibling, deployed, or production-verified. Next owner: cto-qa-lead to review the exact diff and, if released, check production raw HTML and the changed route; cto-seo-lead to remeasure the settled query/page window without claiming a CTR or ranking result from this local change.

---

# 2026-10-28 — Entity coverage consistency is public (PR #577)

- PR #577 merged as `2cda4e7b17ba8257755f22ff9c82e87406ba01be`. It aligns only crawler-facing `llms.txt` facts and the root LocalBusiness service-area graph with the owner-confirmed boundary: Fort Lauderdale base; scoped on-location work from Palm Beach through the Florida Keys; transportation for a distant location belongs in the written quote before scheduling.
- Production verification: Vercel marked the merge commit `success`; canonical raw HTML returns the Fort Lauderdale-only `PostalAddress`, public phone/email, and `areaServed` with Florida Keys. Canonical `/llms.txt` returns the matching coverage, transport and no-local-office wording. `/areas` retains canonical and EN/ES/x-default alternates. `pnpm seo:indexnow:run` received HTTP 200 for all 567 sitemap URLs.
- Local checks: full `pnpm test` 177 files / 3,691 tests; typecheck; lint 0 errors / 22 existing warnings; production build; Rail adoption 3/3; diff check. Governed independent review returned `REVIEW_VERDICT: APPROVE`. This is technical entity/discovery proof, not a citation, ranking, lead or revenue result.


# 2026-10-28 — Draft-only Gmail Lead Desk (local worktree)

- Worktree: `/Users/gonzalo/code/esteban-lead-desk`, branch `codex/esteban-lead-desk`, based on `main` at `267d9dba`. The parent checkout was left untouched because it contains unrelated edits.
- Adds `lib/lead-desk.ts`, `scripts/run-lead-desk.ts`, targeted tests and `docs/lead-desk.md`. The runner reads only Gmail label `Esteban/Leads`, creates a client reply draft and an internal Esteban alert draft, keeps a local status log, and has no Gmail send endpoint.
- Rate logic reads only `lib/pricing.ts`. A birthday request without date, venue, hours and deliverables asks for those details without showing a price. Complete solo 4-hour capture returns the owner-approved $400 half-day internal match; it still does not confirm availability.
- Verification: `pnpm vitest run lib/__tests__/lead-desk.test.ts` passed 3/3; `pnpm typecheck` passed; `pnpm test` passed 166 files / 3,472 tests; `git diff --check` passed. The runner's no-token check stopped before Gmail access with `GMAIL_LEAD_DESK_ACCESS_TOKEN is required`.
- Mailbox evidence: Google Workspace now displays `Gmail is set up!` and `Gmail is ready`. DNS reads returned root SPF `include:_spf.google.com`, Google DKIM, DMARC `p=none`, and MX `1 smtp.google.com.`. The birthday thread was manually labeled `Esteban/Leads` in the new mailbox.
- Open before activation: obtain a scoped OAuth token for `info@...` with Gmail modify/compose access, choose Esteban's alert recipient, then run one controlled lead through to two drafts. Do not send client mail automatically.

---

# 2026-10-20 — Technical SEO monitor repair and fresh gap read (local branch)

# 2026-10-24 — Camera Bench + supplied unboxing refresh live

- `components/camera-kit-method.tsx` and `app/illustrated-commercial.css` now give the confirmed Sony Alpha 7 IV and Canon EOS Rebel T5i a larger, unified mobile swipe shelf and add the supplied Instagram unboxing Reel as an explicit external action. Instagram returns `x-frame-options: DENY`, so it must remain an external link rather than an embed.
- Production: PR #537 merged as `d9769fb04a57c55825dae8f94f44daf2742dc542`; Vercel deployment `dpl_13v72fYK1weQTSD7rnd157Vi9ppW` reached Ready. `curl -fsSL https://estebanmorenomedia.com/es` returned HTTP/2 200 plus both camera names, the Spanish unboxing label, and `https://www.instagram.com/reel/DepBjEbBl9P/`.

# 2026-10-21 — Social funnel contact repair (PR #507)

- Branch `fix/social-funnel-conversion`, commit `8a2bc293`, adds a direct WhatsApp option in the chooser's first contact state. The message carries the selected project label, so a visitor can contact Esteban without entering name/email/phone after choosing a lane. This responds to the latest GA4 social funnel: 3 form starts and 0 submits, but it does not claim an outcome until live traffic is measured.
- Regression: focused `home-packaging-human` passed 18/18; `pnpm typecheck`, lint (0 errors; existing warnings), and `pnpm build` passed. PR: https://github.com/gonzaloeaguilar-bot/esteban-media/pull/507. Next: await CI/review, merge under normal authority, then verify the live mobile chooser and GA4 `home_path_funnel_direct_whatsapp` event.

- Branch `fix/seo-monitor-video-facade` repairs three verifier defects without changing public copy: it recognizes the production YouTube click-to-play facade instead of demanding an eager iframe, parses valid JSON-LD without corrupting escaped quotes, and retries only transient network/5xx fetch failures (three attempts, 250ms apart). Eager embeds remain a failure, so the monitor still catches a real regression.
- Production evidence: `pnpm seo:verify` passed three consecutive reads on 2026-10-20: 530 indexable pages, 16 video-sitemap pages, 98 guide pages, 265 English and 265 Spanish routes, GA4 `G-W9CM4CE2MQ`, and a 1200x630 social card. The first full `pnpm check` exposed a distinct stale fixture: `es/chatbot-con-ia-para-negocios` intentionally changed with the Web AI service release but the Spanish text-parity snapshot was not refreshed. Rebuilding the exact fixture captured 194 routes; the parity check then passed all 194.
- Fresh outcome read: `pnpm seo:measurement:run -- --force` used final Search Console data for 2026-09-20 through 2026-10-17 (54 query rows, 92 page rows, 103 query-page rows). The index watch’s current `latest.json` has 321 PASS, 209 NEUTRAL, 0 FAIL. `scripts/neutral-index-audit.mjs` generated a 209-row review CSV; many neutral URLs are Spanish routes and event pages. Do not noindex/delete them from this report alone. Next: classify the 209 by age, query evidence, language pair and internal links, then consolidate only duplicates or thin routes.
- Contact attribution is implemented, not missing: `lib/google-analytics-script.ts` records first-touch contact source, records contact-intent method/source, and adds AI-referral source to WhatsApp prefill; `lib/lead-responder.ts` validates a lead source. This is instrumentation proof, not a source-tagged inquiry outcome.
- Separate PR #497 factual yacht-event copy correction had its missing quality evidence attached by `payload_autofill.py`; its quality workflow was rerun on 2026-10-20. Verify final CI and review before merging.

---

# 2026-10-19 — Shared public inbox migration (pending PR merge/deployment)

- Branch `fix/shared-inbox-public-contact`, commit `b663d333`, changes only the public business email from `esmolopez@gmail.com` to `info@estebanmorenomedia.com`. It preserves the canonical public name, `(305) 497-4478`, Fort Lauderdale base, service-area wording, maps/profile URLs, canonicals, and hreflang.
- The canonical `site.email` now drives visible mail links, LocalBusiness and ContactPoint schema, `/llms.txt`, and all generated bilingual pages. The lead-notification fallback matches the public inbox. The static 2026 catalog uses it too.
- Local evidence: targeted tests passed 36/36; `pnpm lint` completed with 0 errors (22 existing warnings); `pnpm typecheck` passed; a full test run exposed the intentionally obsolete personal-Gmail assertion in `contact-channels`, which was updated to the verified forwarding alias. A rebuilt raw output contained 921 `mailto:info@…` references and zero `mailto:esmolopez@…` references; the Spanish parity gate passed all 194 routes after the intentional email/schema baseline refresh.
- Delivery evidence: authoritative `dig @dns1.registrar-servers.com +short MX estebanmorenomedia.com` returns the five Namecheap `eforward` hosts. This proves incoming forwarding DNS, not receipt in Esteban's Gmail, outbound sending, automatic replies, or daily report delivery. Do not claim those until a send/receive/digest probe completes.

---

# 2026-10-19 — Growth starvation internal links to /es/precios

- Rescued target route `https://estebanmorenomedia.com/es/precios` (`app/(spanish)/es/precios/page.tsx`) by adding 4 contextual internal links in body copy from earning pages:
  1. `/about` (`app/(english)/about/page.tsx`): contextual link with anchor `precios y paquetes`.
  2. `/` (`components/about-teaser.tsx`): contextual link in the "Spanish-first" highlight card with anchor `precios de partida`.
  3. `/guides/best-caption-styles-for-instagram-reels` (`lib/guides.ts`): contextual link in viewing context / subtitle strategies section with anchor `precios de partida`.
  4. `/areas` (`app/(english)/areas/page.tsx`): contextual link in remote editing section with anchor `precios y paquetes`.
- Confirmed target `/es/precios` has breadcrumbs back to `/es` and contextual links back to `/es/areas`, `/es/calculadora`, and `/es/servicios`.
- Ran `pnpm lastmod:update` updating `config/page-lastmod.json`.
- Validated with `npm run typecheck --silent` and vitest test suite.

---

# 2026-10-18 — High-budget buyer path and verified entity reference (production verified)

- Branch `codex/high-budget-buyer-path-20261018` adds short, server-rendered pre-proposal sections to the existing English corporate and brand-production pages. Both route a buyer to the existing RFP guide without adding an offer, crew, turnaround, or price claim.
- The existing EN/ES RFP guide pair now includes a matching agency/event-planner attachment checklist and links to the published Healthy Smile portfolio entry. The copy names only the documented role (on-location video, direct sound, editing) and says it is not evidence of a private RFP, contract, or production policy.
- `site.clutch` is added only to the business `sameAs` schema after the public Clutch company page was inspected in the authenticated browser. It does not support an outcome, review, price, availability, team-size, or high-budget-production claim. The public profile currently says "Not yet reviewed" and has no focus areas, so its own fields still need owner-side normalization before it can reinforce the larger-scope path.
- Local proof: `pnpm test` passed 162 files / 3,216 tests; targeted entity/guide/lastmod tests passed 45/45; `pnpm lint` completed with 0 errors and 60 pre-existing warnings; `pnpm typecheck`, `pnpm build` (489 static pages), analytics gate, raw HTML checks, and 390×844 phone capture passed. Antigravity’s content review returned `REVIEW_VERDICT: APPROVE`; its wrapper exited 1 after a background-process handling defect, so the direct local gates above are the release evidence.
- PR [#482](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/482) merged as `d771107b00c499a0f4de6d3896d878490377b083` on 2026-10-19. Vercel reported success for that commit. Canonical raw HTML contained the English corporate/brand sections, English/Spanish RFP additions, and the business Clutch URL; a 390×844 production capture showed the corporate brief block without obscuring navigation. `pnpm seo:indexnow:run` received HTTP 200 for all 450 sitemap URLs. This proves deployment/crawl notification, not ranking, citation, or inquiry outcome. Next: collect the planned T+28/T+56 query, citation, and source-tagged-inquiry reads.

---

# 2026-10-18 — Growth starvation internal links to /es/eventos

- Rescued target route `https://estebanmorenomedia.com/es/eventos` (`app/(spanish)/es/eventos/page.tsx`) by adding 4 contextual internal links in body copy from earning pages:
  1. `/about` (`app/(english)/about/page.tsx`): contextual link with anchor `eventos del año`.
  2. `/` (`components/about-teaser.tsx`): contextual link in the "Spanish-first" highlight card with anchor `eventos del año`.
  3. `/guides/best-caption-styles-for-instagram-reels` (`lib/guides.ts`): contextual link in viewing context / event reels section with anchor `eventos del año en el sur de Florida`.
  4. `/areas` (`app/(english)/areas/page.tsx`): contextual link in remote editing section with anchor `eventos del año`.
- Confirmed target `/es/eventos` has breadcrumb link back to `/es` and its 7 event child pages carry a backlink to the events hub (`/es/eventos` or `/events`) in their "other annual events" section (`components/event-content-page.tsx`).
- Ran `pnpm lastmod:update` updating `config/page-lastmod.json`.
- Validated with `pnpm typecheck` and full vitest test suite `pnpm test` (162 test files, 2,981 tests passing).

---

# 2026-10-16 — Bing + Ahrefs free-tool readiness (local branch)

- PR [#454](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/454) on `feat/bing-ahrefs-readiness` adds the read-only `pnpm search-tools:readiness` contract and setup notes at `docs/search-tool-setup.md`. It checks live `robots.txt`, normal/video sitemaps and the public IndexNow key before any browser-side account setup or UI export review.
- Live check at implementation time: all five owned-site checks passed against `https://estebanmorenomedia.com`; `pnpm seo:indexnow:status` also confirmed the hosted key. This does not establish Bing Webmaster Tools or Ahrefs account ownership, accepted sitemap state, crawl data, rankings, or AI citations.
- Verification: targeted tests passed 5/5 and full `pnpm test` passed 158 files / 2,953 tests. Governed Antigravity review approved exact code commit `a8962514` (`20261016T123652Z-cto-seo-lead-esteban-media-1792154213182901000-68496-f9c8536282f21b60`); it found no external writes, false ownership claims, parsing defect, or test regression. PR remains unmerged.

# 2026-10-16 — Finalized SEO measurement loop (implementation branch)

- Branch: `codex/measurement-loop-20261016`. Adds `scripts/esteban-seo-measurement-report.mjs`, a read-only Search Console query/page/query-page report using `dataState: final` and a three-Pacific-day holdback. State writes to `~/.local/state/esteban-media-seo-measurement/`; the durable note is `wiki/esteban-seo-measurement.md`.
- First manual production-data read: `pnpm seo:measurement:run -- --force` returned PASS on 2026-10-16 for 2026-09-16 through 2026-10-13 (55 query, 87 page, 101 query-page rows). This is discovery evidence only, not Maps/AI/lead/release impact.
- Also adds GBP source-CSV intake and fixed-coordinate Maps operations docs, plus a Monday 08:15 ET LaunchAgent and installer. The LaunchAgent is deliberately not installed until reviewed and merged into the canonical checkout.
- Validation: measurement fixtures 4/4 passed; ESLint passed; plist validation passed. No public GBP field or external account was changed.

---

# 2026-10-15 — Homepage camera service deck repair (PR #445, local branch)

- Owner correction: changing a project category must not force a phone visitor to scroll past another image card to find the selected services.
- Commit `b5e3e51b` on `feat/camera-pricing-chooser` keeps the camera visual, turns all four project choices into one 2 by 2 phone grid, and places the selected package list directly beneath it. The former duplicate per-category image banner is hidden; the service heading and canonical price live in the camera deck.
- It deliberately does not publish Esteban equipment facts. The camera is visual direction only until models, lenses, ownership and buyer-facing relevance are confirmed.
- Local verification: focused home tests `27 passed`; `pnpm typecheck`; `pnpm build` (407 static pages); analytics gate passed. Local 320px Chrome check switched Business from the deck and immediately rendered Growth ($640/mo) and Local Presence ($800/production day) without a separate category-service scroll.
- PR: https://github.com/gonzaloeaguilar-bot/esteban-media/pull/445. Antigravity visual review approved the code commit (`REVIEW_VERDICT: APPROVE`) under dispatch `20261016T031413Z-cto-web-lead-esteban-media-1792120453538779000-40736-7f5294834eb37004`; the docs-only head `4dcc0fd2` has freshly queued CI. No production merge/deploy is claimed.

---

# 2026-10-14 — Growth starvation internal links to /es/areas

- Rescued target route `https://estebanmorenomedia.com/es/areas` (`app/(spanish)/es/areas/page.tsx`) by adding 4 contextual internal links in body copy from earning pages:
  1. `/about` (`app/(english)/about/page.tsx`): contextual link with anchor `áreas de servicio`.
  2. `/` (`components/about-teaser.tsx`): contextual link in the "Local" highlight card with anchor `áreas de servicio`.
  3. `/guides/best-caption-styles-for-instagram-reels` (`lib/guides.ts`): contextual link in safe-zone section with anchor `áreas de servicio`.
  4. `/portfolio` (`app/(english)/portfolio/page.tsx`): contextual link in remote editing section with anchor `áreas de servicio`.
- Confirmed target `/es/areas` already links back to its section hubs (`/es` breadcrumb, `/es/servicios`, and individual area detail pages).
- Ran `pnpm lastmod:update` updating `config/page-lastmod.json`.
- Validated with `npm run typecheck --silent` and full vitest test suite `npm test` (156 test files, 2,939 tests passing).

---

# 2026-10-14 — Overnight round 7 (branch `loop/round-7`)

- 71 Spanish niche pages: the existing "¿Cuánto cuesta…?" answer is now its own H2 right after the short answer (was an h3 at heading 4-25, 55 of them inside the bottom fold). 16 lift their own `sections` entry (`spanishPriceSection`), 55 lift the niche cost answer (`NicheCostAnswer`, `NicheAnswers omitCost`). No words added; text-parity re-snapshotted after diffing: only the fold labels lost "y cuánto cuesta" / ", precios publicados", links/alt/JSON-LD unchanged.
- 10 pricing detail pages (EN/ES packages + real estate): visible Home / Pricing / <page> trail, WebPage + BreadcrumbList JSON-LD with ledger dateModified, visible Updated line (`components/pricing-trail.tsx`).
- `priceSentence` custom branch: "Quoted per project" / "Cotizado a medida" (was "Quote custom"); package meta falls back to whole include lines, not a bare price sentence.
- Caption guide `metaDescription` answer-first. Round-6 notes re-dated 10-15 -> 10-14.

---

# 2026-10-14 — Overnight round 6 (branch `loop/round-6`)

- Price H2 on the 5 GeoServicePage pages is now an explicit `pricingQuestion` ("How much does a Reels editor in Fort Lauderdale cost?"), not `serviceName.toLowerCase()`.
- `ServiceAnswerFirst` question: `esServicePhrase` (no "servicio de servicio de", "edición de Reels en <city>") and `enServicePhrase` (no trailing "service"); keyword and answer unchanged. Text-parity baseline re-snapshotted after reading the full diff (only those headings, Pembroke dates/section).
- ES subtitles guide: "¿Cómo hacer subtítulos para Reels?" + 2 FAQs; Boat Show titles (FLIBS + Miami, EN/ES) say "Video"; /portfolio 2 headings as questions; ES Pembroke Pines city Reels answer.
- Log rows 100+ in the vault page esteban-overnight-loop-2026-10-14.

---

# 2026-10-13 — Spanish areas contextual inbound link

- Local change: guide `editor-de-video-vs-videografo` links to `/es/areas` beside filming guidance.
- Evidence, scope and coordinator follow-up: `.ai/internal-links-es-areas-2026-10-13.md`.
- Typecheck, lint, 1,854 tests and build passed; generated HTML contains the new anchor exactly once.
- Not deployed; sibling review and external vault updates belong to the owning coordinator.

# Real product photography buyer path — 2026-10-11

- PR #361 adds one English real-shoot page for product photography, links it from the AI page and services hub, and registers sitemap/watch/inventory follow-up for November 11. Direct GSC read had 3 US impressions / 0 clicks for `miami product photographer` landing on the AI page; this is site visibility, not market volume.
- Rebased onto the 342-URL main (#348), preserving its inventory and adding the product page as URL 343. Node22 `pnpm check` passed: 128 files / 1,834 tests, build and 107-route text parity. Built raw HTML includes the real-shoot H1, contact and AI links, canonical `#business` Service schema, phone/email, updated date and no price claim. No production outcome is claimed.

---

# Integration: SEO/GEO wave + events hub + niche wave 8 — 2026-10-11

Branch `integration/seo-events-niches-20261011` from main `c17fd51`, merge commits only: `fix/seo-geo-audit-wave` → `feat/events-hub` (#339) → `feat/niche-wave-8`. Sitemap 284 + 26 + 16 + 16 = **342** (counted in the built sitemap); one freeze count/hash with all three dated owner-ordered entries; `WATCH_URLS`, sitemap/cohort/index-watch tests at 342. Event facts carried into `lib/llms-base.txt` (the generated `/llms.txt` route lists every URL). Wave 8 pages got the `#business` provider reference; `ServiceRelated` now drops cards into consolidated pages (5 wave 8 cards). Text-parity baseline regenerated after build: 0 words/links/headings lost vs main on 97 routes, 10 new routes. CTA dashboard regenerated. Gates: rail-kit, rail-adoption, lint (0 errors), typecheck, vitest (only `prospect-auditor-verifier`), build, text-parity (107 routes), events:check, dual-audience 32/32.

---

# SEO/GEO audit wave — 2026-10-11 (branch `fix/seo-geo-audit-wave`, pushed, no PR)

Implements the 15 "safe mechanical fixes" in `.ai/seo-geo-code-audit-2026-10-10.md` plus Esteban's owner decisions. Fixes 1-2 also shipped to main as #334; this branch is merged with main.

- **Sitemap 284 → 310** (owner decision): the 26 indexable-but-unsitemapped pages (12 growth-system, 10 daily tools, 2 case-study hubs, `/lens`, `/fort-lauderdale`) are listed via `inventoryAdditions20261010Paths` in `app/sitemap.ts`. Freeze count/hash + `ownerOrderedAdditions` entry (follow-up 2026-11-10), `WATCH_URLS`, sitemap/hub/consolidation tests updated. Hreflang declared in `languageAlternates` for every pair, including the 4 daily tool pairs that had only switcher pairing.
- **`/llms.txt` is now a static route** (`app/llms.txt/route.ts`): hand-written facts in `lib/llms-base.txt` + a page index generated from `sitemap()`. New sitemap pages (the niche/event pages other agents are adding) appear automatically; edit only the facts file. Tests: llms URLs ⊆ sitemap, every sitemap URL listed. Palm Beach line reworded to describe the existing pages without strengthening them; on-location filming stated as paid, scoped per project.
- **Schema**: WebPage + BreadcrumbList on every EN `/services/*` page (`buildServicePageNodes`); 70 inline `LocalBusiness` stubs → `{ "@id": "#business" }`; guides author/publisher → `#business` (no bylines yet, owner decision pending) + Article image; case studies author `#esteban` (body names him) / publisher `#business`; GBP URL removed from Person `sameAs`; VideoObject on the 8 case studies that embed YouTube.
- **Content (no new claims)**: `ServiceAnswerFirst` ("In short" / "En corto", prices from `PACKAGE_PRICES`) on GeoServicePage, the Spanish niche renderer and 47 EN pages; FAQs on 37 hand-written EN pages ported from their Spanish twins (`PORTED_SERVICE_FAQS`); contractor and plastic-surgery skipped (their ES FAQ makes a performance / security claim). Sibling rings for 23 EN + 40 ES hub-only pages; Palm Beach pages deliberately excluded.
- **Other**: hubs/related cards stop linking noindexed pages (82 → 31 links; the 31 left are on `/es/servicios`, `/es/areas`, `/es/guias`, `/es/editor-de-video-miami`, which text-parity pins, so removing links there needs an owner-approved non-additive baseline refresh); `/es/contacto` prerenders (`?source` read client-side); H1 on 6 tool pages; unique Reels H2s; brand suffix dropped when a title would pass 60 chars (not on parity-pinned `/es/<slug>`); portfolio descriptions ≤155 and `Portafolio:` ES titles; ChatGPT-User/Claude-User/Perplexity-User skip the `/`→`/es` redirect.
- **Text-parity baseline refreshed** with `node scripts/text-parity.mjs snapshot` after a full diff: 0 words/alt/headings/links lost on 97 routes; additions + JSON-LD hash changes only; `/es/contacto` added.
- **Left for later / other owners**: reels video-sitemap entries, reels `publisher` and the ES reel shelf (branch `feat/es-real-estate-reel-shelf`); visible bylines and page dates (owner decision pending); the templated `¿Para qué proyecto encaja?` H2 replacement and the ES-hub link removals (non-additive parity changes); `/areas`'s Palm Beach card copy still says "sub-city coverage is not yet published".
- Build note: `next/font` needs `NODE_USE_ENV_PROXY=1 pnpm build` in the sandbox. `app/__tests__/prospect-auditor-verifier.test.ts` fails only because the proxy blocks its live fetch.


---

# Local keyword demand release — 2026-10-11

PR #353 merged at `285af4530d31b9b36ef9ee8c44224ba0e6cec232` and Vercel production reached Ready. Direct canonical-domain checks returned HTTP 200 with the new English and Spanish restaurant copy, the Fort Lauderdale production/Reels links, canonical metadata, and working destination/contact links. A live phone screenshot confirmed a single home illustration caption after the rebase repair. IndexNow accepted 284 sitemap URLs (HTTP 200). The measurable input was 90-day Search Console site impressions, not local-market search volume; click/lead outcome is due 2026-11-08. Source and evidence: `~/obsidian-wiki/client-esteban-media/wiki/esteban-local-keyword-demand-gaps-2026-10-11.md`.

---

# Fort Lauderdale Reels search handoff — 2026-10-11

Branch `codex/esteban-reels-seo` updates the existing English `/services/reels-editor-fort-lauderdale` and Spanish `/es/editor-de-reels-fort-lauderdale` pages. Both now give a concrete, clearly hypothetical restaurant clip brief, distinguish editing supplied footage from separately scoped local capture, and point to published ML Colombia content without claiming customer results. The English Fort Lauderdale cost guide now links directly to the English Reels service; the Spanish guide already linked to its counterpart. The changed Spanish page alone was refreshed in the text-parity fixture. Source for the ML Colombia reference: `lib/portfolio.ts` (published social video, 24-second duration) and `messages/en.json` / `messages/es.json` (Esteban founded and led digital content for his own brand). No identical deliverable or performance result is asserted. Local gates: rail-kit, rail adoption, lint (0 errors), typecheck, all 1,576 tests, production build, and 97-route text parity passed; final raw HTML and independent review are recorded in the PR. Search clicks and leads remain future observations, not claimed outcomes.

# Cost guide and Fort Lauderdale expansion — 2026-10-11

- Branch: `codex/esteban-demand-links-20261011` from current `origin/main`. Scope: `lib/guides.ts`, two English Fort Lauderdale service pages. EN/ES guide uses `packageGuidePrice("presencia-local")`, with explicit production-day vs full-project price distinction and verified links. No new route.
- Evidence: BigQuery Esteban query table ends Oct 5; `video production miami cost` 7 impressions/0 clicks since Sep 1. Direct GSC API available through Oct 9. BigQuery sync log rejects DML because billing is disabled.
- CI correction: the first PR run failed a legacy phrase assertion in `app/__tests__/pricing-bands.test.ts` that required the old no-price answer. Replaced it with a stronger assertion tying the answer to `PACKAGE_PRICES["presencia-local"]` while requiring the full-quote disclaimer. The complete `pnpm check` then passed at the final diff.
- Gates: `pnpm check` passed before final dynamic price addition; targeted 267 guide tests and build passed after. The Spanish guides index reused the changed answer, so only its word fingerprint was refreshed; text parity now passes 97 routes. Analytics gate passed. Raw generated HTML link checks passed. Independent CTO-dispatched review attempted but provider rerouting ended in unsupported Codex CLI model; manual diff and source/route review completed. See vault [[esteban-bq-expansion-review-2026-10-11]].
---

# Root <html> hydration warning — 2026-10-11

Branch `fix/html-hydration-warning`. Every route logged "A tree hydrated but some attributes of the server rendered HTML didn't match" (the dev overlay's "1 Issue"): SiteChrome's motion gate and brand-moment boot set `class="rail-anim"` / `data-brand-moment` on `<html>` before React hydrates. Added `suppressHydrationWarning` to `<html>` in both locale root layouts and `global-not-found.tsx` (it covers that element's own attributes only). Reproduced on `/`, `/es`, `/pricing` and a 404 before the fix, 0 after. New guard `app/__tests__/html-hydration.test.ts`; `localized-layouts.test.ts` now matches the lang attribute instead of the exact tag string.

---

# Home: proof before pricing — 2026-10-10

Branch `fix/home-proof-before-pricing`. Both homes (`/`, `/es`) now render Hero → AudienceRouter → PortfolioTeaser → RealEstateReels (EN only; `/es` never had the shelf) → ClientReviews → PackagesSection (which still bundles real-estate plans, à-la-carte, 3 steps, FAQ + FAQPage JSON-LD) → KeepReading fold → ClosingCredits. Ordering only, no copy changes. `#packages` / `#paquetes` still live inside PackagesSection, so the hero CTA works. `app/__tests__/home-proof-before-pricing.test.ts` locks the order.
# Home unified type system — 2026-10-11

Branch `style/home-unified-type` (draft PR). UX review fix #3: the home pages used three headline voices (Oswald condensed caps, Geist 700 grotesk, Newsreader serif) and two price faces (Instrument Serif vs bold sans RailPrice). Now there is one of each, set from shared tokens declared on `body` in `app/globals.css`: `.em-h2` (Newsreader 400, `clamp(36px, ..., 52px)`), `.em-eyebrow` / `.em-eyebrow--inverted` (Geist 600 12px, 0.2em, `--em-accent-ink`), and `.em-price-figure` / `--words` (Instrument Serif 400 via the `Instrument_Serif` `--font-price` loader, 48–64px / words 36–48px, unit small in Geist beside it — owner choice, matching PR #318). Oswald is left only on the hero brand mark and the opening ident. The real-estate RailPrice is mapped through kit variables, so `vendor/` is untouched. Copy, order, imagery and CTAs are unchanged. Guard: `app/__tests__/home-type-system.test.ts`. Gates: rail-kit, rail-adoption, lint (0 errors), typecheck, build, text-parity (97 routes) pass. The only failing vitest is `prospect-auditor-verifier`, which needs live egress the container blocks.
# Home CTA, voice and fine print — 2026-10-11

Branch `fix/home-cta-voice-fineprint` (draft PR). One primary action, worded once: every quote/contact action on the home (header, hero, package cards, Starter tiles, real estate plans, à la carte items without a page, reel section + reel detail, closing credit) is a wa.me link labelled from `lib/quote-cta.ts` ("Get a quote on WhatsApp" / "Cotizar por WhatsApp") with a `data-cta` ending in `_whatsapp`. Per-card reel WhatsApp buttons removed (service link moved to the reel section header). Header CTA now opens WhatsApp site-wide (was /contact; /contact stays in the footer) — GA4 sees `contact_intent` (whatsapp) instead of `contact_cta_click` for that button. Removed SEO-facing review fine print and the visible "Updated <date>" stamps on illustration captions (illustrations and AI disclosure kept). Home copy standardized to first person singular; package FAQ questions now "you"-addressed (schema derives from the same strings). Hero caption no longer repeats the H1. `spanish-niche-text-baseline.json` refreshed for 97 routes: diff verified to be only the header label on 94 routes, plus Starter labels on 2 creator routes and the package/FAQ/CTA copy on `es/precios`. Gates: lint 0 errors, typecheck, build, text-parity PASS; vitest 1533/1534 (only `prospect-auditor-verifier` fails — live fetch blocked by the sandbox proxy, untouched by this branch). Obsidian notes not updated from this container.

# Annual events content section — 2026-10-10

Branch `feat/events-hub` (owner-approved by Esteban). New bilingual section for small businesses that exhibit at, sponsor or sell around recurring South Florida events: hub `/events` ↔ `/es/eventos` plus one EN/ES pair per event, rendered by the shared `components/event-content-page.tsx` (ServiceCraft, ServiceFaqs, ServiceInquiryRail, ServiceRelated, NumberedList, `buildServiceFaqSchema`). Page files are thin wrappers.
- **All event dates live in `lib/events.ts`** (`typicalWindow` + `nextEdition {start,end,confirmedSource,lastChecked}`), labelled as event-guide listings. Staleness is a reminder, not a merge blocker: `pnpm events:check [YYYY-MM-DD]` lists ended editions and exits 1; it runs weekly in `.github/workflows/followups-due.yml` (not in `pnpm check`), and pages hide ended editions at build time. Refresh every year; set `nextEdition: null` when the next edition is not listed yet. Miami Spice (ends 2026-10-31) and FLIBS (ends 2026-11-01) will show up in the weekly run first.
- Copy in `lib/event-content.ts`: no date literals, no hand-typed prices (priceSentence only), every page states non-affiliation and that Esteban has not filmed the event; on-location filming is a paid add-on scoped per project. Schema is WebPage/CollectionPage + Service + FAQPage + BreadcrumbList, never `Event`.
- Additive `EventSeasonLinks` cross-links (map `EVENT_CROSSLINKS` in `lib/events.ts`) on /services, /es/servicios and the yacht, restaurant, nightlife, event-video and corporate-event pages (EN + ES). Shared components gained optional `eyebrow`/`linkLabel` props and an opt-in accented Spanish inquiry copy (`accentedSpanish`); existing pages render unchanged.
- Inventory: sitemap, freeze count+hash, WATCH_URLS, llms.txt block and the 8 affected Spanish text-parity baselines updated (additive only).
# Niche wave 8 — eight bilingual pairs — 2026-10-11

Branch `feat/niche-wave-8` (pushed, no PR). Owner-approved buyer gaps, 16 new indexable URLs:
pre-construction condos, vacation rentals, insurance agencies (ACA/Medicare), mortgage brokers/loan officers,
immigration attorneys, churches (sermon clips), quinceañeras, dance studios/music academies/kids' activities.
- EN pages: `app/(english)/services/<slug>/page.tsx` on service-depth (`ServiceCraft`, `ServiceDeepDive`, `ServiceFaqs`,
  `ServiceInquiryRail`, `ServiceRelated`, `buildServiceFaqSchema`); hero carries a question `<h2>` with a 40–180-word answer
  (`NicheWave8Depth.answer`) and an honest proof line. Copy in `lib/service-depth-content.ts` / `lib/service-deep-dive-content.ts` (wave-8 blocks at the end).
- ES pages: `nicheWave8Pages` in `lib/spanish-site.ts`, rendered by `SpanishNichePage`; new optional `fitQuestion` replaces the generic
  "¿Para qué proyecto encaja?" heading. Proof/inquiry entries in `components/spanish-niche-page.tsx`.
- Prices only via `priceSentence()`; on-location filming stated as "paid add-on scoped per project" / "servicio adicional pagado que se cotiza por proyecto".
  Regulated duties (NMLS, carrier/Medicare disclaimers, Florida Bar review, minors' consent, music rights) attributed to the client.
- Wiring (grouped "niche wave 8" blocks): sitemap 284 → 300, freeze count/hash + ownerOrderedAdditions entry (follow-up 2026-11-11),
  index-watch `WATCH_URLS`, `lib/language-routes.ts`, `nicheWave8Hreflang`, `public/llms.txt` group, text-parity hub allowlist + 8 new baseline routes,
  `data/outreach/niches.json` (+8), CTA dashboard. Tests: `app/__tests__/niche-wave-8.test.ts`.
- Gates: pnpm check steps all pass except the known sandbox-only `prospect-auditor-verifier.test.ts` (live network); dual-audience gate 16/16 PASS.
- Expect conflicts with the concurrent llms.txt-generation and event-pages branches in sitemap/freeze/watch/llms/text-parity files.

---

# Spanish service-area contextual links — 2026-10-11 (local, uncommitted)

- Bounded dispatch: `cto-seo-lead` → implementation; verification owner `cto-qa-lead`. Base commit `94a63bb6dd6233fcad66339b6892d29f8933893c`.
- Added two body-copy links in `lib/spanish-site.ts`, from `/es/video-inmobiliario-coral-gables` and `/es/video-para-yates-y-hospitalidad-fort-lauderdale` to `/es/areas`. Anchor `área de servicio` is taken from the target H1. Both use the existing `SpanishNichePage` → `renderFormattedText` → Next Link path; no new component or route.
- Confirmed target at `app/(spanish)/es/areas/page.tsx`; its `/es` breadcrumb and `/es/servicios` return link already exist. All pre-existing copy/claims are preserved; only two navigational sentences are appended.
- Evidence correction: the target is already linked in existing source and production. Python HTTP/HTML reads returned 200 for the target and both source routes; `/es/servicios` already has four direct `/es/areas` anchors (including shared navigation). Existing backlog entries also record earlier reinforcement. Do not call this an orphan fix or infer indexing causation from zero impressions.
- The dispatch supplied no earning-page URLs; these sources were selected by contextual relevance and are not marked noindex in `config/cohort-consolidation.json`. Their GSC performance and the supplied zero-impression figures remain unverified in this bounded call.
- Read Graphify map `a825fa0827ef5d69d4cb084aee8658f215d3d0a82f455a9331dc129d17846c76` and shared context packet `9c7b3a53231f2834fb008555000dd1b6c8c4812879d0fbcf5a40d236bfe578b9`; traced both route wrappers through the shared renderer to the edited content.
- Verification: `npm run typecheck --silent` PASS; `npm test` PASS (119 files / 1,526 tests); `npm run lint` PASS (0 errors / 50 warnings); `NEXT_TELEMETRY_DISABLED=1 npm run build` PASS (349 static pages); `npm run rail-kit:check` PASS (100 files match the pinned kit); Rail adoption PASS within the full test suite. First full test attempt hit one existing rendering-test timeout while the build was running; the unchanged suite passed on rerun after the build finished, with no timeout/config changes.
- `npm run text-parity` PASS (97 routes). Updated only the two affected word fingerprints in the existing fixture, after verifying the exact added sentence tokens and byte-equivalent headings, alt text, destination sets and JSON-LD; all other route fingerprints are unchanged. A source comparison also confirmed that removing the two new sentences restores the original `lib/spanish-site.ts` exactly.
- Raw boundary: parsed generated HTML and used `curl --fail --silent` against the local production server on port 32361 for both sources and `/es/areas`. Each source has exactly one paragraph anchor labeled `área de servicio` to the target; target H1, `/es` breadcrumb and `/es/servicios` return link pass. Server stopped after verification. Phone/desktop visual review is pending with the coordinator; no layout or component behavior changed.
- Dependency setup: `npm ci` rejected the pre-existing package-lock mismatch; used the declared frozen pnpm lockfile without changing manifests/locks. Runtime logs remain ignored under `node_modules/.internal-links-cache/` (`tests-rerun.log`, `lint.log`, `build.log`, `rail-kit.log`).
- Next-role request, before release: coordinator dispatches sibling Antigravity review and Claude/cto-qa-lead verification, including rendered phone/desktop link checks, then handles PR/release and vault/registry updates. This call makes no external writes, provider calls, deployment or ranking claim. Coordinator should repair the recurring orphan selection/missing earning-page evidence before the next scheduled attempt; detector changes are outside this workspace scope.

---

# US-Spanish Money Pages Deepening & /es/editor-de-video-miami — 2026-10-07 (local, uncommitted)

Branch `feat/es-us-spanish-money-pages`. Deepened US-Spanish money pages (`/es/editor-de-reels-fort-lauderdale`, `/es/editor-de-reels-miami`, `/es/editor-de-video-corto-para-redes-miami`), added contextual cross-links and guide links, and created the Spanish-first landing page `/es/editor-de-video-miami` (sitemap count: 284).
- Restored Spanish diacritics on Reels money pages and improved lead/descriptions.
- Derived all price figures directly from `PRICING_BANDS` in `lib/pricing.ts` (social, youtube, corporate) with no hardcoded price literals.
- Added cross-links between FTL Reels, Miami Reels, Short-form video hub, and Miami Editor.
- Added contextual entry links in `/es/videografo-en-fort-lauderdale`, `/es/produccion-de-video-fort-lauderdale`, `/es/videografo-en-miami`, `/es/reels-para-negocios-miami`, and guides (`/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale`, `/es/guias/como-elegir-un-editor-de-video-en-miami`).
- Updated indexable inventory freeze (`approvedSitemapUrlCount: 284`), search console index watch (`WATCH_URLS` length: 284), and sitemap tests.
- Dual-Audience Gate PASS on all 4 target pages: `es/editor-de-reels-fort-lauderdale.html` (4 in-band, 0 oversized), `es/editor-de-reels-miami.html` (4 in-band, 0 oversized), `es/editor-de-video-corto-para-redes-miami.html` (3 in-band, 0 oversized), `es/editor-de-video-miami.html` (6 in-band, 0 oversized).
- Verification: `npm test` (106 files / 1160 tests PASS), `npx tsc --noEmit` (PASS), `npm run lint` (0 errors), `npm run text-parity` (97 routes PASS), `analytics-gate` (PASS).

---

# Food and places creator pair — 2026-10-07

Branch `feat/food-places-creator-launch`. New EN/ES service routes (`/services/food-and-places-creator-video-editing-miami`, `/es/edicion-de-video-para-creadores-de-comida-y-lugares-miami`) join creator editing and restaurant editing: reciprocal body/related links, hreflang pair, sitemap + inventory freeze + index-watch entries, package-derived prices (never hardcoded), FAQ schema, real portfolio proof (Bar Door Monkey, ML Colombia). Service-interest tracking is opt-in for this pair; lens telemetry gained its two missing `cta_click` params so the repo analytics gate passes. Local gates: 1,086 tests, build, analytics gate PASS, dual-audience gate PASS (EN 5 in-band / ES 5 in-band).

---

# Lead persistence — 2026-10-07 (local, uncommitted)

`lib/lead-store.ts` now maps lead fields into `esteban_leads`, inserts through Supabase before optional Resend delivery, and marks accepted email best-effort. `/api/lead` returns 503 in EN/ES if neither storage nor email accepts the submission; successful persistence returns the database row ID. Rejected submissions no longer emit a successful CDP ingestion event. JSON validation, network timeouts, test-row tagging and privacy-safe failure logging are covered.

Verified in this worktree: targeted Vitest 64/64; `npx --no-install tsc --noEmit` exit 0; `npm test` 1,131/1,131 across 103 files; changed-file ESLint exit 0. No `.env.example` exists. Required server variables: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`; Resend remains optional.

No commit, deployment, live database write, notification send or independent provider review occurred in this bounded implementation. The coordinator owns sibling Antigravity review, Claude/cto-qa-lead verification, remaining release checks and a tagged production submission/readback before claiming incident closure. External vault and registry writes are reserved for the coordinator under this dispatch's worktree-only policy. Full evidence and next actions: `.ai/lead-persistence-2026-10-07.md`.

# Favicon cache refresh — 2026-10-03

Owner reports the Vercel favicon again. Current live root assets already contain Esteban’s terracotta e; the head still declares the original /favicon.ico URL. This repair gives all browser icon declarations explicit brand-specific paths in both root locales while preserving byte-identical legacy assets for bookmarks/schema. scripts/generate-brand-icons.py owns both sets. Existing glyph legibility tests plus metadata/alias tests guard the recurrence. Browser cache is a plausible cause, not directly proven. Delivery and production evidence: Obsidian esteban-favicon-refresh-2026-10-03.

# Index-watch neutral URL follow-up — 2026-10-01

Branch: `feat/esteban-growth-watch-hardening`. This pass finishes Top 20 actions 18/19 by making the Search Console index-watch loop remember neutral/excluded URLs instead of only printing the current run.

- Added `neutralWatch` state to `scripts/search-console-index-watch.mjs`: each current `NEUTRAL` URL stores first seen, last seen, days neutral, coverage state, and last alert time.
- Added a seven-day warning path: if a URL stays neutral for 7+ days, the loop emits `neutral_seven_day_watch` and renders a "Neutral URLs older than 7 days" table in the managed Obsidian note.
- Added recovery cleanup: when a watched neutral URL returns to `PASS`, the neutral-watch record disappears while the existing `reindexed` alert path still fires.
- Added validation and backfill for older state files so the current 63 neutral URLs are brought under watch the next time `index-watch:status` or the scheduled loop reads state.
- Verification: `pnpm exec vitest run scripts/search-console-index-watch.test.mjs` passed with 28 tests, and `pnpm index-watch:status` reported `indexed pass 193 neutral 63 fail 0 unknown 0`, `pendingNotificationCount 0`, and `neutralWatchCount 63` from `/Users/gonzalo/.local/state/esteban-media-index-watch/latest.json`.

---

# Rail/common component adoption loop — 2026-10-01

Branch: `feat/esteban-rail-adoption-loop`. This pass creates the durable path for Esteban or his AI to contribute without hand-rolling dense page sections.

- Added `.ai/service-page-template.md` for AI contributors: new service-page depth should use `components/service-depth.tsx` (`ServiceCraft`, `ServiceFaqs`, `ServiceRelated`, `buildServiceFaqSchema`) and keep analytics hooks as `data-section` / `data-cta` instead of one-off markup.
- Added `app/__tests__/rail-adoption.test.ts` plus `pnpm rail-adoption:check`. The gate scans `app/**/page.tsx`, allows known shared renderers and legacy gaps, and blocks new dense public page files that do not use common components or an approved shared renderer.
- Migrated `/services/yacht-hospitality-video-fort-lauderdale` as the reference page. Depth copy now lives in `YACHT_HOSPITALITY_DEPTH` in `lib/service-depth-content.ts`, while the page renders shared service-depth components and FAQ JSON-LD through the shared builder.
- Added `.github/workflows/rail-adoption.yml` on a weekly Tuesday schedule plus manual dispatch, and added the adoption gate to `pnpm check`.
- Current audit snapshot: 192 `page.tsx` files; 95 direct Rail/shared/service-depth imports; 80 thin wrappers around shared renderers; 17 likely hand-rolled page files remaining. See `.ai/rail-common-component-adoption-audit-2026-10-01.md`.
- Verification: `pnpm check` exit 0 on 2026-10-01. It ran `rail-kit:check`, `rail-adoption:check` (3 tests), lint (46 existing warnings, 0 errors), typecheck, `vitest` (91 files / 907 tests), production build (323 static pages), and `text-parity` (87 routes keep every word, heading, link and schema blob).

---

# Real estate monthly plans — 2026-09-30

Branch: `feat/real-estate-monthly-plans`. New section under the four packages (home `/`, `/es`, `/pricing`, `/es/precios`) showing the three PUBLIC monthly plans (Essential / Plus / Premium). Figures live in `lib/pricing.ts` (`REAL_ESTATE_PLANS`), words in `lib/real-estate-plans.ts`.

- **Deliberately NOT published:** the photo ladder and the monthly size-surcharge ladder from the same guide. `app/__tests__/services-config.test.ts` blocks them because they are a client's negotiated terms and the repo is public. Do not add them, and do not edit that guard to make a change pass.
- The per-shoot rate card (`REAL_ESTATE_MEDIA`) is unchanged. The guide's "extra properties are billed at the prices above" line was left out because it refers to the private ladder, not the public card.
- `es/precios.html` in `spanish-niche-text-baseline.json` was refreshed (one line). The diff was verified purely additive: 0 words, headings, links or JSON-LD lost.

---

# Current bounded implementation — 2026-09-30

Branch: `feat/commercial-cda87cb0f3ffa017-1-r0930`. Answered commercial buyer query: "Which video editors in Fort Lauderdale should a small business hire for social media videos and reels? Compare specific providers and cite their websites." (Prompt ID: `43ff69cb33a8dd094cf93b7a10c211010ccde15c2e6ea8f8c346e77baa090e37`). Deepened `/guides/video-production-cost-fort-lauderdale` and `/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale`, updated `/fort-lauderdale` landing page, verified all build/text-parity/analytics gates. PR opened for independent review.

---

# Engineering handoff — esteban-media

## 2026-10-28 — Google Calendar availability action (local candidate)

- Branch: `feat/esteban-google-booking-20261028`, worktree `/Users/gonzalo/code/esteban-google-booking-20261028`, based on `origin/main` `0bc69bdc`.
- `lib/site.ts` centralizes the verified public Google Calendar booking URL. `components/contact-cta.tsx` adds the optional EN/ES homepage availability action and both dedicated contact pages add the same quiet link, while WhatsApp remains primary. `lib/google-analytics-script.ts` records the destination as `booking`; no personal data is sent.
- Added `app/__tests__/google-booking-flow.test.ts`. Local checks: targeted booking test 6/6 passed; `pnpm lint` 0 errors / 22 existing warnings; `pnpm typecheck`, `pnpm rail-adoption:check`, analytics gate and `git diff --check` passed. A complete `pnpm build` exited 0 and generated 608 static pages. Browser reads at `http://127.0.0.1:3210/contact` and `/es/contacto` confirmed the visible localized action and correct Google Calendar URL.
- Independent code review passed after it required adding the booking path to both dedicated contact routes. PR, deployment and production verification are pending. Do not call this live yet.

Last substantive session: **2026-09-24**, growth-starvation internal link reinforcement for `/es/areas` on 6 Spanish interactive tool pages.
Full record: `~/obsidian-wiki/client-esteban-media/wiki/esteban-sesion-rediseno-y-movimiento-2026-09-18.md`

## In production

`aefd808` 70 Spanish niche routes as cards · `adc592b` homepage portfolio rail ·
`dc976a0` the real cartel (tall poster cards, 293×375 ratio 1.28 on a phone, 68% photo).

## Open, deliberately unmerged

**PR #213 — motion** (entrance, page veil, scroll reveal, cartel shimmer). Gates green,
verified in Chromium + WebKit. Not merged because it runs before paint, touches every
page and can cover the viewport — the only change that day with no independent review.
Merge when Gonzalo says.

## The three gates this repo now carries

1. `pnpm rail-kit:check` — the vendored kit is sha256-pinned at `57a13c627458`.
   **Never edit `vendor/rail-kit/` directly.** Change it in `~/code/rail-kit`, run
   `node scripts/sync-rail-kit.mjs`, commit the diff. 14 other checkouts vendor it —
   run `node scripts/consumers-report.mjs` there before renaming anything.
2. `pnpm text-parity` — compares BUILT html against
   `app/__tests__/fixtures/spanish-niche-text-baseline.json`. Additions are ALLOWLISTED
   in `scripts/text-parity.mjs` (`ALLOWED_ADDITIONS`), not forbidden: adopting a
   component that speaks always adds its own UI strings, and you cannot add a picture
   without adding its alt. Anything outside the list fails. 12 negative controls in
   `app/__tests__/text-parity-gate.test.ts`.
3. `moonlight-public-identity.test.ts` — **the operator's name must not appear in
   source.** It failed three times on CSS comments attributing design decisions. Keep the
   rationale, write it unattributed.

## Things that will bite

- **The cartel is a SKIN, not the kit.** `.em-cartel` in `app/globals.css`, ported from
  `~/code/gonzalotech-artifacts/danielzea-site/css/components/cartel.css`. The kit is
  brand-neutral and text-first on purpose; the brand lives in the skin.
- **The stills are 16:9 and mostly website screenshots.** Do NOT crop them to a portrait
  frame — a 4:5 centre crop keeps 45% of the width and makes the headlines inside them
  illegible. The FRAME carries the poster proportion; the picture stays whole.
- **Next navigates on the client.** `documentLoadsDuringNav: 0`. Any pattern that relies
  on a second document — head-script handoffs, sessionStorage relays, prefetch-the-next-
  document — is dead code here. The veil is driven by `usePathname`.
- **Verify servers before measuring.** Two false readings came from a stale server and
  from a *different project* answering on a reused port. Start on a verified-free port
  and read the `<title>` before trusting any number.

## Blocked on the client, not on code

1. A scanned signature + one sentence in Esteban's own words → makes the entrance his.
2. Turnaround, price band, on-location availability → the TL;DR facts. Persona UAT found
   the copy hedges instead of answering, which reads as evasion to a human AND gives an
   answer engine nothing to cite. Same defect, two symptoms. Never invent these.

## Next, by value

1. "En corto" TL;DR blocks (needs the three facts above).
2. Hero CTA sits at y=765 on a 667px viewport — below the fold, untouched across four PRs.
3. ~65 English service pages are hand-written one-offs; extract a template before they
   can receive any of this.

## 2026-10-03 — Floating navigation safe-area repair

The shared floating bar inherited home-indicator padding inside its pill while cinema.css already included the inset in the outside lift. Adopted a narrow upstream rail-kit maintenance commit b7d62ca (from this consumer's existing pin), preserving all unrelated vendored components. The shared fix removes floating interior padding, preserves safe clearance outside, includes lift in the spacer and remeasures viewport changes. The hide transform now includes the lift so the shorter bar completely leaves the screen.

Verified: pnpm check EXIT 0 (939 tests, 3 adoption tests, 90-route text parity); shared browser fixture passes 375x667, 390x844 and 1280x800 with 0/34/0 simulated insets, original-defect negative control fails. Local built site: height59.5/padding0, external44/spacer104, hidden top868 in viewport844, Search opens and Escape closes. Physical iPhone unverified. Evidence: /Users/gonzalo/code/nav-safearea-evidence/. Claude OAuth expired; no Claude verification. Shared main's unrelated token-map audit failure is not part of this consumer backport. Production status to be recorded after PR checks.

## 2026-10-03 — Illustrated audience and monthly plans

Owner requested images/video/illustrations for the two plain commercial sections and approved the working illustrated concept with “Push”. The production implementation uses shared RailPlaybill/RailPlayer/RailSegmented/RailPrice, three labeled concept illustrations, a real published project video, optional original audience explanations and one monthly-plan selector. Prices, WhatsApp text, all inclusions and conditions remain sourced from the existing pricing modules. All plans remain available without JavaScript.

`pnpm check` passes with Node 22: 943 tests, 3 adoption checks, build/typecheck/lint and 90 parity routes. Only the authorized Spanish pricing snapshot changed; its link set and JSON-LD hash are unchanged. See `.ai/illustrated-commercial/README.md` and the project vault's `esteban-visual-commercial-cards-2026-10-03.md` for browser evidence, provider limits, review and delivery status. Other checkout work is preserved.


## 2026-10-03 — real-estate plan identity and interactive miniature illustrations
Owner correction after PR279: real-estate chapter needs explicit identity; every plan needs different creative; illustrations should animate and respond to touch. Branch `fix/real-estate-plan-distinction` preserves canonical prices/terms/links. Uses shared RailDisclosure/RailPlayer/RailSegmented/RailPrice; local brand composition, no vendor fork. Source artwork map has metadata/hash regression. Visual direction saved in shared reference index and project vault, owner explicitly likes its playful quality. Tests944/94 PASS; build PASS; only es/precios text fixture refreshed after identical links/JSON-LD assertion; parity90routes PASS. Chrome/WebKit375/390/1440 actual interactions, no-JS, reduced motion, raw four routes and scoped axe0 PASS. Production verification follows PR promotion; Claude lane unavailable, do not claim its approval. Evidence: ~/code/esteban-plan-distinction-20261003/evidence; durable note esteban-plan-distinction-2026-10-03.md.

# Illustrated à la carte — 2026-10-03
Owner requested extending the playful illustration treatment to single-project services, using the current workflow. ALaCarteSection composes pinned RailDisclosure with six distinct generated miniatures, service-specific finite touch effects and preparation guidance. Exact labels/notes/hrefs remain sourced from lib/packages.ts; direct links work without opening a card. EN/ES, no-JS visibility and reduced motion are covered. No commercial facts changed. Provenance: .ai/illustrated-commercial/carte-assets.json. Full local and production verification/review links are recorded in the project vault note esteban-a-la-carte-illustrations-2026-10-03.
# Fort Lauderdale production page search handoff — 2026-10-11

The 2026-09-10 through 2026-10-09 live Search Console query/page read showed 18 impressions/0 clicks for `video production services` and 17/0 for `fort lauderdale video production`, both on `/`. The exact `video production fort lauderdale` query had 3 impressions/0 clicks on `/services/video-production-fort-lauderdale`. The homepage already carries a service-first title test from October 6, while PR #343 changes its visual path; this branch only fixes the production service page. Its hero previously exposed an internal SEO explanation. It now points to the published Bar Door Monkey portfolio video, states that project was filmed in Miami, and gives a Fort Lauderdale visitor a concrete way to start a quote. The Spanish counterpart already links to published projects and needs no source change. Verification and PR state are in the Esteban SEO gap plan note.

# Homepage reel carousel visual pass — 2026-10-11

In this worktree, `components/real-estate-reels.tsx` and `app/globals.css` now present the sharp waterfront tower reel first, remove the dark wash over the poster row, and give cards a subtle border/depth. The separate homepage/page and portfolio edits already present in the worktree were not changed for this pass. Local phone browser inspection covered EN/ES at 390×844; the first reel player opened and closed. After restoring the original intro copy, `pnpm check` passed 1,576 tests, build, and 97-route text parity. Commit `640e1c9` is pushed to open PR #343. CTO Antigravity review dispatch rerouted and failed before returning a review; independent review and production verification remain pending. See Obsidian `esteban-reel-carousel-visual-pass-2026-10-11.md`.
# Photography offer truth correction — 2026-10-11

PR #357 merged at `f81fb665b1668333a20d200cab2750806d62c24e` after the owner-confirmed photography correction. It adds a scoped photography item to shared Spanish services and links it to the photographer page; My D'ler remains labeled visual brand work, not a photo shoot. Full `pnpm check` on Node 22 passed: 1,572 tests, lint 0 errors, typecheck, build 349 pages, text parity 97 routes. GitHub validate and Cortex evidence checks passed. Vercel deployment succeeded; fresh canonical GETs of `/es/fotografo-en-fort-lauderdale` and `/es/servicios` both returned 200. Raw photographer HTML has `Esteban ofrece fotografía`, the service link, and no stale pending statement; the services page has the photography anchor and reciprocal link. Both photographer JSON-LD graphs lack stale text. Contact destinations shown in raw HTML are WhatsApp `13054974478`, `esmolopez@gmail.com`, and `tel:+13054974478`. Independent read-only source review passed. Antigravity CTO review dispatch was refused at provider cooldown. Search and inquiry lift await observation.

# Spanish Fort Lauderdale Reels guide link — 2026-10-11

Branch `codex/esteban-reels-guide-link-20261011` from `origin/main` at `9903c2a`. A fresh authenticated GSC query+page read for 2026-09-10..2026-10-09 showed the Spanish Fort Lauderdale editor query reaching both the EN Reels page and the ES editor-vs-videographer guide, while the latter linked onward to Miami services. Changed one shared guide paragraph to link the existing `/es/editor-de-reels-fort-lauderdale` service for Broward footage and `/es/produccion-de-video-fort-lauderdale` for filming instead. Both live targets returned 200; the Reels page has its own canonical and reciprocal en-US/es-US alternates. Final `pnpm check` passed, including 1,576 tests, build, and 97-route text parity; built Spanish guide HTML contains both links. Analytics gate and `git diff --check` passed. Antigravity dispatch was attempted through the CTO gate but the required provider was unavailable for 97 minutes; independent alternate code review PASS 96/100 on final source. No production deployment or outcome lift is claimed.
# GEO offer clarity — 2026-10-11

Branch `codex/esteban-geo-offer-clarity-20261011`. The home service card now says the approved Starter price is per video, and the Spanish home description makes the same unit and Spanish service explicit. The amount still comes from `lib/pricing.ts`. `pnpm check` passed: 1,573 tests, build, and 97-route Spanish text parity. Google Business Profile's Video editing service was saved with a from-$100 price and a supplied-footage, Spanish-first description; Google said it will publish shortly, so public visibility is pending. See the 2026-10-11 recommendation probe in the Esteban vault.

---
# Microsoft Clarity readiness — 2026-10-16

Configuration-gated conversion-observability implementation is present locally, inactive by default: `components/microsoft-clarity.tsx`, `lib/microsoft-clarity.ts`, conditional EN/ES privacy disclosure, and `docs/microsoft-clarity-activation.md`. It only renders when Vercel supplies a valid `NEXT_PUBLIC_CLARITY_PROJECT_ID`; the browser script exits for previews/noncanonical host, bots/automation, Global Privacy Control and Do Not Track. No account, project ID, Vercel configuration, deploy, or visitor data was created. Full `pnpm test` passed 156 files / 2,943 tests; typecheck passed; changed-file lint has 0 errors (one existing `beforeInteractive` warning in `site-chrome.tsx`). Next: governed independent review, merge, then owner adds the production variable and performs the written live verification. Durable evidence: `[[esteban-microsoft-clarity-readiness-2026-10-16]]`.

## 2026-10-20 — guarded shared-inbox website acknowledgement (local branch)

- Branch `feat/shared-inbox-lead-agent`, commit `63d61377`, adds `lib/lead-email.ts` and four focused tests. Website leads first notify Esteban; a bilingual receipt reply is sent only when `LEAD_AUTOREPLY_ENABLED=1` and a working Resend sender is present. The reply collects goal/date/location/references and explicitly does not confirm price, scope, or availability. Test submissions send nothing.
- `pnpm test` passed 164 files / 3,465 tests; `pnpm typecheck` passed; `pnpm lint` had 0 errors and 22 pre-existing warnings; `analytics-gate.py` passed after syncing the required vendored tracker. The initial independent review rejected only because that tracker was stale; its safety findings found no acknowledgement or privacy defect.
- This is not a live email agent: the configured Resend credential must be repaired and a real mailbox (rather than forwarding-only alias) connected before merge/activation and a real receive → acknowledgement → Esteban alert → daily-report probe can be claimed.
# 2026-10-16 — Camera Bench native-swipe gallery (local, awaiting PR)

## 2026-10-28 — PR #579 mobile Camera Bench correction

- The owner reported the public iPhone card still looked too tall and crowded. That is expected because PR #579 was not merged; the earlier work was largely desktop-focused.
- Commit `4e0ce595` is pushed to `fix/desktop-camera-polaroids-20261028` / PR #579. It changes only the mobile Camera Bench CSS and regression test: shorter image stage (224px), compact name band, control moved into the photo corner, narrower second-card teaser and shorter opened-facts panel.
- Evidence: focused `camera-kit-method` test passed 5/5 before branch migration; `git diff --check` passed in the isolated repair checkout; remote ref resolved to `4e0ce595127e620fec789397253df79cb4b84207` after push. A full suite attempted from the isolated checkout failed dependency resolution for React/Next/lucide due the checkout lacking linked node modules; do not call it green. Browser automation transport closed before a new 390px screenshot.
- Required continuation: wait for the PR head and checks to refresh, obtain an independent visual verdict, merge only after that, then inspect canonical `https://estebanmorenomedia.com/#camera-kit-en` at 390x844 in both closed and expanded Sony state.

## 2026-10-28 — Homepage project chooser composition correction

- Commit `f345ec28` turns the full chooser panel into one camera body. It removes the small inset camera shell and its fake controls, uses the full project-grid measure, and mounts the supplied lens directly on the body.
- Local Playwright evidence: `/tmp/esteban-camera-chooser-wide.png` is 1088x250 at 1440x900; `/tmp/esteban-camera-chooser-phone.png` is 358x220 at 390x844 with no horizontal overflow. Focused `home-packaging-human` passed 34/34, typecheck and `git diff --check` passed. Build began but did not complete during the command window; do not call it passed.
- Remote PR branch resolves to `f345ec288b9bb4b83f2e5d0ed95ee29acf74641e`. Still require independent review, merge/deploy, and canonical public checks.

## 2026-10-28 — Camera material details

- Commit `85a21ee9` adds a subdued leather grain to the continuous camera body and tablet/desktop-only finder, knurled dial, shutter button and grip. They remain part of the same body rather than reconstructing an inset camera.
- Local desktop visual capture: `/tmp/esteban-camera-chooser-leather.png`. Focused `home-packaging-human` passed 34/34; typecheck and `git diff --check` passed. Remote head was verified as `85a21ee90f9e66a51aa28a97f533307d8f84217e`.

- Owner asked for a more impressive, touchable whole-camera experience after the paired product tiles shipped in PR #469.
- Branch `feat/camera-bench-interactive` changes `components/camera-kit-method.tsx` and `app/illustrated-commercial.css` into a native horizontal scroll-snap shelf. One camera fills a slide; the next camera remains visibly reachable. Each slide retains its server-rendered native `<details>` disclosure and shared name, so Sony/Canon details remain mutually exclusive.
- No new equipment, lens, lighting, delivery, ownership, or performance claim was added. Existing manufacturer images and specifications remain the only camera facts.
- Local evidence: `pnpm test` 162 files / 2,981 tests passed; `pnpm typecheck`, `pnpm lint` (60 pre-existing warnings), `pnpm build`, `pnpm rail-adoption:check`, `git diff --check`, and raw local HTML check passed. Antigravity visual-direction review approved (`/tmp/camera-bench-swipe-agy.txt`). Production HTTPS phone interaction verification is still required after merge.
## 2026-10-24 — AI chooser visual repair released

- PR #541 (`fix(home): replace small AI card image`) replaced only the fifth chooser card's FLAS screenshot with `/portfolio/gains-from-geebs.jpg`; it preserves the AI, web and visibility route, offers and services from PR #540. Source `29d2ac25`, merged `91c79f3647fbbf780ba8151b7d726e70eccd5792`.
- Verification: focused Vitest 37/37, typecheck, lint (0 errors; existing warnings); 390x844 local visual check. PR validate `40120096085`, quality evidence `40120429510`, main CI `40120461083`, and IndexNow `40120461062` passed. Production deployment `7302642368` succeeded; canonical `/es` returned HTTP 200 with `gains-from-geebs.jpg` and the card's Spanish label.
- No measured inquiry, ranking, citation or revenue change. Durable vault entry: `client-esteban-media/wiki/esteban-home-ai-seo-chooser-2026-10-24.md`.
# 2026-10-23 — Owner-authorized real-estate social reel carousel (local branch)

- Branch `feat/real-estate-social-reel` adds the owner-supplied published Instagram social edit as the first, self-hosted item in the existing real-estate carousel. The local MP4 is 576x1024 and 22.866667 seconds; it has a local poster. No Instagram embed, client/property name, sale claim, homepage-hero swap, or new visitor flow was added.
- `lib/real-estate-reels.ts` remains the shared source for the card, player, VideoObject JSON-LD, and video sitemap. It now stores each reel publication date; visible inventory is seven. `config/page-lastmod.json` was regenerated for the two affected service pages and the Spanish parity baseline was refreshed after the intentional count changes.
- Local evidence: lint passed with 0 errors and 22 existing warnings; typecheck passed; 165 test files / 3,470 tests passed; analytics gate passed (12 emit sites / 11 events); build, text parity (194 routes), rail adoption (3/3), and `git diff --check` passed. Browser checks showed desktop and 390px player playback advancing from the self-hosted MP4.
- Local commit `ac9d927f` records the implementation. No PR, merge, deployment, or production verification exists. Required independent-review dispatch is blocked by its recorded context/usage gate after three attempts; do not bypass it. Next owner clears that governed dispatch state, obtains review, then releases and verifies both live player sizes.

# 2026-10-23 — Combined owner-media release candidate

- The candidate adds native `autoPlay` to the existing muted, looping, inline homepage hero video and a regression test in `app/__tests__/home-anchors-resolve.test.ts`. It preserves the existing poster, text, actions, `CinemaHeroMotion` visibility pause, and reduced-motion gate.
- It also includes the previously committed owner-authorized social-reel carousel item. Browser verification on the generated local build showed the hero at `autoplay: true`, `muted: true`, `loop: true`, `paused: false`, with advancing time; the carousel shows seven items and plays the new local MP4 in place at phone size.
- Release-candidate checks: lint 0 errors (22 existing warnings), typecheck passed, `pnpm test` passed 165 files / 3,471 tests, analytics gate passed, build produced `BUILD_ID=FjQMM2xegeGaLVeiriBCY`, text parity passed 194 routes, and rail adoption passed 3/3. A governed review dispatch was attempted but did not reach a provider because its review configuration rejected the initial requests; no review verdict exists.
- User explicitly requested production release. After the branch is pushed and CI is green, verify the live home autoplay and the real-estate reel player at desktop and 390px. Do not claim conversion impact from this release.
## 2026-10-23 — The Great Reviewer iPhone 18 content case (local)

- Branch: `feat/youtube-content-case-20261023`.
- Added `public/portfolio/great-reviewer-iphone-18.jpg`, extracted from the original 1080×1920 vertical Reel supplied in the The Great Reviewer iMessage group on 2026-09-28 at 23:14. The Content Creator route now uses this real Reel still with its existing interaction treatment.
- Added bilingual portfolio project `great-reviewer-iphone-18` linked to the public YouTube video `BDRru8eXaj4`. Copy makes no reach, commercial, or audience claim.
- Verification: `pnpm test` passed 167 files / 3,489 tests. Browser QA passed on 375×667, 390×844, 1440×900. `pnpm check` got through lint, typecheck, tests, build, and indexability, then the global Spanish text-parity gate reported 28 known snapshot differences in unrelated existing routes. Do not refresh that global fixture without reviewing those separate changes.
- Next: obtain an independent diff review, commit, create PR, merge only after remote evidence, then verify public `/portfolio/great-reviewer-iphone-18`, `/es/portafolio/great-reviewer-iphone-18`, and the 390px Content Creator expansion.
# 2026-10-23 — Growth-starvation internal links for /es/evaluacion (local candidate)

- Scope: added four contextual body-copy links to the existing Spanish `Diagnóstico de Estrategia de Video` at `/es/evaluacion` from `/` (via `components/about-teaser.tsx`), `/about`, `/areas`, and `/contact`. The target already returns to its Spanish section hub through the visible `Inicio` breadcrumb to `/es`.
- Ledger: `pnpm lastmod:update` refreshed the generated existing entries for `/about`, `/areas`, and `/contact` in `config/page-lastmod.json`; the homepage component does not own a page-ledger entry.
- Local evidence: `npm run typecheck --silent` and the required `npm test` acceptance run passed: 167 test files, 3,489 tests. `git diff --check` passed. Not committed, independently reviewed, deployed, or production-verified. Next: `cto-qa-lead` reviews the exact diff; after an authorized release, confirm the four canonical rendered links and the target breadcrumb in production. `cto-seo-lead` owns a later comparable GSC read; no indexing, click, ranking, citation, inquiry, or revenue effect is claimed.
# Free capture score — 2026-10-24

- New read-only `scripts/free-capture-score.mjs` ranks settled Search Console query-page rows with transparent demand, reachability, click-opportunity, and recorded AI-citation inputs. It is deliberately not a proprietary difficulty metric and leaves SERP resistance unmeasured without a reproducible source.
- Command: `pnpm seo:capture-score`; sources default to the local settled Search Console snapshot and the portfolio citation ledger. No paid APIs, page edits, or external writes.
- Verified: focused test (4/4), full `pnpm test` (169 files / 3,499 tests), lint (0 errors), typecheck, and production build completed. Two governed independent Antigravity verifier records approved: `20261024T150601Z-cto-qa-lead-esteban-media-1792854362550307000-49201-f1b5cbd2742c47f2.json` and `20261024T150823Z-cto-seo-lead-esteban-media-1792854504094440000-56254-c5fd3ebf91eb775b.json`. Next: commit and open PR; do not treat score output as a ranking, traffic, or lead result.

# 2026-10-24 — Google review proof refresh candidate

- Public Google Maps read on 2026-10-24 reported `5.0 stars` and `18 reviews` for the Esteban Moreno Media profile (`https://www.google.com/maps?cid=12305289738935181687`). The source snapshot was stale at 11.
- Commit `5aab9367` updates `data/google-reviews.json`, makes the compact home band lead with verified client feedback rather than “a perfect 5.0,” and keeps the 18-review count as supporting verification. The Google action is count-free: “See all reviews on Google.” Quotes remain verbatim and attributed.
- Verification: focused review tests 11/11, `pnpm typecheck`, and `pnpm lint` (0 errors; 18 existing warnings). Local browser check at 390×844 confirms the feedback heading, rating, count, quote, and Google action fit with usable spacing. Next: open a scoped PR; after merge, verify public phone rendering and raw homepage text before calling it live.

---
## 2026-10-24 — Kris AI chooser-card refinement (PR #555 open)

- Commit `860ea800` replaces the 72x80 companion with the existing 144x160 SNES red-tank talking Kris sprite in `public/illustrations/kris-tank-red-talking.png`, adds pixel-perfect scaling, and places compact OpenAI/Anthropic marks inside the existing AI scene. Follow-up pending commit changes the SEO/GEO scene from a static result into a ChatGPT-style question and answer; web/ecommerce remains unchanged.
- Checks: full `pnpm test`, `pnpm typecheck`, lint 0 errors / 22 existing warnings, analytics gate PASS and `git diff --check`. A fresh phone render is blocked by `ENOSPC` while Next writes `.next/types/routes.d.ts` with 650 MiB free. Antigravity review decision `20261025T012925Z-cto-design-lead-esteban-media-1792891767274162000-26110-e5a0f52c345f13b7` was pending at this handoff.
- Next: review PR #555, free temporary build capacity, inspect the card at 390x844 and 375x600, then merge and verify production. No release or outcome claim.
# 2026-10-24 — SEO card now uses a ChatGPT-style conversation scene

- The SEO/GEO card no longer pairs a generic search field with a result panel. It presents a compact, dark ChatGPT-style app window: branded abstract mark, `ChatGPT`/`4o` header, a user question, assistant reply, and message composer.
- The visual remains decorative (`aria-hidden`) and uses Esteban's red status accent rather than an off-brand green surface.
- Checks: `pnpm vitest run app/__tests__/home-packaging-human.test.ts app/__tests__/no-off-brand-green.test.ts` (38 passing), `pnpm typecheck`, `pnpm lint`, and `git diff --check` passed. A build was started after capacity returned but did not complete during the command window; do not treat it as a build pass.
# 2026-10-24 — SEO/GEO card uses the full ChatGPT workspace as its scene

- Owner correction: the full card background must look like ChatGPT, not a card with a small ChatGPT window placed over a separate scenic background.
- The SEO/GEO visual now uses the charcoal ChatGPT workspace across the full card: a dark left sidebar, full conversation surface, header, message pair and composer. The Esteban service copy remains on the left reading layer.
- Checks: `pnpm vitest run app/__tests__/home-packaging-human.test.ts app/__tests__/no-off-brand-green.test.ts` passed 38/38; `pnpm typecheck`, `pnpm lint` (0 errors; 22 existing warnings), and `git diff --check` passed. Local Next dev did not serve within the five-second probe, so no phone visual pass is claimed yet.
# 2026-10-24 — Original agent squad replaces single AI-card mascot

- The AI Agents card now uses `public/illustrations/agent-squad-v1.png`: three original SNES-era worker sprites (Scout, Write, Run) moving tasks through a single pipeline. It replaces the single Kris sprite as the card hero and keeps the existing automation artwork dimly visible as the scene.
- Generated with the built-in image tool; intentionally original, with no Pac-Man/ghost likeness, third-party marks, text or watermark.
- Checks: targeted 38/38 tests, typecheck, lint (0 errors; 22 existing warnings), and `git diff --check` passed.
# 2026-10-25 — AI agent squad work-cycle candidate

- Scope: `components/home-project-path.tsx`, `app/illustrated-commercial.css`, and `app/__tests__/home-packaging-human.test.ts`. The original three-character pixel-art squad now visibly works in a loop: the group shifts through a purposeful work cycle, Scout/Write/Run activate in sequence, and three task signals travel across the hand-off line. The image, offer copy, and partner marks remain unchanged.
- Accessibility: the squad, role chips, and task signals are all static under `prefers-reduced-motion: reduce`; motion is decorative and does not hide text or interaction.
- Local evidence: focused card tests plus the color guard passed 38/38; `pnpm typecheck` passed; `pnpm lint` completed with 0 errors and 22 existing warnings; full `pnpm test` passed 172 files / 3,677 tests; `git diff --check` passed. The local Next dev server reported Ready, but the browser bridge timed out before rendering `/es`, so a real mobile render remains required after the scoped release.
# 2026-10-28 — Homepage accessories setup candidate (local)

- Branch `feat/esteban-accessory-setup-20261028` adds a bilingual native accessories disclosure below `CameraKitMethod` using the existing owner-authorized on-set photo. It does not claim a named lens, light, camera body or accessory.
- The supplied `https://link.amazon/B0f98xMnt` returned HTTP 404, so no Amazon/product button is in the implementation. The supplied photo is a reference only and is not shipped.
- Checks: focused 4/4, `pnpm test` 178 files / 3,698 tests, typecheck, lint 0 errors / 22 existing warnings, analytics gate PASS, and a successful second `pnpm build` (608 pages). Local raw EN/ES HTML and desktop/390×844 interaction were checked.
- No commit, PR, merge, deployment or independent review. Next: obtain a scoped independent review; then commit, PR, merge and canonical production phone/desktop proof. Durable record: `[[esteban-accessory-setup-candidate-2026-10-28]]`.
# 2026-10-28 — Full-body camera leatherette (PR #603, rebuilt)

- Owner (screenshot 2026-10-28): the whole chooser card must read as camera leatherette, not only the grip. `.em-camera-chooser__body` now tiles `public/illustrations/camera-leatherette-tile.png` (36.6 KB, 256px seamless pebble tile generated with PIL at 2x, shown at 128px) across the full body, with a brushed top-plate band over the top 22% where the flash/viewfinder/dial/shutter sit and a soft vignette. PR #603's 100 KB WebP was removed. Nothing new animates; the reduced-motion block is unchanged.
- Measured on the local dev render with Playwright + PIL (`scratchpad/leatherette/measure.py`): grain luminance stddev inside a 60x60 body patch with text and lens masked = 7.97 (390x844) and 9.28 (1280x800), threshold > 4; serif title vs worst-case sampled background = 11.25:1 and 11.48:1, threshold 4.5:1.
- Gates: `tsc --noEmit` 0, `eslint` 0 errors / 22 pre-existing warnings, `vitest run app/__tests__/home-packaging-human.test.ts` 38/38, `next build` exit 0 (612 pages). Not merged; production proof pending the merge.

# 2026-10-28 — Celebration card: 4K landscape cover (PR pending)
- Owner reported the "Parties and celebrations" card looked incomplete and low quality. Measured cause: the cover/loop were a 540x960 portrait clip stretched ~2x into a landscape card. Found the owner's 4K yacht clip (`IMG_6214.MOV`, 3840x2160 rotated portrait, 2.87s, Messages attachment 2026-10-28 16:12); cut a 2160x1215 landscape band (skyline + Ferris wheel + water) into `yacht-party-miami-skyline-{cover.jpg,poster.jpg,loop.mp4}` (loop 1600x900 h264 crf29, 1.3 MB, no audio). Served pixels now >= displayed device pixels at 390@3x and 1280@2x; autoplay muted inline verified; reduced-motion hides the loop. The 4K original of the earlier boat-passing clip (`yacht-party-miami.mp4`, 540x960) is not on this machine.
# 2026-10-28 — Personal craft experience section (local only)

- `components/personal-craft-experience.tsx` is rendered after `PortfolioTeaser` and before `HomeProjectPath` on the English and Spanish homepages. It sells Esteban as a direct creative partner through a source-bounded promise, three commitments, existing project chooser action, and server-rendered native `<details>` links to existing services/portfolio. It does not touch the approved hero or invent price, freebies, reviews or outcomes.
- Local evidence: `pnpm test --run app/__tests__/personal-craft-experience.test.ts` 3/3; lint 0 errors / 22 existing warnings; typecheck 0; analytics gate PASS; `pnpm lastmod:update` changed two home records; `git diff --check` needs rerun after final edits. The full build and dev server could not finish while disk availability was 6.2 GiB and concurrent Next builds were active. No PR, production or visual approval claim.
- Next: clean host build contention, run `pnpm build`, inspect 375x600 + 390x844 + desktop and raw EN/ES HTML, get Antigravity craft review, then open scoped PR.


## 2026-10-28 — Prices: one source of truth (lib/pricing.ts)
- Owner rule: every price on the site, FAQ answers, WhatsApp CTAs, llms.txt and the client catalog PDF must match and come from `lib/pricing.ts`. Enforced by `app/__tests__/price-single-source.test.ts` (no hand-typed `$N` outside pricing.ts except the ledgered market figures; llms-base.txt uses `{{TOKENS}}`; every `$N` in `public/deliverables/esteban-moreno-media-catalogo-2026.html` must exist in pricing.ts).
- `lib/services-config.ts` no longer holds its own copies of rates; it reads pricing.ts. New constants: `REAL_ESTATE_DRONE_PHOTO_ADD_ON`, `REAL_ESTATE_MEDIA_PRICES`, `CELEBRATION_FILM_BUNDLES.yacht*`.
- 2026-10-28 ladder (market review PDF sent to Esteban): filming $125/h ($500/$1,000), two-person $200/h ($800/$1,600), turnkey $950/$2,000 · $1,600/$3,000, yacht turnkey $1,800/$3,200, celebrations $1,200/$2,800/$4,000, Crecimiento $800/mo, Presencia Local $1,600/mo, RE plans $600/$950/$1,500, product photo $350, commercial $1,500/$3,500/$8,500–12,000.
- Regenerate the catalog PDF after any price change: edit `public/deliverables/esteban-moreno-media-catalogo-2026.html`, render with Playwright to `esteban-moreno-media-catalogo-servicios-tarifas-2026.pdf`, copy both to the vault `deliverables/`.
- 2026-12-16: the PDF was stale (Dec 3 prices, quoted by AI answers) and was removed; its address redirects (302) to /es/precios. When the PDF is regenerated on the Mac, add it back and delete that redirect in next.config.

# 2026-10-30 — /pay payment redirect (Spark direct build, PR pending)
- Built by Spark directly from its own VM (Track A), not through the CTO bridge: `app/pay/route.ts` answers GET /pay with a 307 redirect to the live Stripe Payment Link, now single-sourced as `site.pay` in `lib/site.ts` (customer-set amount, $25 minimum, live 2026-10-29). 307 on purpose: the printed QR points at /pay forever and the Stripe destination must never be cached as permanent.
- Why a route handler and not next.config: `app/__tests__/redirect-integrity.test.ts` requires every config redirect destination to be a real app route, so an external Stripe destination there fails the suite.
- Gates on Spark's VM: `pnpm test` 192 files / 3,796 tests passed (includes new `app/__tests__/pay-redirect.test.ts`, 2 tests), `pnpm typecheck` clean, `pnpm lint` 0 errors / 23 pre-existing warnings, `pnpm rail-adoption:check` passed.
- Next: PR review and merge on Gonzalo's word; after deploy, smoke-test https://estebanmorenomedia.com/pay lands on the Stripe checkout, then point the configurable QR at /pay (until then the QR points at the Stripe link directly).

# 2026-11-04 — Executive interview page content-depth candidate (local only)

- Updated `/services/executive-interview-videographer-miami` to lead with the intended output (a clear leadership message or customer testimonial), give the direct use case before price detail, and distinguish on-location filming from supplied-footage editing and executive video-bio work in the existing visible FAQ and FAQPage schema.
- The page already links to the relevant customer-testimonial guide, business-video service, interview-editing service, and pricing path through its server-rendered deep-dive sections. The generated page-lastmod ledger now records `2026-11-04` for this route.
- Local evidence: `pnpm lastmod:update` (1 ledger entry refreshed), `npm run typecheck --silent`, and `npm test` all exited 0; `pnpm lint` completed with 0 errors and 23 pre-existing warnings; `pnpm rail-adoption:check` passed 3/3; `pnpm build` exited 0; `git diff --check` passed.
- Not committed, independently reviewed, deployed, or measured in Search Console. Next: `cto-qa-lead` reviews the exact local diff; after an authorized release, verify the canonical route's raw HTML and live render, then compare GSC impressions/clicks after a suitable observation window.

# 2026-11-04 — South Florida Reels editing price-index guide candidate (local only)

- Added the reciprocal guide pair: `/guides/reels-video-editing-prices-south-florida` and `/es/guias/precios-edicion-de-reels-y-video-sur-de-florida`. Both use the established guide route, reciprocal hreflang, FAQPage schema, native `<details>`, and visible `2026-11-03` source dates.
- `lib/reels-price-index.ts` holds all 21 rows from `.ai/price-index-sources.md`. Every row renders provider, service, price, unit, tier, outbound `rel="nofollow noopener"` source link, and check date. The conflicting ZipIn rows and no-public-price rows remain. The Esteban ladder is computed from `lib/pricing.ts` constants, never copied into page copy.
- Internal links land from EN/ES pricing hubs and EN/ES Fort Lauderdale Reels pages. The sitemap / Search Console fixed watch set and inventory freeze now record the bilingual addition: 575 URLs, hash `9d4736a84c2c16fcc22cab9e390adf6935bff450dc47c2c2a579833963a9472a`.
- Local evidence: `pnpm lastmod:update`, `pnpm typecheck`, `npm test` (full suite), `python3 /Users/gonzalo/.claude/durable/analytics-gate.py --repo .` (PASS), `pnpm rail-adoption:check` (3/3), `pnpm build` (compiled and emitted both static HTML files), and `git diff --check` all passed. Raw built EN/ES HTML contains `reels_price_index_market`, both ZipIn rows, FAQPage, date line, and nofollow/noopener links.
- Not committed, independently reviewed, deployed, or measured. Next: `cto-qa-lead` performs the governed exact-diff review; after an authorized release, verify both canonical production routes and run the scheduled comparable GSC/citation read. This worktree is confined by dispatch policy, so the required Obsidian/registry write-back remains for the top-level coordinator.

# 2026-11-04 — Spanish contact internal-link candidate (local only)

- Added three contextual, descriptive links to `/es/contacto` from the existing English `/about`, `/contact`, and `/areas` routes. The target already visibly returns to the Spanish service-area hub at `/es/areas`.
- `pnpm lastmod:update` refreshed `/about`, `/areas`, and `/contact` in `config/page-lastmod.json`, resolving the prior page-lastmod gate failure for these sources.
- Local evidence: `npm run typecheck --silent`, `npm test`, and `git diff --check` exited 0. Not committed, independently reviewed, deployed, or measured. Next: `cto-qa-lead` exact-diff review; after an authorized release, verify the three rendered source links and the target hub link on production. No indexing, traffic, or inquiry outcome is claimed.
## 2026-11-19 — Contact-page project-intent refinement (local candidate; not production)

- `/contact` now leads with the concrete choice the page supports: start a video editing project or request a selected South Florida shoot. The title is `Video Editing & South Florida Shoots | Esteban Moreno Media`; the first two sentences state what to send for an editing project versus a Broward/Miami-Dade shoot.
- Existing crawlable FAQPage schema and the guide, budget-calculator, and service-area links remain in place. `app/__tests__/contact-depth.test.ts` locks the new title, description, and first-screen answer; `pnpm lastmod:update` refreshed `/contact` in `config/page-lastmod.json`.
- Local verification: `npm run typecheck --silent`, `npm test` (full suite), `pnpm lint` (0 errors; 26 existing warnings), `pnpm rail-adoption:check`, and `git diff --check` passed. `pnpm build` compiled successfully but did not reach a static-generation receipt before this environment's 30-second command limit. Independent reviewer: `cto-qa-lead`; after authorized release, verify canonical raw HTML and rendered page before any claim about clicks or inquiries.
## 2026-11-29 — Demand-wave caption-guide to Fort Lauderdale Reels intent bridge (PR #861)

- Fresh candidate evidence: `~/.local/state/esteban-media-seo-geo/candidates-2026-11-29.json` reports `/services/reels-editor-fort-lauderdale` at 56 impressions, position 8.41 and 0 clicks; the existing caption-styles guide carries 229 impressions at position 8.01 in the same 28-day window.
- Source inspection found the target page already has EN/ES depth, FAQ and exact-intent metadata. Rather than duplicate prose, `CaptionGuideNextStep` now adds a bilingual, server-rendered secondary link from the captions decision to the matching Reels-editing service. Event: `caption_guide_reels_editing_service`.
- Branch/PR: `feat/demand-wave-vsl-depth-20261129`, commits `8653628b` + `e2e69b47`, [PR #861](https://github.com/gonzaloeaguilar-bot/esteban-media/pull/861). Quality record: `.cortex/quality-payloads/PR-861.json`.
- Validation: `pnpm lint` (27 existing warnings, 0 errors), `pnpm typecheck`, `pnpm test` (237 files / 4,115 tests), `pnpm rail-adoption:check`, `pnpm lastmod:update` (no date change; shared templates excluded), `git diff --check`; `pnpm build` compiled and type-validated with the same pre-existing warnings. Remote checks are pending.
- Next: after merge/deploy, `cto-qa-lead` verifies the raw EN/ES HTML links; `cto-seo-lead` reads comparable GSC page/query CTR plus the `caption_guide_reels_editing_service` event at T+28. No traffic, ranking, click or inquiry impact is claimed yet.
## 2026-11-29 — Fort Lauderdale homepage and Reels intent repair (local)

- Fresh live GSC evidence: homepage owns `editor de video fort lauderdale` (37 impressions, position 2.65, 0 clicks); `/services/reels-editor-fort-lauderdale` owns `editor de reels fort lauderdale` (41 impressions, position 9.15, 0 clicks). The competing rows confirm a routing/clarity problem, not a need for new generic city URLs.
- Updated existing surfaces only: homepage search/OG/X copy now leads with `Video Editor in Fort Lauderdale` and preserves the factual Spanish-first/intermediate-English boundary; server-rendered home closing links include the dedicated Fort Lauderdale Reels page; that page's title, service/schema name, service description, and answer label consistently name `Reels Editor in Fort Lauderdale`; sitewide entity description removes the unsupported "fast quote" wording.
- Page ledger: `pnpm lastmod:update` updated `/` and `/services/reels-editor-fort-lauderdale` to 2026-11-29. Local verification: `pnpm test` (237 files / 4,117 tests), `pnpm typecheck`, `pnpm lint` (0 errors, 27 pre-existing warnings), `pnpm build`, `pnpm rail-adoption:check` (3 tests), `git diff --check`; generated raw HTML includes both revised title/description pairs.
- Local-only branch: `feat/soflo-geo-ten-fixes-20261129`; no commit, PR, deployment, production check, or business outcome. Required next verifier: `cto-qa-lead` should review the exact diff and raw output; after authorized release, read canonical production HTML and compare the same GSC rows at T+28.

## 2026-12-13 — unslop key pages (PR #1017)
- Tokens em-* in globals.css (@theme); sentence-case labels; app bar hides with `data-em-sticky-cta`, under 500px height, and over the footer.
- Pricing + reels FTL fold detail behind KeepReading / GeoServicePage `foldDetail`; comparison tables use `.em-stack-table` below 640px.
- Next: fold /es/editor-de-reels-fort-lauderdale (31.5 screens). Vault: esteban-unslop-key-pages-2026-12-13.

## 2026-12-14 art direction pass 2 (PR #1020)
See vault esteban-media-hot.md top entry. Branch feat/art-round-2, head c57b106f, not merged.

## 2026-12-14 — influencer reverse funnel batch (draft PRs)
- Research: `/mnt/project-files/esteban-media/influencer-funnel/` (personas, autocomplete EN/ES, creator phrasing, ChatGPT/Perplexity runs). ChatGPT temporary chat: 8th for "video editor for influencers in Miami", 1st in Spanish and fitness, 5th for beauty/lifestyle.
- PR (this): content creator page EN/ES retitled "Video Editor for Influencers in Miami" / "Editor de Reels para Influencers"; answer-first influencer + beauty/lifestyle questions (no beauty influencer account in portfolio, said plainly); guard test `app/__tests__/influencer-query.test.ts`.
- Sibling draft PRs the same day: exact price-per-reel questions, reach guides retitled with the phrase people type, AI videos for creators, "fitness influencer" on the trainer page. No new URLs.
