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
