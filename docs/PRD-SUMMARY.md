# Blue Minch® — PRD Summary (requirement register)

> Requirement IDs R1–R61 are tracked against the new build in [`IMPLEMENTATION-MAP.md`](IMPLEMENTATION-MAP.md).

Source: the client's PDF (text extracted with `pdftotext -layout`; from the supplied PDF "BLUE MINCH® website plan", Master Website PRD v1.0, dated 28 Nov 2026, 20 pages).
Exact business name in PRD: **Blue Minch®** (two words, capital B and M, registered mark). The project nickname "bloominch" is not used anywhere in the PRD. Legal-name line on current site footer: "Blue Minch Private Limited" (not stated in PRD).

> ⚠️ **The PDF is truncated.** Page 20 ends mid-sentence in §10 (AI Video Ads, Section 03): "…should not position itself as primarily a creative dir". The title page promises Visual Identity, Design System, Functionality and Technical Architecture chapters, and the sitemap lists 15 pages, but specs for the rest of AI Video Ads, the other 5 service pages, Our Work, About, Infrastructure, Academy, Careers, Contact, Privacy, Terms, the design system and tech architecture are **not in the file**. Requirements below marked *(inferred)* come from the sitemap/footer/nav or from the PRD's general intent, not from a page spec.

## 1. Business & brand
- **R1** Position Blue Minch as an AI-enabled, high-volume **video production** company; core line "We deliver unbelievable TAT." (§1, §2.1)
- **R2** Sell production *execution*, not creative strategy; preferred model = client supplies scripts/storyboards/references. (§2.1, §10)
- **R3** Communicate six pillars: Speed, Scale, Precision, AI, Infrastructure, Reliability, Flexibility (table lists 7). (§2.2)
- **R4** Avoid positioning as digital-marketing/SMM agency, freelancer collective, AI software co., strategy consultancy, influencer-first agency or occasional-premium studio. Influencer = supporting vertical. (§2.3)
- **R5** Personality: aggressive, confident, creative, fast, unconventional, operationally mature, slightly rebellious, ambitious, tech-advanced. Not corporate/boring, formal, startup-cliché, fake-futuristic, generic AI illustrations, over-decorated. (§2.4)
- **R6** Must not feel like a generic agency site with stock photos + service cards + enquiry form; should feel like a much larger operation. (§1)
- **R7** Visitor leaves with 3 impressions: volume, speed advantage, infrastructure/team consistency. (§1)

## 2. Audience & UX goals
- **R8** Audience: 24–32 yr growth/performance/brand managers, creative strategists, content heads, founders, agency owners, production managers at startups, growing brands, agencies. (§3.1)
- **R9** Address the 8 problems (volume, deadlines, overloaded editors, creative fatigue, regional markets, inconsistent freelancers, hiring cost, operationalising AI). (§3.2)
- **R10** Understandable in <10 s; journey: see brands → watch work → capabilities → verify infrastructure → explore services → request sample → submit brief. (§3.3)
- **R11** Primary conversion = production enquiry / free-sample request. (§3.3)

