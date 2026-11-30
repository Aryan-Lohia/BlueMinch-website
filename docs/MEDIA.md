# Media — client footage, photos and logos

Rule: every placement matches the asset's own category; brand names only where the file/folder name or the footage itself shows the brand; titles are factual ("Brand — format"), cut-downs are labelled "Excerpt"; no results, stats or quotes added.

| Placement | Asset(s) | Why |
|---|---|---|
| Home hero headline chips | speakx-news (AI news-format ad), master-ugc (creator UGC): dedicated 2.1:1 face-centred crops in `assets/media/c/` | Real footage inside the headline; the crop is centred on the face so a small pill never shows half a face. |
| Home full-bleed band ("Ridiculous bandwidth") | showreel.mp4 (12s 3-panel cut) | Phones show the whole 16:9 frame with the caption below; wider screens overlay the caption. |
| Home S02 clients | 13 logos from Brand Logo + 7 typeset names | Real client logos where supplied. |
| Home S04 bento (all six tiles) | AI Ads → sri-mandir-krishna; MicroDrama → kuku-commando; White-label → sri-mandir-annadaan; UGC → buddy-1; Podcast → hook-podcast-style; Influencer → master-ugc-2 | Every tile plays a real clip, framed on its face by the clip's focal point. No illustrations. |
| Home S05 "Less talk. More play." | 6 featured clips | Cross-section of the three categories that have work. |
| Home S07 Meet the army | academy-room, academy-editor, academy-pair | Real people at Blue Minch Academy workstations. The old cube illustration is gone. |
| Home S08 Academy (orange) | academy-door | The Academy sign is the most literal fit. |
| Work page | chip: bullet-review; showreel band; all 24 pieces | Full portfolio with category and sub-type filters. |
| AI Video Ads | hero clip avatar-travel; phones: Sri Mandir, LearnUp, Seekho, superUp, SpeakX news, Master 3D ad; strip; widescreen band | Only AI-ad footage. |
| AI MicroDrama | hero clip kuku-nonlinear; phones: Bullet ×3, Kuku TV | MicroDrama footage only. |
| White-label | hero clip superUp; phones: Sri Mandir story ad, Master 3D ads, LearnUp, Master AI UGC | Finished films from the AI ads folder; there is no folder of white-label work, so these are examples of finished output. |
| UGC Content | hero clip master-ugc; phones: Buddy ×2, Master AI UGC, SpeakX, Master UGC; strip | UGC and AI UGC. |
| Podcast Editing | hero clip hook-podcast-style (podcast-style AI UGC hook); phones: Seekho, Bullet, avatar, SpeakX | The Podcasts folder is empty; these are the closest talking-head formats and are titled as such. |
| Influencer Marketing | hero clip buddy-2; phones: Master, SpeakX, Master UGC, Buddy | Creator-led UGC; the Influencer folder is empty. |
| Infrastructure | chip academy-pair; showreel band; "Inside" strip of 6 Academy photos; residential split academy-laptop | Real workstations and people, captioned honestly. The Office folder is still empty, so there is no photo of the main floor. |
| About | hero photo academy-room; split clip speakx-news (a finished deliverable); collage academy-pair, academy-row, academy-editor; Academy split academy-door | People, Academy and finished work. |
| Academy | chip academy-editor; hero academy-door; "Inside the Academy" strip; details split academy-editor | Every Academy photo on the page it was shot for. |
| Careers | chip academy-laptop; hero academy-pair; collage academy-row, academy-editor, academy-door; Academy split academy-room | "Find your people" / "Start here". |
| Enquire / Contact / 404 | hero clips learnup-ugc / bullet-live / bullet-talking-head; chips kuku-nonlinear, speakx-ugc, bullet-review | Real footage in place of the old graphics. |

Illustrations: all 21 AI-generated orange/blue illustrations were removed from the pages and deleted from the repo; nothing on a public page is a generated graphic any more.

## Video pop-up

Every clip opens in an in-page pop-up (`#vmodal`) with sound and controls, never as a link to the mp4. Opening pushes a history entry; browser or Android Back closes the pop-up and stays on the page. Closing with X, Escape or the backdrop goes back one entry, so a later Back goes to the previous page and never re-opens the video or leaves the site. Loops stay muted; only the pop-up plays sound. `tests/check.js` covers open → Back, open → X → Back, Escape, backdrop, and a fresh-tab first page.

## Framing

Each portrait clip carries a focal point (`fx`, `fy`, in %) in `content/site.json`, found by face detection on the frame used for the poster, and applied as `object-position` with `object-fit: cover` on every poster and loop. Posters and the 6s loops start at the best face moment of the clip. Headline chips use their own crops in `assets/media/c/` (420×200, centred on the face).

Skipped: Bullet IVT + Narration (6-7 min, covered by shorter cuts), Kuku Narration + IVT (sensitive on-screen text), Hitwicket Superstars screenshot (better logo available), unlabelled app-icon screenshot (unknown brand).

## Encoding

