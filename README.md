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

- **Hero** — foiled wordmark over a slow-rotating deco sunburst, with the fox medallion.
- **The Parlour** — the story, framed by a gold deco rule.
- **Signature Cocktails** — a framed menu with dotted-leader pricing.
- **The Room** — copy + animated stats (count-up) beside an art-deco arch.
- **Reservations** — hours, address, and a working (demo) reservation form.

---

## Built with

- Semantic HTML, one CSS file, one JS file — no frameworks, no build step, no images.
- **Responsive** from 375px up; the desktop nav collapses to a slide-in mobile menu.
- **Motion, done carefully** — reveal-on-scroll, count-up stats, a rotating sunburst, and a
  hover-lit reservation form. All motion is disabled under `prefers-reduced-motion`.
- **Robust reveal** — content is never left hidden if a script is slow to load (a fallback
  reveals everything after a short beat), and the page renders fine with JavaScript disabled.
- Google Fonts with full system-serif/sans fallbacks, so the design holds even offline.

---

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

*The Gilded Fox is a fictional venue created as a design portfolio piece. Please enjoy responsibly.*
