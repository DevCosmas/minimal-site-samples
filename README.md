# Site Studies 2026 — Five Website Design Samples

Five modern, minimalist homepage concepts for client presentations, packed into one **offline gallery** with a **vector PDF** for each industry.

![Offline gallery preview](previews/gallery-preview.jpg)

## Open the samples

1. Open `index.html` in Chrome, Edge, Firefox or Safari. No server and no internet connection are needed.
2. Click any preview (or **Open sample PDF**) to view the full PDF inside the gallery.
3. Use **Download PDF** on each sample, or **Download all PDFs** for `five-pdf-samples.zip`.

## The five samples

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
├── index.html                  # Offline client gallery (open this)
├── five-pdf-samples.zip        # All 5 PDFs in one download
├── site-studies-2026.zip       # Full pack: gallery + PDFs + sources + assets
├── pdfs/                       # The five client-ready PDFs
├── previews/                   # JPG previews used by the gallery
├── source/                     # Editable HTML/CSS source for each PDF
├── assets/
│   ├── fonts/                  # Local open-source fonts (works offline)
│   └── img/                    # Local photography
└── scripts/
    ├── build.mjs               # Rebuilds every PDF + preview with Chrome
    └── fetch-fonts.mjs         # Re-downloads the local font files
```

## Edit or rebuild a sample

Edit the matching file in `source/`, then run:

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

- Open `index.html`, then click the first sample to enter the PDF viewer. Use the arrow keys to move between pages inside the viewer; close with **Esc**.
- Use **Open in new tab** in the PDF window for full-screen presentation.
- The PDFs do not depend on the gallery — you can send any single PDF directly to a client.
- Suggested demo order: E-commerce → Investment → Clothing → Delivery → Hotels & luxury. Each shows a different layout logic, not five recolours of one page.

## Credits and licenses

- **Fonts:** DM Sans, Fraunces, Instrument Serif, Manrope and Space Grotesk, served locally from `assets/fonts/`. These are open-source fonts under the SIL Open Font License (Google Fonts).
- **Photography:** Unsplash and Pexels, downloaded locally. Photos remain under their original Unsplash/Pexels licenses.
  - Unsplash: `photo-1505740420928-5e560c06d30e`, `photo-1523275335684-37898b6baf30`, `photo-1526170375885-4d8ecf77b99f`, `photo-1592078615290-033ee584e267`, `photo-1539109136881-3be0616acf4b`, `photo-1490481651871-ab68de25d43d`, `photo-1483985988355-763728e1935b`, `photo-1566073771259-6a8506099945`, `photo-1486406146926-c627a92ad1ab`.
  - Pexels: photo `5025669` (delivery hero) and photo `6169664` (courier portrait).
- **Designs and code:** Original work for this presentation pack. Use and adapt them freely for client projects.
