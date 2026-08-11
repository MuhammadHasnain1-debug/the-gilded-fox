# The Gilded Fox — Speakeasy Cocktail Parlour

A dark, art-deco landing page for a 1920s speakeasy cocktail bar — deep espresso, metallic
gold and candlelight. Built as a single page with **pure HTML, CSS and vanilla JavaScript**;
every ornament (the fox emblem, the sunburst, the deco rules) is CSS or hand-drawn SVG — **no
images**.

**Live:** https://muhammadhasnain1-debug.github.io/the-gilded-fox/

---

## The look

The palette follows the 2026 "clubroom contrast" direction — an inky, warm-black base with a
single expressive accent (metallic gold) and film-grain texture, rather than flat colour.

| | |
|---|---|
| **Background** | `#0E0B08` warm espresso-black + layered radial glows + SVG grain |
| **Accent** | metallic gold gradient `#F6E5AE → #C8A24C → #9C7A30` (foiled headings, borders, rules) |
| **Text** | `#F0E7D6` cream, with muted gold for captions |
| **Type** | Cinzel (deco display) · Cormorant Garamond (elegant serif) · Jost (UI/body) |

---

## Sections

- **Hero** — split layout: foiled headline and social proof beside a hand-built SVG coupe cocktail with a glow halo.
- **Signature Cocktails** — a four-card grid, each with a colour swatch, tasting notes and price.
- **The House** — a feature band with gold line-icons: hand-shaken, rare spirits, live jazz, the unmarked door.
- **Experiences** — a three-tier reservation table (Booth · Parlour Table · Keyholder) with the middle plan featured.
- **From the bar** — a testimonial pull-quote.
- **The guest list** — a gold newsletter-CTA band with a working (demo) email form.
- **Footer** — brand, links, and the (fictional) address.

---

## Built with

- Semantic HTML, one CSS file, one JS file — no frameworks, no build step, no images.
- **Responsive** from 375px up; card grids reflow 4 → 2 → 1 and the hero stacks on small screens.
- **Motion, done carefully** — reveal-on-scroll, hover-lit cards, and a twinkling garnish.
  All motion is disabled under `prefers-reduced-motion`.
- **Robust reveal** — the hidden state is gated behind a JS-set class and driven by a manual
  scroll sweep, so content is never left hidden even if a script or observer misbehaves, and
  the page renders fine with JavaScript disabled.
- Google Fonts with full system-serif/sans fallbacks, so the design holds even offline.

It shares the same section anatomy and conventions as the *Ember & Oak* landing page, re-themed
for a dark, gold, after-dark aesthetic.

---

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

*The Gilded Fox is a fictional venue created as a design portfolio piece. Please enjoy responsibly.*
