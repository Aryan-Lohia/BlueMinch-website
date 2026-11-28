# Blue Minch® — Website

Corporate website and production portfolio for **Blue Minch®**, an AI-enabled, high-volume video production company. *“We deliver unbelievable TAT.”*

It is a static site (HTML, CSS and vanilla JS) built by a small Node script with no framework. It runs on **GitHub Pages** at a project subpath (`/BlueMinch-website/`) or on a custom domain.

| | |
|---|---|
| Source of requirements | Master Website PRD v1.0 (28 Nov 2026). The supplied PDF is **truncated at p.20**; see [`docs/PRD-SUMMARY.md`](docs/PRD-SUMMARY.md) |
| What's built vs. pending | [`docs/IMPLEMENTATION-MAP.md`](docs/IMPLEMENTATION-MAP.md) |
| What we need from the client | [`docs/PENDING-FROM-CLIENT.md`](docs/PENDING-FROM-CLIENT.md) |
| QA results | [`docs/TEST-REPORT.md`](docs/TEST-REPORT.md) |
| Screenshots | [`docs/screenshots/before/`](docs/screenshots/before) (client's previous site) · [`docs/screenshots/after/`](docs/screenshots/after) (this site, 1440 + 390) |

## Pages

| URL | Page | Spec source |
|---|---|---|
| `/` | Home: 14 sections (PRD §9) | PRD |
| `/solutions/` | Solutions hub *(added so the URL resolves)* | added |
| `/solutions/ai-video-ads/` | AI Video Ads | PRD §10 (partial) + inferred |
| `/solutions/ai-microdrama/` | AI MicroDrama | inferred |
| `/solutions/white-label-video-production/` | White-Label Video Production | inferred |
| `/solutions/ugc-content/` | UGC Content | inferred |
| `/solutions/podcast-editing/` | Podcast Editing | inferred |
| `/solutions/influencer-marketing/` | Influencer Marketing | inferred |
| `/work/` | Our Work: filterable video portfolio | inferred |
| `/about/` | About Us | inferred |
| `/infrastructure/` | Infrastructure | inferred |
| `/academy/` | Blue Minch Academy, with application form | inferred |
| `/careers/` | Careers, with application form | inferred |
| `/enquire/` | Get a Free Sample / Submit a Brief: the dedicated enquiry form (PRD §9 S14) | PRD |
| `/contact/` | Contact Us, with general contact form | inferred |
| `/privacy-policy/`, `/terms-and-conditions/` | Legal (draft structure, pending legal review) | inferred |
| `404.html` | Not found | added |

## Quick start

```bash
npm install                 # only needed for tests/screenshots (Playwright)
npx playwright install chromium
npm run dev                 # build + serve at http://localhost:8080/BlueMinch-website/
npm test                    # build + full Playwright QA → docs/TEST-REPORT.md
npm run screenshots         # QA + refresh docs/screenshots/after/
npm run og                  # re-render assets/img/og-image.png
```

Building needs only Node ≥ 18: `node build.js` writes the site to `_site/`. That folder is generated and git-ignored.

## Project layout

```
content/site.json        ← ALL editable data: figures, clients, videos, photos, contacts, forms, languages
src/lib.js               ← render helpers (figures with †, video tiles, showreel, photo slots, FAQ, CTA, chips)
src/partials/layout.js   ← <head> (SEO/OG/JSON-LD), header + mega dropdown, full-screen mobile menu, 3-col footer, video modal
src/partials/nav.js      ← navigation data (PRD §8.2 / §8.3)
src/partials/forms.js    ← the four forms (enquiry, contact, academy, careers)
src/partials/service.js  ← shared Solutions-page template
src/pages/*.js           ← one module per page group
assets/css/main.css      ← design system
assets/js/main.js        ← menu, dropdown, reveals, count-up, filters, lazy video + modal, form validation/submit
build.js                 ← builder (also writes sitemap.xml, robots.txt, site.webmanifest, .nojekyll)
scripts/serve.js         ← local server that mimics GitHub Pages under /BlueMinch-website/
tests/check.js           ← Playwright QA
.github/workflows/pages.yml
```

## Editing content (`content/site.json`)

- **Figures** (`figures.*`) are the single source for every number on the site (PRD §5).
  - `verified: false` renders the number with a **†** and a page-bottom note giving the PRD verification question.
  - Set `site.hideUnverified: true` to hide unverified figures everywhere.
  - "Verified" here means "stated in the PRD and not on its §5 verification list". Once the client confirms a figure, set it to `true`.
- **Clients** (`clients[]`): `logo` is a path to a logo file (client logos live in `assets/media/logos/`, WebP).
  - Logos render in colour with their aspect ratio preserved. Without a logo, the name is typeset.
  - `permission`: `pending` | `granted`. Setting `showPendingClients: false` shows only `granted` clients (PRD §7.1).
- **Videos** (`videos[]`) take a `category` (one of `videoCategories`) and, for AI Ads, a `sub` (one of `aiAdFilters`).
  - `src` is an `.mp4`/`.webm` path or an embed URL, with `type: "file" | "embed"`, plus a `poster`.
  - Each video has `src` (full piece with sound), `loop` (6s muted preview), `poster`/`posterLg` (WebP), `orient` and `excerpt`. `featured: true` puts it on the homepage. Videos without `src` are not shown.
  - Previews load only near the viewport, play while visible (on hover with a mouse), pause off-screen, never load under reduced motion, and open the full piece in a modal on click. See `docs/MEDIA.md` for sources, placement and encoding.
- **Showreel** (`showreel`): same fields. While `src` is empty, the dark *Showreel pending* frame from PRD §9 S01 shows.
- **Photos** (`photos.*`): real Blue Minch photography only. `src` is a base path; the build expects `-480/-960/-1600` `.avif` + `.webp` and a `-960.jpg` fallback (`assets/media/p/`).
- **Contacts** (`contact`, `social`): empty fields show as *pending* in the footer and on the contact page. Nothing is invented.
- **WhatsApp** (`whatsapp.number`): empty hides every WhatsApp CTA. Set it (e.g. `91XXXXXXXXXX`) to add the footer link, the contact CTA and a floating button.
- **Forms** (`forms.<id>.endpoint`): a Formspree-style endpoint (POST JSON, `Accept: application/json`) for `enquiry`, `contact`, `academy` and `careers`.
  - With no endpoint, a form validates but states that it is not connected and sends nothing.
- **Closing line** (`closingLine`): the homepage's final headline. PRD §4.2 requires reconfirming it before publication.
- **Design** (`design.accent`, `design.pop`): Signal Blue comes from the logo. Hot Signal Orange is the secondary pop and is **pending approval**.

## Deploying to GitHub Pages

1. Push this repo to GitHub as `BlueMinch-website`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Every push to `main` runs `.github/workflows/pages.yml`, which builds, runs the Playwright QA and then deploys.
   - The workflow passes the real Pages URL as `SITE_URL`, so canonical URLs, `og:url`, the sitemap and the 404 page's absolute paths stay correct.
4. **Custom domain:** add a `CNAME` file to the repo root (the build copies it) and set the domain in Pages settings. `SITE_URL` follows automatically.

All page links are relative, so the site works at `/BlueMinch-website/`, at a domain root, or from a sub-folder. The only exception is `404.html`, which uses the configured base path.

## Design direction: "minimal & sophisticated"

- Off-white ground `#F1F0EC`, ink `#0A0A0A`, thin black rules and generous whitespace.
- Huge, tightly set condensed uppercase headlines (**Anton**), clean sans body (**Inter**) and **JetBrains Mono** labels, all self-hosted.
- Black pill CTA. Inline colour/video **chips** sit inside headlines and become real video when `chip(kind, {src})` is given one.
- **Signal Blue `#1384E7`** (from the logo) is used sparingly, with **Hot Signal Orange `#FF4A1C`** (pending approval) as the secondary pop. Small text uses darker `#0A5FB4` for AA contrast. Full blue/orange section fills use `#0F74D4` / `#D9360A` with white text (4.7:1).
- Dark appears only in the showreel band and the video modal. There are no glows, gradients or card grids, and every section has its own layout.
- Motion is restrained: fade/rise reveals, headline chips that draw in, count-up figures, a slow logo marquee and a running timecode on the pending reel. All of it is disabled under `prefers-reduced-motion`.

## Illustrations and section library
- `assets/img/illustrations/` holds 21 original illustrations generated for this site. They are illustrative only: not client work, not real people, not the real office.
  See [`CREDITS.md`](assets/img/illustrations/CREDITS.md) for which image is used where.
- Each image ships as WebP at 480/960/1440 px wide, plus a 400×190 `-chip` crop for inline headline chips. `manifest.json` stores the sizes.
- Use `art(ctx, key, { sizes, eager, alt, cls })` from `src/lib.js` to get a responsive `<img srcset>` with width/height, lazy loading and alt text.
  `chip(key)` puts an illustration inside a headline at cap height.
- To replace an image, drop new `{key}-{480,960,1440}.webp` files in place and update `manifest.json`, or add a new key there and in `ART_ALT`.
- Sections are composed from a library of layouts (`L-*`) and tones (`tone-*`). No two adjacent sections share either, and the test suite enforces this.
  The full library and the per-page mapping are in [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).
- Run `node scripts/page-weight.js` (with `npm run serve` running) to measure page weights.

## Accessibility & SEO

- **Accessibility:**
  - Semantic landmarks, a skip link, one `<h1>` per page and visible `:focus-visible` rings.
  - Forms have labelled fields, inline errors (`aria-invalid` + `aria-describedby`), an error summary and a live status region.
  - Keyboard: Escape closes the menu, dropdown and modal.
- **SEO:**
  - Unique titles and meta descriptions, canonical URLs, Open Graph/Twitter cards (1200×630 image), `theme-color`, and favicons built from the logo mark.
  - JSON-LD: Organization (every page), Service (each solution), FAQPage (pages with FAQs) and BreadcrumbList.
  - Also `sitemap.xml`, `robots.txt` and a `noindex` 404.