- Full pieces: H.264 High, 720×1280 (1280×720 landscape), CRF 32, maxrate 950k, AAC 80k stereo, +faststart. Pieces over ~45s are cut to 40s with a fade and labelled Excerpt.
- Previews: 6s, 360×640, 24fps, no audio, ~130–470 KB. Posters: WebP at 360/720 (640/1280 landscape).
- Showreel: 1280×720 three-panel cut, 12s, no audio. Widescreen band: 10s 1280×720 loop, no audio.
- Photos: AVIF + WebP at 480/960/1600 and a 960 JPEG fallback. Logos: WebP, 92–120 px tall, white background.
- Playback: muted loops load only near the viewport, play while visible (tiles: on hover with a mouse), pause off-screen; reduced motion shows posters only. Tap opens the full piece with sound in the modal.

# Source catalogue

Source: https://drive.google.com/drive/folders/1p-grSw34VGCIyVmEeUGBUpWF8z33veTs (downloaded 28 Nov 2026). Originals: `/workspace/bloominch/drive-media/originals/` (not committed).

Folders: Blue Minch Academy (6 photos), Blue Minch Office (empty), Brand Logo (15 images), Portfolio - Videos (27 videos in AI ADS, AI UGC, Avatar Ads, MicroDrama, UGC; Multilingual Ads, Performance Creatives, Podcasts, Product Ads, Storytelling and Video Editing subfolders were empty).

## Videos (27)

| File | Size | Res | Duration | What it shows | Decision |
|---|---|---|---|---|---|
| AI ADS/Apps for Bharat_Video2.mp4 | 18 MB | 1080x1920 | 23s | Sri Mandir AI ad: Krishna/Mahabharata scenes, app UI, "Download" end card | USED → sri-mandir-krishna |
| AI ADS/Apps for bharat_Video 4.mp4 | 45 MB | 1080x1920 | 44s | Sri Mandir AI story ad: temple crowd, food offering (annadaan), app on phone | USED → sri-mandir-annadaan |
| AI ADS/Master_Video 1.mp4 | 118 MB | 720x1280 | 133s | 3D-animated story ad (woman in kitchen, "Master" M logo), 720p, 133s | SKIPPED — near-duplicate style of Master_Video 2 and long |
| AI ADS/Master_Video 2.mp4 | 320 MB | 1080x1920 | 126s | 3D-animated story ad (family, house), "Trial @ ₹1" end card, 126s | USED (first 40s excerpt) → 3d-story |
| AI ADS/UpGrad SuperUp Video 1.mp4 | 25 MB | 1080x1920 | 45s | superUp (upGrad) AI ad: office worker story, app screens | USED → superup |
| AI UGC/Copy of LEARNUP HOSPITAL X BOSS changes.mp4 | 23 MB | 1080x1920 | 36s | LearnUp AI UGC: boss/office-fan comedy, LearnUp end card | USED → learnup-ugc |
| AI UGC/Copy of hook 1.mp4 | 118 MB | 1080x1920 | 64s | AI UGC podcast-style talking head about solar panels, 64s | SKIPPED — 64s, weaker hook; podcast look could be mistaken for podcast editing work |
| AI UGC/Copy of master 1165_.mp4 | 30 MB | 1080x1920 | 38s | AI UGC: man at chai café, Master app end card | USED → master-ai-ugc |
| AI UGC/Copy of master.mp4 | 60 MB | 1080x1920 | 38s | AI UGC: man in blue shirt with laptop, Master app end card | SKIPPED — same end card/format as master 1165 |
| AI UGC/Copy of speak x news.mp4 | 23 MB | 1080x1920 | 39s | AI UGC news-anchor format ("Global News"), SpeakX app | USED → speakx-news |
| Avatar Ads/Copy of Video 1.mp4 | 28 MB | 1080x1920 | 41s | Avatar ad: man in airport talking about a travel card | USED → avatar-travel |
| Avatar Ads/Copy of Video 2.mp4 | 72 MB | 1080x1920 | 80s | Seekho avatar explainer: finance/stock market talk-show style, 80s | USED (first 40s excerpt) → seekho-avatar |
| Avatar Ads/Copy of Video 3.mp4 | 37 MB | 1920x1080 | 45s | Sri Mandir avatar ad, 16:9 landscape: satsang, pind daan, Sri Mandir end card | USED → sri-mandir-avatar + 10s widescreen band loop |
| Avatar Ads/Copy of Video 4.mp4 | 128 MB | 1080x1920 | 88s | Avatar story ad: family drama, temple, pregnancy test (emotional), 88s | USED (first 40s excerpt) → avatar-story |
| MicroDrama/Copy of Bullet_AI Talking Head.mp4 | 71 MB | 1080x1920 | 41s | Bullet app MicroDrama promo: AI talking head (gamer) + drama cut-ins | USED → bullet-talking-head |
| MicroDrama/Copy of Bullet_IVT.mp4 | 452 MB | 1080x1920 | 351s | Bullet MicroDrama episode, card game drama, 351s | SKIPPED — 5.8 min; covered by shorter Bullet cuts |
| MicroDrama/Copy of Bullet_Narration.mp4 | 959 MB | 1080x1920 | 401s | Bullet MicroDrama narration cut, 401s | SKIPPED — 6.7 min; covered by shorter Bullet cuts |
| MicroDrama/Copy of Bullet_Review.mp4 | 88 MB | 1080x1920 | 41s | Bullet MicroDrama review-format promo, 41s | USED → bullet-review |
| MicroDrama/Copy of Bullet_Social Media Live.mp4 | 614 MB | 1080x1920 | 167s | Bullet MicroDrama in social-live UI format, 167s | USED (first 40s excerpt) → bullet-live |
| MicroDrama/Copy of Kuku FM_IOC.mp4 | 1307 MB | 1080x1920 | 1013s | Kuku TV MicroDrama "A Commando's Countdown to Reckoning", 16.9 min | USED (40s excerpt from 0:20) → kuku-commando |
| MicroDrama/Copy of Kuku_Narration + IVT.mp4 | 421 MB | 1080x1920 | 177s | Kuku TV MicroDrama with on-screen "rape case!" title text, 177s | SKIPPED — sensitive on-screen text, not suitable for a public brand site |
| MicroDrama/Copy of Kuku_Non Linear.mp4 | 3087 MB | 1080x1920 | 1594s | Kuku TV MicroDrama non-linear cut, 26.6 min | USED (first 40s excerpt) → kuku-nonlinear |
| UGC/Buddy Video 1.mp4 | 45 MB | 1080x1920 | 31s | Buddy app creator UGC: woman in café, captions, Buddy end card | USED → buddy-1 |
| UGC/Buddy Video 2.mp4 | 14 MB | 720x1280 | 38s | Buddy app creator UGC: woman on breakups, Buddy end card (720p source) | USED → buddy-2 |
| UGC/Master Video 1.mp4 | 59 MB | 1080x1920 | 31s | Master app creator UGC: man outdoors, Master trial end card | USED → master-ugc |
| UGC/Master Video 2.mp4 | 21 MB | 1080x1920 | 33s | Master app creator UGC: woman on AI tools, same end card | SKIPPED — same brand/end card as Master Video 1 |
| UGC/SpeakX Video 1.mp4 | 64 MB | 1080x1920 | 54s | SpeakX creator UGC: woman talking to camera, SpeakX end card | USED → speakx-ugc |

