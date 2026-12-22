# Daniel Dahan and Home Venture Investments: SEO / GEO / AEO audit, with evidence for every claim

Prepared for Daniel Dahan via Esteban Moreno Media.
Audit date: Dec 21, 2026. Every finding below is followed by the evidence checked for it: the source, what was seen there, and the check date.

## TLDR

- Daniel has a real content engine and a real company behind him, and almost none of it is findable.
  - Evidence: Client audit summary, Dec 21, 2026, based on the live checks detailed in every section below.
- AI engines name Home Venture Investments only when asked about it directly, and name Daniel zero times.
  - Evidence: Client audit, AI engine table, measured Dec 21, 2026: Perplexity 0 of 3 for both HVI and Daniel; ChatGPT 1 of 3 for HVI, only on the direct "Who is Home Venture Investments" prompt, and 0 of 3 for Daniel.
- Google puts the company in zero of six core commercial searches.
  - Evidence: competitor-audit.md, Dec 21, 2026: HVI present in 0 of 6 queries checked, not in the top 5 and not in any returned result for any of the six.
- The website has no structured data, no sitemap, and its deal pages are hidden behind a login wall.
  - Evidence: site-audit.json, live crawl Dec 21, 2026: `jsonld: 0` and `canonical: []` on all 14 pages crawled; client audit live crawl, Dec 21, 2026: sitemap.xml returns 404, llms.txt returns 404; site-audit.json: every /deals/ page checked ends at the signup page titled "Join to access exclusive properties".
- The company's address and phone disagree across nearly every public record.
  - Evidence: entity-audit.md and directory-audit-full.md, Dec 21, 2026: NAP table reproduced in full below, Suite 518 vs Suite 313 vs a Hollywood registered-agent address, and six different phone numbers in circulation.
- His Instagram tours prove the demand is there: two reels over 64K views.
  - Evidence: my-ig-check.md, live Instagram read Dec 21, 2026: bomb shelter historic home 76,577 plays; Wynwood gem hunting 64,284 plays. ig-insights-extract.md, Daniel's own screenshots: same two reels shown as 77K and 64K views in his top reels list (IMG_4721).
- The audience exists; the search and AI layer does not.
  - Evidence: Client audit summary, Dec 21, 2026, from the Instagram numbers and the search and AI results detailed below.

## The context

- Daniel is in an active conversation with Esteban Moreno Media about content creation and video production for his real estate personal brand. Esteban promised this audit on Dec 17, 2026. Daniel sent his Instagram insights on Dec 21 and confirmed coffee on Tuesday Dec 22.
  - Evidence: Client audit, "The context" section, Dec 21, 2026. ig-insights-extract.md: the insights data comes from 10 screenshots sent by Daniel, IMG_4718.PNG to IMG_4727.PNG, dashboard data ending Dec 20, 2026.
- The audit covers both layers Daniel sells from: his personal brand (@dahan.daniel) and Home Venture Investments, where he is Dispositions Agent. Leadership is Tal Levinson and Eric Malinasky, per the company team page and Sunbiz.
  - Evidence: entity-audit.md, Dec 21, 2026: team page at homeventureinvestments.com/about/meet-our-team lists Daniel Dahan as Dispositions Agent (Dispositions Team; manager Manny Arce) and Tal Levinson and Eric Malinasky, both Managing Partner. directory-audit-full.md: Sunbiz record names no individual officers; the sole Authorized Person is MGR: ASSIST MY FORECLOSURE LLC, and the 2026 annual report was signed by Eric Malinasky, MGR.

## What the AI engines say (measured Dec 21, 2026)

Prompts run fresh, guest mode, one sample each. Full prompt list at the end so Daniel can re-run them himself.

- Perplexity: 3 prompts measured, HVI named 0 of 3, Daniel named 0 of 3.
  - Evidence: Client audit, AI engine table, measured Dec 21, 2026, guest mode, one sample each.
- ChatGPT: 3 prompts measured, HVI named 1 of 3, only when asked directly who HVI is, Daniel named 0 of 3.
  - Evidence: Client audit, AI engine table, measured Dec 21, 2026, guest mode, one sample each.
- Claude: 8 prompts, pending, results to be appended. Claude is marked pending, not zero.
  - Evidence: Client audit, AI engine table, Dec 21, 2026: Claude row reads "pending, results to be appended" for both HVI named and Daniel named.
- Gemini: attempted, unmeasured, no guest mode (signed-in account only, not used).
  - Evidence: Client audit, AI engine table, Dec 21, 2026: Gemini marked "unmeasured" for both HVI named and Daniel named, with that reason stated.
- Meta AI: 4 attempted, unmeasured, site did not load in the test browser.
  - Evidence: Client audit, AI engine table, Dec 21, 2026: Meta AI marked "unmeasured" for both, with that reason stated.
- Grok: 4 attempted, unmeasured, sign-up wall before any answer.
  - Evidence: Client audit, AI engine table, Dec 21, 2026: Grok marked "unmeasured" for both, with that reason stated.