## 3. Messaging & content data
- **R12** Use the tagline repository (core lines + per-service lines for AI Video Ads, MicroDrama, White-Label, UGC, Podcast, Influencer). (§4.1, §4.3)
- **R13** Homepage aggressive/punchy, using approved directions (Unbelievable TAT; 150+ minds. One mission; Meet the Army; Chicken's Neck; Built for volume. Engineered for speed; Less talk. More play; Don't believe us? Give us a brief). (§4.2)
- **R14** Final closing headline must express execution advantage, NOT "Good Content. Insane Speed."; exact line to be reconfirmed with client before publish. (§4.2, §9-S14)
- **R15** All company figures in a **central content configuration**, not hardcoded. (§5)
- **R16** Figures (exact): est. 2020; 150+ FT professionals; 100+ workstations; 6,000 sq ft; 50+ residential editors; 10,000 AI video min/month; 25,000 min in 6 weeks (scalable); 100+ hrs MicroDrama; 15-day MicroDrama TAT; 10 hrs/month MicroDrama; 500+ non-exclusive UGC creators; 5,000 UGC/month; 3–7 day UGC TAT; 100+ influencers; 24 h standard AI ad TAT; 1–3 wk workforce expansion; 10 languages — each mapped to specific pages. (§5)
- **R17** Seven figures need client verification before launch; no unqualified guarantees where approvals/complexity/creator availability affect timelines. (§5)
- **R18** Show 10 languages (Tamil, Telugu, Kannada, Malayalam, Hindi, Bengali, Punjabi, Marwari, Nepali, English) as a capability; typography not flags; subject-to-talent caveat. (§6, §9-S11)
- **R19** 17 named clients (AstroTalk, PocketFM, UpGrad, HitWicket, UniCard, The Powerful Human, Kuku, QuickTV, Orcafy, AgencyAtlas, FoxandForth, Nubra, Frnd, Rumik.Ai, SpeakX, SuperNova, MySivi). (§7)
- **R20** Client logos: official/verified assets only, monochrome first, original aspect ratio, no stretching, responsive grid or controlled marquee, colour only where it helps recognition, no fake/approximate marks. (§7.1)
- **R21** Legal: show names/logos only with permission or valid basis. (§7.1)

## 4. Information architecture & global UI
- **R22** 15 pages: Home; Solutions → AI Video Ads, AI MicroDrama, White-Label Video Production, UGC Content, Podcast Editing, Influencer Marketing; Our Work; About Us; Infrastructure; Blue Minch Academy; Careers; Contact Us; Privacy Policy; Terms & Conditions. (§8.1)
- **R23** Desktop nav: logo, Solutions dropdown, Our Work, About, Infrastructure, primary CTA "Get a Free Sample". Secondary nav: Academy, Careers, Contact. (§8.2)
- **R24** Mobile nav: clean full-screen or slide-out menu; primary CTA easy to reach on mobile. (§8.2)
- **R25** Footer 3 columns: Brand (Blue Minch®, "Execution Is Everything.", "From the Chicken's Neck of India."), Solutions (6), Company (8 links). (§8.3)
- **R26** Footer also: social links, copyright, contact email, office location, legal links. (§8.3)

## 5. Homepage (§9) — 14 sections
- **R27** S01 Hero: "WE MAKE VIDEOS. A LOT OF THEM." + exact supporting copy ("We're a high-volume, AI-enabled video production company built for brands that need ridiculous production bandwidth, fast turnaround and precise execution."); CTAs Get a Free Sample / Watch Our Work; large cinematic showreel covering formats, AI, UGC, ads, MicroDrama, editing, team, scale; until then a dark, clearly labelled "Showreel Pending" placeholder with play icon.
- **R28** S02 Clients: "GOOD COMPANY TO BE IN." + supporting copy; all 17 brands.
- **R29** S03 Numbers: "THE NUMBERS GO HARD." — 150+ professionals, 100+ workstations, 6,000 sq ft, 10,000 AI min/month, 100+ hrs MicroDrama, 25,000 scalable AI min; large typography, not stat cards.
- **R30** S04 "PICK YOUR FIREPOWER." 6 service cards (name, short description, visual preview, view-service link); AI Video Ads + MicroDrama emphasised, Influencer de-emphasised.
- **R31** S05 "LESS TALK. MORE PLAY." — actual work visible on homepage (critical); curated video previews in AI Ads/MicroDrama/UGC/Video Editing/Podcasts; click-to-play, muted previews, full-screen playback, category labels, link to full portfolio.
- **R32** S06 "YOUR DEADLINE IS OUR WARM-UP." — 6 messages (ridiculous bandwidth, unbelievable TAT, surgical precision, in-house control, scale without growing pains, AI-powered human-perfected); show speed comes from operating structure.
- **R33** S07 "MEET THE ARMY." + "150+ creative minds. One mission. Relentless execution."; real photos (team, floor, editors, PMs, workstations, collaboration) from blueminch.com or supplied assets; no fake people/office imagery.
- **R34** S08 "WHILE OTHERS HIRE, WE BUILD." + academy copy; free education, 100+ trained, 20–40/batch (verify), training overview, Academy CTA.
- **R35** S09 "TALENT LIVES HERE. LITERALLY." + residential copy; icons + typography, no photos.
- **R36** S10 "BRIEF. BUILD. SHIP. REPEAT." — 4 steps (Drop the brief / Test the waters / Unleash the army / Ship, scale, repeat) as a clean visual timeline.
- **R37** S11 "WE SPEAK CONTENT. IN TEN LANGUAGES." — all 10, typographic.
- **R38** S12 "FROM THE CHICKEN'S NECK OF INDIA." + "Founded in 2020. Geography should never define ambition." — distinctive, proud origin story.
- **R39** S13 "GOOD QUESTIONS. STRAIGHT ANSWERS." — FAQs on capabilities, TAT, free samples, AI production, white-label, volume, languages, pricing.
- **R40** S14 Final CTA: closing line from approved tagline decision; primary "Get a Free Sample", secondary "Discuss Your Requirements"; leads to a **dedicated enquiry form**.

