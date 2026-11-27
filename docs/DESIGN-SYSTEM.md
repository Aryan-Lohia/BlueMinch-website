# Design system: minimal and sophisticated, with a varied section library

The reference is a near-white editorial page with tiny nav, a giant condensed headline and an inline glossy 3D render
sized to the cap height. Under it sit a few large, saturated 3D images (red-orange and blue light on black).

## Tokens
| Token | Value | Use |
|---|---|---|
| `--bg` | #F1F0EC | Paper (default ground) |
| white | #FFFFFF | Alternate light ground |
| `--ink` | #0A0A0A | Type, rules, dark sections |
| `--blue` | #1384E7 | Signal Blue (logo). Black type on blue (6.4:1) |
| `--blue-ink` | #0A5FB4 | Small blue text on light (AA) |
| `--pop` | #FF4A1C | Hot orange, **pending brand approval**. Black type on orange (≈6.9:1) |
| Fonts | Anton (display), Inter (body), JetBrains Mono (labels), **Instrument Serif Italic** (accent) | All self-hosted |

## Tones
Each section carries one `tone-*` class. The tone re-declares `--ink/--ink-2/--muted/--rule` locally, so every
component (rules, buttons, filters, forms, figures) adapts with no per-component overrides.

`tone-paper` · `tone-white` · `tone-ink` (black, white type) · `tone-blue` (solid Signal Blue, black type) ·
`tone-pop` (solid orange, black type) · `tone-image` (full-bleed image, white type)

## Layout library (`L-*`)
| Layout | What it is |
|---|---|
| `L-hero` | Full-width giant headline with inline image chips, a ruled top line and a foot with lead and CTAs |
| `L-hero-split` | Headline left, large floating 3D illustration right |
| `L-bleed` | Full-bleed image band (subtle parallax) or the showreel-pending frame on its projector image |
| `L-marquee` | Centred small heading and a two-row logo marquee |
| `L-statsimg` | Huge numerals (white, blue, orange) over a dimmed dark image |
| `L-numerals` | A row of big numerals on a solid colour band |
| `L-specs` | Two-column spec sheet of figures |
| `L-bento` | Mosaic of mixed-size image tiles (big, tall, small; mixed white, black, blue and orange tiles) |
| `L-strip` | Horizontal scroll-snap strip of mixed-ratio video tiles, with heading and filters side by side |
| `L-grid` | Uniform filterable grid (Work page only) |
| `L-sticky` | Sticky title column left, long numbered list scrolling right |
| `L-collage` | Offset overlapping illustration and photo-pending frames, with a serif-italic quote |
| `L-split` | 50/50 image and text. `.rev` flips the sides |
| `L-asym` | One-third oversized number (or illustration) and two-thirds content |
| `L-cols` | Two contrasting cards (light and black) |
| `L-timeline` | Wide illustration over a numbered horizontal timeline |
| `L-statement` | A giant single statement with a serif-italic accent |
| `L-quote` / `L-manifesto` | Centred quote; the manifesto staggers left, centre and right |
| `L-tiles` | Mixed-colour tiles (careers teams) |
| `L-faq` | Accordion with a sticky side illustration |
| `L-form` | Form and aside |
| `L-doc` | Legal TOC and body |
| `L-cta` | Footer CTA with giant type and a floating art badge |

**Rule:** two adjacent `main > section` elements never share a layout or a tone. `tests/check.js` enforces this on
every page: it fails if a section has no `L-*` or `tone-*` class, or if a neighbour repeats either one.

## Section mapping per page
Read each line in order. Format: layout / tone.

- **Home:** L-hero/paper → L-bleed/image (band) → L-marquee/white → L-statsimg/ink → L-bento/paper → L-strip/white → L-sticky/blue → L-collage/paper → L-split/pop → L-asym/white → L-timeline/paper → L-statement/ink → L-quote/white → L-faq/paper → L-cta/blue
- **Solutions hub:** L-hero-split/paper → L-bento/white → L-cta/ink
- **AI Video Ads, White-Label, Podcast** (`alt:false`): L-hero-split/paper → L-bleed/image (reel) → L-strip/white → L-sticky/ink → L-numerals/pop* → L-quote/white → L-timeline/paper → L-faq/white → L-cta/blue
- **AI MicroDrama, UGC, Influencer** (`alt:true`): L-hero-split/paper → L-bleed/image → L-strip/white (Influencer uses L-asym/paper instead) → (UGC: L-cols/paper) → L-sticky/blue → L-statsimg/ink → L-quote/white → L-timeline/paper → L-faq/white → L-cta/pop
- **Work:** L-hero/paper → L-bleed/image → L-grid/white → L-cta/pop
- **About:** L-hero-split/paper → L-manifesto/ink → L-split/white → L-numerals/blue → L-collage/paper → L-split(rev)/pop → L-cta/ink
- **Infrastructure:** L-hero/paper → L-bleed/image → L-specs/white → L-strip/paper → L-sticky/blue → L-split(rev)/white → L-statement/pop → L-cta/ink
- **Academy:** L-hero-split/paper → L-numerals/pop → L-sticky/white → L-split/ink → L-form/paper → L-faq/white
- **Careers:** L-hero-split/paper → L-tiles/ink → L-statement/white → L-collage/paper → L-split/blue → L-form/white
- **Enquire:** L-hero-split/paper → L-form/white · **Contact:** L-hero-split/paper → L-form/ink
- **Privacy, Terms:** L-hero/ink → L-doc/paper · **404:** L-hero-split/paper

\* Podcast has no visible figures, so its numbers section is skipped. The sticky list (ink) is then followed by the quote (white).

Each service page has its own hero illustration and CTA badge. The two colour variants alternate, so pages that sit next to each other
in the nav don't look identical.

## Imagery rules
- Few but large: one hero illustration, one full-bleed band and a handful of section images per page.
- Headline chips are 400×190 crops (`{key}-chip.webp`) set at cap height (`.chip-img`). They are decorative (`alt=""`, `aria-hidden`).
- Content images have descriptive alt text that starts with "Illustration:". Decorative repeats use `alt=""`.
- Never imply client work, real people or the real office. Bands carry a mono "Original illustration — not client work" note.
  Pending media (showreel, videos, photos) is always labelled "pending".
- Motion: `.float` is a 7 s ±10 px bob, and `.parallax` is a ≤8 % translate on scroll. Both are off under `prefers-reduced-motion`.
- Loading: hero art and chips are eager (`fetchpriority="high"` on hero art). Everything else uses `loading="lazy"` and `decoding="async"`,
  with explicit width and height to avoid layout shift.
