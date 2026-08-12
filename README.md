# The Gilded Fox — Speakeasy Cocktail Parlour

A dark, cinematic, image-led landing page for a 1920s speakeasy cocktail bar — deep espresso,
metallic gold and candlelight. Built as a single page with **HTML, CSS and vanilla JavaScript**
(no frameworks, no build step), wrapped around four moody, art-directed photographs.

**Live:** https://muhammadhasnain1-debug.github.io/the-gilded-fox/

---

## The look

The palette follows the 2026 "clubroom contrast" direction — an inky, warm-black base with a
single expressive accent (metallic gold), film-grain texture, and real photography.

| | |
|---|---|
| **Background** | `#0E0B08` warm espresso-black + layered glows + SVG grain |
| **Accent** | metallic gold gradient `#F6E5AE → #C8A24C → #9C7A30` (foiled headings, borders) |
| **Text** | `#F0E7D6` cream, with muted gold for captions |
| **Type** | Cinzel (deco display) · Cormorant Garamond (elegant serif) · Jost (UI/body) |

---

## Sections

- **Preloader** — a gold monogram that fades to reveal the page.
- **Hero** — full-bleed photograph with a slow Ken-Burns zoom and scroll parallax, foiled shimmering headline.
- **Marquee** — an infinite gold ticker strip.
- **The Craft** — a framed pour photo (reveal + hover-zoom) beside feature points and count-up stats.
- **Signature Cocktails** — two editorial image features (image reveals) plus a menu panel.
- **The Room** — a full-width parallax photograph behind a testimonial.
- **Experiences** — a three-tier reservation table with the middle plan featured.
- **The guest list** — a gold newsletter-CTA band with a working (demo) email form.
- **Footer** — brand, links, and the (fictional) address.

---

## Built with

- Semantic HTML, one CSS file, one JS file — no frameworks, no build step.
- **Four art-directed photographs**, compressed to ~750 KB total, lazy-loaded below the fold.
- **Motion, done carefully** — preloader, Ken-Burns hero, clamped scroll parallax, image
  reveal-wipes, hover-zoom, count-up stats, an infinite marquee, and a gold shimmer on the
  headline. Every animation is disabled under `prefers-reduced-motion`.
- **Robust reveal** — the hidden state is gated behind a JS-set class and driven by a manual
  scroll sweep (with timed fallbacks), so content is never left hidden even if the compositor
  or an observer misbehaves, and the page renders fine with JavaScript disabled.
- **Responsive** from 375px up; grids reflow, the hero and editorial rows stack, and the desktop
  nav collapses to a fullscreen overlay menu.
- Google Fonts with full system-serif/sans fallbacks, so the design holds even offline.

---

## Images

The four photographs in `images/` were generated with an AI image model specifically for this
project and edited/compressed for the web. The Gilded Fox is a **fictional venue** — the imagery
is illustrative, created as a design portfolio piece.

---

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

*The Gilded Fox is a fictional venue created as a design portfolio piece. Please enjoy responsibly.*