## 6. AI Video Ads page (§10, partial — PDF cut off)
- **R41** Positioning: high-volume AI video ad production for continuous output, fast TAT, scalable execution.
- **R42** Hero "MAKE MORE ADS. FIND MORE WINNERS." + exact supporting copy ("High-volume AI video ad production built for brands that never stop testing. Send us your scripts, references and requirements. We'll turn them into production-ready creatives at speed."); CTAs Get a Free Sample / **Explore Our Work**.
- **R43** Portfolio "YES, THAT'S AI. LOOK AGAIN." — actual AI ads, video-first, filters: AI UGC, Avatar Ads, Product Ads, Performance Creatives, Storytelling, Multilingual Ads.
- **R44** Capabilities "IF YOU CAN SCRIPT IT, WE CAN BUILD IT." — AI UGC, AI Avatar Ads, Product Demonstrations, AI Storytelling, Multiple Creative Variations, Multilingual Video Ads, Editing & Final Delivery; client scripts preferred, not a creative-direction shop.
- **R45** *(truncated)* Remaining AI Video Ads sections — not supplied.

## 7. Other pages (spec missing from PDF — inferred from sitemap & §5 mappings)
- **R46** AI MicroDrama page — use MicroDrama taglines + 100+ hrs, 15-day TAT, 10 hrs/month. *(inferred)*
- **R47** White-Label page — white-label taglines; 1–3 wk expansion. *(inferred)*
- **R48** UGC page — UGC taglines; 500+ creators, 5,000/month, 3–7 days. *(inferred)*
- **R49** Podcast Editing page — podcast taglines. *(inferred)*
- **R50** Influencer Marketing page — influencer taglines; 100+ network; lower emphasis. *(inferred)*
- **R51** Our Work — full filterable video portfolio. *(inferred from S05 "link to full portfolio")*
- **R52** About Us — est. 2020, origin story. *(inferred from §5)*
- **R53** Infrastructure — 150+, 100+ workstations, 6,000 sq ft, 50+ residential, 25,000 min scale, 1–3 wk expansion; lets visitors "verify infrastructure". *(inferred)*
- **R54** Blue Minch Academy — free training, 100+ trained, batch size (verify), residential link. *(inferred)*
- **R55** Careers. *(inferred — no spec)*
- **R56** Contact Us / dedicated enquiry form (free sample + production brief). *(inferred from §3.3, S14)*
- **R57** Privacy Policy and Terms & Conditions. *(inferred — legal copy not supplied)*

## 8. Cross-cutting / non-functional (mostly implied — tech chapter missing)
- **R58** Video-first portfolio everywhere (prioritise video over stills). (§9-S05, §10)
- **R59** Placeholders must be clearly labelled (Showreel Pending pattern); no invented team, office imagery, logos or guarantees. (§7.1, §9-S01, S07)
- **R60** Responsive / mobile-first with accessible primary CTA. (§8.2)
- **R61** SEO, performance, accessibility, analytics, form backend, CMS — **not specified** in the delivered pages; to be defined (assumed: per-page titles/descriptions, OG, schema, sitemap, fast video loading, WCAG AA, reduced motion).
