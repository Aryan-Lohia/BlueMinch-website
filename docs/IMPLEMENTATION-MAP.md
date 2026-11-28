# Implementation map: PRD → new Blue Minch site

Requirement IDs come from [`PRD-SUMMARY.md`](PRD-SUMMARY.md) (R1–R61). Extra build requirements are R62–R72.
**The supplied PRD PDF is truncated at page 20** (mid-§10). Anything the missing chapters would have specified is marked **Inferred**: built from the PRD's positioning, its §4 tagline repository and §5 figure mappings, and the client's previous site. These need PRD confirmation.

**Status key**
- ✅ **Done**: built to spec.
- 🟨 **Done-needs-content**: built and working, waiting on client assets.
- 🔷 **Inferred**: built from an inferred spec; needs PRD confirmation.
- ⏳ **Pending client**: blocked on a client decision or verification.

File references: pages live in `src/pages/`, partials in `src/partials/`, styles in `assets/css/main.css`, behaviour in `assets/js/main.js` and data in `content/site.json`.

**Counts.** PRD requirements R1–R61 (61): Done: **36** · Done-needs-content: **9** · Inferred: **12** · Pending client: **4**.
All rows R1–R72 (72): Done: **47** · Done-needs-content: **9** · Inferred: **12** · Pending client: **4**.

## Requirement table

