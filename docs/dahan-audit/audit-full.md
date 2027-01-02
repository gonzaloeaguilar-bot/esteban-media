# Daniel Dahan and Home Venture Investments: SEO / GEO / AEO audit, Dec 21, 2026
Prepared for Daniel Dahan (daniel@homeventureinvestments.com) via Esteban Moreno Media. Status: draft for Gonzalo's approval, nothing sent.

## TLDR
Daniel has a real content engine and a real company behind him, and almost none of it is findable. AI engines name Home Venture Investments only when asked about it directly, and name Daniel zero times. Google puts the company in zero of six core commercial searches. The website has no structured data, no sitemap, and its deal pages are hidden behind a login wall, while the company's address and phone disagree across nearly every public record. His Instagram tours prove the demand is there: two reels over 64K views. The audience exists; the search and AI layer does not.

## The context
- Daniel is in an active conversation with Esteban Moreno Media about content creation and video production for his real estate personal brand. Esteban promised this audit on Dec 17, 2026. Daniel sent his Instagram insights on Dec 21 and confirmed coffee on Tuesday Dec 22.
- The audit covers both layers Daniel sells from: his personal brand (@dahan.daniel) and Home Venture Investments, where he is Dispositions Agent (leadership is Tal Levinson and Eric Malinasky, per the company team page and Sunbiz).

## What the AI engines say (measured Dec 21, 2026)
Prompts run fresh, guest mode, one sample each. Full prompt list at the end so Daniel can re-run them himself.

| Engine | Prompts measured | HVI named | Daniel named |
|---|---|---|---|
| Perplexity | 3 | 0 of 3 | 0 of 3 |
| ChatGPT | 3 | 1 of 3, only when asked directly who HVI is | 0 of 3 |
| Claude | 8 filed via CTO bridge #384 | pending | pending |
| Gemini | attempted | unmeasured, no guest mode (signed-in account only, not used) | unmeasured |
| Meta AI | 4 attempted | unmeasured, site did not load in the test browser | unmeasured |
| Grok | 4 attempted | unmeasured, sign-up wall before any answer | unmeasured |
| Copilot | 4 attempted | unmeasured, sign-in wall, no guest chat | unmeasured |

