# Pending from the client

Everything below is clearly labelled as *pending* on the live site until it is supplied. Most items need only a `content/site.json` edit (see README → Editing content).

## The 11 blocking items

- [ ] **1. The complete PRD.** The PDF we received stops at page 20, mid-sentence in §10 ("…should not position itself as primarily a creative dir").
  - Missing: the rest of AI Video Ads, the specs for the other 5 Solutions pages, Our Work, About, Infrastructure, Academy, Careers, Contact and Legal, plus the Visual Identity, Design System, Functionality and Technical Architecture chapters.
  - Those pages are built from an inferred spec (see IMPLEMENTATION-MAP, status 🔷).
- [ ] **2. Showreel and portfolio videos.**
  - A homepage showreel (formats, AI, UGC, ads, MicroDrama, editing, team, floor).
  - Videos for AI Ads, covering each of: AI UGC, Avatar, Product, Performance, Storytelling and Multilingual.
  - Videos for MicroDrama, UGC, Video Editing / White-label and Podcasts.
  - MP4/WebM, or YouTube/Vimeo links, plus poster frames. → `showreel`, `videos[]`
- [ ] **3. Official logos for all 17 clients, plus written permission to display each** (PRD §7.1). SVG or transparent PNG preferred. → `clients[].logo`, `clients[].permission`
- [ ] **4. Real photography**: team, production floor, editors at work, production managers, workstations, collaboration (PRD §9 S07). → `photos.*`
- [ ] **5. Answers to the PRD §5 verification questions.** Figures marked † on the site:
  1. 10,000 AI video minutes/month: finished content, generation output, or capacity?
  2. 25,000 minutes in 6 weeks: guaranteed capacity or expansion target?
  3. 10 hrs/month MicroDrama: current capacity or planning figure?
  4. 15-day MicroDrama turnaround: does it include scripting, revisions and approvals?
  5. 5,000 UGC videos/month: theoretical or currently achievable?
  6. 24-hour AI ads: which formats/briefs qualify?
  7. 50+ residential editors: current residents or accommodation capacity?
  - Also: confirm the Academy batch size of 20–40 (PRD §9 S08).
- [ ] **6. The final approved closing headline** (PRD §4.2 / §9 S14). It currently reads "Don't believe us? Give us a brief." Also confirm the hero headline "We make videos. A lot of them."
- [ ] **7. Contact details**: public email, phone, office address (and map link), social profile URLs. → `contact`, `social`
  - Note: the current public blueminch.com shows `info@blueminch.com` and `instagram.com/blueminch`. These were **not** used without confirmation.
- [ ] **8. Form backend and inbox.**
  - Choose a provider (Formspree, Web3Forms, Google Apps Script…) and give one endpoint per form (enquiry, contact, academy, careers). → `forms.*.endpoint`
  - Also say who receives each form.
- [ ] **9. Legal text** for the Privacy Policy and Terms & Conditions, including the legal entity name (`brand.legalName`), form processor, cookies/analytics, retention, rights and jurisdiction.
- [ ] **10. Careers & Academy details.**
  - Careers: current vacancies (`careers.vacancies[]`).
  - Academy: duration, location/format, eligibility, next intake, and whether in-person.
- [ ] **11. Brand guidelines and approvals.**
  - Master logo (SVG) and exact brand blues.
  - Approval of the type system (Anton / Inter / JetBrains Mono).
  - Approval of the secondary accent: **Hot Signal Orange `#FF4A1C`**, which is not in the supplied brand files.

## Other decisions

- [ ] WhatsApp number for CTAs (`whatsapp.number`); hidden until given.
- [ ] Production domain (blueminch.com currently hosts a different, SEO-agency WordPress site) → add `CNAME`.
- [ ] Analytics: whether to add it, and which tool.
- [ ] Approve the draft FAQ answers and the copy on inferred pages (especially the White-label "won't contact your clients" and "NDA" answers).
- [ ] Confirm the client list may be shown by name before logos and permissions arrive (`showPendingClients`).
