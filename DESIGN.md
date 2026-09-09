# DESIGN.md: SOFTSWISS

## Source
- URL: https://www.softswiss.com/
- Capture date: 2026-09-09
- Evidence: Firecrawl `branding` + `images` scrape (`.firecrawl/softswiss-branding.json`), full-page screenshot at 1920×17032 (`.firecrawl/softswiss-screenshot.png`), page markdown for section order and copy rhythm.
- Note: colors, radii and component values below are **observed** from the branding payload and by sampling pixels out of the screenshot. Type scale, spacing rhythm and motion are **inferred** — the scrape reports rendered sizes from an oversized viewport, so they were normalised by hand.

## Reference Screenshot
![Full-page screenshot of SOFTSWISS](./.firecrawl/softswiss-screenshot.png)

Use this screenshot as the visual source of truth for layout, hierarchy, density, and feel. Tokens below describe the same page in machine-readable form.

## Design Summary

A high-contrast B2B technology site built on **hard black/white banding**. Sections do not blend — a pure `#000000` section ends and a pure `#FFFFFF` section begins on a straight horizontal edge, and the type inverts with it. Everything else is restrained: one crimson accent (`#E80037`), hairline borders, small radii, no shadows, no glassmorphism, no gradient text.

The signature move is **oversized, light-weight headings**. Display type is set in a wide geometric grotesque at Light (300), 64–110px, tracking slightly negative, leading ~0.95 — big but quiet. Body copy stays small (15–16px) and sits in a narrow right-hand column beside the giant heading, producing a deliberate scale jump rather than a stepped hierarchy.

Color is used almost exclusively for **numbers and CTAs**: stat figures, FAQ index numbers and the primary button are crimson; everything else is black or white. Photographic/3D content — glassy red-orange render objects and a red→orange→yellow ribbon gradient — carries all the warmth, against otherwise monochrome chrome.

Tone: professional, medium energy, B2B iGaming. Confident and factual, not playful.

## Design Tokens

### Colors

| Role | Value | Notes |
|---|---|---|
| `--bg` | `#000000` | Observed. Primary canvas; hero, products, partners, compliance, FAQ-dark rows, footer. |
| `--fg` | `#FFFFFF` | Observed. Text on dark. |
| `--surface` | `#000000` | Observed. Dark cards are pure black; only the hairline border separates them. |
| `--border` | `rgba(255,255,255,0.12)` | Inferred from hairline card outlines on black. |
| `--muted` | `rgba(255,255,255,0.68)` | Inferred. Body copy on dark. |
| `--band-light-bg` | `#FFFFFF` | Observed. Alternating light sections (Deployment Options, Why Choose, FAQ open rows, CTA). |
| `--band-light-fg` | `#000000` | Observed. |
| `--band-light-surface` | `#F5F5F7` | Observed. Cards inside light sections. |
| `--band-light-border` | `rgba(0,0,0,0.08)` | Inferred. |
| `--band-light-muted` | `rgba(0,0,0,0.62)` | Inferred. |
| `--accent` | `#E80037` | Observed (branding payload + button + stat figures). Primary CTA, stat numerals, FAQ numbers, icon strokes. |
| `--accent-hover` | `#C0122A` | Observed as the pressed/darker tone in button anti-aliasing. |
| `--accent-2` | `#26D76D` | Observed (`branding.colors.link`). Rare — inline link / positive state only. |
| Hero gradient | `#E80037` → `#FD9E3E` → `#FFD24A` | Sampled from the hero ribbon. Red → orange → warm yellow, sweeping diagonally. |

Rules:
- Never tint the black. Dark surfaces are `#000000`, not near-black.
- Crimson is for CTA, numerals and small icon accents. Do not use it for body text or large fills.
- Grayscale everything in logo walls (partners, compliance, tech partners) — it is a monochrome logo grid on black.

### Typography

Site fonts are proprietary: **Onweer Var** (display/headings) and **TT Turns** (body). Recommended open substitutes:

- Display: **Outfit** — wide geometric grotesque, monoline, straight-tail `y`, near-identical to Onweer at Light.
- Body: **Hanken Grotesk** — neutral humanist grotesque, matches TT Turns' proportions.
- Fallback stack: `Outfit, "Hanken Grotesk", system-ui, sans-serif`.

Weights: display **300** only (this is essential — headings are never bold). Body 400, with 500 for labels and buttons.

Scale (inferred, normalised to a 1440px viewport):

| Token | Size | Leading | Tracking | Weight |
|---|---|---|---|---|
| `display-xl` (hero h1) | `clamp(3rem, 7vw, 6.5rem)` | 0.95 | -0.02em | 300 |
| `display-lg` (section h2) | `clamp(2.5rem, 5.2vw, 4.5rem)` | 0.98 | -0.02em | 300 |
| `display-md` (card title) | `clamp(1.5rem, 2.2vw, 2rem)` | 1.1 | -0.01em | 300 |
| `stat` | `clamp(3rem, 5vw, 4.5rem)` | 1 | -0.02em | 300, `--accent` |
| `body-lg` (section intro) | `1rem` | 1.55 | 0 | 400 |
| `body` | `0.9375rem` | 1.6 | 0 | 400 |
| `label` / button | `0.8125rem` | 1.2 | 0 | 500 |
| `meta` (dates, bylines) | `0.75rem` | 1.4 | 0 | 400, muted |

Casing: **sentence case everywhere.** No uppercase eyebrows, no wide letter-spacing. The only uppercase is the wordmark itself.

### Spacing And Layout

- Base unit: `10px` (observed, `branding.spacing.baseUnit`). Practical scale: 10 / 20 / 30 / 40 / 60 / 80 / 120.
- Container: `max-width: 1360px`, gutters `24px` mobile / `40px` desktop.
- Section rhythm: `120px` vertical padding desktop, `72px` mobile. Bands butt directly against each other with no divider.
- Grid gaps: `20px` between cards.
- Radius: cards and buttons `12px` (observed `12.5992px`). Inputs `0px` — inputs are a bare bottom-rule, transparent background, no box.
- Borders: 1px hairline only.
- Shadows: **none** (`branding.components.*.shadow: "none"`). Depth comes from the black/white band contrast, not elevation.

## Components

**Primary button** — bg `#E80037`, text `#FFFFFF`, radius `12px`, padding `10px 20px`, 13px/500. No shadow, no icon by default. Hover: darken to `#C0122A`.

**Secondary button** — bg `#FFFFFF`, text `#000000`, same geometry. On light bands, invert to black-on-white or add a hairline black border.

**Card (dark)** — bg `#000000`, 1px `rgba(255,255,255,0.12)` border, radius `12px`, padding `28px`. Layout: large light title top-left, award badge top-right, a 3D render object centered/left, a 2–3 line description bottom-right, and a **`+` glyph pinned bottom-left** as the expand affordance. That `+` is a recurring signature — reuse it on every expandable card.

**Card (light)** — bg `#F5F5F7`, no visible border, radius `12px`. Image bleeds to the left edge of the card; title sits right of it.

**Stat block** — crimson numeral at `stat` size, 2-line white/black label beneath at 15px. Laid out 4-up on a bare band with no card, no border, generous column gaps.

**Section header** — two-column: giant `display-lg` heading on the left (usually wrapping to 2 lines), a 2–3 sentence 16px paragraph on the right at roughly half width. Never centered.

**Logo wall** — two offset marquee rows of black cards with hairline borders, logos rendered white/grayscale, cards `~180×72px`, radius `12px`.

**Compliance grid** — strict 4×3 table of cells divided by hairline borders (not separate cards), grayscale logo centered in each cell.

**FAQ accordion** — full-bleed rows. Closed rows are black, the open row is white with black text. Left gutter carries a crimson two-digit index (`01`, `02`), question at `display-md` in the center column, chevron right. Row divider is the band edge itself.

