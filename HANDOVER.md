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

Static site — no build step. Deploy = upload the folder (or connect the repo) on Vercel.
The live preview in this session serves the same files on port 8080.

## QA performed

- Functional (jsdom): counters, tabs, FAQ accordion, chips, JSON-LD generation — **0 JS errors**
- Visual (headless Chromium): desktop 1440px + mobile 390px full-page screenshots reviewed section by section
- Link audit: 6/6 join CTAs correct; all 13 local asset references resolve
