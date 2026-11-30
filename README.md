# Fieldwork Africa — Nigeria Online Panel Page

A colourful, single-page site presenting Fieldwork Africa's **online research panel in Nigeria**:

- **For clients** — panel size & health, panel-vs-census demographics (interactive charts), methodology, coverage & targeting, FAQ → request the Nigeria panel book.
- **For panelists** — rewards pitch with every "Join the Panel" CTA linking to **https://panel.fieldworkafrica.com/**.

## Quick start

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

No build step — static HTML + local libraries (Bootstrap 4, Chart.js, AOS).

## Editing content

All figures, FAQs, targeting variables and links live in **`js/data.js`**.
Values marked `⚠️ PLACEHOLDER` await official Fieldwork Africa panel data.

See `HANDOVER.md` for the full handover, and `ROADMAP.md` for the project plan.