| ID | Requirement | Status | Where (file › section) | Notes |
|---|---|---|---|---|
| R1 | Video-production positioning; "We deliver unbelievable TAT." | ✅ Done | `layout.js` utility bar; `00-home.js` S01/S06 | Core line in the utility bar on every page; positioning in the hero and About. |
| R2 | Sell execution; client scripts preferred | ✅ Done | `10-solutions.js` AI Video Ads `capsNote`; `20-company.js` About §01 | "We prefer client-provided scripts and storyboards…" |
| R3 | 7 positioning pillars | ✅ Done | `00-home.js` S03, S06; `20-company.js` Infrastructure | Speed (S06), Scale (S03), Precision, AI, Infrastructure, Reliability (process timelines), Flexibility (1–3 week expansion). |
| R4 | Not an agency / influencer-first | ✅ Done | `nav.js`; `00-home.js` S04 `svc-minor` | Influencer is visually de-emphasised. |
| R5 | Brand personality | ✅ Done | `main.css`; copy throughout | Confident, punchy copy in a minimal, sophisticated frame. Secondary orange accent pending approval. |
| R6 | Not a generic cards-and-form site | ✅ Done | `main.css` (every section has its own layout) | Rules-and-type editorial layouts, no card grids. |
| R7 | Three impressions: volume, speed, infrastructure | ✅ Done (Phase 4) | Home S03/S06/S07 | Client showreel cut, 20 real portfolio pieces and Academy photos now live. Floor/team photos still to come. |
| R8 | Audience fit (24–32 marketers, founders, agencies) | ✅ Done | Copy, enquiry form fields | Enquiry form asks for role, volume, timeline and languages. |
| R9 | Address the 8 audience problems | 🔷 Inferred | Home S06 + FAQ; service pages | Covered across sections (volume, deadlines, variations, multilingual, flexible capacity, AI). No dedicated problem section, because the PRD specifies none on the homepage. |
| R10 | Understood in <10 s; guided journey | ✅ Done | Home S01→S14 order follows PRD §3.3 | Brands → work → capabilities → infrastructure → services → sample → brief. |
| R11 | Primary conversion = free sample / brief | ✅ Done | Header CTA, sticky mobile CTA, `/enquire/` | CTA in the header, on every hero and in every closing band. |
| R12 | Tagline repository used | ✅ Done | `10-solutions.js` (all six services) | Every §4.3 line is used as a hero, section headline, statement or CTA. |
| R13 | Homepage messaging directions | ✅ Done | `00-home.js` | All seven approved directions appear. |
| R14 | Closing headline must be reconfirmed | ⏳ Pending client | `site.json › closingLine`; Home S14 | Uses "Don't believe us? Give us a brief." from the approved §4.2 list, with an on-page note that it is pending reconfirmation. |
| R15 | Figures in one central config | ✅ Done | `content/site.json › figures`; `lib.js › ctx.fig/stat` | Each figure has value, unit, label and a `verified` flag. Nothing is hardcoded in templates. |
| R16 | Exact §5 figures on mapped pages | ✅ Done | Home S03; Infrastructure; each service | Matches PRD values. The old site's "25,000 monthly" is corrected to "25,000 min in 6 weeks". |
| R17 | Verify 7 figures; no unqualified guarantees | ⏳ Pending client | `site.json` (`verified:false` ×7 + batch size) | Rendered with † and the PRD question in a page-bottom note; `hideUnverified` switch available. "Brief today. Launch tomorrow." removed. |
| R18 | 10 languages, typographic, with caveat | ✅ Done | Home S11 `.langs` | Latin names plus native-script names, no flags, PRD caveat underneath. |
| R19 | 17 named clients | ✅ Done | `site.json › clients`; Home S02 | All 17 appear. |
| R20 | Official logos, aspect-safe, grid/marquee | 🟨 13 of 20 logos live | `lib.js › clientWall`; `.logo-img` | Real logos (colour) for 13 brands, typeset names for the 7 without files. Marquee pauses on hover and stops under reduced motion. |
| R21 | Permission to display clients | ⏳ Pending client | `clients[].permission`, `showPendingClients` | All marked `pending`; on-page note. Flip the flag to hide unapproved names. |
| R22 | 15-page sitemap | ✅ Done | `src/pages/*` | All 15. Also added: `/solutions/` hub, `/enquire/` (dedicated form) and `404.html`. |
| R23 | Desktop nav + secondary nav | ✅ Done | `layout.js › header` | Logo, Solutions mega-dropdown (flagships larger), Our Work, About, Infrastructure, black pill CTA. The utility bar holds Academy, Careers and Contact. |
| R24 | Full-screen mobile menu; CTA reachable | ✅ Done | `layout.js › #mmenu`; `.sticky-cta` | Full-screen overlay, Escape closes. A sticky bottom CTA appears after the hero. |
| R25 | 3-column footer content | ✅ Done | `layout.js › footer` | Brand, Solutions (6) and Company (8). The old site's unapproved "Built for the world" is removed. |
| R26 | Footer socials, email, location, copyright, legal | 🟨 Done-needs-content | `layout.js › footer`; `site.json › contact/social` | Labelled *pending* placeholders. Nothing invented. |
| R27 | Hero exact copy, CTAs, showreel | ✅ Done (Phase 4) | `00-home.js` S01 + band; `lib.js › showreel` | Hero chips play client loops; full-bleed band plays a 12s three-panel cut of client work, tap for full screen. Replace with an edited master reel when supplied. |
| R28 | Clients heading + exact supporting copy | ✅ Done | Home S02 | Verbatim. |
| R29 | 6 numbers, large type, no stat cards | ✅ Done | Home S03 `.num-row` | Exactly the six PRD figures in huge Anton rows between rules. 3 of them carry †. |
| R30 | 6 services: name, description, preview, link; flagship emphasis | 🟨 Done-needs-content | Home S04 `.svc-list` | Flagship rows are larger and Influencer smaller. The preview chip becomes video when supplied. |
| R31 | Real work on the homepage (critical): click-to-play, muted previews, full screen, labels, link | ✅ Done (Phase 4) | Home S05; `lib.js › videoTile`; `main.js` | 6 featured client pieces: 6s muted preview (hover on desktop, in view on touch), tap for the full piece with sound. |
| R32 | "Your deadline is our warm-up": 6 messages + structural reason | ✅ Done | Home S06 | All 6 messages plus a paragraph tying speed to 150+ staff, workstations, residential ecosystem, academy and AI. |
| R33 | Meet the Army: real photos only | 🟨 Academy photos live | Home S07; `lib.js › photo/pic` | Real Blue Minch Academy photos (captioned as such). Team/floor/PM photos still needed. |
| R34 | Academy: free, 100+, 20–40 (verify), overview, CTA | ✅ Done | Home S08 | 20–40 carries †. CTA → `/academy/`. |
| R35 | Residential: icons + type, no photos | ✅ Done | Home S09 | Exact PRD copy and 4 line icons. |
| R36 | 4-step visual timeline | ✅ Done | Home S10; `lib.js › timeline` | Horizontal rule timeline on desktop, vertical on mobile. |
| R37 | 10 languages section | ✅ Done | Home S11 | Exact headline. |
| R38 | Distinctive Chicken's Neck origin | ✅ Done | Home S12 | Corridor line-drawing and exact PRD copy. |
| R39 | FAQs on 8 topics | ✅ Done | Home S13; `lib.js › ctx.faq` | All 8 topics. Answers use only PRD facts and are marked "Draft answers — pending client approval". |
| R40 | Final CTA: both buttons → dedicated enquiry form | ✅ Done | `lib.js › ctaBand`; `/enquire/` | "Get a Free Sample" → `/enquire/`; "Discuss Your Requirements" → `/enquire/?type=brief` (preselects brief mode). |
| R41 | AI Video Ads positioning | ✅ Done | `10-solutions.js` | — |
| R42 | AI Ads hero exact copy; "Explore Our Work" | ✅ Done | `10-solutions.js` AI Video Ads | Verbatim. The CTA deep-links to `/work/?cat=AI Ads`. |
| R43 | AI Ads portfolio "Yes, that's AI. Look again." + filters | 🟨 3 of 6 sub-types have work | `10-solutions.js`; `service.js` | 11 AI ad pieces; filters show the types that have work (Ad films, AI UGC, Avatar Ads). Product, Performance, Storytelling, Multilingual return when examples arrive. |
| R44 | 7 capabilities + script-first note | ✅ Done | `10-solutions.js` | The exact 7 and the note. |
| R45 | Remainder of AI Ads spec (missing from PDF) | 🔷 Inferred | `service.js` sections 4–8 | Proof numbers, "Everyone has AI…" statement, process, FAQ, CTA, all from the §4.3 taglines. |
| R46 | AI MicroDrama page | 🔷 Inferred | `10-solutions.js` | §4.3 lines and the 3 MicroDrama figures (2 with †). |
| R47 | White-Label page | 🔷 Inferred | `10-solutions.js` | §4.3 lines, 1–3 week expansion. |
| R48 | UGC page | 🔷 Inferred | `10-solutions.js` | Real-humans vs. virtual-humans split; 500+, 5,000/mo†, 3–7 days. |
| R49 | Podcast Editing page | 🔷 Inferred | `10-solutions.js` | §4.3 lines. |
| R50 | Influencer page (lower emphasis) | 🔷 Inferred | `10-solutions.js` | No portfolio section; 100+ network. |
| R51 | Our Work: full portfolio | 🔷 Inferred | `20-company.js › work` | Category filters with counts, AI-ads sub-filters, `?cat=` deep links, lazy player. |
| R52 | About Us | 🔷 Inferred | `20-company.js › about` | Origin, credo lines, est. 2020, numbers, team photo slots. |
| R53 | Infrastructure ("verify infrastructure") | 🔷 Inferred | `20-company.js › infrastructure` | 7-figure spec sheet, floor photo slots, AI + human QC, residential, academy pipeline. |
| R54 | Academy | 🔷 Inferred | `20-company.js › academy` | Its own application form. Duration, location, eligibility and intake shown as *pending*. |
| R55 | Careers | 🔷 Inferred | `20-company.js › careers` | 8 role areas, empty-vacancies state from `site.json`, its own application form (portfolio + CV links). |
| R56 | Contact / dedicated enquiry form | ✅ Done | `30-contact-legal.js › enquire, contact`; `forms.js` | `/enquire/` is the PRD's dedicated form (sample/brief toggle, services, volume, timeline, languages, assets link). `/contact/` has a general form and pending contact details. |
| R57 | Privacy Policy + Terms | ⏳ Pending client | `30-contact-legal.js › legal` | Structured drafts with a table of contents. Final text needs legal review. |
| R58 | Video over stills | ✅ Done (Phase 4) | Everywhere | Work tiles, phone-frame rows, bento tiles, hero chips and bands all play client footage. |
| R59 | Honest labelled placeholders; nothing invented | ✅ Done | `lib.js` pending states | See "Unsourced claims" below. |
| R60 | Responsive, mobile-first | ✅ Done | `main.css`; `tests/check.js` | No horizontal overflow at 360/390/1440 on all 18 pages (tested). |
| R61 | SEO / performance / a11y / analytics / backend | ✅ Done | `layout.js › head`; `build.js` | Analytics deliberately not added (client decision, see PENDING). |
| R62 | `site.json` with a `verified` flag per figure | ✅ Done | `content/site.json`; `lib.js` | † + footnote, or hidden via `hideUnverified`. |
| R63 | Lazy video player + full-screen modal | ✅ Done | `lib.js › videoTile/showreel`; `main.js` | `preload="none"`, in-view muted preview, modal with Full screen button, Escape, focus return. File or embed. |
| R64 | Logo slots + permission flag | ✅ Done | `site.json › clients` | — |
| R65 | Four real, separate forms with validation + configurable endpoint | ✅ Done | `forms.js`; `main.js`; `site.json › forms` | Inline + summary errors, honeypot, consent, JSON POST (tested against a mocked endpoint). |
| R66 | WhatsApp CTA only when a number exists | ✅ Done | `lib.js › waLink`; footer, contact, floating | Hidden because `whatsapp.number` is empty. |
| R67 | SEO pack | ✅ Done | `layout.js`, `build.js` | Unique titles and descriptions (tested), canonical, OG/Twitter + 1200×630 image, theme-color, favicons, Organization/Service/FAQPage/Breadcrumb JSON-LD, sitemap, robots, 404. |
| R68 | Accessibility | ✅ Done | `layout.js`, `main.css` | Landmarks, skip link, one h1, focus rings, alt text, AA colour use (small-text blue darkened to `#0A5FB4`), reduced motion. |
| R69 | Works under the `/BlueMinch-website/` subpath | ✅ Done | relative URLs; `scripts/serve.js` | QA runs under the subpath. |
| R70 | Build script + partials | ✅ Done | `build.js`, `src/` | No framework. |
| R71 | GitHub Actions Pages deploy | ✅ Done | `.github/workflows/pages.yml` | Build → QA → deploy. |
| R72 | Playwright QA | ✅ Done | `tests/check.js` → `docs/TEST-REPORT.md` | — |