- Copilot: 4 attempted, unmeasured, sign-in wall, no guest chat.
  - Evidence: Client audit, AI engine table, Dec 21, 2026: Copilot marked "unmeasured" for both, with that reason stated.
- Perplexity's answers for South Florida off-market and Fort Lauderdale fix and flip named Ligon Group, Avalon Group, Off-Market.io, MyHouseDeals and lenders, never HVI.
  - Evidence: Client audit, AI engine section, measured Dec 21, 2026: those five names are the ones recorded in Perplexity's answers; HVI does not appear.
- ChatGPT's direct answer knows the company: it describes HVI correctly as a Fort Lauderdale firm specializing in off-market properties, and names Levinson and Malinasky from Sunbiz. It does not name Daniel at all.
  - Evidence: Client audit, AI engine section, measured Dec 21, 2026. entity-audit.md, Dec 21, 2026: Sunbiz and the company team page name Levinson and Malinasky as Managing Partners, and Daniel Dahan does not appear on the Sunbiz record.

## Google search (measured Dec 21, 2026)

- HVI appears in 0 of 6 core commercial queries: off-market properties Florida investors, fix and flip deals Fort Lauderdale, real estate wholesalers Florida, buy off-market homes South Florida investors, wholesale real estate deals Miami, cash buyers list Florida investment properties.
  - Evidence: competitor-audit.md, Dec 21, 2026, query visibility table: "HVI present? NO" for all six queries, not in the top 5 and not in any returned result. Per query, the returned leaders were: (1) Oasis Property Deals, Royal Investments, REI Brokerage House; (2) CashFlowRE, T1F Market Intelligence, Capital Kings, 1st Private Capital; (3) KeyCrew, Houzeo, Real Estate Skills guides; (4) Andres Jara, ForeclosuresDaily, ActiveRain, Off-Market.io (only 4 results returned); (5) Constant Contact email archives from South Florida Wholesale Homes, JVD Properties and KRS Deals; (6) ListWithClever / Clever and Oasis Property Wholesaler.
- Who wins those slots instead: InvestorLift (590 live Florida deals, programmatic city pages), Oasis Property Deals (public inventory, 64 Google reviews), Off-Market.io (guide content layer), Homeinc (30+ city pages, 950+ Google reviews).
  - Evidence: competitor-audit.md, Dec 21, 2026: InvestorLift inventory verified by opening investorlift.com, 590 deals live in Florida, with programmatic /buy/deals/fl city, ZIP and neighborhood pages. Oasis Property Deals page opened Dec 21, 2026: public inventory with price and ARV on the homepage, BBB A+ Accredited, 4.8 stars, 64 Google reviews shown on page. Off-Market.io: guide pages rank, including its "15 Ways" guide at position 4 for "buy off-market homes South Florida investors". Homeinc: 30+ city pages listed (Fort Lauderdale, Miami, Hollywood and 27+ more) plus situation pages, 950+ Google reviews claimed on its site, 977 third-party reviews at 4.8 average on ListWithClever.

## The website (live crawl, Dec 21, 2026, all 14 main pages checked by hand)

- Zero structured data. No JSON-LD on any page: no Organization, no RealEstateAgent, no FAQ. AI engines get nothing structured to bind the company to what it does.
  - Evidence: site-audit.json, live crawl of homeventureinvestments.com, Dec 21, 2026: `jsonld: 0` on every one of the 14 pages crawled (/, /about, /about/meet-our-team, /contact, /our-process, /privacy, /terms, four /deals/ pages, /portal/properties, /signup, /login).
- No sitemap.xml (returns 404), no llms.txt (404), robots.txt carries no Sitemap line.
  - Evidence: Client audit, website section, live crawl Dec 21, 2026: sitemap.xml 404 and llms.txt 404 recorded there. site-audit.json: `robots: []` (empty) on all 14 pages crawled.
- No canonical tag on any page.
  - Evidence: site-audit.json, Dec 21, 2026: `canonical: []` (empty) on all 14 pages crawled.
- The inventory is invisible. Every /deals/ page returns the same gated title, "Join to access exclusive properties". Prices, addresses and property details never reach Google or AI, while competitors publish deals openly.
  - Evidence: site-audit.json, Dec 21, 2026: /deals/1461, /deals/1462, /deals/1467 and /deals/1469 all end at https://www.homeventureinvestments.com/signup with the identical title "Join to access exclusive properties · Home Venture Investments" (title length 62) and the identical H1 "Join to access exclusive properties". competitor-audit.md, Dec 21, 2026: Oasis Property Deals and InvestorLift expose price, ARV and specs publicly on indexable pages.
- The contact page shows a placeholder phone: (555) 123-4567. That is a fake template number on a live business contact page.
  - Evidence: Client audit, website section, live crawl Dec 21, 2026: contact page shows (555) 123-4567. directory-audit-full.md, Dec 21, 2026: own-site row notes "contact page carries a (555) 123-4567 placeholder per parent site audit", while the homepage and privacy page show no phone at all.
