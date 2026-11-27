# Illustration credits

All images in this folder are **original artwork generated for the Blue Minch® website** with Grok Bot's built-in
image-generation tool (Nov 2026), art-directed to the site palette (off-white #F1F0EC, ink #0A0A0A,
Signal Blue #1384E7, hot orange #FF4A1C — orange still pending brand approval).

- They are **illustrative only**. None of them is Blue Minch client work, a frame from a client video, a photo of the Blue Minch
  office, or a depiction of real Blue Minch people. No stock photography is used.
- The "army" artwork is abstract cubes on purpose. Team and office photos must be real and come from Blue Minch
  (see `content/site.json → photos`, all still pending).
- They contain no third-party logos, trademarks or recognisable people.
- Replace or remove any of them freely. The `src/lib.js → art()` helper reads `manifest.json`.

| Key | Used on | Subject |
|---|---|---|
| chip-lens, chip-clapper | Headline chips sitewide; CTA badges | Glossy toy camera and clapperboard |
| band-production | Home full-bleed band, Work band, Solutions hub hero | Cascading film frames in orange and blue light |
| reel-bg | Every "Showreel pending" frame | Empty cinema screen lit by a projector |
| stats-skyline | Home numbers; stats-over-image on alt service pages | Skyline of glowing bars |
| svc-ai-ads … svc-influencer (6) | Service heroes, home and hub bento, service CTAs | One glossy object per service |
| infra-floor | Infrastructure hero chip, full-bleed band and CTA | Stylised isometric workstations (**not** the real floor) |
| academy | Home academy split, About, Careers, Academy hero | Graduation cap on a timeline |
| timeline | Process sections, enquire aside, academy details | Glossy editing timeline |
| careers, contact, 404 | Those pages' heroes | Staircase and arrow; paper plane; snapped film strip |
| origin | Home origin, About hero | Two landmasses joined by a glowing neck |
| faq | Every FAQ side panel | Question mark and speech bubble |
| army | "Meet the army" and culture collages | A formation of cubes led by one orange cube |
| residential | Home residential, Infrastructure | A small house with a glowing monitor |

Files: `{key}-{480|960|1440}.webp` (responsive `srcset`) plus `{key}-chip.webp` (400×190 crop for inline headline chips).
Masters are 1024–1280 px wide. The 1440 variant is a mild upscale for large full-bleed bands only.
