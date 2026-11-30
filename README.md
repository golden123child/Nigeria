# Fieldwork Africa — Nigeria Online Panel (Multi-page Site)

A colourful, professional **multi-page** site presenting Fieldwork Africa's **online research panel in Nigeria**:

| Page | Audience |
|---|---|
| `index.html` — Home | Both: white hero, stats, panel health, demographics, join band |
| `panel-book.html` | Clients: sample, charts, panel-vs-census table, targeting, QA, turnaround |
| `why-fwa.html` | Clients: positioning, pillars, process, compliance |
| `coverage.html` | Clients: 54-country grid with search + region filter |
| `faq.html` | Both: 12 Q&As (client / panelist) |
| `contact.html` | Clients: contact cards + request form |

- **For clients** — panel size & health, panel-vs-census demographics (interactive charts), targeting, quality, feasibility → request the Nigeria panel book.
- **For panelists** — rewards pitch with every "Join the Panel" CTA linking to **https://panel.fieldworkafrica.com/**.

## Quick start

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

No build step — pure static HTML/CSS/JS. Fonts (Source Serif 4 + Inter), Chart.js, Themify icons and all 54 country flags are **self-hosted** — no CDN dependencies. Photography: Pexels contributors & Fieldwork Africa.

## Editing content

All figures, FAQs, targeting variables, countries and links live in **`js/data.js`**.
Values marked `⚠️ PLACEHOLDER` await official Fieldwork Africa panel data.

See `HANDOVER.md` for the full handover, and `ROADMAP.md` for the project plan.
