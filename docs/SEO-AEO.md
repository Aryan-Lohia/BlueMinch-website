# SEO and AEO plan: ranking Blue Minch in Siliguri

Goal: be found, and be quoted, for "marketing agency / video marketing agency in Siliguri" and the long tail around it (AI video ads, UGC, influencer marketing, video production), in Google, Google Maps, and AI answers (ChatGPT, Perplexity, Claude, Google AI Overviews).

Run `npm run seo` after any copy change. It builds the site and checks titles, descriptions, JSON-LD, sitemap, robots and the Siliguri keyword on every local page. `npm test` runs it before the browser QA.

## What the research says

| Finding | Source | What we did |
|---|---|---|
| Local ranking = relevance + distance + prominence. The Google Business Profile (GBP) primary category is the single biggest relevance input; reviews dominate prominence. | Google Business Profile help; SearchOps local ranking guide; Semrush | Off-site checklist below. The site can only support this, not replace it. |
| The page must say what you do and where, in the title, H1, body and schema, and carry the same name/address/phone (NAP) as the GBP. | Local SEO guides for Siliguri (TryOne Digital Labs, VR Digital, Adwizer) | Siliguri added to titles, H1s, descriptions, footer, Contact page, JSON-LD. NAP fields wired to `content/site.json → location`. |
| Local pages must be genuinely distinct, not a city name swapped into a template. | VR Digital; Google spam policies | One real page (`/video-marketing-agency-siliguri/`) with its own answers, services mapping, languages and FAQs. No cloned "agency in <town>" pages. |
| Google's own guidance: AEO/GEO is "still SEO". AI features pull from the normal index, so crawlability, unique helpful content, clear headings and structured data matter most. | Google Search Central, "Optimizing for generative AI features" | Answer-first blocks, descriptive headings, internal links, server-rendered HTML (no JS needed to read the content). |
| ChatGPT cites pages whose title matches the question and whose best paragraph answers it directly. FAQ markup itself did not raise citations. | somethinginc (citation study); SE Ranking | Question-style headings and 40 to 70 word self-contained answers (home and Siliguri FAQs, "What is Blue Minch?" block). FAQ schema kept as harmless. |
| Google stopped showing FAQ rich results (restricted in 2023, gone May 2026). | Google Search Central | Not relied on. Kept `FAQPage` (other engines read it), spent effort on visible copy instead. |
| To be cited, search bots must be allowed: OAI-SearchBot, Claude-SearchBot, PerplexityBot. These are separate from training bots (GPTBot, ClaudeBot, Google-Extended). | OpenAI, Anthropic, Perplexity docs | Named explicitly in `robots.txt`. Training bots are left at default; opting out of training does not affect citations. |
| `llms.txt` has no documented effect on citations (Ahrefs, June 2026: 97% of files got zero requests). | Ahrefs study via Castle; SE Ranking | Generated anyway (about 20 lines, free). Do not spend more time on it. |
| `LocalBusiness` needs `name` and a full `PostalAddress`; use the most specific subtype. There is no marketing-agency subtype and `ProfessionalService` is deprecated, so plain `LocalBusiness`. | Google structured data docs; schema.org | `LocalBusiness` with city/region/country now, street and postcode when supplied. |

## What changed in the site

**Entity and structured data**
- `Organization` became a `LocalBusiness` node (`@id …#org`) with address (Siliguri, West Bengal, IN), `areaServed` (Siliguri, West Bengal, India), `knowsAbout`, `knowsLanguage`, `makesOffer` (the six services) and a verified headcount. Phone, email, street, postcode, geo, hours and `sameAs` appear automatically once filled in.
- Added a `WebSite` node, a `WebPage` node on every page (or `AboutPage` / `ContactPage`), an `ItemList` on Solutions, and richer `Service` nodes (`areaServed`: Siliguri / West Bengal / India).
- Sitemap now carries a git-based `lastmod` and a video sitemap block for `/work/` (all 24 portfolio clips with thumbnails).

**Local relevance**
- Titles/descriptions now lead with the keyword and city: Home, About, Contact, Solutions hub, AI Video Ads, UGC, Influencer Marketing, White-label (description), Work and Enquire.
- Home hero label reads "Video marketing agency, Siliguri" (the PRD headline and lead are untouched).
- New page `/video-marketing-agency-siliguri/`, linked from the footer on every page, the home page (twice), About, Contact and Solutions.
- Footer and Contact page now always show the confirmed location (`<address>`), not just when a street address exists.
- Old blueminch.com URLs (`/get-in-touch/`, `/case-studies/`) get redirect stubs to `/contact/` and `/work/` (meta refresh + canonical; GitHub Pages cannot send 301s).

**AEO (being quoted)**
- "What is Blue Minch?" answer block on the home page and "Who is Blue Minch in Siliguri?" on the local page: one definition sentence (`seo.summary`) plus a fact sheet built only from verified figures. The same sentence feeds JSON-LD and `llms.txt`, so every surface describes the company identically.
- New FAQs: "Is Blue Minch a video marketing agency in Siliguri?", "Can businesses in Siliguri and North Bengal work with you?" and a six-question Siliguri FAQ.
- `robots.txt` names the AI search/answer bots. Page `robots` meta allows large image/video previews and unlimited snippets.

