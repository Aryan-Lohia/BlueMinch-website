# Media — client footage, photos and logos

Rule: every placement matches the asset's own category; brand names only where the file/folder name or the footage itself shows the brand; titles are factual ("Brand — format"), cut-downs are labelled "Excerpt"; no results, stats or quotes added.

| Placement | Asset(s) | Why |
|---|---|---|
| Home hero headline chips | speakx-news (AI news-format ad), master-ugc (creator UGC): dedicated 2.1:1 face-centred crops in `assets/media/c/` | Real footage inside the headline; the crop is centred on the face so a small pill never shows half a face. |
| Home full-bleed band ("Ridiculous bandwidth") | showreel.mp4 (12s 3-panel cut) | Phones show the whole 16:9 frame with the caption below; wider screens overlay the caption. |
| Home S02 clients | 13 logos from Brand Logo + 7 typeset names | Real client logos where supplied. |
| Home S04 bento (all six tiles) | AI Ads → sri-mandir-krishna; MicroDrama → kuku-commando; White-label → sri-mandir-annadaan; UGC → buddy-1; Podcast → hook-podcast-style; Influencer → master-ugc-2 | Every tile plays a real clip, framed on its face by the clip's focal point. No illustrations. |
| Home S05 "Less talk. More play." | 6 featured clips | Cross-section of the three categories that have work. |
| Home S07 Meet the army | team-office, team-party, team-lounge | Team portrait in the office plus two celebration shots (Blue Minch Office folder). |
| Home S08 Academy (orange) | academy-door | Trainees watching a class session. |
| Work page | chip: bullet-review; showreel band; all 24 pieces | Full portfolio with category and sub-type filters. |
| AI Video Ads | hero clip avatar-travel; phones: Sri Mandir, LearnUp, Seekho, superUp, SpeakX news, Master 3D ad; strip; widescreen band | Only AI-ad footage. |
| AI MicroDrama | hero clip kuku-nonlinear; phones: Bullet ×3, Kuku TV | MicroDrama footage only. |
| White-label | hero clip superUp; phones: Sri Mandir story ad, Master 3D ads, LearnUp, Master AI UGC | Finished films from the AI ads folder; there is no folder of white-label work, so these are examples of finished output. |
| UGC Content | hero clip master-ugc; phones: Buddy ×2, Master AI UGC, SpeakX, Master UGC; strip | UGC and AI UGC. |
| Podcast Editing | hero clip hook-podcast-style (podcast-style AI UGC hook); phones: Seekho, Bullet, avatar, SpeakX | The Podcasts folder is empty; these are the closest talking-head formats and are titled as such. |
| Influencer Marketing | hero clip buddy-2; phones: Master, SpeakX, Master UGC, Buddy | Creator-led UGC; the Influencer folder is empty. |
| Infrastructure | chip academy-pair; showreel band; "Inside" strip of 6 Academy photos; residential split academy-laptop | Real workstations and people, captioned honestly. The Office folder holds team photos only, so there is still no photo of the main floor. |
| About | chip team-office; hero photo team-lawn (wide); split clip speakx-news (a finished deliverable); collage team-night, team-cabins, team-office (wide); Academy split academy-door | Real team photos, then the Academy and finished work. |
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
- Photos: AVIF + WebP at 480/960/1600 and a 960 JPEG fallback. Logos: WebP, up to 140 px tall, white background.
- Playback: muted loops load only near the viewport, play while visible (tiles: on hover with a mouse), pause off-screen; reduced motion shows posters only. Tap opens the full piece with sound in the modal.

# Source catalogue

Source: https://drive.google.com/drive/folders/1p-grSw34VGCIyVmEeUGBUpWF8z33veTs (downloaded 28 Nov 2026). Originals: `/workspace/bloominch/drive-media/originals/` (not committed).