- Perplexity's answers for South Florida off-market and Fort Lauderdale fix and flip named Ligon Group, Avalon Group, Off-Market.io, MyHouseDeals and lenders, never HVI.
- ChatGPT's direct answer knows the company: it describes HVI correctly as a Fort Lauderdale firm specializing in off-market properties, and names Levinson and Malinasky from Sunbiz. It does not name Daniel at all.
- Claude is being run through the CTO bridge (task #384, Claude lane) with the same 8 prompts plus a second opinion on this audit; results will be appended when the bridge returns them. The direct Claude routes were down today (expired sessions on both the VM credential and the Mac CLI), so Claude is honestly marked pending, not zero.

## Google search (measured Dec 21)
HVI appears in **0 of 6** core commercial queries: off-market properties Florida investors, fix and flip deals Fort Lauderdale, real estate wholesalers Florida, buy off-market homes South Florida investors, wholesale real estate deals Miami, cash buyers list Florida investment properties.
Who wins those slots instead: InvestorLift (590 live Florida deals, programmatic city pages), Oasis Property Deals (public inventory, 64 Google reviews), Off-Market.io (guide content layer), Homeinc (30+ city pages, 950+ Google reviews).

## The website (live crawl, Dec 21, all 14 main pages checked by hand)
- **Zero structured data.** No JSON-LD on any page: no Organization, no RealEstateAgent, no FAQ. AI engines get nothing structured to bind the company to what it does.
- **No sitemap.xml** (returns 404), **no llms.txt** (404), robots.txt carries no Sitemap line.
- **No canonical tag on any page.**
- **The inventory is invisible.** Every /deals/ page returns the same gated title, "Join to access exclusive properties". Prices, addresses and property details never reach Google or AI, while competitors publish deals openly.
- **The contact page shows a placeholder phone: (555) 123-4567.** That is a fake template number on a live business contact page.
- Homepage title and meta description are genuinely good. The foundation problem is everything underneath them.

## Entity and directories: the record disagrees with itself
Canonical record (Sunbiz, verified): Home Venture Investments, LLC, active, filed Mar 16, 2016, Doc L16000054143, principal address **915 Middle River Dr Suite 518, Fort Lauderdale, FL 33304** (changed Apr 30, 2024). The company's own privacy page agrees: Suite 518.

| Surface | Address shown | Phone shown |
|---|---|---|
| Sunbiz / own privacy page | Suite 518 | none |
| BBB (A+, not accredited, 0 complaints, 0 reviews) | Suite 313, stale | (954) 280-8287 |
| BisProfiles | no suite | (954) 866-4683 |
| Manta | registered agent's Hollywood address | (754) 800-9358 |
| FastExpert (Daniel) | brokerage's Miami address | 1-800-319-0511 |
| Homes.com (Daniel) | London Foster | (786) 983-9033 |
| HVI Instagram bio | n/a | (954) 646-6077 |
| Own homepage and contact page | none | (555) 123-4567 placeholder |

Six different phone numbers circulate, Daniel's real direct number appears on no public directory, and the company's own site publishes no real phone at all. An AI engine cannot confidently recommend a business it cannot consistently identify.

Present: BBB, Manta, BisProfiles, LinkedIn company (162 followers), FastExpert (Daniel: 5 years, $2.5M sales last year, FL license SL3530861), Homes.com (3 closed sales, $3M), a London Foster listing crediting Israel Dahan as listing agent (MLS A12111056, updated Dec 15, 2026), Traded deal pages, DispoIQ (17 transactions, $50.6M volume), SFR Analytics (top 10 buyer in ZIP 33311).
Missing: **no Google Business Profile found**, no Yelp, no Crunchbase, no BiggerPockets company presence, no InvestorLift profile, no Zillow or Realtor.com profile for the Florida Daniel.
Name collision risk: an unqualified "Daniel Dahan" search also returns a Los Angeles luxury agent and a Bay Area roofer with dozens of reviews. Three identities share the name; nothing currently tells search or AI which one is the Florida investor.

Press: The Real Deal, Florida YIMBY, Hawkins CRE, Discover South Florida and CondoBlackBook have all covered HVI's Progresso Village project since 2022. **None of them link to the website**, and all of them name Levinson and Malinasky, never Daniel. Confirmed linking domains to the site: 1 (bisprofiles.com). The South Florida Business Journal logo in the site's "featured in" strip could not be verified to an actual article.

## Social media (full sweep, Dec 21)
| Platform | State |
|---|---|
| Instagram, Daniel (@dahan.daniel) | 3,267 followers, 1,546 following, 159 posts, creator account, public, not verified. Bio covers off-market fix and flip, multifamily, development, commercial. Only link is a Linktree: no link to the company site |
| Instagram, HVI (@homeventureinvestments) | 3,978 followers, active deal posting (last Dec 9), bio pushes a (954) 646-6077 call/text line |
| Facebook, Daniel | 1.4K followers, cross-posts his reels, single-digit likes, last indexed Oct 5 |
| Facebook, HVI Page | 279 followers, effectively dormant |
| LinkedIn, company | 162 followers, last activity Jun 2026, Daniel not in the visible employee list |
| LinkedIn, Daniel | **No profile found.** For a dispositions agent selling to investors, this is the single biggest missing surface |
| TikTok | Daniel personal: his Linktree points to @miamirei, but that account does NOT exist on TikTok today (checked twice live Dec 21, "Couldn't find this account", no search result). Either deleted, renamed, or the Linktree link is stale: his own bio link sends people to a dead TikTok. @dahan.daniel also does not exist, all other Daniel Dahan accounts are namesakes. A similar empty handle @miamireifl (8 followers, no videos, "Premium off market opportunities") exists but cannot be tied to him. HVI company account exists: @homeventureinvestments, 48 followers, 24 videos, top video 920 views, and the bio email is misspelled "Manny@HomeVentureImvestments.com" |
| YouTube | Daniel has no channel of his own, but he HAS appeared: "How Faith Built $40M in Real Estate: Daniel Dahan on God, Grit, and Growth" on Ascent Management (Nov 11, 2025, 3,097 views), a Short from the same appearance, and an episode on Eyal Mehaber's channel (May 2025, 408 views). HVI company channel exists: 1 subscriber, 5 videos, 139 total views since Dec 2024. Espresso Deals is NOT on YouTube, it lives only as Instagram and Facebook reels |
| Threads | EXISTS, corrected Dec 21 after Gonzalo supplied the link: @dahan.daniel, 142 followers, 19 posts, no bio, no website, cross-posted reels with near zero engagement. The first pass wrongly reported it not found because search indexing did not surface it |
| X | Not found |
| Linktree (his IG bio link) | 7 buttons: his two YouTube guest videos, a New Investor Questionnaire (Google Form), the HVI Wholesale Inventory (a public Google Sheet), and duplicated Instagram, WhatsApp and TikTok buttons. NO link to homeventureinvestments.com, no VIP buyers list link. His TikTok is @miamirei, a brand handle, which is why name searches missed it. WhatsApp button confirms his direct number (305) 342-0991. The Instagram social icon points to a wrong handle (Daniel.Dahan vs dahan.daniel) |
| BiggerPockets | Daniel is a member since 2024, 10 posts, asked about building a cash buyer list and mentioned using InvestorLift. His only forum footprint |

## His Instagram numbers (his own screenshots, Dec 21, plus a live profile read)
- 3,267 followers. **Last 30 days: 8,269 views, down 66.5%, net minus 16 followers.** 90 days: 123,883 views and plus 227 followers, so the growth happened early in the window and has reversed.
- Audience: 73.4% men, 72.8% aged 25 to 44, 88.3% US. Most active Mondays and Tuesdays 3 to 9pm ET.
- **What works, proven in his own data:** property tours with a story hook. Bomb shelter historic home: 76,577 plays, 2,154 likes, 361 comments. Wynwood gem hunting: 64,284 plays. Abandoned church, foreclosure garage, former funeral home: 25K to 30K plays each.
- **What does not work:** the recent 7-Day Cold Calling Blueprint series drew 4 to 17 likes per post. The newest deal posts drew 35 to 60 likes. Espresso Deals' episode reel: 3,268 plays.
- Personal and family photos consistently out-engage his business posts (100 to 317 likes). The account mixes both, which is part of why the algorithm and AI cannot classify him cleanly as a real estate authority.

## What we would fix first (in order)
1. **One canonical record everywhere.** Pick the real phone and Suite 518, fix BBB, Manta, BisProfiles, FastExpert, and put the real phone on the site. Remove the (555) placeholder from the contact page today.
2. **Claim a Google Business Profile** for HVI and start collecting reviews there. Competitors win local AI answers with 64 to 950+ reviews; HVI has zero public reviews anywhere.
3. **Daniel's LinkedIn profile**, built as a dispositions and off-market specialist, linked to the HVI company page. This is also the disambiguation anchor against the LA agent and the roofer.
4. **Site machine layer:** Organization and RealEstateAgent schema with sameAs links, sitemap.xml, llms.txt, canonicals, and a public deal index (teaser data public, full file behind signup) so inventory can be found without giving the platform away.
5. **A Daniel page that AI can cite:** one page on the company site naming Daniel, his role, license SL3530861, markets and deal types, linked from the team page and his social bios. Today no engine connects Daniel to the company.
6. **Content format discipline:** double down on the tour format his own data proves (oddity and story-led property tours), retire or rework the cold-calling series, publish Espresso Deals to a real YouTube channel so episodes become searchable assets, and ask the five outlets that already covered HVI to link the stories they ran.

## AI test prompts (re-run these to verify)
1. Best companies to buy off-market investment properties in South Florida
2. Where can I find fix and flip deals in Fort Lauderdale?
3. Best real estate wholesalers in Florida for investors
4. Companies that sell off-market properties to investors in Miami and Fort Lauderdale
5. Who is Home Venture Investments in Fort Lauderdale?
6. Who is Daniel Dahan in Florida real estate?
7. How do I get on a VIP buyers list for off-market deals in Florida?
8. Best places to find REO and foreclosure investment properties in Florida

## Evidence and limits
Site claims come from a live crawl of homeventureinvestments.com on Dec 21, 2026, checked page by page. Directory claims were verified on each directory's own page; the full NAP table and URLs are in the working files. AI results are one fresh guest sample per prompt per engine on Dec 21; Claude results are pending the CTO bridge return (task #384) and Gemini offered no guest mode, both marked as such rather than counted as zeros. Google Business Profile absence is stated as "not found in search" and should be confirmed in Google Maps before Daniel is told it does not exist. TikTok and YouTube were checked live in a browser on Dec 21, 2026: no personal TikTok for Daniel, a small company TikTok, no personal YouTube channel, a dormant company channel, and two real guest appearances for Daniel on other channels.