## Photos (6) — folder "Blue Minch Academy"

| File | Size | Res | Shows | Decision |
|---|---|---|---|---|
| 20261128_134837.jpg.jpeg | 2.3 MB | 3000×4000 / 4000×3000 | Editor at a monitor with a Premiere-style timeline | USED → academy-editor |
| 20261128_134855.jpg.jpeg | 2.0 MB | 3000×4000 / 4000×3000 | Two people reviewing footage on monitors | USED → academy-pair |
| 20261128_134904.jpg.jpeg | 2.0 MB | 3000×4000 / 4000×3000 | Trainee editing on a laptop | USED → academy-laptop |
| 20261128_134922.jpg.jpeg | 4.8 MB | 3000×4000 / 4000×3000 | Navy door with the "Blue Minch Academy" logo | USED → academy-door |
| 20261128_165332.jpg.jpeg | 1.8 MB | 3000×4000 / 4000×3000 | Room of trainees at editing workstations (landscape) | USED → academy-room |
| 20261128_165403.jpg.jpeg | 1.7 MB | 3000×4000 / 4000×3000 | Row of trainees at workstations | USED → academy-row |

## Logos (15) — folder "Brand Logo"

| File | Shows | Decision |
|---|---|---|
| Astrotalk.png | AstroTalk icon + name | USED → AstroTalk |
| Kuku FM.png | Kuku FM icon + name | USED → Kuku |
| Screenshot 2026-11-28 151647.png | Pocket FM - India (app-store screenshot) | USED → PocketFM |
| Screenshot 2026-11-28 151757.png | upGrad (app-store screenshot) | USED → UpGrad |
| Screenshot 2026-11-28 151855.png | Hitwicket Superstars (app-store screenshot) | SKIPPED — hitwicket.webp is the cleaner logo |
| Screenshot 2026-11-28 152158.png | SpeakX English | USED → SpeakX |
| Screenshot 2026-11-28 152309.png | Supernova Spoken English | USED → SuperNova |
| Screenshot 2026-11-28 152502.png | FRND | USED → Frnd |
| Screenshot 2026-11-28 152635.png | Unlabelled blue app icon with lightning bolt | SKIPPED — brand not identifiable |
| Uni-logo.webp | uni wordmark | USED → UniCard |
| WhatsApp Image 2026-11-28 at 3.38.46 PM.jpeg | "tfd..." wordmark on black | USED → tfd (added) |
| hitwicket.webp | HITWICKET logo | USED → HitWicket |
| orcafy_logo.jpeg | Orcafy | USED → Orcafy |
| seekho-logo.webp | seekho shorts | USED → Seekho (added) |
| stanshop.webp | STAN SHOP | USED → Stan Shop (added) |