Folders: Blue Minch Academy (6 photos), Blue Minch Office (10 images, 7 unique), Brand Logo (15 images), Portfolio - Videos (27 videos in AI ADS, AI UGC, Avatar Ads, MicroDrama, UGC; Multilingual Ads, Performance Creatives, Podcasts, Product Ads, Storytelling and Video Editing subfolders were empty).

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

## Photos (13, 10 unique) — folder "Blue Minch Academy" (re-synced 2 Dec 2026)

The folder now holds 5712×4284 PNG stills from a training session (13 files, 10 unique; three are exact duplicates). Six were used; each keeps its original key in `content/site.json → photos`, so the pages did not change. Portrait slots are 3:4 crops of the landscape originals. Outputs: AVIF + WebP at 480/960/1600, a 960 JPEG fallback, and a 420×200 headline-chip poster in `assets/media/c/`.

| File | Shows | Decision |
|---|---|---|
| IMG_1142.png | Wide view of the class, lesson on the screen | USED → academy-room (landscape) |
| IMG_1147 (1).png / IMG_1148.png | Trainees watching the class | USED → academy-door (crop of 1147) |
| IMG_1149.png / IMG_1149 (1).png | Instructor editing on a timeline, trainees behind | USED → academy-editor (left crop) |
| IMG_1155.png | Instructor at his workstation with trainees (portrait) | USED → academy-pair |
| IMG_1157.png | Instructor at an editing workstation with trainees | USED → academy-laptop (left crop) |
| IMG_1154.png | Trainee in the foreground, rows of students behind | USED → academy-row (right crop) |
| IMG_1140.png / IMG_1140 (1).png, IMG_1145.png, IMG_1151.png / IMG_1151 (1).png | Similar class views | SKIPPED — near-duplicates of the selected frames |

The older Academy set (navy door with the "Blue Minch Academy" sign, workstation close-ups) is no longer on the site. Key names such as `academy-door` are internal only.

## Logos (15) — folder "Brand Logo" (re-synced 2 Dec 2026)

PNG files were downloaded from the Drive folder, trimmed to the artwork, flattened onto white and exported as WebP (max 140 px tall) into `assets/media/logos/`. Most are app-store screenshots (about 144–198 px native), so vector or original-resolution files would look sharper.

| File | Shows | Decision |
|---|---|---|
| Astrotalk.png | AstroTalk icon + name | USED → astrotalk.webp |
| frnd.png | FRND icon + name | USED → frnd.webp |
| Hitwicket.png | HITWICKET logo | USED → hitwicket.webp |
| Hitwicket superstars.png | Hitwicket Superstars (app-store screenshot) | SKIPPED — Hitwicket.png is the cleaner logo |
| Kukufm.png | Kuku FM icon + name | USED → kuku.webp |
| logo.png | Unlabelled blue app icon with lightning bolt | SKIPPED — brand not identifiable |
| Orcafy.png | Orcafy | USED → orcafy.webp |
| Pocket fm.png | Pocket FM - India (app-store screenshot) | USED → pocketfm.webp |
| Seekho.png | seekho shorts | USED → seekho.webp |
| Speakx.png | SpeakX English | USED → speakx.webp |
| Stan shop.png | STAN SHOP | USED → stan-shop.webp |
| Supernova.png | Supernova Spoken English | USED → supernova.webp |
| TFD.png | "tfd" wordmark on black | USED → tfd.webp |
| UNI.png | uni wordmark | USED → unicard.webp |
| upGrad.png | upGrad (app-store screenshot) | USED → upgrad.webp |

## Team photos (10, 7 unique) - folder "Blue Minch Office" (2 Dec 2026)

Landscape JPGs, 4308x2872 to 6720x4480. Exported as AVIF + WebP at 480/960/1600 plus a 960 JPEG fallback. Landscape slots use the `wide` modifier (3:2 crops) so groups are not cut off.

