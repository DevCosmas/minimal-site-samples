import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = (name, html) => fs.writeFileSync(path.join(root, name), html);

const navItems = [
  ['work.html', 'Work', 'work'],
  ['services.html', 'Services', 'services'],
  ['process.html', 'Process', 'process'],
  ['packages.html', 'Packages', 'packages'],
  ['about.html', 'About', 'about'],
  ['faq.html', 'FAQ', 'faq'],
];

const header = (active = '') => `
<div class="topline">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="Site Studies home"><i>S</i> SITE STUDIES <span>VOL. 01 / 2026</span></a>
    <nav class="mainnav" aria-label="Main navigation">
      ${navItems.map(([href, label, key]) => `<a href="${href}"${active === key ? ' class="active" aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
    <div class="nav-right"><span class="offline">Works offline</span><a class="nav-cta" href="contact.html">Start a project <span>↗</span></a></div>
  </div>
</div>`;

const footer = `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="logo" href="index.html"><i>S</i> SITE STUDIES</a>
        <p>Modern, minimal websites for brands that want to be remembered. This is a fictional studio site made to present five design directions.</p>
      </div>
      <div class="footer-cols">
        <div><span class="foot-label">Explore</span><a href="work.html">Work</a><a href="services.html">Services</a><a href="process.html">Process</a><a href="packages.html">Packages</a></div>
        <div><span class="foot-label">Studio</span><a href="about.html">About</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="index.html#samples">The collection</a></div>
        <div><span class="foot-label">Sample pack</span><a href="five-pdf-samples.zip" download>Download all PDFs ↓</a><a href="work.html">Open case studies</a><a href="index.html">Home</a></div>
      </div>
    </div>
    <div class="footer-base"><span>© 2026 Site Studies · Fictional studio sample for client review</span><span>All brands, names, figures and offers are fictional. Works offline; no internet needed.</span></div>
  </div>
</footer>`;

const pdfModal = `
<div class="modal" id="pdfModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
  <div class="modal-backdrop" data-close></div>
  <div class="sheet">
    <div class="sheet-head">
      <div class="sheet-title"><span id="modalKicker">01 · E-commerce</span><b id="modalTitle">Lumen</b></div>
      <div class="sheet-actions">
        <a class="quiet extra" id="modalOpenTab" href="#" target="_blank" rel="noopener">Open in new tab ↗</a>
        <a class="solid" id="modalDownload" href="#" download>Download PDF ↓</a>
        <button class="close" type="button" data-close aria-label="Close PDF preview">✕</button>
      </div>
    </div>
    <iframe id="pdfFrame" title="PDF preview"></iframe>
  </div>
</div>`;

const ctaBand = ({
  eyebrow = 'Like what you see?',
  title = 'Pick a direction.<br><em>Make it yours.</em>',
  text = 'Each concept can become a full, mobile-ready website with your client’s copy, photos and booking or checkout flow.',
  primary = { href: 'contact.html', label: 'Start a project ↗' },
  secondary = { href: 'work.html', label: 'See all samples' },
} = {}) => `
<section class="cta-band">
  <div class="wrap">
    <div class="cta-band-in">
      <div>
        <div class="eyebrow light">${eyebrow}</div>
        <h2>${title}</h2>
      </div>
      <div class="cta-band-side">
        <p>${text}</p>
        <div class="cta-band-actions">
          <a class="btn btn-lime" href="${primary.href}">${primary.label}</a>
          <a class="btn btn-ghost-light" href="${secondary.href}">${secondary.label}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

const page = ({ title, desc, active = '', body, withCta = true, cta = {}, scripts = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — Site Studies 2026</title>
<meta name="description" content="${desc}">
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
${header(active)}
${body}
${withCta ? ctaBand(cta) : ''}
${footer}
${pdfModal}
<script src="assets/site.js"></script>${scripts ? '\n' + scripts : ''}
</body>
</html>
`;

/* ------------------------------------------------------------------ */
/* Case study data                                                     */
/* ------------------------------------------------------------------ */
const cases = [
  {
    key: 'lumen', num: '01', industry: 'E-commerce', brand: 'Lumen', tagline: 'Good design. Every day.',
    typeTag: 'Curated home & tech', href: 'case-lumen.html',
    pdf: 'pdfs/01-lumen-ecommerce.pdf', preview: 'previews/01-lumen-ecommerce.jpg',
    lead: 'A warm, product-first storefront for a curated home and tech brand — built to make a small edit feel more desirable than a giant catalogue.',
    quick: ['E-commerce', 'Home & tech', 'One-page PDF + case study'],
    direction: 'Warm editorial minimalism',
    palette: ['#F4F1EA', '#17201B', '#FF5B35', '#D8FF5F'],
    fonts: 'Fraunces + Instrument Serif + DM Sans',
    format: '1600 × 1000 · vector PDF',
    bestFor: 'Curated shops, direct-to-consumer brands and lifestyle stores with a tight edit of products.',
    summary: 'A warm, product-first storefront for a curated home and tech brand. A bold editorial headline, one hero object and a clean shelf of bestsellers make browsing feel effortless.',
    short: ['One product hero replaces a crowded carousel', 'Price, rating and add button in the first screen', 'A four-item shelf keeps the edit focused'],
    ideaTitle: 'Sell the feeling of a calmer home, not a catalogue.',
    idea: [
      'Most online stores try to show everything at once. Lumen does the opposite. The first screen gives one object room to breathe — the mustard Studio headphones — then surrounds it with just enough proof to make the click easy.',
      'The headline is editorial, not promotional. “Good design. Every day.” frames the brand around a feeling that stays true across every product, season and campaign.'
    ],
    features: [
      ['An editorial hero, not a carousel', 'One line of copy, one product, one clear action. The page loads with a point of view instead of a rotating banner.'],
      ['A product card that closes the gap', 'A floating card shows the product, name, price and add button in one place. The visitor understands the offer without leaving the first screen.'],
      ['Proof next to the promise', 'The 4.9 rating and “Loved by 12,000+ homes” sit close to the main button, where hesitation usually happens.'],
      ['A shelf, not a wall', 'Four bestsellers below the hero give a simple next step and keep the page focused on a tight, curated edit.']
    ],
    why: [
      'A clear first action for new visitors and paid traffic.',
      'Product, price and social proof appear before the first scroll.',
      'Works as a template for campaign launches, drops and seasonal edits.'
    ],
  },
  {
    key: 'northstar', num: '02', industry: 'Investment', brand: 'Northstar Capital', tagline: 'Wealth, with a longer view.',
    typeTag: 'Private wealth', href: 'case-northstar.html',
    pdf: 'pdfs/02-northstar-investment.pdf', preview: 'previews/02-northstar-investment.jpg',
    lead: 'A quiet, confident home for a private wealth firm — designed to make long-term thinking feel calm, human and well evidenced.',
    quick: ['Investment', 'Private wealth', 'One-page PDF + case study'],
    direction: 'Quiet institutional luxury',
    palette: ['#0B2A22', '#C9DFAD', '#F3EFE4', '#D4B483'],
    fonts: 'Instrument Serif + Manrope',
    format: '1600 × 1000 · vector PDF',
    bestFor: 'Wealth managers, family offices, private funds and advisory firms that sell trust before they sell a product.',
    summary: 'Quiet confidence for a private wealth firm. Deep forest green, a classical serif and a live portfolio card turn dry financial proof into a clear, human story.',
    short: ['A calm promise leads before the numbers', 'Sample portfolio and proof metrics work together', 'Risk note sits in plain sight'],
    ideaTitle: 'Replace jargon with calm confidence.',
    idea: [
      'Investment sites often lead with performance charts and acronyms. Northstar leads with a promise: “Wealth, with a longer view.” It is plain language, but it says something specific about how the firm behaves.',
      'The dark forest palette and generous white space slow the page down. A single photograph of real assets and a clearly labelled sample portfolio add substance without turning the first screen into a dashboard.'
    ],
    features: [
      ['A promise that sounds human', 'A serif headline and one plain sentence explain who the firm serves and how it thinks.'],
      ['One image with weight', 'An architectural photograph sits in a soft arch — a visual cue for permanence, scale and long-term thinking.'],
      ['Proof the visitor can read', 'The sample portfolio card turns a return into a simple rising line, while the asterisk keeps the claim honest.'],
      ['Numbers held back for the close', 'Four metrics sit along the bottom of the first screen, close to the call to action and the risk disclaimer.']
    ],
    why: [
      'Positions advice above product features.',
      'Makes performance and process easy to discuss without clutter.',
      'The dark palette feels premium without looking like every fintech site.'
    ],
  },
  {
    key: 'atelier', num: '03', industry: 'Clothing', brand: 'Atelier Noir', tagline: 'Quiet forms. Lasting presence.',
    typeTag: 'Fashion label', href: 'case-atelier-noir.html',
    pdf: 'pdfs/03-atelier-noir-clothing.pdf', preview: 'previews/03-atelier-noir-clothing.jpg',
    lead: 'An editorial fashion homepage that treats the first screen like a magazine opening spread — restrained, image-led and confident enough to leave space.',
    quick: ['Clothing', 'Fashion label', 'One-page PDF + case study'],
    direction: 'Editorial slow fashion',
    palette: ['#F3EFE7', '#171614', '#A95037', '#D6CFC2'],
    fonts: 'Instrument Serif + Manrope',
    format: '1600 × 1000 · vector PDF',
    bestFor: 'Independent fashion labels, slow-fashion brands, boutiques and accessories studios.',
    summary: 'An editorial fashion lookbook with campaign photography, a restrained rust accent and small-run product cards that feel like a magazine spread.',
    short: ['Magazine-style image grid sells the mood', 'Craft proof supports a higher price point', 'Three product cards turn mood into a next step'],
    ideaTitle: 'Make the collection feel considered.',
    idea: [
      'Fashion homepages often shout with sale badges and grids. Atelier Noir lowers the volume. A large campaign image holds the right side of the page; on the left, one poetic headline, one clear collection link and three small proof points about materials and making.',
      'The asymmetric image grid — one tall campaign shot, two smaller details — gives the page rhythm and lets the clothes lead.'
    ],
    features: [
      ['A magazine-style hero grid', 'The campaign image, tailoring detail and accessories sit in a structured grid with different sizes, like spreads in a printed magazine.'],
      ['A poetic headline with one accent', 'Instrument Serif in ink and rust carries the mood. The copy stays short and leaves room for the photography.'],
      ['Craft proof under the CTA', 'Natural fibres, small runs and complimentary repairs answer the unspoken question: why is this piece worth it?'],
      ['A compact edit at the bottom', 'Three product cards connect the story to something a visitor can buy now.']
    ],
    why: [
      'Turns a lookbook mood into a clear shopping path.',
      'Supports higher price points with visible proof of craft.',
      'Easy to refresh each season without redesigning the page.'
    ],
  },
  {
    key: 'porter', num: '04', industry: 'Delivery', brand: 'Porter', tagline: 'From cart to door. In hours, not days.',
    typeTag: 'Same-day courier', href: 'case-porter.html',
    pdf: 'pdfs/04-porter-delivery.pdf', preview: 'previews/04-porter-delivery.jpg',
    lead: 'A fast, friendly homepage for a same-day delivery service — clear in one glance, with a postcode check and live tracking built into the first screen.',
    quick: ['Delivery', 'Same-day courier', 'One-page PDF + case study'],
    direction: 'Bright utility, poster energy',
    palette: ['#F4F5EE', '#17231B', '#D7FF3F', '#2C7A43'],
    fonts: 'Space Grotesk',
    format: '1600 × 1000 · vector PDF',
    bestFor: 'Courier startups, last-mile logistics teams, local delivery networks and e-commerce fulfilment services.',
    summary: 'Fast, friendly and built to convert. A bold poster headline, instant postcode check and a live tracking card make the service clear in one glance.',
    short: ['Poster headline makes speed visible', 'Postcode check turns interest into action', 'Tracking UI shows the service in one glance'],
    ideaTitle: 'Make speed visible before a visitor reads a word.',
    idea: [
      'Delivery is a promise about time. Porter shows it with a poster headline, an electric lime highlight and a real-world photo of a courier carrying parcels from a van. The service is clear before anyone reads the small print.',
      'Then the page gets practical. A postcode field sits directly under the promise, and a live tracking card shows the customer exactly what “on the way” will look like.'
    ],
    features: [
      ['A headline built like a poster', 'Heavy Space Grotesk type and one lime highlight land the core promise in a single glance.'],
      ['A postcode check above the fold', 'The first action is useful even before a booking is ready. Coverage is checked in one click.'],
      ['A tracking card that sells the service', 'The live card shows progress, ETA and a courier photo — turning an invisible service into something concrete.'],
      ['A dark panel for every customer type', 'Same-day, scheduled and business delivery are separated clearly, with two trust metrics at the end.']
    ],
    why: [
      'Turns a commodity service into a memorable brand.',
      'Makes coverage and pricing easy to test immediately.',
      'Gives operations a clear hierarchy for three service lines.'
    ],
  },
  {
    key: 'maison', num: '05', industry: 'Hotels & luxury', brand: 'Maison Azure', tagline: 'Where the sea keeps time.',
    typeTag: 'Coastal retreat', href: 'case-maison-azure.html',
    pdf: 'pdfs/05-maison-azure-hotels-luxury.pdf', preview: 'previews/05-maison-azure-hotels-luxury.jpg',
    lead: 'A cinematic first screen for a private coastal retreat — photography, restrained serif type and a booking bar that is ready for the guest.',
    quick: ['Hotels & luxury', 'Coastal retreat', 'One-page PDF + case study'],
    direction: 'Full-bleed quiet luxury',
    palette: ['#0B2A2D', '#E7C99E', '#F5EEE2', '#3E6B65'],
    fonts: 'Fraunces + Manrope',
    format: '1600 × 1000 · vector PDF',
    bestFor: 'Boutique hotels, resorts, private villas, members’ clubs and luxury stays that sell a feeling before a room rate.',
    summary: 'Full-bleed photography, a poetic serif and a booking bar that is ready for the guest. This direction sells the feeling of the stay before the room rate.',
    short: ['Full-bleed photo sets the mood instantly', 'Booking bar keeps the next step close', 'Quiet copy supports a premium rate'],
    ideaTitle: 'Sell the feeling of the stay before the room rate.',
    idea: [
      'Luxury guests are not only buying a bed. They are buying long mornings, warm water and the feeling of being expected. Maison Azure uses a full-bleed poolside image and a poetic headline to set that mood immediately.',
      'The practical details are still close at hand. A cream booking bar at the bottom turns dates, guests and rate into one calm next step, without breaking the atmosphere.'
    ],
    features: [
      ['A full-bleed image with a directional overlay', 'The dark gradient keeps the copy readable on the left while the photograph stays warm and visible on the right.'],
      ['A poetic serif headline', 'Fraunces in light weights gives the page the tone of a travel journal, not a booking engine.'],
      ['A booking bar that feels like part of the design', 'Arrival, departure, guests, rate and one clear button live in a single cream strip.'],
      ['Scarcity that feels natural', 'The “24 private suites” aside adds exclusivity without discount banners or countdown timers.']
    ],
    why: [
      'Raises perceived room rate with atmosphere.',
      'Keeps a direct booking path visible above the fold.',
      'Gives photography the space it deserves on every screen.'
    ],
  },
];

const swatches = (palette) => `<span class="swatches">${palette.map((c) => `<i style="background:${c}"></i>`).join('')}</span>`;

/* ------------------------------------------------------------------ */
/* Case pages                                                          */
/* ------------------------------------------------------------------ */
cases.forEach((c, i) => {
  const next = cases[(i + 1) % cases.length];
  const body = `
<section class="case-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><a href="work.html">Work</a><span>/</span><b>${c.brand}</b></div>
    <div class="case-hero-grid">
      <div>
        <div class="case-kicker"><span class="badge"><b>${c.num}</b> ${c.industry}</span><span class="tag">${c.typeTag}</span></div>
        <h1>${c.brand}<em>${c.tagline}</em></h1>
      </div>
      <div class="case-hero-side">
        <p>${c.lead}</p>
        <div class="case-quick">${c.quick.map((q) => `<span>${q}</span>`).join('')}</div>
      </div>
    </div>
  </div>
</section>

<section class="case-showcase show-view">
  <div class="wrap">
    <button class="sample-shot" type="button" data-pdf="${c.pdf}" data-title="${c.brand}" data-kicker="${c.num} · ${c.industry}" aria-label="Open the ${c.brand} PDF sample">
      <img src="${c.preview}" alt="${c.brand} homepage design sample">
      <span class="shot-top"><span class="chip dark"><b>${c.num}</b> ${c.industry}</span><span class="chip">${c.brand}</span></span>
      <span class="view-hint"><i>↗</i> Open full PDF</span>
    </button>
    <div class="case-showcase-meta">
      <span class="hint"><b>One-page vector PDF</b> · 1600 × 1000 · selectable text · fonts embedded</span>
      <span class="pal">Palette ${swatches(c.palette)}</span>
    </div>
  </div>
</section>

<section>
  <div class="wrap case-body">
    <div>
      <div class="case-section">
        <div class="eyebrow">The idea</div>
        <h2>${c.ideaTitle}</h2>
        ${c.idea.map((p) => `<p>${p}</p>`).join('')}
      </div>
      <div class="case-section">
        <div class="eyebrow">What is on the page</div>
        <h2>Four moves that <em>make it work.</em></h2>
        <div class="feature-rows">
          ${c.features.map(([t, p], n) => `<div class="feature-row"><span class="fn">0${n + 1}</span><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')}
        </div>
      </div>
      <div class="case-section">
        <div class="eyebrow">Why clients choose it</div>
        <h2>Built to <em>earn the click.</em></h2>
        <ul class="tick-list">${c.why.map((w) => `<li>${w}</li>`).join('')}</ul>
      </div>
    </div>
    <aside class="case-side">
      <div class="case-side-card">
        <div class="side-label">At a glance</div>
        <div class="spec-row"><span>Industry</span><b>${c.industry}</b></div>
        <div class="spec-row"><span>Brand concept</span><b>${c.brand}</b></div>
        <div class="spec-row"><span>Direction</span><b>${c.direction}</b></div>
        <div class="spec-row"><span>Typography</span><b>${c.fonts}</b></div>
        <div class="spec-row"><span>Format</span><b>${c.format}</b></div>
        <div class="case-side-actions">
          <button class="btn btn-dark" type="button" data-open="${c.pdf}" data-title="${c.brand}" data-kicker="${c.num} · ${c.industry}">Open sample PDF <span>↗</span></button>
          <a class="btn btn-line" href="${c.pdf}" download>Download PDF ↓</a>
        </div>
      </div>
      <div class="case-side-card dark">
        <div class="side-label">Best for</div>
        <p>${c.bestFor}</p>
      </div>
    </aside>
  </div>
</section>

<section class="section tight rule-top">
  <div class="wrap">
    <div class="sec-head"><h2>Keep looking.</h2><p>Every direction uses a different layout logic — not five recolours of the same page.</p></div>
    <div class="next-row">
      <a class="next-card" href="${next.href}"><div><small>Next sample · ${next.num}</small><b>${next.brand}</b></div><span>Read the case study →</span></a>
      <a class="next-card" href="work.html"><div><small>All five directions</small><b>Compare the work</b></div><span>Open the collection →</span></a>
      <a class="next-card" href="contact.html"><div><small>Have a project in mind?</small><b>Start a conversation</b></div><span>Tell us about it →</span></a>
    </div>
  </div>
</section>`;
  write(c.href, page({ title: `${c.brand} — ${c.industry} sample`, desc: c.summary, active: 'work', body }));
});

/* ------------------------------------------------------------------ */
/* Work page                                                           */
/* ------------------------------------------------------------------ */
const workBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>Work</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">Selected directions · 2026</div>
        <h1>Five industries.<br><em>Five clear ideas.</em></h1>
      </div>
      <div class="page-intro">
        <p>Each sample starts with a different business problem and ends with a different layout logic. Open the PDF to present it, or read the case study to see what each decision is doing.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="#collection">Browse the work <span>↓</span></a><a class="btn btn-line" href="five-pdf-samples.zip" download>Download all PDFs</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section tight">
  <div class="wrap">
    <div class="stats-line">
      <div><b>05</b><span>Industry directions</span></div>
      <div><b>05</b><span>One-page PDFs</span></div>
      <div><b>13</b><span>Pages in this site</span></div>
      <div><b>0</b><span>Internet needed</span></div>
    </div>
  </div>
</section>

<section id="collection" style="padding:8px 0 38px">
  <div class="wrap">
    ${cases.map((c, i) => `
    <article class="project-row${i % 2 ? ' reverse' : ''}" id="${c.key}">
      <div class="project-art">
        <button class="sample-shot" type="button" data-pdf="${c.pdf}" data-title="${c.brand}" data-kicker="${c.num} · ${c.industry}" aria-label="Open the ${c.brand} PDF sample">
          <img src="${c.preview}" alt="${c.brand} homepage design sample">
          <span class="shot-top"><span class="chip dark"><b>${c.num}</b> ${c.industry}</span><span class="chip">${c.brand}</span></span>
          <span class="view-hint"><i>↗</i> Open PDF</span>
        </button>
      </div>
      <div class="project-copy">
        <div class="project-no"><b>${c.num}</b> ${c.industry} ${swatches(c.palette)}</div>
        <h2>${c.brand} <span>— ${c.tagline}</span></h2>
        <p>${c.summary}</p>
        <ul class="project-points">${c.short.map((s) => `<li>${s}</li>`).join('')}</ul>
        <div class="project-actions">
          <a class="btn btn-dark btn-sm" href="${c.href}">Read case study <span>→</span></a>
          <button class="link-arrow" type="button" data-open="${c.pdf}" data-title="${c.brand}" data-kicker="${c.num} · ${c.industry}">Open PDF ↗</button>
          <a class="tiny" href="${c.pdf}" download>Download PDF ↓</a>
        </div>
      </div>
    </article>`).join('')}
  </div>
</section>

<section class="section rule-top">
  <div class="wrap">
    <div class="sec-head">
      <div><div class="eyebrow">The common thread</div><h2>Different moods.<br><em>Same discipline.</em></h2></div>
      <p>None of these pages tries to say everything. Each one chooses a single idea, supports it with proof, and makes the next step obvious.</p>
    </div>
    <div class="info-grid">
      <div class="info-card"><span class="num">01</span><h3>One idea per page</h3><p>A visitor should be able to describe the offer after three seconds. The headline, image and button all point at the same thing.</p><div class="card-foot">Clarity beats cleverness</div></div>
      <div class="info-card"><span class="num">02</span><h3>Proof near the promise</h3><p>Reviews, metrics, craft notes and honest disclaimers sit close to the claim they support — not buried in a footer.</p><div class="card-foot">Trust is designed, not added later</div></div>
      <div class="info-card"><span class="num">03</span><h3>A next step you cannot miss</h3><p>Shop, book, track, send a brief or read more. Every page has one primary action and a clear hierarchy around it.</p><div class="card-foot">Every screen has a job</div></div>
    </div>
  </div>
</section>`;
write('work.html', page({
  title: 'Work — five website directions',
  desc: 'Compare five modern, minimalist website design samples across e-commerce, investment, clothing, delivery and luxury hotels.',
  active: 'work', body: workBody,
}));

/* ------------------------------------------------------------------ */
/* Services page                                                       */
/* ------------------------------------------------------------------ */
const services = [
  ['01', 'Strategy & sitemap', 'Before any pixels, we agree on who the site is for, what it must say and the shortest path to action.', ['Stakeholder workshop', 'Sitemap and page goals', 'Content priority list']],
  ['02', 'Copy & messaging', 'Plain words that sound like you. We turn what you know into headlines, proof and calls to action.', ['Messaging hierarchy', 'Page-by-page copy', 'Microcopy and CTA labels']],
  ['03', 'Visual direction', 'One strong, relevant idea instead of five safe options. You see real pages, not mood boards alone.', ['Art direction', 'Type and colour system', 'Homepage plus one inner page']],
  ['04', 'Web design', 'Layouts that work hard at every size, designed around real content and real devices.', ['Desktop and mobile layouts', 'Component library', 'Accessible interaction states']],
  ['05', 'Build & CMS', 'Fast, clean pages you can update yourself. No plugin maze, no mystery.', ['Responsive build', 'CMS for your team', 'Analytics and SEO basics']],
  ['06', 'Launch & care', 'We stay close after launch: fixes, small improvements and a clear list of what to measure.', ['QA and launch checklist', 'Team handover', 'Optional monthly care']],
];
const servicesBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>Services</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">What we do</div>
        <h1>Everything a site needs.<br><em>Nothing it doesn’t.</em></h1>
      </div>
      <div class="page-intro">
        <p>Strategy, words, design and build under one roof. We keep the team small and the hand-offs short, so the idea that wins the room is the idea that ships.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="contact.html">Tell us what you need <span>↗</span></a><a class="btn btn-line" href="packages.html">See packages</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">Six connected pieces</div><h2>From first question<br>to <em>launch day.</em></h2></div><p>Take the full journey or bring us in for one piece. Either way, everything is documented and handed over cleanly.</p></div>
    <div class="service-grid">
      ${services.map(([num, title, text, ticks]) => `<div class="service-card"><span class="num">${num}</span><h3>${title}</h3><p>${text}</p><ul class="tick-list">${ticks.map((t) => `<li>${t}</li>`).join('')}</ul></div>`).join('')}
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">Ways to work together</div><h2>Three ways to <em>start.</em></h2></div><p>Not sure which fits? Send a short brief and we will point you to the smallest sensible option.</p></div>
    <div class="models-grid">
      <div class="model-card"><small>Most common · 2–6 weeks</small><h3>Fixed project</h3><p>A defined scope with a fixed price and timeline. Best for a new website, a full redesign or a campaign hub that has to launch properly.</p></div>
      <div class="model-card"><small>One focused week</small><h3>Design sprint</h3><p>One page, one problem, one week. Perfect for a launch page, a pitch, an audit or a section that needs to sell better than it does today.</p></div>
      <div class="model-card"><small>Ongoing · monthly</small><h3>Design partner</h3><p>A steady stream of small improvements: new pages, campaigns, experiments and fixes, with someone who already knows the brand.</p></div>
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap split center">
    <div class="prose">
      <div class="eyebrow">What stays the same</div>
      <h2>Senior hands. <em>Short feedback loops.</em></h2>
      <p class="lead">You talk to the people doing the work. No account layer, no game of telephone, no surprise hand-off to a junior team after the pitch.</p>
      <p>Every week has one clear decision to make and one visible result. You always know what is happening, what we need from you and what comes next.</p>
      <ul class="tick-list mt-24">
        <li>One point of contact from kick-off to launch.</li>
        <li>Fixed scope, price and timeline before work begins.</li>
        <li>Clean files and accounts handed over at the end.</li>
      </ul>
    </div>
    <div class="quote-panel">
      <blockquote>“The best website process feels quiet from the inside. Fewer meetings, clearer decisions, <em>better work.</em>”</blockquote>
      <cite>How Site Studies runs projects</cite>
    </div>
  </div>
</section>`;
write('services.html', page({
  title: 'Services — strategy, design and build',
  desc: 'Website strategy, copy, art direction, design, build and launch care for modern minimal brands.',
  active: 'services', body: servicesBody,
}));

/* ------------------------------------------------------------------ */
/* Process page                                                        */
/* ------------------------------------------------------------------ */
const steps = [
  ['01', 'Discover', 'Week 1', 'We listen, look at the numbers and agree on what success means.', 'It starts with a conversation, not a template. We want to understand how you win work today, where visitors get stuck and what the site must do next.', ['Brand docs, analytics, examples you like', 'Access to the current site if there is one', 'A clear view of who has to approve'], ['Brief and success measures', 'Sitemap and page goals', 'Open questions list']],
  ['02', 'Define', 'Week 1–2', 'Message, structure and page-by-page plan agreed before design starts.', 'We turn what we heard into a clear storyline. Each page gets one job, a headline direction and a list of proof it needs to carry.', ['Quick feedback on the brief and headline options', 'One contact for answers and approvals'], ['Messaging hierarchy', 'Sitemap and page outline', 'Content and asset checklist']],
  ['03', 'Design', 'Week 2–4', 'One clear direction, shown as real pages, refined in short rounds.', 'No five safe mood boards. We present one considered visual direction in the context of real pages, then refine it with you in two or three focused rounds.', ['Feedback gathered in one place', 'One decision-maker in the review'], ['Homepage and inner page layouts', 'Mobile layouts', 'Type, colour and component system']],
  ['04', 'Build', 'Week 4–5', 'We build the approved design, keep it fast and test on real devices.', 'Design and build sit together, so nothing gets lost in translation. Pages are built cleanly, tested on real phones and desktops and connected to a simple CMS where needed.', ['Final copy and images by week 2', 'Access to domain and hosting when ready'], ['Responsive front-end build', 'CMS setup and content entry', 'QA checklist across browsers']],
  ['05', 'Launch & care', 'Week 6+', 'We check every link, hand over the keys and stay close for the first month.', 'Launch day should be uneventful. We run the checklist, redirect old links, submit the sitemap and record a short walkthrough so your team feels confident on day one.', ['Final approvals', 'DNS access and a launch window'], ['Go-live and post-launch QA', 'Team training and recordings', '30 days of launch support']],
];
const processBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>Process</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">How we work</div>
        <h1>Calm process.<br><em>Sharp results.</em></h1>
      </div>
      <div class="page-intro">
        <p>Most projects take two to six weeks. The steps are simple, the decisions are clear, and you always know what is happening next.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="contact.html">Start with a brief <span>↗</span></a><a class="btn btn-line" href="packages.html">Compare packages</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">Five steps</div><h2>From first call to <em>launch day.</em></h2></div><p>A typical Studio project is shown below. Smaller sprints compress the same thinking into a single focused week.</p></div>
    <div class="process-list">
      ${steps.map(([num, title, when, lead, text, input, output]) => `
      <div class="step-row">
        <div class="step-num">${num}</div>
        <div class="step-main"><small>${title} · ${when}</small><h3>${title}</h3><p>${lead} ${text}</p></div>
        <div class="step-side">
          <div><h4>Your input</h4><ul>${input.map((x) => `<li>${x}</li>`).join('')}</ul></div>
          <div><h4>You get</h4><ul>${output.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">A good fit</div><h2>What we need <em>from you.</em></h2></div><p>Great outcomes are a two-way effort. These three things make the biggest difference.</p></div>
    <div class="info-grid">
      <div class="info-card"><span class="num">01</span><h3>One decision-maker</h3><p>One person gathers feedback from the team and brings one consolidated view. It keeps rounds short and the work sharp.</p><div class="card-foot">Fewer meetings, faster decisions</div></div>
      <div class="info-card"><span class="num">02</span><h3>Feedback in one place</h3><p>Comments in one document or one call. No scattered messages across five channels, no feedback arriving after sign-off.</p><div class="card-foot">One round = one clear response</div></div>
      <div class="info-card"><span class="num">03</span><h3>Content by week two</h3><p>Copy, photos and facts ready before design is locked. If content is not ready, we can help shape it as a scoped add-on.</p><div class="card-foot">Content shapes better design</div></div>
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap split center">
    <div class="quote-panel">
      <blockquote>“A calm process is not a slow process. It is what happens when everyone knows the next decision and <em>who makes it.</em>”</blockquote>
      <cite>The Site Studies working rule</cite>
    </div>
    <div class="prose">
      <div class="eyebrow">After launch</div>
      <h2>We do not disappear <em>when the site goes live.</em></h2>
      <p class="lead">Every project includes 30 days of launch support for fixes, questions and small adjustments.</p>
      <p>After that, your team can run the site with the training and documentation we provide, or we can stay on as a monthly design partner for new pages, campaigns and improvements.</p>
      <div class="hero-actions mt-24"><a class="btn btn-dark" href="packages.html">See packages and care <span>→</span></a></div>
    </div>
  </div>
</section>`;
write('process.html', page({
  title: 'Process — calm, clear, five steps',
  desc: 'A calm five-step website process: discover, define, design, build, launch and care.',
  active: 'process', body: processBody,
}));

/* ------------------------------------------------------------------ */
/* Packages page                                                       */
/* ------------------------------------------------------------------ */
const tiers = [
  { tag: 'Launch', title: 'A sharp first site', for: 'For new brands and focused offers that need a strong start.', price: '$2,400', items: ['1–3 custom pages', 'One design direction', 'Mobile-ready build', 'Essential SEO + analytics', 'Two revision rounds', '2 weeks from kick-off'], cta: 'Choose Launch', featured: false },
  { tag: 'Most popular', title: 'Studio', for: 'For growing brands that need a complete, editable website.', price: '$4,800', items: ['Up to 7 custom pages', 'Strategy + messaging support', 'Two design directions', 'Simple CMS for your team', 'Case studies or journal', 'Three revision rounds', '4–5 weeks from kick-off'], cta: 'Choose Studio', featured: true },
  { tag: 'Flagship', title: 'A full brand home', for: 'For established brands with more pages, flows and moving parts.', price: '$9,000', items: ['10+ custom pages', 'Full art direction', 'Booking, checkout or portal UX', 'Design system + components', 'CMS and integrations', 'Launch training + 30-day care', '6–8 weeks from kick-off'], cta: 'Choose Flagship', featured: false },
];
const addons = [
  ['Extra page', 'Designed and built to match.', '$250'],
  ['Copywriting', 'Per page, polished and ready.', 'from $600'],
  ['Booking flows', 'Dates, rooms, tables or calls.', 'from $900'],
  ['Brand identity', 'Logo, type and colour system.', 'from $1,200'],
  ['Care plan', 'Updates, fixes and small requests.', '$150 / mo'],
];
const packagesBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>Packages</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">Investment</div>
        <h1>Clear scopes.<br><em>Honest prices.</em></h1>
      </div>
      <div class="page-intro">
        <p>Three simple starting points, quoted in USD for this sample pack. Adjust the numbers for your market — the scope logic stays the same.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="contact.html">Get a fixed quote <span>↗</span></a><a class="btn btn-line" href="process.html">See the process</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="tier-grid">
      ${tiers.map((t) => `
      <div class="tier${t.featured ? ' featured' : ''}">
        <span class="tier-tag">${t.tag}</span>
        <h3>${t.title}</h3>
        <p class="tier-for">${t.for}</p>
        <div class="price"><small>from</small><b>${t.price}</b></div>
        <ul class="tick-list">${t.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        <a class="btn ${t.featured ? 'btn-lime' : 'btn-dark'}" href="contact.html">${t.cta} <span>→</span></a>
      </div>`).join('')}
    </div>
    <div class="note-strip mt-24"><span>✦</span><p><b>How we quote:</b> after a 30-minute call we send a fixed scope, price and timeline in writing. A 50% deposit books the dates; the balance is due at launch. No hourly surprises. Prices in this pack are fictional examples for presentation.</p></div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">Useful add-ons</div><h2>Only what the project <em>actually needs.</em></h2></div><p>Add these to any package, or leave them out. We will tell you honestly when something is not worth it yet.</p></div>
    <div class="addon-grid">
      ${addons.map(([n, d, p]) => `<div class="addon"><b>${n}</b><span>${d}</span><em>${p}</em></div>`).join('')}
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap split center">
    <div class="prose">
      <div class="eyebrow">Not sure what you need?</div>
      <h2>Start with the problem, <em>not the package.</em></h2>
      <p class="lead">Tell us what is not working today and what you want the site to do next. We will recommend the smallest sensible scope — even if that is a one-week sprint rather than a full build.</p>
      <ul class="tick-list mt-24">
        <li>Fixed scope and price agreed before work starts.</li>
        <li>Two or three revision rounds built into every package.</li>
        <li>All files, accounts and content belong to you at handover.</li>
      </ul>
    </div>
    <div class="quote-panel">
      <blockquote>“The right budget is the one that buys the site the business actually needs <em>this quarter.</em>”</blockquote>
      <cite>Site Studies pricing principle</cite>
    </div>
  </div>
</section>`;
write('packages.html', page({
  title: 'Packages — clear scopes and sample pricing',
  desc: 'Sample website packages: Launch, Studio and Flagship, with clear deliverables, timelines and add-ons.',
  active: 'packages', body: packagesBody,
}));

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */
const aboutBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>About</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">The studio</div>
        <h1>Small by design.<br><em>Careful by default.</em></h1>
      </div>
      <div class="page-intro">
        <p>Site Studies is a fictional studio created to present this collection. The working style it describes is real: senior people, short feedback loops and focus on the few pages that matter.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="contact.html">Start a project <span>↗</span></a><a class="btn btn-line" href="process.html">See our process</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section tight">
  <div class="wrap">
    <div class="stats-line">
      <div><b>13</b><span>Pages in this pack</span></div>
      <div><b>05</b><span>Industry directions</span></div>
      <div><b>2–6<em> wks</em></b><span>Typical project length</span></div>
      <div><b>01</b><span>Senior team, start to finish</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split center">
    <div class="prose">
      <div class="eyebrow">Who we are</div>
      <h2>A small studio with a <em>long attention span.</em></h2>
      <p class="lead">We believe most websites do not need more sections. They need a clearer point of view, a better first screen and proof that shows up in the right place.</p>
      <p>So we work in small teams, keep scopes honest and spend our time on the decisions a visitor actually notices: what the page says first, how it feels, and how easy it is to take the next step.</p>
      <p>The result is work that feels calm on the surface and deliberate underneath — sites that are easier to launch, easier to explain and easier to keep improving.</p>
    </div>
    <div class="quote-panel">
      <blockquote>“A website should feel obvious the moment it arrives — and stay interesting after the <em>second look.</em>”</blockquote>
      <cite>The Site Studies point of view</cite>
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap">
    <div class="sec-head"><div><div class="eyebrow">How we think</div><h2>Four rules we <em>do not bend.</em></h2></div><p>They are not clever. They simply keep the work honest when a project gets busy.</p></div>
    <div class="info-grid four">
      <div class="info-card"><span class="num">01</span><h3>Clarity before decoration</h3><p>If a visual choice does not help a visitor understand faster, it has to earn its place. Beauty matters — but it carries the message.</p><div class="card-foot">Useful first, beautiful always</div></div>
      <div class="info-card"><span class="num">02</span><h3>One idea per page</h3><p>Every page gets a single job. The headline, imagery, proof and button all pull in the same direction, so nobody has to guess.</p><div class="card-foot">Say one thing well</div></div>
      <div class="info-card"><span class="num">03</span><h3>Proof next to the promise</h3><p>Numbers, reviews and honest notes belong beside the claim they support. Trust is built where the hesitation happens.</p><div class="card-foot">Back up every claim</div></div>
      <div class="info-card"><span class="num">04</span><h3>Calm is a feature</h3><p>Fewer meetings, clearer decisions and one place for feedback. A calm process produces sharper work and a better launch.</p><div class="card-foot">Quiet inside, strong outside</div></div>
    </div>
  </div>
</section>

<section class="section rule-top">
  <div class="wrap split">
    <div class="prose">
      <div class="eyebrow">Who we fit</div>
      <h2>Good work starts with <em>the right match.</em></h2>
      <p class="lead">We do our best work with teams who value clarity, move at a reasonable pace and want a partner rather than a pair of hands.</p>
      <ul class="tick-list mt-24">
        <li><b>Founders launching:</b> you know the offer and need a first site that earns trust quickly.</li>
        <li><b>Established brands resetting:</b> the business has moved on and the website has not caught up.</li>
        <li><b>Small teams in a hurry:</b> you need a focused page or campaign live in a week or two.</li>
      </ul>
    </div>
    <div class="panel">
      <div class="eyebrow">What we bring</div>
      <div class="mini-meta" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px">
        ${['Strategy', 'Messaging', 'Art direction', 'Web design', 'Copywriting', 'Design systems', 'Webflow / CMS', 'Front-end build', 'Accessibility', 'Analytics', 'Booking flows', 'Launch care'].map((t) => `<span style="font-size:11px;font-weight:700;color:#4C5249;background:rgba(21,24,21,.06);border-radius:100px;padding:7px 11px">${t}</span>`).join('')}
      </div>
      <p style="font-size:14px;line-height:1.75;color:#5B6159">You get one senior team from first call to launch, with no layers between you and the people doing the work. If something falls outside what we do best, we will say so early and help you find the right person.</p>
      <div class="hero-actions mt-24"><a class="btn btn-line" href="services.html">Explore services <span>→</span></a></div>
    </div>
  </div>
</section>`;
write('about.html', page({
  title: 'About — a small studio with a long attention span',
  desc: 'Site Studies is a small, senior design studio focused on clear, calm websites that earn trust and action.',
  active: 'about', body: aboutBody,
}));

/* ------------------------------------------------------------------ */
/* FAQ page                                                            */
/* ------------------------------------------------------------------ */
const faqGroups = [
  ['Working together', [
    ['How long does a project take?', 'Most projects take 2–6 weeks from kick-off to launch. A single landing page can be done in a week; a 10+ page site with a CMS usually takes 6–8 weeks. The biggest variable is content readiness, not design.'],
    ['How do we start?', 'Send a short brief through the contact page. We reply within one business day with two or three questions and, if it looks like a fit, a 30-minute call. After the call you get a fixed scope, price and timeline in writing.'],
    ['What do you need from us?', 'One decision-maker, brand assets if you have them, access to analytics or your current site, and feedback in one place. We can help shape copy, but we need your knowledge of the business.'],
    ['Can you work with our existing brand?', 'Yes. We can extend your current identity into a new site, or create a new visual direction if the brand needs to shift. We will tell you which option we think is right — and why.']
  ]],
  ['Design and build', [
    ['Do we get mobile and desktop designs?', 'Yes. Every page is designed to work at both sizes, and the build is tested on real phones, tablets and desktop browsers before launch. Most visitors will meet your brand on a phone, so mobile is never an afterthought.'],
    ['Can we update the site ourselves?', 'On Studio and Flagship projects we set up a simple CMS so your team can edit text, images, case studies and FAQs without touching code. We record a short walkthrough and stay available for questions during launch support.'],
    ['How many revisions are included?', 'Two rounds on Launch and three on Studio and Flagship. A round means one consolidated set of feedback from your team. Small tidy-ups between rounds are always included.'],
    ['Do you write the copy?', 'We can. Every project includes messaging guidance and call-to-action copy. Full page-by-page copywriting is available as an add-on or included in Studio and Flagship when scoped.']
  ]],
  ['Files, handover and care', [
    ['What do we own at the end?', 'Everything: the designs, the site files, the content, the domain and any accounts we set up. You are never locked into us to keep the site running.'],
    ['What happens after launch?', 'Every project includes a launch checklist and 30 days of support for fixes. After that, you can manage the site yourself or choose a simple monthly care plan for updates, new pages and small improvements.'],
    ['Are these five samples for sale?', 'The five designs are demonstration samples. We can adapt a direction for your brand, or start from a blank page if something more specific is needed. All brands, figures and offers in the pack are fictional.'],
    ['Can we share the PDFs with a client?', 'Yes. Download any PDF on its own, or use “Download all PDFs” for one ZIP with the five samples. You can also share this 13-page offline site — it needs no internet connection.']
  ]],
];
const faqBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>FAQ</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">Good to know</div>
        <h1>Questions,<br><em>answered plainly.</em></h1>
      </div>
      <div class="page-intro">
        <p>The things clients usually ask before we start. If your question is not here, send it over — we answer within one business day.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="contact.html">Ask us directly <span>↗</span></a></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap faq-layout">
    <aside class="faq-aside">
      <div class="eyebrow">Still unsure?</div>
      <h2>Pick the smallest <em>sensible step.</em></h2>
      <p>You do not need a finished specification to start a conversation. A few sentences about the problem are enough.</p>
      <a class="btn btn-dark" href="contact.html">Start a project <span>↗</span></a>
      <div class="contact-next mt-32">
        <a class="contact-next-row" href="packages.html"><b>01</b><div><h3>Compare packages</h3><p>See what each scope includes and what it costs.</p></div></a>
        <a class="contact-next-row" href="process.html"><b>02</b><div><h3>See the process</h3><p>Five steps from first call to launch day.</p></div></a>
        <a class="contact-next-row" href="work.html"><b>03</b><div><h3>Browse the samples</h3><p>Open the five PDFs and read the case studies.</p></div></a>
      </div>
    </aside>
    <div>
      ${faqGroups.map(([label, items]) => `
      <div class="faq-group">
        <div class="faq-group-label">${label}</div>
        ${items.map(([q, a], i) => `<details class="faq"${i === 0 ? ' open' : ''}><summary>${q}<i>+</i></summary><div class="faq-a"><p>${a}</p></div></details>`).join('')}
      </div>`).join('')}
    </div>
  </div>
</section>`;
write('faq.html', page({
  title: 'FAQ — questions answered plainly',
  desc: 'Answers to common questions about timelines, process, revisions, ownership, care plans and the sample pack.',
  active: 'faq', body: faqBody,
}));

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */
const contactBody = `
<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><b>Contact</b></div>
    <div class="page-hero-grid">
      <div>
        <div class="eyebrow">Start a project</div>
        <h1>Tell us what you want<br><em>to build.</em></h1>
      </div>
      <div class="page-intro">
        <p>A few sentences are enough to begin. Tell us what is not working today, who the site is for and roughly when you need it.</p>
        <div class="mini-meta"><span>Reply within 1 business day</span><span>Remote · worldwide</span><span>No hard sell</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap contact-layout">
    <div class="contact-copy">
      <div class="eyebrow">What happens next</div>
      <h2>A good brief starts with <em>a simple story.</em></h2>
      <p>Use the form to shape your brief, or send a rough note by email. You do not need a full specification — we will ask the right questions from there.</p>
      <div class="contact-next">
        <div class="contact-next-row"><b>01</b><div><h3>You send a brief</h3><p>Share the goal, timing and a rough budget. Rough ideas are welcome.</p></div></div>
        <div class="contact-next-row"><b>02</b><div><h3>We reply within one business day</h3><p>Expect a few sharp questions and an honest view on fit and scope.</p></div></div>
        <div class="contact-next-row"><b>03</b><div><h3>We meet for 30 minutes</h3><p>If it makes sense, we agree next steps and send a fixed proposal.</p></div></div>
      </div>
      <div class="contact-detail">
        <span><i>✉</i> hello@sitestudies.example</span>
        <span><i>◌</i> Remote · working worldwide</span>
        <span><i>◷</i> Mon–Fri · 9:00–17:00 WAT</span>
      </div>
      <p style="font-size:11.5px;line-height:1.6;color:#858980;margin-top:16px">This is a fictional studio page for the sample pack. The email address is a placeholder.</p>
    </div>

    <form class="brief-form" id="briefForm" novalidate>
      <h2>Build your brief</h2>
      <p class="form-sub">Takes about a minute. Nothing is sent or stored — this offline demo prepares a summary you can copy.</p>
      <div class="form-grid">
        <div class="form-field"><label for="name">Your name</label><input id="name" name="name" type="text" placeholder="Ada Okafor" required></div>
        <div class="form-field"><label for="email">Email</label><input id="email" name="email" type="email" placeholder="ada@brand.com" required></div>
        <div class="form-field"><label for="company">Brand or company</label><input id="company" name="company" type="text" placeholder="Northwind Studio"></div>
        <div class="form-field"><label for="industry">Industry</label><select id="industry" name="industry"><option>E-commerce</option><option>Investment / finance</option><option>Clothing / fashion</option><option>Delivery / logistics</option><option>Hotels / luxury</option><option>Other</option></select></div>
        <div class="form-field"><label for="budget">Budget range</label><select id="budget" name="budget"><option>Under $2,500</option><option selected>$2,500 – $5,000</option><option>$5,000 – $10,000</option><option>$10,000+</option><option>Not sure yet</option></select></div>
        <div class="form-field full"><label for="timeline">When do you need it?</label><select id="timeline" name="timeline"><option>As soon as possible</option><option selected>In 1–2 months</option><option>In 3+ months</option><option>Just exploring for now</option></select></div>
        <div class="form-field full"><label for="message">What are we building?</label><textarea id="message" name="message" rows="4" placeholder="A new site for our clothing label. The current one looks dated, and customers cannot find the collection or checkout easily. We need a fresh homepage, a collection page and a simple way to add new drops." required></textarea></div>
      </div>
      <div class="form-foot">
        <small>Offline demo. No data leaves this page or is saved.</small>
        <button class="btn btn-dark" type="submit">Prepare my brief <span>→</span></button>
      </div>
    </form>

    <div class="brief-result" id="briefResult" hidden>
      <span class="result-badge">● Brief ready</span>
      <h2 id="briefResultTitle">Your brief is ready.</h2>
      <p>This is an offline demo, so nothing was sent or stored. Copy the summary below and send it however you like — or connect this form to your form service when the site goes live.</p>
      <div class="brief-summary" id="briefSummary"></div>
      <div class="result-actions">
        <button class="btn btn-dark" type="button" id="copyBrief">Copy brief</button>
        <button class="btn btn-line" type="button" id="editBrief">Edit brief</button>
        <a class="btn btn-line" href="work.html">Browse samples</a>
      </div>
    </div>
  </div>
</section>`;
write('contact.html', page({
  title: 'Contact — start a project',
  desc: 'Tell us what you want to build. Build a short project brief offline and copy it to send.',
  active: 'contact', body: contactBody,
  cta: { eyebrow: 'Prefer to look first?', title: 'See the work.<br><em>Then say hello.</em>', text: 'Five industries, five PDFs and a full case study behind each direction. Find the one that feels closest to your brand.', primary: { href: 'work.html', label: 'Browse the work ↗' }, secondary: { href: 'five-pdf-samples.zip', label: 'Download all PDFs' } },
}));

console.log('Built pages:', ['work.html', 'services.html', 'process.html', 'packages.html', 'about.html', 'faq.html', 'contact.html', ...cases.map((c) => c.href)].join(', '));
