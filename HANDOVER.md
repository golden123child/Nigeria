# HANDOVER — Fieldwork Africa · Nigeria Online Panel

**Multi-page static site** · branch `arena/2f0439b1-nigeria` · **LIVE: https://fwa-nigeria-panel.vercel.app**

## Pages
| File | Purpose | data-page |
|---|---|---|
| `index.html` | Home — white hero, stat strip, market tiles, panel health, demographics tabs, why-grid, join band, coverage preview, client CTA, FAQ | `home` |
| `panel-book.html` | Client panel book — 8 glance tiles, 4 charts, panel-vs-census table with index, targeting chips, 6-layer QA checklist, turnaround cards | `panel-book` |
| `why-fwa.html` | Positioning — numbers band, 6 pillars, client/panelist split, 4-step process, compliance band | `why-fwa` |
| `coverage.html` | 54-country grid with live search + region filter (flags self-hosted) | `coverage` |
| `faq.html` | 18 FAQs, live search + audience pills, help band, FAQ JSON-LD | `faq` |
| `contact.html` | Contact cards + request form (mailto composer, no backend) | `contact` |

## Architecture
- **Single source of truth: `js/data.js`** → `window.FWA_DATA` (panel figures, company facts, demographics, quality, FAQs, 54 countries, links, contact). ⚠️ `PLACEHOLDER`-marked values await official FWA figures — edit ONLY this file.
- **Engine `js/fwa.js`**: counters (`data-fwa` + optional `data-fwa-decimals/-suffix/-plus`), text injection (`data-fwa-text`), join CTAs (`data-fwa-join` → `links.joinPanel`), FAQ builder (`data-faq="clients|panelists"`), chips (`data-chips`), quality grid (`data-quality`), coverage grid + filter (`data-coverage`), home flag preview (`data-cov-preview`), panel-vs-census table (`#pvCensusTable`), tabs, Chart.js charts, mobile nav, scroll reveals.
- **Design system `css/fwa.css` (v2 editorial)**: white-first, warm paper neutrals; brand red **#B7000C** (sampled from official logo), green #008751, amber #F9A825; type = **Source Serif 4** (display) + **Inter** (text/UI), self-hosted in `css/fonts/*.woff2` (no CDN anywhere).
- **Real FWA logo**: `images/logo-mark.png` (nav + footer), `images/favicon.png`; extracted from fieldworkafrica.com's mark (source in `image-search/`).
- **Flags**: `images/flags/*.svg` ×54 (from `flag-icons` npm, MIT) — no flagcdn dependency.
- **Photography (real, not AI)**: `images/photo-hero-lagos.jpg` + `images/photo-market-women.jpg` + `images/photo-lagos-street.jpg` (Pexels contributors), `images/photo-field-interview.jpg` (Fieldwork Africa's own field photo). AI illustrations removed per client direction.
- Charts: `js/vendor/chart.umd.js` 4.6.2 (animations disabled for stability). Icons: themify (`css/themify-icons.css` + `css/fonts/`).
- No jQuery/Bootstrap/AOS — removed in the multi-page rebuild.

## Non-negotiables
1. Every "Join the Panel" CTA → `https://panel.fieldworkafrica.com/` (via `data-fwa-join`; verified in QA on every page).
2. Edit figures in `js/data.js` only — placeholders are realistic and user-approved.
3. Keep fonts/flags/icons self-hosted (sandbox + production identical, zero CDN).
4. White/light pages, red used as brand accent — per client direction (no red hero).

## Deploy (Vercel, git integration ACTIVE)
- `git push origin arena/2f0439b1-nigeria` → preview auto-builds (framework preset: none → repo root is served statically; every page/asset path is repo-relative).
- Promote to production: vercel connector `create_deployment {deployment_id: <latest READY dpl>, project: "fwa-nigeria-panel", team_id, target: "production"}` → verify `get_deployment` shows `readySubstate: PROMOTED`.
- Project: `fwa-nigeria-panel` = `prj_xYGlxGQ8VETJvvdZCh7nH5GkXW8V` (team `team_Uqy7TXD7iEh5UnQpdbyRl2V7`).
- Caveat: `ssoProtection=all_except_custom_domains` — anonymous viewers may hit a Vercel login wall until Deployment Protection is disabled in the dashboard; custom domains are exempt.

## QA log (multi-page rebuild)
- `node --check` fwa.js + data.js: OK.
- Asset audit: all repo-relative refs on 6 pages resolve to real files.
- jsdom functional suite (6 pages): PASS — nav active state ×6, join CTAs all correct (16 total), counters animate to exact FWA_DATA values, 12 FAQs, 20 chips, 6 quality cards, 54 coverage cards, 11 census table rows, charts register ×4, 0 JS errors.
- Headless Chromium (1440px + 390px): 0 page errors on 6 pages; screenshots reviewed slice-by-slice — charts, flags, reveals, mobile nav (hamburger→X) all verified.
- FAQ v2: 18 Qs (9 clients + 9 panelists in js/data.js), live search, audience pills w/ counts, per-item category tags, FAQPage JSON-LD, help band. Filters verified in Chromium (search "rewards" → 2 results; panelists pill → 9).
- Home: FAQ section replaced by 4-step process rail + dual mini-CTA; hero raised (58px top padding), photo = photo-hero-abuja.jpg (Pexels, Abuja); join band photo = photo-market-trader.jpg.
- Panel Book 02·Demographics: KPI strip (size/median age/female %/smartphone %), captioned chart cards, index badges (up/down) in census table.
- Polish pass: hero tag removed (user), join photo = photo-join-man.jpg (Pexels, man on bench w/ phone), global img height:auto fix, :focus-visible outlines, prefers-reduced-motion support, injected back-to-top button (js/fwa.js), print stylesheet.
- Type scale tightened (user): body 15.5px, h1 ≤2.85rem, h2 ≤1.95rem, sections 84/62px, buttons/stats/numerals reduced; page height 7315→6633px. Copy sharpened on home/panel-book/why (hero lead, glance lead, join band, coverage lead, page-hero leads).

## Remaining
- Swap PLACEHOLDER figures into `js/data.js` when FWA supplies official numbers.
- Optional: custom domain (e.g. `nigeria.fieldworkafrica.com`) + disable Vercel auth wall.

## African Panel — second site (separate Vercel project)
- Built strictly from the user's Google Drive template (small-apps/"Small Apps" by Themefisher): google_drive/{index,about,blog,blog-single,contact}.html + style.css/script.js; asset folders (css/js/images/plugins) completed from upstream theme (verified same edition — CSS identical).
- Lives in african-panel/ (repo subfolder) → Vercel project african-panel (prj_iUdZ5Nb59FmI8igcSsitrwqcAk1D, rootDirectory=african-panel, linked to golden123child/Nigeria). Separate site from fwa-nigeria-panel.
- Brand: African Panel (user-confirmed). Logo: official FW mark from portal zip → images/logo.png, logo-alt.png, favicon. CTAs → https://panel.fieldworkafrica.com/ (target _blank). Verified socials: facebook.com/fieldworkafrica, twitter + instagram /fieldworkafrica.
- Copy fully rewritten (no Lorem/demo): hero "Hear Directly from the African Consumer"; About = African Panel; blog→Insights with 8 real article teasers + long-form article "What makes a good online panel in Africa?"; contact = real phone/email/Lagos + OpenStreetMap embed (no API key).
- Template artifacts removed: rocket-loader script-type mangling, Google Maps API, Themefisher/Themewagon credits, demo video, generator metas, "Featured In" Forbes logos → "Where We Work" cities.
- Fonts self-hosted (css/fonts.css, fonts/ Lora+OpenSans woff2) — removed Google Fonts @import; zero third-party requests.
- QA: Chromium 0 errors ×5 pages, desktop+mobile screenshots reviewed (ap-*.png).
- Vercel gotcha: API-created projects miss a push that happened before creation — push AFTER project creation to trigger first build.
