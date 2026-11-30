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

Static site — no build step. Two paths:

### Path A — one-click (needed for the FIRST deploy only)
The Vercel project **`fwa-nigeria-panel`** is already created and linked to `golden123child/Nigeria` (branch `arena/2f0439b1-nigeria`).
The Arena Vercel connector cannot send the `projectSettings` object Vercel requires for a project's **first** API deployment (verified against every payload shape), so the first deploy is one manual action:

1. Open https://vercel.com/dashboard → project **fwa-nigeria-panel** → **Deployments → Create Deployment** (or open the project and press **Deploy** / use *Redeploy* from the Git provider tab).
2. Choose branch `arena/2f0439b1-nigeria`, framework "Other", no build command → Deploy.

Every subsequent deploy can go through the connector (`create_deployment` with `deployment_id` or via Git).
Note: your account has Vercel Authentication (SSO) on preview URLs — disable it under Project → Settings → Deployment Protection if the review link should be public.

`scripts/build-vercel.py` produces `vercel-dist/index.html` — a deployable shell whose assets (CSS/JS/fonts/images) are served from the GitHub branch raw URLs, so the deployed page runs the exact committed code. For a fully first-party production deployment, connect the repo in the Vercel UI instead (Import Git Repository) — then Vercel serves everything itself.

### Path B — CLI
```bash
npx vercel --prod   # from the repo root
```

The live preview in this session serves the same files on port 8080.

## QA performed

- Functional (jsdom): counters, tabs, FAQ accordion, chips, JSON-LD generation — **0 JS errors**
- Visual (headless Chromium): desktop 1440px + mobile 390px full-page screenshots reviewed section by section
- Link audit: 6/6 join CTAs correct; all 13 local asset references resolve