**Tabbed section header** — inactive tab in gray, active tab in white with a 2px white underline (see "News / Knowledge Base").

**Newsletter strip** — a bordered black card containing a crimson `@` icon, heading + description on the left, a bare underline-only email input in the center, and a disabled-until-valid subscribe button on the right.

**Footer** — black, wordmark + email top row, six social buttons as wide hairline pills, four link columns (Products / Solutions / Company / Resources) with 13px muted links, a bordered tech-partner logo strip, then a two-column legal paragraph and copyright.

## Page Patterns

Section order on the homepage:

1. Hero (black, full-bleed diagonal red/orange gradient render on the right, h1 + 2-line sub + one white secondary button)
2. Stats, 4-up (black)
3. Products, 2×2 card grid + a featured "+1 Partner Product" wide card (black)
4. Deployment Options, 2×2 light cards (**white band**)
5. Partners & Clients logo marquee (black)
6. Why Choose Us — art left, 4 icon+title+body rows right (**white band**)
7. Compliance logo grid (black)
8. News / Knowledge Base tabs + horizontal card carousel + newsletter strip (black)
9. FAQ numbered accordion (black rows, white open row)
10. Get in Touch CTA over the gradient render (**white band**)
11. Footer (black)

Responsive: two-column section headers stack to one column; 2×2 card grids collapse to a single column; the hero render moves below the copy and switches to a mobile-cropped asset. Band alternation is preserved at every breakpoint.

## Content Style

- Headings are short noun phrases in sentence case: "Our Products", "Deployment Options", "Compliance", "Get in Touch".
- Every claim carries a number: "99.99% product uptime", "40,000+ casino games", "169% avg GGR growth", "800+ Partners & Clients". Prefer a measured figure over an adjective.
- Section intros are 2–3 sentences, ~30 words, explaining scope rather than selling.
- CTA wording is plain and low-pressure: "Contact Us", "Learn More", "Request a Demo", "About Us", "All News".
- Card descriptions are exactly 2–3 lines and lead with the verb: "Unlocks 40,000+ casino games via a single API integration…", "Powers 300+ highly concurrent global brands…".

## Motion And Interaction

Observable/inferred: understated. Cards reveal on scroll with a short fade+rise; the logo wall auto-scrolls in two directions; the news row is a manual carousel with circular prev/next controls; the FAQ expands with a height transition. Hover states are color-only (border brightens, button darkens) — no lift, no scale, no glow. Transitions ~200–300ms, ease-out.

## Agent Build Instructions

1. Set the canvas to `#000000` / `#FFFFFF` and build a `Section` primitive with a `tone="dark" | "light"` prop. Compose the page by alternating tones — this alone produces most of the look.
2. Load Outfit 300/400 as the display face and Hanken Grotesk 400/500 as body. **Set every heading to weight 300** and scale them up aggressively; do not fall back to semibold.
3. Kill all decoration inherited from other systems: no shadows, no blurred glows, no gradient text, no glass panels, no uppercase tracked eyebrows. Depth is banding + hairlines only.
4. Buttons: 12px radius rectangles, 13px/500 text, crimson primary / white secondary. Not pills.
5. Use crimson only on: primary buttons, stat numerals, FAQ index numbers, small icon strokes.
6. Section headers: giant left heading + small right paragraph, two columns, left-aligned.
7. Cards: 12px radius, hairline border, black (or `#F5F5F7` on light bands), `+` glyph bottom-left on anything expandable.
8. Logo walls and certification grids are grayscale on black.
9. Write copy with numbers in it, in sentence case, and keep CTAs to two plain words.

Do not reuse SOFTSWISS logos, brand assets, screenshots, or copy — this document describes a visual language, and grants no rights to their trademarks or content.

## Rerun Inputs
workflow: firecrawl-website-design-clone
source_url: https://www.softswiss.com/
target_stack: Next.js 16 (App Router) + Tailwind CSS v4 + framer-motion
output: DESIGN.md
