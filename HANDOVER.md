# Handover — FWA Nigeria Online Panel Page

**Deliverable:** `index.html` — a single, self-contained page serving two audiences:
clients (panel book / feasibility) and panelists (join & earn → `https://panel.fieldworkafrica.com/`).

## File map

| File | Purpose |
|---|---|
| `index.html` | The Nigeria page (all 11 sections) |
| `css/fwa.css` | Design system — colours, components, responsive rules |
| `js/data.js` | ⭐ **Every number, FAQ, link & chip lives here** — edit this file only |
| `js/fwa.js` | Rendering engine (counters, Chart.js, tabs, FAQ, JSON-LD) — no edits needed |
| `js/vendor/`, `css/bootstrap|aos|themify`, `css/fonts/` | Local libraries — zero CDN dependency |
| `images/` | AI-generated brand illustrations + favicon (fully owned, no licence risk) |
| `template/` | Original "Small Apps" reference template (MIT — see `template/LICENSE`) |
| `ROADMAP.md` | Plan & build log |

## Updating the numbers (when FWA supplies official figures)

Open `js/data.js` and replace the values marked `⚠️ PLACEHOLDER`:

- `panel.size`, `panel.activePct`, `panel.avgSurveysPerMonth`, `panel.avgCompletionRate` → hero + panel-health counters
- `demographics.age/gender/region[].panel` → the red bars in the charts (census values are public reference data)
- `demographics.devices.values` → device-mix donut

No markup changes needed — the page re-renders automatically. Keep each array's sum at 100.

## Non-negotiables baked in

- **All 6 "Join the Panel" CTAs** point to `https://panel.fieldworkafrica.com/` (also enforced at runtime from `data.js → links.joinPanel`). To change the destination, edit `links.joinPanel` only.
- Client CTAs point to `fieldworkafrica.com/contact`; footer contact matches the live site.

## Deploy

**LIVE:** https://fwa-nigeria-panel.vercel.app (production)
**Latest branch:** https://fwa-nigeria-panel-git-arena-2f-39b82f-goldens-projects-f135555d.vercel.app

**Auto-deploy is active:** every push to `arena/2f0439b1-nigeria` builds a preview automatically; production deploys are triggered via the Vercel connector (`create_deployment` with `deployment_id`) or from the dashboard. The project's Git integration is linked to `golden123child/Nigeria`.

Note: the Vercel project has **Vercel Authentication** enabled for `*.vercel.app` URLs (default). To let stakeholders view without logging into Vercel, disable it under **Project → Settings → Deployment Protection**, or add a custom domain (custom domains are exempt).

## QA performed

- Functional (jsdom): counters, tabs, FAQ accordion, chips, JSON-LD generation — **0 JS errors**
- Visual (headless Chromium): desktop 1440px + mobile 390px full-page screenshots reviewed section by section
- Link audit: 6/6 join CTAs correct; all 13 local asset references resolve