- Homepage title and meta description are genuinely good. The foundation problem is everything underneath them.
  - Evidence: site-audit.json, Dec 21, 2026: homepage (https://www.homeventureinvestments.com/, status 200) title "Home Venture Investments — Off-Market Florida REI Deals" (55 characters), meta description "Exclusive access to off-market Florida real estate investment deals. Fix & flip, rental, and wholesale opportunities for vetted investors." (142 characters).

## Entity and directories: the record disagrees with itself

- Canonical record (Sunbiz, verified): Home Venture Investments, LLC, active, filed Mar 16, 2016, Doc L16000054143, principal address 915 Middle River Dr Suite 518, Fort Lauderdale, FL 33304 (changed Apr 30, 2024). The company's own privacy page agrees: Suite 518.
  - Evidence: entity-audit.md and directory-audit-full.md, Dec 21, 2026, Sunbiz record at search.sunbiz.org: entity HOME VENTURE INVESTMENTS, LLC, Document # L16000054143, status ACTIVE, date filed 03/16/2016, principal and mailing address 915 Middle River Drive, Suite 518, Fort Lauderdale, FL 33304, changed 04/30/2024; registered agent The Tarich Law Firm P.A., 1946 Tyler St, Hollywood, FL 33020. directory-audit-full.md: privacy page at homeventureinvestments.com/privacy shows the same Suite 518 address and the email info@homeventureinvestments.com.

### Phone and address by surface

- Sunbiz / own privacy page: Suite 518, no phone shown.
  - Evidence: entity-audit.md, Dec 21, 2026: Sunbiz principal address Suite 518, no phone on the record; privacy page Suite 518, no phone, email only.
- BBB: Suite 313, stale, phone (954) 280-8287. BBB is A+, not accredited, 0 complaints, 0 reviews.
  - Evidence: entity-audit.md, verified on the BBB page Dec 21, 2026 (bbb.org/us/fl/fort-lauderdale/profile/real-estate-investing/home-venture-investments-llc-0633-90564146): rating A+, "No, Home Venture Investments, LLC is not BBB Accredited", "No complaints filed with BBB in the last 3 years", address 915 Middle River Dr STE 313, Fort Lauderdale, FL 33304-3560, phone (954) 280-8287, 10 years in business since 2016. directory-audit-full.md: the profile shows a "Write a Review" link and no customer reviews displayed, so visible BBB customer reviews = 0.
- BisProfiles: no suite, phone (954) 866-4683.
  - Evidence: entity-audit.md and directory-audit-full.md, Dec 21, 2026 (bisprofiles.com/fl/home-venture-investments-l16000054143): address 915 Middle River Drive, Fort Lauderdale, FL 33304 with no suite, phone (954) 866-4683.
- Manta: registered agent's Hollywood address, phone (754) 800-9358.
  - Evidence: entity-audit.md and directory-audit-full.md, Dec 21, 2026 (manta.com listing under Investors, Hollywood FL): "Home Venture Investments LLC, 1946 Tyler Street # 1, Hollywood, FL", phone (754) 800-9358. entity-audit.md: 1946 Tyler St, Hollywood is the Sunbiz registered agent address, not the office.
- FastExpert (Daniel): brokerage's Miami address, phone 1-800-319-0511.
  - Evidence: entity-audit.md, verified on page Dec 21, 2026 (fastexpert.com/agents/daniel-dahan-95563): location 20200 West Dixie Highway #g-19, Miami, FL 33180, phone 1-800-319-0511 (FastExpert platform number), London Foster Realty, 5 years experience, $2.5M total sales last year, Florida license #3530861, no star rating or review count visible on the fetched page.
- Homes.com (Daniel): London Foster, phone (786) 983-9033.
  - Evidence: entity-audit.md and directory-audit-full.md, verified on page Dec 21, 2026 (homes.com/real-estate-agents/daniel-dahan/r58jqw1): Daniel Dahan, London Foster Realty, Miami, FL, 3 closed sales, $3M total value, $585K-$1.5M range, 4 years of experience, phone (786) 983-9033, no rating shown.
- HVI Instagram bio: phone (954) 646-6077.
  - Evidence: social-audit-full.md, live Instagram read Dec 21, 2026: @homeventureinvestments bio pushes "call or text (954) 646-6077".
- Own homepage and contact page: no address, phone (555) 123-4567 placeholder.
  - Evidence: entity-audit.md, Dec 21, 2026: "No phone number displayed on the fetched homepage" at homeventureinvestments.com. Client audit, Dec 21, 2026: contact page shows the (555) 123-4567 placeholder.
- Six different phone numbers circulate, Daniel's real direct number appears on no public directory, and the company's own site publishes no real phone at all. An AI engine cannot confidently recommend a business it cannot consistently identify.
  - Evidence: directory-audit-full.md, Dec 21, 2026, phone summary: (954) 280-8287 (BBB), (954) 866-4683 (BisProfiles), (754) 800-9358 (Manta), (786) 983-9033 (Homes.com, Daniel), (305) 342-0991 (Daniel direct, email only), plus 1-800-319-0511 (FastExpert platform number). entity-audit.md verdict, Dec 21, 2026: "No single consistent company phone across site, BBB and directories."

### Present, missing, and name collisions

- Present: BBB, Manta, BisProfiles, LinkedIn company (162 followers), FastExpert (Daniel: 5 years, $2.5M sales last year, FL license SL3530861), Homes.com (3 closed sales, $3M), a London Foster listing crediting Israel Dahan as listing agent (MLS A12111056, updated Dec 15, 2026), Traded deal pages, DispoIQ (17 transactions, $50.6M volume), SFR Analytics (top 10 buyer in ZIP 33311).
  - Evidence: directory-audit-full.md, Dec 21, 2026, counts section: present (verified) = BBB, Manta, BisProfiles, LinkedIn company, Sunbiz, FastExpert, Homes.com (FL), LicensedFlorida / DBPR mirror, London Foster listing credit, Traded deal pages, DispoIQ, SFR Analytics, Rocket Home Deals. Details: LinkedIn company page (linkedin.com/company/home-venture-investments) 162 followers on the live fetch Dec 21, 2026 per entity-audit.md (an older crawl showed 155). LicensedFlorida mirror of the DBPR record (licensedflorida.com/real-estate/israel-daniel-dahan-619363969, snapshot checked Oct 30, 2026): Israel Daniel Dahan, license SL3530861, active, first issued 2022, expires Sep 30, 2027. London Foster listing: londonfoster.com property 5020 Sheridan Street 2, Hollywood, MLS #A12111056, data updated Dec 15, 2026, listing agent "Israel Dahan". DispoIQ (dispoiq.app/buyers/home-venture-investments-llc-fl): 17 recorded transactions, 17 properties, $50.6M total volume, Jun 2022 to Aug 2025, 53% of purchases in ZIP 33311. SFR Analytics (sfranalytics.com/investors/zip/33311): HVI ranked #7 of 401 companies buying in ZIP 33311, 9 purchases in 24 months.
- Missing: no Google Business Profile found, no Yelp, no Crunchbase, no BiggerPockets company presence, no InvestorLift profile, no Zillow or Realtor.com profile for the Florida Daniel.
  - Evidence: directory-audit-full.md, Dec 21, 2026: Google Business Profile NOT FOUND / UNVERIFIED (searches surfaced BBB as the #1 result and no Maps/GBP listing, rating or review count; not proven absent, a live Google Maps check is still required). Yelp NOT FOUND (site:yelp.com search returned zero results). Crunchbase NOT FOUND. BiggerPockets NOT FOUND for a company profile. InvestorLift NOT FOUND (no HVI listing or profile surfaced). Zillow NOT FOUND for the Florida Daniel (the only "Daniel Dahan" Zillow profile is the Los Angeles namesake, zillow.com/profile/DanielDahanLA). Realtor.com NOT FOUND for the Florida Daniel (site-restricted search returned no results). entity-audit.md, Dec 21, 2026, states the same GBP position: "GBP presence, rating and review count are UNVERIFIED. Web search cannot prove absence."
- Name collision risk: an unqualified "Daniel Dahan" search also returns a Los Angeles luxury agent and a Bay Area roofer with dozens of reviews. Three identities share the name; nothing currently tells search or AI which one is the Florida investor.
  - Evidence: directory-audit-full.md, Dec 21, 2026, name collisions section: (1) Israel Daniel Dahan, FL license SL3530861, London Foster Realty, HVI Dispositions Agent; (2) Los Angeles agent Daniel Dahan, Wolf Luxury Estates, CA license 01970666, phone (310) 404-6392, who owns the Zillow profile and CA pages on Redfin, Movoto and Homes.com; (3) Bay Area roofer Daniel Dahan, project manager at Apollo Roofing (Walnut Creek / San Francisco), with dozens of reviews on HireNimbus / RoofWarden. Plus a Tel Aviv SOC analyst and an Israeli film director with the same name.
- Press: The Real Deal, Florida YIMBY, Hawkins CRE, Discover South Florida and CondoBlackBook have all covered HVI's Progresso Village project since 2022. None of them link to the website, and all of them name Levinson and Malinasky, never Daniel.
  - Evidence: directory-audit-full.md, Dec 21, 2026, press table, each outlet verified on its own page: The Real Deal, Nov 2, 2022, names HVI, no link found; Florida YIMBY, Jun 13, 2025, names HVI, no link (domain search of the page returned nothing); Hawkins CRE digest, Jun 18, 2025, names HVI, no link; Discover South Florida, Dec 15, 2025, names HVI and principals Tal Levinson, Eric Malinasky and Shaul Zislin, no link; CondoBlackBook, Jul 2022, names HVI, no link found. entity-audit.md: "No press mention naming Daniel Dahan was found."
- Confirmed linking domains to the site: 1 (bisprofiles.com).
  - Evidence: directory-audit-full.md, Dec 21, 2026, backlinks section: bisprofiles.com profile page CONTACTS Website field links to https://homeventureinvestments.com, confirmed by opening the page. Checked and do NOT link: BBB, The Real Deal, Florida YIMBY, Hawkins CRE, Discover South Florida, CondoBlackBook, Traded deal pages, DispoIQ, SFR Analytics, Rocket Home Deals, Sunbiz. The count of 1 is a floor, not a total: no full backlink index (GSC Links / Ahrefs) was available in this pass.
- The South Florida Business Journal logo in the site's "featured in" strip could not be verified to an actual article.
  - Evidence: directory-audit-full.md, Dec 21, 2026: homepage "As featured in" strip shows The Real Deal, Traded Miami and South Florida Business Journal logos (verified on homeventureinvestments.com), but the South Florida Business Journal row is marked UNVERIFIED: no bizjournals.com article naming HVI was found in this pass. entity-audit.md: The Real Deal mention is verified; Traded Miami and South Florida Business Journal mentions are UNVERIFIED.

## Social media (full sweep, Dec 21, 2026)

- Instagram, Daniel (@dahan.daniel): 3,267 followers, 1,546 following, 159 posts, creator account, public, not verified. Bio covers off-market fix and flip, multifamily, development, commercial. Only link is a Linktree: no link to the company site.
  - Evidence: my-ig-check.md, live Instagram read Dec 21, 2026, 10:27 ET: @dahan.daniel, creator account, public, not verified, 3,267 followers, 1,546 following, 159 posts, bio text recorded in full, only link linktr.ee/Daniel_Dahan, "No link to homeventureinvestments.com". social-audit-full.md, Dec 21, 2026: same counts verified live via the Instagram connector, matching Daniel's own Dec 21 insights screenshots exactly.
- Instagram, HVI (@homeventureinvestments): 3,978 followers, active deal posting (last Dec 9), bio pushes a (954) 646-6077 call/text line.
  - Evidence: social-audit-full.md, live Instagram read Dec 21, 2026: @homeventureinvestments, 3,978 followers, 357 following, 311 posts, business account, public, not verified, bio "Florida's #1 Source for Off-Market Deals" with the (954) 646-6077 call/text line, last activity found Dec 9, 2026 (Coral Springs off-market condo deal post, 60 likes, 10 comments). Note in the same file: web search aggregators claim 6.3K followers; the live profile read says 3,978, and 6.3K is treated as stale / unverified.
- Facebook, Daniel: 1.4K followers, cross-posts his reels, single-digit likes, last indexed Oct 5.
  - Evidence: social-audit-full.md, Dec 21, 2026: facebook.com/daniel.dahan1, 1.4K followers across multiple indexed post summaries (direct profile read was blocked, PROFILE_NOT_ACCESSIBLE), found posts with 10, 8, 9 and 8 likes, last activity found Oct 5, 2026 (Little River garage reel, 8 likes).
- Facebook, HVI Page: 279 followers, effectively dormant.
  - Evidence: social-audit-full.md, Dec 21, 2026: facebook.com/homeventureinvestments, Home Venture Investments, LLC, 279 followers verified by direct page crawl Dec 21, 2026.
- LinkedIn, company: 162 followers, last activity Jun 2026, Daniel not in the visible employee list.
  - Evidence: social-audit-full.md, direct crawl Dec 21, 2026 (linkedin.com/company/home-venture-investments): 162 followers, company size 2-10, "View all 7 employees", HQ Fort Lauderdale, last activity a Jun 15, 2026 post, employees surfaced are Tal Levinson, David Barnett, Sebastian Blandon and Lyza Coronel; Daniel Dahan does not appear in the visible employee list. entity-audit.md: an older crawl showed 155 followers; 162 is the current live count.
- LinkedIn, Daniel: No profile found. For a dispositions agent selling to investors, this is the single biggest missing surface.
  - Evidence: social-audit-full.md, Dec 21, 2026: repeated searches (site:linkedin.com/in "Daniel Dahan" plus Fort Lauderdale / real estate variants) surfaced only namesakes. Stated limit in that file: "not found in public search", not proof of non-existence, because LinkedIn indexing is incomplete.
- TikTok: Daniel personal: his Linktree points to @miamirei, but that account does NOT exist on TikTok today (checked twice live Dec 21, "Couldn't find this account", no search result). Either deleted, renamed, or the Linktree link is stale: his own bio link sends people to a dead TikTok. @dahan.daniel also does not exist, all other Daniel Dahan accounts are namesakes. A similar empty handle @miamireifl (8 followers, no videos, "Premium off market opportunities") exists but cannot be tied to him. HVI company account exists: @homeventureinvestments, 48 followers, 24 videos, top video 920 views, and the bio email is misspelled "Manny@HomeVentureImvestments.com".
  - Evidence: Client audit, social media table, Dec 21, 2026, recording the live TikTok checks above, including the twice-checked "Couldn't find this account" result. Client audit, evidence note, Dec 21, 2026: "TikTok and YouTube were checked live in a browser on Dec 21, 2026". Note: the earlier working file social-audit-full.md (search-based, Dec 21, 2026) marked TikTok UNVERIFIED because no Florida real estate account could be confirmed in public search; the client audit's later live in-app check is the record used here.

- YouTube: Daniel has no channel of his own, but he HAS appeared: "How Faith Built $40M in Real Estate: Daniel Dahan on God, Grit, and Growth" on Ascent Management (Nov 11, 2025, 3,097 views), a Short from the same appearance, and an episode on Eyal Mehaber's channel (May 2025, 408 views). HVI company channel exists: 1 subscriber, 5 videos, 139 total views since Dec 2024. Espresso Deals is NOT on YouTube, it lives only as Instagram and Facebook reels.
  - Evidence: Client audit, social media table and evidence note, Dec 21, 2026: YouTube checked live in a browser Dec 21, 2026, with the titles, channels, dates and view counts above. social-audit-full.md, Dec 21, 2026: Espresso Deals Episode 1, Mar 17, 2026, with Eyal Mehaber, exists as an Instagram reel (instagram.com/reel/DV_SWDUAZe-, 91 likes, 11 comments) cross-posted to Facebook, and no YouTube version was found in that search pass.
- Threads: @dahan.daniel, 142 followers, 19 posts, no bio, no website, cross-posted reels with near zero engagement. A dormant mirror of his Instagram.
  - Evidence: Client audit, social media table, Dec 21, 2026, recording the live Threads profile read above. Note: social-audit-full.md (search-based, Dec 21, 2026) marked Threads NOT FOUND because no profile surfaced in search; the client audit's live check is the record used here.
- X: Not found.
  - Evidence: social-audit-full.md, Dec 21, 2026: "No account for Daniel Dahan (Florida real estate) or Home Venture Investments surfaced in search."
- Linktree (his IG bio link): 7 buttons: his two YouTube guest videos, a New Investor Questionnaire (Google Form), the HVI Wholesale Inventory (a public Google Sheet), and duplicated Instagram, WhatsApp and TikTok buttons. NO link to homeventureinvestments.com, no VIP buyers list link. His TikTok is @miamirei, a brand handle, which is why name searches missed it. WhatsApp button confirms his direct number (305) 342-0991. The Instagram social icon points to a wrong handle (Daniel.Dahan vs dahan.daniel).
  - Evidence: Client audit, social media table, Dec 21, 2026, recording the Linktree contents above. Supporting checks in the working files: my-ig-check.md, Dec 21, 2026, confirms the only link on the Instagram profile is linktr.ee/Daniel_Dahan with no link to homeventureinvestments.com. directory-audit-full.md, Dec 21, 2026: Daniel's direct number (305) 342-0991 appears in his own Dec 15, 2026 email to Esteban and on no public directory found. Note: social-audit-full.md records that the Linktree fetch itself was blocked in that pass and its contents were unverified there; the client audit's Linktree read is the record used here.
- BiggerPockets: Daniel is a member since 2024, 10 posts, asked about building a cash buyer list and mentioned using InvestorLift. His only forum footprint.
  - Evidence: social-audit-full.md, Dec 21, 2026: BiggerPockets member since 2024, 10 posts, including Jul 5, 2024 "Looking to acquire a qualified buyer/investor list..." (Miami) and Jul 10, 2024 "What is the best way to attract cash buyers...", where he states "We've used Investorlift to help find buyers". Same file: Reddit, none found.

## His Instagram numbers (his own screenshots, Dec 21, 2026, plus a live profile read)

- 3,267 followers. Last 30 days: 8,269 views, down 66.5%, net minus 16 followers. 90 days: 123,883 views and plus 227 followers, so the growth happened early in the window and has reversed.
  - Evidence: ig-insights-extract.md, from Daniel's own screenshots, extracted Dec 21, 2026: IMG_4718, 30 days (Nov 21 to Dec 20): views 8,269, -66.5% vs Nov 20, followers 3,267, net followers -16. IMG_4725 and IMG_4727, 90 days (Sep 22 to Dec 20): views 123,883, net followers +227, follows +414. Same file: the last 60 days are net -3 followers (IMG_4722), so the growth sits in the early part of the 90-day window.
- Audience: 73.4% men, 72.8% aged 25 to 44, 88.3% US. Most active Mondays and Tuesdays 3 to 9pm ET.
  - Evidence: ig-insights-extract.md, Daniel's screenshots: IMG_4719, IMG_4726, IMG_4727: men 73.4%, women 26.6%; age 25-34 at 38.8% and 35-44 at 34.0% (72.8% combined aged 25 to 44); countries: United States 88.3%, all other countries below the fold and not shown. IMG_4720: "When followers are most active": Mondays 3 PM - 9 PM, Tuesdays 3 PM - 6 PM (further days below the fold, not shown).
- What works, proven in his own data: property tours with a story hook. Bomb shelter historic home: 76,577 plays, 2,154 likes, 361 comments. Wynwood gem hunting: 64,284 plays. Abandoned church, foreclosure garage, former funeral home: 25K to 30K plays each.
  - Evidence: my-ig-check.md, live Instagram read Dec 21, 2026 (98 post rows returned): bomb shelter historic home 76,577 plays, 2,154 likes, 361 comments; Wynwood gem hunting 64,284 plays, 1,497 likes; fast-food franchise closing 29,802 plays; abandoned church $700K 29,684 plays; condo wrecking ball 27,380 plays; foreclosure garage 26,007 plays; former funeral home 25,695 plays. ig-insights-extract.md, IMG_4721 (top reels, last 1 year, from Daniel's own screenshots): the same reels shown rounded, 77K views / 2.2K likes / 361 comments and 64K views / 1.5K likes / 110 comments, with the next tours at 30K, 30K, 27K, 26K and 26K views.
- What does not work: the recent 7-Day Cold Calling Blueprint series drew 4 to 17 likes per post. The newest deal posts drew 35 to 60 likes. Espresso Deals' episode reel: 3,268 plays.
  - Evidence: my-ig-check.md, live Instagram read Dec 21, 2026: the 7-Day Cold Calling Blueprint series posts drew 4, 6 and 17 likes with 0 to 2 comments; latest off-market deal posts drew 60 likes / 10 comments and 35 likes / 5 comments; Espresso Deals episode reel 3,268 plays, 91 likes, 11 comments.
- Personal and family photos consistently out-engage his business posts (100 to 317 likes). The account mixes both, which is part of why the algorithm and AI cannot classify him cleanly as a real estate authority.
  - Evidence: my-ig-check.md, live Instagram read Dec 21, 2026: "Personal and family photos consistently draw 100 to 317 likes, more than most business posts; the account mixes personal and business heavily." Same file: mid business reels (offer-math and negotiation content) ran 1,235 to 4,593 plays, mostly under 100 likes.

## What we would fix first (in order)

- 1. One canonical record everywhere. Pick the real phone and Suite 518, fix BBB, Manta, BisProfiles, FastExpert, and put the real phone on the site. Remove the (555) placeholder from the contact page today.
  - Evidence: Based on the NAP findings above: entity-audit.md and directory-audit-full.md, Dec 21, 2026, Suite 518 (Sunbiz, changed Apr 30, 2024) vs Suite 313 (BBB), the Hollywood registered-agent address (Manta), no suite (BisProfiles), the Miami brokerage address (FastExpert), six phone numbers in circulation, and the (555) 123-4567 placeholder on the contact page in the client audit's live crawl, Dec 21, 2026.
- 2. Claim a Google Business Profile for HVI and start collecting reviews there. Competitors win local AI answers with 64 to 950+ reviews; HVI has zero public reviews anywhere.
  - Evidence: Based on directory-audit-full.md, Dec 21, 2026: Google Business Profile NOT FOUND / UNVERIFIED (not proven absent; a live Google Maps check is still required before claiming it does not exist), BBB showing 0 visible customer reviews, and no Google review aggregate found anywhere in the audit. competitor-audit.md, Dec 21, 2026: Oasis Property Deals shows 64 Google reviews at 4.8 stars on its page; Homeinc claims 950+ Google reviews on its site, with 977 third-party reviews at 4.8 average on ListWithClever.
- 3. Daniel's LinkedIn profile, built as a dispositions and off-market specialist, linked to the HVI company page. This is also the disambiguation anchor against the LA agent and the roofer.
  - Evidence: Based on social-audit-full.md, Dec 21, 2026: no personal LinkedIn profile for Daniel found in public search, and the company page (162 followers) does not list him in its visible employees. directory-audit-full.md, Dec 21, 2026, name collisions: the Los Angeles agent (CA license 01970666) and the Bay Area roofer (Apollo Roofing) share his name in search results.
- 4. Site machine layer: Organization and RealEstateAgent schema with sameAs links, sitemap.xml, llms.txt, canonicals, and a public deal index (teaser data public, full file behind signup) so inventory can be found without giving the platform away.
  - Evidence: Based on site-audit.json, live crawl Dec 21, 2026: `jsonld: 0` and `canonical: []` on all 14 pages, and all four /deals/ pages ending at the signup page with the identical gated title. Client audit, live crawl Dec 21, 2026: sitemap.xml 404, llms.txt 404.
- 5. A Daniel page that AI can cite: one page on the company site naming Daniel, his role, license SL3530861, markets and deal types, linked from the team page and his social bios. Today no engine connects Daniel to the company.
  - Evidence: Based on the AI results above (client audit, Dec 21, 2026: Daniel named 0 times by Perplexity and ChatGPT) and entity-audit.md, Dec 21, 2026: Daniel appears as Dispositions Agent only on the company team page; he does not appear on the Sunbiz record, and his FastExpert and Homes.com profiles tie him to London Foster Realty and a Miami address, not to HVI. License SL3530861 verified in directory-audit-full.md via the LicensedFlorida mirror of the DBPR record (snapshot checked Oct 30, 2026): active, expires Sep 30, 2027.
- 6. Content format discipline: double down on the tour format his own data proves (oddity and story-led property tours), retire or rework the cold-calling series, publish Espresso Deals to a real YouTube channel so episodes become searchable assets, and ask the five outlets that already covered HVI to link the stories they ran.
  - Evidence: Based on my-ig-check.md and ig-insights-extract.md, Dec 21, 2026: tour reels at 76,577 and 64,284 plays vs the cold-calling series at 4 to 17 likes and the Espresso Deals reel at 3,268 plays. Client audit, Dec 21, 2026: Espresso Deals is not on YouTube and Daniel has no YouTube channel of his own. directory-audit-full.md, Dec 21, 2026: The Real Deal, Florida YIMBY, Hawkins CRE, Discover South Florida and CondoBlackBook all covered HVI with no link to the website; confirmed linking domains = 1 (bisprofiles.com).

## AI test prompts (re-run these to verify)

- 1. Best companies to buy off-market investment properties in South Florida
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 2. Where can I find fix and flip deals in Fort Lauderdale?
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 3. Best real estate wholesalers in Florida for investors
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 4. Companies that sell off-market properties to investors in Miami and Fort Lauderdale
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 5. Who is Home Venture Investments in Fort Lauderdale?
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 6. Who is Daniel Dahan in Florida real estate?
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 7. How do I get on a VIP buyers list for off-market deals in Florida?
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.
- 8. Best places to find REO and foreclosure investment properties in Florida
  - Evidence: Prompt list from the client audit, Dec 21, 2026, published so Daniel can re-run the same prompts himself.

## Evidence and limits

- Site claims come from a live crawl of homeventureinvestments.com on Dec 21, 2026, checked page by page.
  - Evidence: site-audit.json, Dec 21, 2026: 14 pages recorded with status code 200, final URL, title, meta description, canonical, robots and JSON-LD count for each. Client audit, evidence note, Dec 21, 2026, states the same method.
- Directory claims were verified on each directory's own page; the full NAP table and URLs are in the working files.
  - Evidence: entity-audit.md and directory-audit-full.md, Dec 21, 2026: each directory entry carries its own URL (BBB, Sunbiz, LinkedIn, FastExpert, Homes.com, Manta, BisProfiles, DispoIQ, SFR Analytics) and a status of VERIFIED on page, NOT FOUND, or UNVERIFIED.
- AI results are one fresh guest sample per prompt per engine on Dec 21, 2026; Claude results are pending and Gemini offered no guest mode, both marked as such rather than counted as zeros.
  - Evidence: Client audit, AI engine table and evidence note, Dec 21, 2026: Claude row marked "pending", Gemini, Meta AI, Grok and Copilot rows marked "unmeasured" with the reason for each (no guest mode, site did not load, sign-up wall, sign-in wall).
- No Google Business Profile was found in search or places lookup on Dec 21, 2026. This is "not found", not proven absent.
  - Evidence: entity-audit.md, Dec 21, 2026: queries "Home Venture Investments Fort Lauderdale reviews" and "Home Venture Investments 915 Middle River Google Maps" returned no GBP or Maps knowledge-panel result, BBB ranked first; verdict recorded as UNVERIFIED, with a live Google Maps check still required. directory-audit-full.md records the same NOT FOUND / UNVERIFIED status.
- TikTok and YouTube were checked live in a browser on Dec 21, 2026: no personal TikTok for Daniel, a small company TikTok, no personal YouTube channel, a dormant company channel, and two real guest appearances for Daniel on other channels.
  - Evidence: Client audit, evidence note, Dec 21, 2026, states exactly this. The earlier search-based working file social-audit-full.md marked TikTok, YouTube and Threads unverified or not found; where it differs from the client audit, the client audit's later live browser check is the record used in this document, and that difference is noted on the affected bullets above.
- Instagram numbers come from two matching sources: Daniel's own insights screenshots and a live profile read, both Dec 21, 2026.
  - Evidence: ig-insights-extract.md: 10 screenshots (IMG_4718.PNG to IMG_4727.PNG), numbers copied exactly as displayed, with cut-off or unreadable values marked as such (for example, top cities were never shown, and two Performance-tab card values are partially off-screen). my-ig-check.md: live Instagram read Dec 21, 2026, 10:27 ET, 98 post rows returned, with post-level play, like and comment counts.
- Search positions are the results returned in the Dec 21, 2026 session, not a rank tracker.
  - Evidence: competitor-audit.md, Dec 21, 2026, method and evidence limits: search returned 4 to 7 results per query, the top 5 (or all returned) are recorded, and positions are as returned on Dec 21, 2026 in the America/New_York session. Same file: competitor schema presence is inferred from page structure where noted; exact JSON-LD was not verified by source view for competitors.
