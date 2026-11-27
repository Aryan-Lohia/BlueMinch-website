# QA report

Generated 2026-11-27T20:28:40.483Z by `npm test` (Playwright 1.65.1).

**Result: PASS** — 18 pages × 3 viewports (1440 / 390 / 360), 24 internal links, 25 interaction checks.

| Page | HTTP | h1 | JSON-LD | Overflow 1440 / 390 / 360 | Errors |
|---|---|---|---|---|---|
| `/` | 200 | 1 | Organization, FAQPage | ok / ok / ok | none |
| `/solutions/ai-video-ads/` | 200 | 1 | Organization, BreadcrumbList, Service, FAQPage | ok / ok / ok | none |
| `/solutions/ai-microdrama/` | 200 | 1 | Organization, BreadcrumbList, Service, FAQPage | ok / ok / ok | none |
| `/solutions/white-label-video-production/` | 200 | 1 | Organization, BreadcrumbList, Service, FAQPage | ok / ok / ok | none |
| `/solutions/ugc-content/` | 200 | 1 | Organization, BreadcrumbList, Service, FAQPage | ok / ok / ok | none |
| `/solutions/podcast-editing/` | 200 | 1 | Organization, BreadcrumbList, Service, FAQPage | ok / ok / ok | none |
| `/solutions/influencer-marketing/` | 200 | 1 | Organization, BreadcrumbList, Service, FAQPage | ok / ok / ok | none |
| `/solutions/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/work/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/about/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/infrastructure/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/academy/` | 200 | 1 | Organization, BreadcrumbList, FAQPage | ok / ok / ok | none |
| `/careers/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/enquire/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/contact/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/privacy-policy/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/terms-and-conditions/` | 200 | 1 | Organization, BreadcrumbList | ok / ok / ok | none |
| `/404.html` | 200 | 1 |  | ok / ok / ok | none |

## Interactions & forms

| Check | Result |
|---|---|
| Mobile menu opens full-screen and closes with Escape | pass |
| Sticky mobile CTA appears after scrolling | pass |
| Work filter shows only the chosen category | pass |
| Work AI-ads sub-filter narrows to one type | pass |
| Work ?cat= deep link preselects filter | pass |
| AI Video Ads page has the 6 PRD portfolio filters | pass |
| Video tile opens the modal player (lazy src), full-screen control, Escape closes | pass |
| [enquiry] empty submit is blocked with inline errors | pass |
| [enquiry] invalid email is rejected | pass |
| [enquiry] valid submit with no endpoint shows "not connected" and sends nothing | pass |
| [enquiry] valid submit posts JSON to a configured endpoint | pass |
| [contact] empty submit is blocked with inline errors | pass |
| [contact] invalid email is rejected | pass |
| [contact] valid submit with no endpoint shows "not connected" and sends nothing | pass |
| [contact] valid submit posts JSON to a configured endpoint | pass |
| [academy] empty submit is blocked with inline errors | pass |
| [academy] invalid email is rejected | pass |
| [academy] valid submit with no endpoint shows "not connected" and sends nothing | pass |
| [academy] valid submit posts JSON to a configured endpoint | pass |
| [careers] empty submit is blocked with inline errors | pass |
| [careers] invalid email is rejected | pass |
| [careers] valid submit with no endpoint shows "not connected" and sends nothing | pass |
| [careers] valid submit posts JSON to a configured endpoint | pass |
| Enquiry ?type=brief preselects brief and reveals the assets field | pass |
| prefers-reduced-motion: content visible without animation | pass |

## Broken links

None.

## Page weight (Phase 3)
Measured with `scripts/page-weight.js` against the local server. Figures are uncompressed bytes (HTML, CSS, JS, fonts and images).
"Initial" is the bytes loaded before scrolling; "fully scrolled" is after every lazy image has loaded.
Fonts account for about 120 KB of every page and are cached after the first visit.

| Viewport | Page | Initial load KB | Fully scrolled KB | of which images KB |
|---|---|---|---|---|
| desktop | / | 501 | 597 | 371 |
| desktop | /solutions/ | 382 | 382 | 210 |
| desktop | /solutions/ai-video-ads/ | 255 | 291 | 107 |
| desktop | /solutions/ai-microdrama/ | 264 | 349 | 169 |
| desktop | /solutions/white-label-video-production/ | 249 | 286 | 107 |
| desktop | /solutions/ugc-content/ | 251 | 320 | 140 |
| desktop | /solutions/podcast-editing/ | 254 | 292 | 115 |
| desktop | /solutions/influencer-marketing/ | 283 | 317 | 141 |
| desktop | /work/ | 333 | 333 | 156 |
| desktop | /about/ | 304 | 340 | 145 |
| desktop | /infrastructure/ | 268 | 299 | 100 |
| desktop | /academy/ | 231 | 240 | 64 |
| desktop | /careers/ | 280 | 280 | 83 |
| desktop | /enquire/ | 238 | 238 | 64 |
| desktop | /contact/ | 219 | 219 | 49 |
| desktop | /privacy-policy/ | 192 | 192 | 24 |
| desktop | /terms-and-conditions/ | 191 | 191 | 24 |
| desktop | /404.html | 229 | 229 | 63 |
| mobile | / | 337 | 402 | 177 |
| mobile | /solutions/ | 289 | 289 | 117 |
| mobile | /solutions/ai-video-ads/ | 222 | 235 | 52 |
| mobile | /solutions/ai-microdrama/ | 237 | 246 | 66 |
| mobile | /solutions/white-label-video-production/ | 223 | 232 | 53 |
| mobile | /solutions/ugc-content/ | 229 | 243 | 63 |
| mobile | /solutions/podcast-editing/ | 222 | 231 | 53 |
| mobile | /solutions/influencer-marketing/ | 227 | 236 | 59 |
| mobile | /work/ | 223 | 223 | 45 |
| mobile | /about/ | 261 | 277 | 82 |
| mobile | /infrastructure/ | 244 | 244 | 44 |
| mobile | /academy/ | 214 | 223 | 47 |
| mobile | /careers/ | 246 | 246 | 49 |
| mobile | /enquire/ | 218 | 218 | 44 |
| mobile | /contact/ | 205 | 205 | 34 |
| mobile | /privacy-policy/ | 192 | 192 | 24 |
| mobile | /terms-and-conditions/ | 191 | 191 | 24 |
| mobile | /404.html | 205 | 205 | 39 |