## Unsourced claims from the old site: what happened to each

| Old-site claim | Action in new site |
|---|---|
| Academy "90 days" | **Removed.** Duration shown as *pending from client*. |
| "₹0 course fees" | **Reworded** to "Free" (PRD: free practical training). |
| "Free intensive in-person training in Siliguri" | **Removed.** Location/format *pending*. |
| "Employment is not guaranteed" / "may be considered for internal opportunities" | **Removed** (not in PRD). |
| "Practical video editing, not AI training" | **Reduced** to "practical video editing"; the "not AI" claim is removed. |
| "Standard 60-minute series in 15 days" | **Corrected** to the PRD "15 days standard turnaround†". |
| "Standalone dubbing is not currently offered" | **Removed.** |
| "Photorealistic, animated and anime styles" | **Removed.** |
| Influencer "Nano 5K–10K / Micro 10K–50K", "Primarily Instagram", "No fixed minimum", "execution rather than analytics" | **Removed.** |
| "Free accommodation for residential editors" / "Residential support for eligible editors" | **Replaced** with the PRD wording ("provides accommodation for its editing workforce"); "free" and "eligible" dropped. |
| "Up to 25,000 minutes/month in six weeks" / "25,000 scalable monthly AI minutes" | **Corrected** to "25,000 min in 6 weeks†". |
| "24H standard AI ad delivery" on the homepage numbers | **Removed from the homepage numbers** (not in the PRD's S03 list). Shown on the AI Ads page and in FAQs with † and the "standard briefs" qualifier. |
| "Brief today. Launch tomorrow." | **Removed** (unqualified guarantee, PRD §5). |
| "Blue Minch Private Limited" | **Removed.** `brand.legalName` is left empty for the client to confirm. |
| "Built for the world." / "Consider it delivered." | **Removed** (not approved copy). |
| White-label FAQs "We won't contact your clients unless authorised", "NDA: yes, subject to agreed terms" | **Kept as draft answers** (flagged "pending client approval"). |
| MicroDrama capability "Consistent characters and environments" | **Kept** as an inferred capability; needs confirmation. |

## Old site vs. new site

| Area | Client's previous site | New site |
|---|---|---|
| Look | Arial, beige/white stripes, bordered tiles everywhere | Minimal & sophisticated: Anton / Inter / Mono, thin rules, inline headline chips, a different layout per section |
| Homepage | 13 sections; stat cards; 3 FAQs; copy paraphrased | All 14 PRD sections with exact headlines/copy; huge-type numbers; 8-topic FAQ |
| Numbers | Hardcoded in ~10 files, some wrong | One `site.json`; verified flags; † notes |
| Mobile | Nav wrapped into 3 rows; About page overflowed (428 px) | Full-screen menu, sticky CTA, no overflow at 360/390 |
| Video | Grey "Video pending" boxes, no player | Lazy player, muted previews, full-screen modal, filters + deep links |
| Clients | Plain text names | Monochrome logo slots, marquee, permission flags |
| Forms | One fake form reused 3× ("Preview only") | Four purpose-built forms, validation, endpoint config, mocked-endpoint test |
| FAQs | Same 3 Q&As pasted on every page (twice on White-Label) | Tailored per page; FAQPage JSON-LD |
| SEO | Title + viewport only | Full meta/OG/JSON-LD/sitemap/robots/404/favicons |
| A11y | No focus styles, no skip link, `<details>` dropdown | Landmarks, skip link, focus rings, ARIA menus/forms, reduced motion |
| Deploy | Loose HTML files | Build script + GitHub Actions + Playwright QA |

## Phase 3: visuals and section variety
| Item | Status | Notes |
|---|---|---|
| Original illustration set (21 images, WebP, responsive, lazy, alt) | Done | `assets/img/illustrations/` and CREDITS.md. Illustrative only, never presented as client work, team or office |
| Image chips in headlines (hero and every inner page) | Done | Glossy camera and clapperboard renders at cap height, as in the reference |
| Full-bleed image band under the hero | Done | Home, Work and Infrastructure. The showreel-pending frame sits on a projector image |
| Per-service hero art (6) | Done | Also used in the home and hub bento and as service CTA badges |
| Process, infrastructure, academy, careers, contact, 404, FAQ and origin art | Done | See CREDITS.md |
| Designed "pending" states (showreel, video tiles, photos) | Done | Labelled "pending" with timecode and render-bar detail. Real media still **pending from client** |
| Varied section library and no repeated neighbours | Done | 23 layouts × 6 tones. Mapping in DESIGN-SYSTEM.md, enforced by `tests/check.js` |
| Serif-italic accent (Instrument Serif) | Done | Quotes and manifesto only |
| Float and parallax motion | Done | Subtle, and off under `prefers-reduced-motion` |
| Real team, floor and office photography | Pending client | The abstract cube "army" art stands in. No stock or generated people are used |
| Orange accent #FF4A1C | Pending approval | Used on the solid orange sections, numerals and badges |


## Phase 4 — client media (28 Nov 2026)

Source: the client's Google Drive folder (Portfolio - Videos, Brand Logo, Blue Minch Academy; Office was empty). Full catalogue and placement reasons: `docs/MEDIA.md`.

| Area | Status | Where |
|---|---|---|
| Showreel | ✅ 12s three-panel cut of client work (muted loop, full screen on tap) | Home band, Work band, inner-page reel bands |
| Portfolio | ✅ 20 pieces (AI Ads 11, MicroDrama 5, UGC 4), full piece with sound + 6s preview + poster | Home S05, Work mosaic, AI Ads / MicroDrama / UGC strips |
| Phone-frame rows | ✅ AI Ads, MicroDrama, UGC pages | `lib.js › phoneRow` |
| Widescreen band | ✅ Sri Mandir avatar ad (16:9) | AI Video Ads page |
| Bento tiles | ✅ AI Ads, MicroDrama, UGC tiles play client loops; other three keep illustrations | Home S04, /solutions/ |
| Client logos | 🟨 13 logos live, 7 typeset names | Home S02 |
| Photos | 🟨 6 Academy photos | Academy hero/strip/details, home collage + Academy split, About, Infrastructure strip, Careers |
| Contrast | ✅ White text, rules, icons and outline buttons on every blue/orange section; deeper fills (#0F74D4, #D9360A) pass AA 4.5:1 with white | `main.css` Phase 4 block |
| Still pending | Podcasts, Video Editing / White-label and Influencer work; production floor/team photos; 7 logos | `PENDING-FROM-CLIENT.md` |
