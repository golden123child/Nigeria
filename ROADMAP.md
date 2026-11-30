# FWA Nigeria Panel Page — Project Plan & Roadmap
**Project:** Fieldwork Africa — Nigeria Online Panel (Panelbook + Panelist Recruitment)
**Role:** Lead Developer (Arena Agent Mode)
**Branch:** `arena/2f0439b1-nigeria` · **Date:** 30 Nov 2026
**Status:** 🟢 P0–P5 COMPLETE — page built & QA-passed. Awaiting: official panel figures from FWA → then final publish.

---

## 1. Recon Summary (what we learned)

| Item | Finding |
|---|---|
| Repo state | Empty (`README.md` only) — greenfield build |
| Shared Drive files | The "template" folder = **Small Apps** template by Themefisher — an **MIT-licensed** Bootstrap 4 theme. Full source recovered from GitHub (`template/theme` = built site, `template/source` = SCSS + partials). No missing assets. |
| Reference A — Intra Research panelbook/uk | Client-facing panel book: hero stats (population, internet penetration, panel size), **Panel vs. General Population comparison tables** (gender / age / region), trust bullets (ESOMAR, representation, sampling, local presence), services, RFQ + Panelbook CTAs |
| Reference B — TGM Research Rwanda | Richer country page: at-a-glance country card (internet users, mobile ownership, median age, GDP, capital, languages), **interactive panel-demographics tabs** (age / gender / region with census comparison), methodology sections 01–05, "why use our panel" feature grid, panelist-trust section, FAQ, dual CTA (client inquiry / become a respondent) |
| Reference C — Boetpanel | Consumer-side paid-survey positioning: earn rewards, easy sign-up, rewards (cash/vouchers/airtime) — informs our **"Join the Panel"** recruitment angle |
| Existing FWA Nigeria page | Copy themes to preserve & upgrade: panel ecosystem, real-time insights, 24/7 quality, recruitment process steps (01/02/03), Nigeria-in-brief facts (232.7M pop, 45.5% internet penetration, 60% under 25, Lagos/Abuja/Kano/PH, EN/Hausa/Yoruba/Igbo) |
| FWA brand | **Bold red (#C00 ~ crimson) + white + dark slate** accents (confirmed from FWA panel promo creative); site tagline "Cost · Quality · Speed" |
| Join-the-Panel destination | **Every join CTA must link to `https://panel.fieldworkafrica.com/`** (hard requirement) |
| "Boetpanel" | African paid-survey panel — referenced for the respondent-experience features (rewards, ease, trust) |

---

## 2. Product Definition

One deliverable, two audiences — mirroring how TGM splits CTAs but keeps one page:

1. **Clients (agencies, brands, NGOs)** → the *Panelbook*: panel size, health, representativity vs. census, targeting, quality, methodology → CTA: request feasibility / talk to us (fieldworkafrica.com/contact).
2. **Panelists (consumers)** → the *Recruitment* pitch: earn rewards, free, mobile-friendly, private → CTA: **Join the Panel → https://panel.fieldworkafrica.com/**

---

## 3. Page Architecture (Nigeria page)

| # | Section | Contents | Inspiration |
|---|---|---|---|
| 0 | Sticky nav + topbar | FWA logo, anchors (Panel, Demographics, Coverage, Methodology, FAQ), **Join the Panel** red pill button → panel.fieldworkafrica.com | FWA site |
| 1 | Hero | "Online Panel in Nigeria" + animated counters (Panel size · Population 232.7M · Internet users % · States covered 36+FCT) + Nigerian-flag green accent motif + hero art | TGM + Small Apps hero |
| 2 | Trust bar | ESOMAR-aligned · GDPR/NDPR-compliant · Double opt-in · Multi-source recruitment | Intra |
| 3 | Nigeria at a glance | Country card grid: capital, languages, median age, urban %, mobile/social usage, GDP, key cities | TGM |
| 4 | Panel demographics (interactive tabs) | **Age / Gender / Region / Socio-economic** — bar comparisons *Panel vs. General Population (census)*, donut charts, panel-health stats (active %, avg surveys/month, dropout rate) | TGM + Intra |
| 5 | Why our panel (6 feature cards) | Reach & coverage, cost-efficient, fast fieldwork, built-in quality, mobile-first, flexible methods | TGM |
| 6 | Methodology 01–05 | Recruitment & coverage · Quality standards · Active panel management · Profiling depth · Niche/hard-to-reach audiences | TGM |
| 7 | For panelists (recruitment strip) | Red/warm section: "Earn rewards for your opinions" — cash/vouchers/airtime, free to join, 60-second sign-up → **big Join CTA** | Boetpanel |
| 8 | Coverage & targeting | Map/table of Lagos, Abuja, FCT, Kano, PH, Ibadan, Enugu, Kaduna… + targeting variables (age, gender, SEC, state, urban/rural) | Intra |
| 9 | FAQ | 6–8 questions (feasibility, privacy, fraud prevention, mobile/low-bandwidth, incentives) | TGM |
| 10 | Final CTA band | Split: clients → "Request a quote/talk to us" · panelists → "Join the panel" | TGM |
| 11 | Footer | FWA contact (+234 line, mail@fieldworkafrica.com), offices, country links, ESOMAR/privacy notes | FWA |

**SEO:** title "Online Panel in Nigeria | Fieldwork Africa", meta description, OG tags, JSON-LD (Organization + FAQPage), semantic headings, alt text.

---

## 4. Design System ("attractive and colourful", FWA brand)

- **Palette:** FWA red `#D42B2B→#B71C1C` gradient anchors + Nigerian flag green `#008751` as the secondary accent + warm amber `#F9A825` highlights + dark slate `#22303C` text. Colourful but disciplined (colour used in stats, icons, section bands — not noise).
- **Typography:** keep template pairing; headings weight 700–800, generous white space.
- **Components:** gradient hero with layered shapes + Lagos skyline photo overlay, animated number counters, Chart.js (or pure CSS bars) for demographics, sticky nav with scroll-spy, AOS scroll animations (already in template), card hover lifts, red CTA pills.
- **Images:** hero visual of Nigerian respondents (AI-generated, brand-palette), Nigeria map outline, flag motifs, existing template icons recoloured.

---

## 5. Tech & Repo Structure

```
/ (repo root)
├─ index.html            ← the Nigeria page (built from Small Apps base)
├─ css/  js/  images/    ← production assets
├─ template/             ← original Small Apps source (MIT) kept as reference
├─ ROADMAP.md            ← this file
└─ vercel.json           ← static deploy config
```
- Stack: static HTML + Bootstrap 4 + SASS (prebuilt) + vanilla JS + Chart.js via CDN. **No build step required** → previews instantly, deploys to Vercel as-is.
- All numbers live in one `data.js` block so FWA can update panel stats without touching markup.

---

## 6. Roadmap

| Phase | Work | Exit criteria |
|---|---|---|
| **P0 — Foundation** ✅ | Recon, template recovery, brand audit | This roadmap |
| **P1 — Skeleton** ✅ | Repo scaffold, nav/footer, hero with counters, design tokens | Preview renders with FWA branding |
| **P2 — Panelbook core** ✅ | At-a-glance card, demographics tabs + Chart.js bars (Panel vs census), panel-health stats, device donut | Charts interactive & responsive |
| **P3 — Client sections** ✅ | Why-our-panel grid, methodology 01–05, coverage map/table, FAQ (8 Q, JSON-LD) | All client content in place |
| **P4 — Recruitment track** ✅ | Panelist strip w/ rewards, 6 join CTAs wired to `panel.fieldworkafrica.com` — automated audit passed (6/6) | Join flow reachable in 1 click |
| **P5 — Polish & QA** ✅ | Headless-Chromium visual QA desktop+mobile, jsdom functional QA (0 JS errors), hero CTA contrast fix, scrollspy, AOS | QA checklist passed |
| **P6 — Delivery** 🔄 | Commit + push branch, Vercel deploy, handover note | Client approval |

**Definition of done:** one `index.html` Nigeria page, colourful FWA-branded, fully responsive, all CTAs live, numbers editable in `data.js`, deployed preview + branch pushed.

---

## 7. Risks / Notes

- **Data accuracy:** FWA's real panel size/health figures are internal. Default plan: use clearly-marked **placeholder panel figures** + **real Nigeria census/ITU facts** for the country columns, all swappable in `data.js`. Client should supply official numbers before production publish.
- Join URL is a hard requirement — audited in P4 and again in P5.
- Small Apps is MIT — licence file kept in `template/LICENSE`; FWA branding replaces all Themefisher branding.

---

## 8. Client decisions needed (P1 gate)

1. **One page or two?** (a) One page serving clients + panelists (recommended, like TGM) or (b) two separate pages (Panelbook page + a Join landing page).
2. **Panel numbers:** (a) use placeholders I mark clearly for FWA to replace, (b) client supplies real numbers now, or (c) show only country/census facts and omit panel-size figures.
3. **Brand direction:** (a) FWA red-led palette (matches fieldworkafrica.com), (b) keep the template's blue, or (c) hybrid red + Nigerian green accents (recommended).
4. **Deployment:** repo + live preview only, or also deploy to Vercel now (Vercel is connected).