| File | Shows | Decision |
|---|---|---|
| Copy of _DSC8540.JPG (+ "- Copy") | Whole team in navy shirts in the office, logo wall behind | USED -> team-office (Home army, About collage, About headline chip) |
| Copy of 3.3._DSC5266.bm event images.jpg | Team in navy shirts on a lawn outside a bungalow | USED -> team-lawn (About hero) |
| Copy of 59.59._DSC5360.bm event images.jpg | Team posing outside wooden cabins | USED -> team-cabins (About collage) |
| Copy of 190A9875.jpg | Large team group on a lawn at night | USED -> team-night (About collage) |
| Copy of DSC_0168.JPG | Team around a cake with sparklers | USED -> team-party (Home army) |
| Copy of DSC_9979.JPG | Team members posing at a lounge with blue balloons | USED -> team-lounge (Home army) |
| Copy of 147.147._DSC5597.bm event images.jpg, Copy of 190A9531.jpg (pool), Copy of 190A9884.jpg | Dark night group; pool splash; night group | SKIPPED - low light or too informal for the main pages |

## Homepage video swaps (2 Dec 2026)

Four clips were added from Drive and now sit in the homepage "Pick your firepower" bento and "Less talk. More play." strip. The previous clips were not deleted; they remain on /work/ and the service pages. Encoded with libx264: full clip 720p (portrait 720x1280, landscape 1280x720), muted 6 s loop at half size, poster WebP at two sizes.

| New item (`videos[].id`) | Drive file | Used for | Replaces on the homepage |
|---|---|---|---|
| astrotalk-ai-ad | astro talk v10.mp4 (44 s, 9:16) | Bento tile 01 (AI Video Ads), featured strip | Sri Mandir - AI ad |
| podcast-edit-excerpt | Chad podcast changes.mp4 (26 min, 16:9) | Bento tile 05 (Podcast Editing) | Podcast-style AI UGC hook |
| mystical-boy | 01 Mystical Boy (31 s, 16:9) | Bento tile 02 (AI MicroDrama), featured strip | Kuku TV MicroDrama tile, Bullet talking-head tile |
| voxy-avatar-ad | 6.mp4 (35 s, 9:16) | Featured strip | Seekho - avatar explainer |

Notes:
- The podcast is a 26-minute, 2 GB file. Only a 15 s excerpt (17-32 s, captioned highlight cut) is on the site; it is flagged as an excerpt. The first 17 s of the source were skipped on purpose (cigarette and cannabis imagery). The bento loop uses a plain talking section so portrait cropping never cuts off captions.
- New category "Podcasts" was added to `videoCategories`. The homepage filter chips now list only categories that have a featured clip.
- Mystical Boy is landscape, so it shows as a wide tile in the strip and is cropped on the face in the bento.

## Service page videos (2 Dec 2026)

New clips from the AI ADS, MicroDrama, UGC and Podcasts Drive folders were added to `videos[]` (all `featured:false`, so the homepage is unchanged) and put first in their categories. Old clips remain on /work/ and in the portfolio strips. Encoded as above (libx264, loop 6 s, WebP posters). 360p sources (Sampurna teaser and clue reel) are kept at native size and use the 360 poster for both sizes.

| id | Source | Page | Notes |
|---|---|---|---|
| dashverse-ai-ad | Dashverse (31 s) | AI Video Ads | cut at 29.7 s (before the trailing black frame) |
| frnd-ai-ugc | frnds (29 s) | AI Video Ads | sub-filter AI UGC |
| master-3d-mascot | master 5 (37 s) | AI Video Ads | |
| kuku-chadravhan | Chadravhan (57 s) | AI MicroDrama | also the page hero (`hero` loop) |
| princess-ebony | Ebony (33 s, 16:9) | AI MicroDrama | landscape, strip only |
| beast-tamer | tamer (58 s, 1:1) | AI MicroDrama | padded to 9:16 with a blurred background |
| sampurna-store-opening | samp2 (31 s) | UGC | also the page hero |
| sampurna-store-teaser, sampurna-location-clue | samp1, samp3 | UGC | 360p Instagram downloads |
| podcast-jishan, podcast-jamie, podcast-stefanie, podcast-john, podcast-dusted | long podcast files | Podcast Editing | 25-46 s excerpts of highlight intros, flagged `excerpt:true`; podcast-jishan is the hero |

