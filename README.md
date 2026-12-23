# Site Studies 2026 — 13-Page Offline Site + Five PDF Samples

A complete **offline studio website** with five **modern, minimalist homepage samples** for client presentations — one for each industry — plus a case study for every direction.

![Offline studio site preview](previews/gallery-preview.jpg)

## Open the site

1. Open `index.html` in Chrome, Edge, Firefox or Safari. No server and no internet connection are needed.
2. Use the top navigation to move across all **13 pages**.
3. Click any sample preview (or **Open sample PDF**) to view the full PDF in the built-in viewer.
4. Use **Download PDF** on any sample, or **Download all PDFs** for `five-pdf-samples.zip`.

## The 13 pages

| Page | File | What it does |
|------|------|--------------|
| Home | `index.html` | Collection of the five samples, quick stats and download links |
| Work | `work.html` | All five directions side by side, with PDF and case study links |
| Case study 01 | `case-lumen.html` | E-commerce: idea, four page features, palette, type and results |
| Case study 02 | `case-northstar.html` | Investment: idea, proof strategy, specs and download |
| Case study 03 | `case-atelier-noir.html` | Clothing: editorial layout, craft proof and next steps |
| Case study 04 | `case-porter.html` | Delivery: speed, tracking UI and service hierarchy |
| Case study 05 | `case-maison-azure.html` | Hotels & luxury: mood, booking bar and quiet scarcity |
| Services | `services.html` | Six connected services and three ways to work together |
| Process | `process.html` | Five calm steps from discovery to launch and care |
| Packages | `packages.html` | Launch, Studio and Flagship scopes, sample pricing and add-ons |
| About | `about.html` | Studio point of view, working rules and ideal fit |
| FAQ | `faq.html` | Twelve plain answers about scope, design, handover and the pack |
| Contact | `contact.html` | Offline brief builder — prepares a copyable summary, sends nothing |

## The five PDF samples

| # | Industry | Brand concept | Direction | PDF |
|---|----------|---------------|-----------|-----|
| 01 | E-commerce | **Lumen** — curated home & tech objects | Warm cream, product hero, best-seller shelf | [PDF](pdfs/01-lumen-ecommerce.pdf) |
| 02 | Investment | **Northstar Capital** — private wealth | Forest green, editorial serif, portfolio card | [PDF](pdfs/02-northstar-investment.pdf) |
| 03 | Clothing | **Atelier Noir** — fashion label | Magazine-style campaign, rust accent, lookbook grid | [PDF](pdfs/03-atelier-noir-clothing.pdf) |
| 04 | Delivery | **Porter** — same-day courier | Electric lime, bold poster type, live tracking card | [PDF](pdfs/04-porter-delivery.pdf) |
| 05 | Hotels & luxury | **Maison Azure** — coastal retreat | Full-bleed photography, quiet serif, booking bar | [PDF](pdfs/05-maison-azure-hotels-luxury.pdf) |

Every PDF is **one page at 16:10** (1600 × 1000 CSS px = 1200 × 750 pt). Text is selectable, fonts are embedded, and the PDFs are vector — they stay sharp on screen and in print.

All brands, names, copy, prices, offers and figures are **fictional** and were written only for this design presentation.

## What is in this pack

```text
.
├── index.html                  # Home — open this first
├── work.html                   # Work / all five samples
├── case-*.html                 # Five case study pages
├── services.html               # Services
├── process.html                # Process
├── packages.html               # Packages and sample pricing
├── about.html                  # About the studio
├── faq.html                    # FAQ
├── contact.html                # Contact + offline brief builder
├── five-pdf-samples.zip        # All 5 PDFs in one download
├── site-studies-2026.zip       # Full pack: 13-page site + PDFs + sources + assets
├── pdfs/                       # The five client-ready PDFs
├── previews/                   # JPG previews used by the site
├── source/                     # Editable HTML/CSS source for each PDF
├── assets/
│   ├── site.css                # Shared styles for the 13-page site
│   ├── site.js                 # PDF viewer + offline brief builder
│   ├── fonts/                  # Local open-source fonts (works offline)
│   └── img/                    # Local photography
└── scripts/
    ├── build-pages.mjs         # Regenerates the 12 inner pages
    ├── build.mjs               # Rebuilds every PDF + preview with Chrome
    └── fetch-fonts.mjs         # Re-downloads the local font files
```

## Edit or rebuild

**Inner site pages:** edit content in `scripts/build-pages.mjs`, then run:

```bash
node scripts/build-pages.mjs
```

This writes `work.html`, the five `case-*.html` pages, `services.html`, `process.html`, `packages.html`, `about.html`, `faq.html` and `contact.html`. The home page (`index.html`) and shared styles (`assets/site.css`, `assets/site.js`) are edited directly.

**PDF samples:** edit the matching file in `source/`, then run:

```bash
node scripts/build.mjs
```

This uses Chrome in headless mode to export each page to PDF at `pdfs/` and refresh its JPG preview at `previews/`. On Windows the default Chrome path is `C:/Program Files/Google/Chrome/Application/chrome.exe`. To use another browser, set `CHROME`:

```bash
CHROME="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" node scripts/build.mjs
```

Rebuild only one sample by passing its number:

```bash
node scripts/build.mjs 04
```

Node 20+ and Chrome/Edge are needed only for rebuilding. Viewing and presenting the pack needs no tools.

## Presenting tips

- Open `index.html` to start. The top navigation covers Work, Services, Process, Packages, About and FAQ; **Start a project** opens Contact.
- Click any sample preview to enter the PDF viewer. Close it with **Esc** or the ✕ button. Use **Open in new tab** for full-screen presentation.
- Open a **case study** from any card, or go to **Work**, to explain the thinking behind a direction before showing the PDF.
- Suggested demo order: Home → Work → E-commerce (Lumen) → Investment (Northstar) → Clothing (Atelier Noir) → Delivery (Porter) → Hotels & luxury (Maison Azure) → Packages → Contact.
- The **Contact** page form is an offline demo. It checks the fields, builds a brief summary and lets you copy it. It does not send or store data. Connect it to a form service when the site goes live.
- The PDFs do not depend on the site — you can send any single PDF directly to a client.

## Credits and licenses

- **Fonts:** DM Sans, Fraunces, Instrument Serif, Manrope and Space Grotesk, served locally from `assets/fonts/`. These are open-source fonts under the SIL Open Font License (Google Fonts).
- **Photography:** Unsplash and Pexels, downloaded locally. Photos remain under their original Unsplash/Pexels licenses.
  - Unsplash: `photo-1505740420928-5e560c06d30e`, `photo-1523275335684-37898b6baf30`, `photo-1526170375885-4d8ecf77b99f`, `photo-1592078615290-033ee584e267`, `photo-1539109136881-3be0616acf4b`, `photo-1490481651871-ab68de25d43d`, `photo-1483985988355-763728e1935b`, `photo-1566073771259-6a8506099945`, `photo-1486406146926-c627a92ad1ab`.
  - Pexels: photo `5025669` (delivery hero) and photo `6169664` (courier portrait).
- **Designs and code:** Original work for this presentation pack. Use and adapt them freely for client projects.