**Hygiene**
- `hreflang="en-IN"`, `geo.region`/`geo.placename`, author, `og:image:alt`/`twitter:image:alt`.
- `scripts/seo-check.js` guards all of the above in CI.

## Copy changes you should approve

These were inferred, not in the PRD:
1. About page headline "A production company. Not an agency." became "An agency that actually makes the work." (the old line contradicted the goal of ranking for "agency").
2. Page titles for AI Video Ads, UGC and Influencer Marketing now end "… Agency in Siliguri".
3. The "Briefs we're built for" list (hotels, real estate, education, healthcare, retail, D2C, apps, agencies) is an offer, not a claim of past work. Remove any category you don't want.

## Blocking inputs (nothing can be invented)

| Needed | Where it goes | Why it matters |
|---|---|---|
| Exact registered address + PIN, phone, email | `content/site.json → location.streetAddress / postalCode`, `contact.phone / email` | NAP is the strongest local signal. Must match the Google Business Profile character for character. |
| Lat/long from the GBP pin, opening hours | `location.geo`, `location.hours` | Completes `LocalBusiness`. |
| Instagram / LinkedIn / YouTube URLs | `social[].url` | Becomes `sameAs`, linking the entity to its profiles. |
| Production domain | repo `CNAME` file and `SITE_URL` | See below. |
| Legal entity name | `brand.legalName` | Entity consistency. |

### Two issues to resolve before launch

1. **Domain.** On a GitHub Pages project URL (`user.github.io/BlueMinch-website/`), `robots.txt`, `sitemap.xml` and `llms.txt` sit under a sub-path, where crawlers do not look for them, and the site shares authority with `github.io`. For ranking, serve from a real domain (add `CNAME`, set DNS). `blueminch.com` currently hosts the older agency WordPress site (public, indexed, has Siliguri/Kolkata pages and an existing Google footprint). Decide whether this site replaces it, lives on a subdomain, or gets its own domain. If it replaces it, keep the old URLs alive with real 301s (GitHub Pages cannot; use Cloudflare or a host that supports redirects).
2. **Facts must agree everywhere.** The public blueminch.com says "since 2019", "70+ clients" and "250+ projects"; this site says founded 2020. Search and AI systems cross-check the company name, founding year and address across sources; conflicts reduce trust. Pick one set of facts.

### Positioning gap to be aware of

Searches like "digital marketing agency in Siliguri" are dominated by agencies selling SEO, social media management, Google/Meta ads and websites (for example Ary-keting, Uddhavo, Highxbrand, Primsy). This site sells video: production, AI ads, UGC, influencers. It can rank well for "video marketing agency / AI video ads / UGC / video production in Siliguri". It should not claim SEO, ads management or web design unless Blue Minch offers them. If it does, add a real service page for each rather than keywords.

## Off-site checklist (this is where most of the local ranking comes from)

1. **Google Business Profile**: claim and verify. Primary category: pick the one that matches the main revenue (e.g. "Video production service" or "Marketing agency"); add the other as secondary. Add services, description, photos, logo, hours, website link (`/`) and appointment/enquiry link (`/enquire/`). Keep the name exactly the registered name, no keywords added.
2. **Reviews**: ask every client for a genuine Google review with a direct link; reply to all of them. Target a steady trickle (a few per month), not a burst. Never buy or incentivise reviews.
3. **Citations (NAP identical)**: Bing Places, Apple Business Connect, Justdial, Sulekha, IndiaMART (if relevant), Clutch/DesignRush/GoodFirms, LinkedIn Company, Instagram, YouTube. Same name, address and phone on every one.
4. **Backlinks that are local**: Siliguri/North Bengal business associations, chambers of commerce, local news and event partners, and client websites ("video by Blue Minch").
5. **Search Console + Bing Webmaster Tools**: verify the domain, submit `sitemap.xml`, request indexing of `/` and `/video-marketing-agency-siliguri/`. Check the "Search generative AI" control stays on.
6. **Content that earns citations** (next 90 days, one per fortnight, each answering one real question with first-hand detail): "How much does a product video cost in Siliguri?", "How we produce 24-hour AI ads", "UGC vs AI UGC: what we see converting", "Bengali, Hindi and Nepali video ads: what changes". Original numbers and examples beat generic tips.
7. **Measure**: Search Console queries containing "siliguri", GBP insights (calls, directions, website clicks), and a monthly manual check of 10 prompts in ChatGPT, Perplexity and Google AI Mode ("best video marketing agency in Siliguri", "AI video ads agency North Bengal").

## Realistic expectations

Local rankings move over months, not days, and no one can guarantee position one. The site now gives search and AI systems clear, consistent, crawlable facts. The GBP, reviews, citations and local links, plus a real domain, are what turn that into rankings.