Skipped as duplicates of clips already on the site: the astrotalk v9 cut, the Kuku FM precap (same as Chadravhan), LearnUp v2 and the John re-edit. The AI Video Ads hero (`avatar-travel`) was left unchanged on request.

Podcast Editing now has `category: 'Podcasts'`, so it shows a portfolio strip. `phone()` and `heroVideo()` in `src/lib.js` follow `orient`; landscape clips render as `.phone-land` / `.hv-land`.


## Client logos from official sources (2 Dec 2026)

The home page clients band now shows only the brands in the Drive "Brand Logo" folder (15 logos), using each company's official logo from its own website instead of the Drive app-store screenshots. Brands that are not in that folder were removed. All are transparent WebP (max 150 px tall), in `assets/media/logos/`. The band is taller and the logos larger (`.s-clients` rules at the end of `main.css`).

| Client | Source | Notes |
|---|---|---|
| AstroTalk | astrotalk.com header (icon + wordmark) | |
| Pocket FM | pocketfm.com logo SVG | |
| upGrad | upgrad.com header logo SVG | |
| Hitwicket | hitwicket.com logo PNG | |
| Hitwicket Superstars | Drive `Hitwicket superstars.png` | game icon cropped from the Drive file (circle mask) + name set in Inter |
| Frnd | frnd.app pink logo SVG | |
| Kuku | kukufm.com "k." mark SVG | mark only, no wordmark |
| Orcafy | orcafy.com logo SVG | lime wordmark placed on its brand green |
| SpeakX English | Drive `Speakx.png` | orange app icon cropped from the Drive file (circle mask) + name set in Inter |
| Seekho | seekho.in header logo | white wordmark recoloured near-black |
| Supernova Spoken English | Drive `Supernova.png` | purple star icon redrawn as vector (colour #783991) + name set in Inter |
| Nubra | nubra.io header (mark + wordmark) | rendered dark; matches the unlabelled logo.png in the Drive folder (Nubra app icon) |
| Uni, Stan Shop, tfd | kept from the Drive Brand Logo folder (already clean logos) | background made transparent |

Note: the Drive Supernova, SpeakX and Hitwicket Superstars files are the English-learning / game app listings, so those three follow the Drive artwork rather than the parent-company websites. The Drive files are 1080x1350 canvases with a small logo in the middle, so the icons are cropped at native size.

## AI Video Ads page: 8 videos (3 Dec 2026)

The "Now playing" phone row and the portfolio strip on /solutions/ai-video-ads/ now show only the 8 videos below, in this order. The page hero (`avatar-travel`), the headline chip and the widescreen band are unchanged. Other pages are unchanged: the older AI-ad clips stay in `videos[]`, so they remain on /work/ and wherever they were featured. A video joins the AI Video Ads page when it carries a numeric `svc` in `content/site.json` (the order); `only: 'svc'` in `src/pages/10-solutions.js` switches the page to that rule.

| # | `videos[].id` | Drive file | Sub-filter | Notes |
|---|---|---|---|---|
| 1 | learnup-ugc | Copy of Learnup v2.mp4 | AI UGC | already on the site (same 35.7 s file) |
| 2 | master-clay-story | Master_Video 2.mp4 | Ad films | new; 126 s; the file itself is three clay-animation panels stacked in one 9:16 frame |
| 3 | voxy-avatar-ad | Copy of 6.mp4 | Avatar Ads | already on the site (same 34.8 s file) |
| 4 | uni-gold-ad | Copy of Master 6.mp4 | Ad films | new; Uni GoldX credit card ad |
| 5 | master-ai-creator-ad | Copy of Master_Video 4 | AI UGC | new |
| 6 | master-3d-mascot | Copy of Master_Video 5 | Ad films | already on the site (same 36.9 s file) |
| 7 | master-puppet-story | Master_Video 1.mp4 | Ad films | new; 132 s, encoded at CRF 31 to keep it near 12 MB |
| 8 | superup | UpGrad SuperUp Video 1.mp4 | Ad films | already on the site (same 45.1 s file) |

New clips use the same encode as before (libx264, 720x1280 full clip with audio, 6 s muted loop at half size, WebP posters at 360 and 720). Focal points come from face detection on the poster frame.

## AI MicroDrama page: 5 videos (3 Dec 2026)

The "Now playing" phone row and the portfolio strip on /solutions/ai-microdrama/ now show only the videos below, in this order. All five were already on the site (same files, matched by length), so nothing was re-encoded. The page hero (`kuku-chadravhan`) and the headline chips are unchanged. Other pages are unchanged: the other MicroDrama clips stay in `videos[]` and remain on /work/. A video joins this page when it carries a numeric `md` in `content/site.json` (the order); `only: 'md'` in `src/pages/10-solutions.js` switches the page to that rule.

| # | `videos[].id` | Drive file | Notes |
|---|---|---|---|
| 1 | mystical-boy | Copy of 01 Mystical Boy | landscape |
| 2 | princess-ebony | Copy of 02 Princess Ebony | landscape |
| 3 | kuku-chadravhan | Copy of 03 Chadravhan.mp4 | |
| 4 | beast-tamer | Copy of 04 Weakest Beast Tamer | |
| 5 | dashverse-ai-ad | Copy of Dashverse v1.mp4 | category stays "AI Ads" (also listed there); site copy is cut at 29.7 s of the 30.7 s file to drop a trailing black frame |

## Influencer Marketing page: 6 videos (3 Dec 2026)

The "Now playing" phone row on /solutions/influencer-marketing/ now shows only the six reels below, in this order (this page has no portfolio strip). The page hero (`buddy-2`) and the headline chips are unchanged. The previous four phone clips (master-ugc, speakx-ugc, master-ugc-2, buddy-1) stay in `videos[]`, so they remain on the UGC page, /work/ and the homepage tiles.

The six clips carry a new category, "Influencer" (added to `videoCategories`), so they show on /work/ under their own filter and do not appear on the UGC service page. The Instagram reels were downloaded from their public links; the Sampurna "What is 2?" teaser came from the Drive file. All are encoded as before (libx264, 720x1280 full clip with audio, 6 s muted loop at half size, WebP posters). The Drive teaser is a 360x640 download, so it is kept at native size with the 360 poster for both sizes. Titles are descriptive; none of the sources carried a title.

| # | `videos[].id` | Source | Length |
|---|---|---|---|
| 1 | sampurna-festive-showcase | Instagram reel DeWxALRij51 | 18 s |
| 2 | sampurna-puja-shopping | Instagram reel Dd883qCOi7k | 92 s |
| 3 | baazar-wedding-ad | Instagram reel DgUFefKgnUT | 17 s |
| 4 | sampurna-multiverse-teaser | Drive: savefromins "Bro just asked for Sampurna and landed in a whole multiverse" | 45 s |
| 5 | sampurna-diwali-outfits | Instagram reel DeyrfrTCnta | 26 s |
| 6 | sampurna-creator-walkthrough | Instagram reel DeG1J46ulCx | 77 s |

The `inf` number on each entry records this order; the page itself reads the `phones` list in `src/pages/10-solutions.js`.

## Home/About/Academy refresh (Sri Mandir removed, bento clips, slideshow, About hero)
- **Sri Mandir removed everywhere**: the three videos (`sri-mandir-krishna`, `-annadaan`, `-avatar`), the widescreen band on AI Video Ads, the hero chip and all their files in `assets/media/v/` and `assets/media/c/` are deleted. The AI Video Ads headline chip now uses `learnup-ugc`. Older table rows above that mention Sri Mandir are historical.
- **Home "Pick your firepower" bento** (muted 8 s loops, start when the tile scrolls into view and keep looping until it leaves the screen): 01 AI Ads `astrotalk-ai-ad`, 02 MicroDrama `mystical-boy`, 03 White-Label cut from Instagram reel `Df0VMK4hTW1` (`bt-whitelabel-loop.mp4`), 04 UGC `buddy-1`, 05 Podcast cut from YouTube `BynGGKGmHHY` (`bt-podcast-loop.mp4`, 9:16 crop), 06 Influencer `sampurna-festive-showcase`. The two cut clips are listed under `bento` in `content/site.json`.
- **Academy slideshow**: the Academy photo on Home, About and Careers is a cross-fading slideshow of the 10 distinct stills in the Academy Drive folder (`academy-door/room/editor/pair/laptop/row` + `academy-s1..s4`). Advances every 4.5 s; pauses on hover/focus and off-screen; reduced motion shows the first photo with dot controls only.
- **About hero** (`team-lawn`): replaced with Drive file `190A9875.jpg` (team at night on the lawn), full 3:2 frame.

## Podcasts page (/podcasts/)
- New page for podcasts hosted by the Blue Minch team (separate from the Podcast Editing service). Linked in the top bar between Careers and Contact Us (and in the mobile menu).
- Episodes are the videos with a `pod` number in `content/site.json`: Jishan, Chad, Jamie, Stefanie, John Readman, Dusted (25-46 s highlight excerpts of the full files in the Podcasts Drive folder; the full episodes are 1.8-3.6 GB each, so they are not hosted on the site). Titles were changed from "Podcast edit - X" to "Podcast - X" and they still also appear under Our Work > Podcasts.
- The 'Podcasts.xlsx' in the folder only lists two files (Jishan Podcast 1 and dusted 40 MIN PODCAST), both already used.

## Showreel replaced
`showreel.mp4` / `showreel-sm.mp4` (18 s, silent) is now a three-panel montage cut from six Drive clips (UpGrad SuperUp, master 1165, Buddy, Master, Sampurna clue reel, Uni Cards). The three columns each play two clips and swap at staggered times. It feeds the home band, the Our Work band, the Infrastructure band and the "Play the reel" pop-up. Posters: `showreel-1280.webp`, `showreel-640.webp`.

## Round: UGC / Influencer replacement, brand removals, theme removal
- **UGC page**: all eight clips from the UGC Drive folder (Buddy 1-2, SpeakX 1-2, BMVX868/1195/1295/1297), `ugc` order key; hero = Buddy 1. The old UGC-page clips (Sampurna x3 stay on Our Work only).
- **Influencer page**: Instagram reels DRMwmgOkneS, DRzF1sjkvvq (the message listed it twice) and DM2JE4Vuv-j as `inf-reel-1..3` (`inf` key); hero = reel 1. Previous Sampurna/baazar influencer clips deleted.
- **Home bento**: tile 04 UGC = ugc-buddy-1, tile 05 Podcast = host-on-camera cut from YouTube BynGGKGmHHY (6:02-6:10), tile 06 Influencer = inf-reel-3 (DM2JE4Vuv-j).
- **Removed everywhere** (entries, tiles, chips, files): Sri Mandir, Seekho videos, and every "Master" video (clay, AI creator, 3D mascot/story/kitchen, puppet, UGC, AI UGC). AI Video Ads now has 4 clips. No "Utsab" video exists in the site data; nothing was removed under that name. Client logos (incl. Seekho) are logos, not videos, and stay.
- **Showreel** rebuilt without the two Master clips (UpGrad, Sampurna, Buddy, Uni Cards).
- **Logos**: Hitwicket Superstars removed from the client wall.
- **Meet the army** collage: the three Drive photos (`army-1..3`).
- **Theme switch** removed (button, mobile options, script, CSS, saved preference); the default palette is the only one.
- **Strips** (home "Less talk. More play." and service portfolio strips): every tile is the same 9:16 size; landscape clips are cropped on their focal point.
