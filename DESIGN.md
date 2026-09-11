# DESIGN.md: BRRR Games — Hacksaw × SOFTSWISS

## Source
- [Hacksaw Gaming](https://www.hacksawgaming.com/) — cinema, condensed display, the colour-band signature
- [SOFTSWISS](https://www.softswiss.com/) — canvas, structure, component anatomy, the accent-numeral system
- [Platipus](https://platipusgaming.com/en) — consulted only, nothing shipped from it
- Capture date: 2026-09-09
- Evidence: Firecrawl `branding` + `images` (`.firecrawl/{hacksaw,softswiss,platipus}-branding.json`), full-page screenshots (`.firecrawl/{hacksaw,softswiss,platipus}-screenshot.png`), Hacksaw viewport crops, SOFTSWISS page markdown (`.firecrawl/softswiss-page.md`, 69 images catalogued).
- Note: a **synthesized** language for BRRR Games. Ship none of these studios' logos, game art, 3D renders, characters, award marks, licence seals, trademarks or copy.

## Reference Screenshots

![Full-page screenshot of SOFTSWISS](./.firecrawl/softswiss-screenshot.png)

![Full-page screenshot of Hacksaw Gaming](./.firecrawl/hacksaw-screenshot.png)

SOFTSWISS is the source of truth for **canvas, section structure and component anatomy**. Hacksaw is the source of truth for **hero cinema, display weight and the colour band**.

## Design Summary

Two B2B iGaming sites that agree on almost nothing.

**Hacksaw** is cinema-then-catalogue: one black hero at full viewport, then pure white forever, black-on-white, heavy condensed uppercase display, 4px radius, black buttons, hairlines instead of cards. Colour appears three times on the whole page.

**SOFTSWISS** is the inverse: black almost throughout with white bands cut in, a **light wide sentence-case grotesque** at ~110px, 12.6px radius, crimson `#E80037` doing constant work as numerals (`17+`, `90+`, `+1`, `800+`, `01`–`07`), split headings on every single section, cards carrying a `+` expand affordance, and an FAQ whose open row inverts from black to white.

**The blend is even, with two display voices.** SOFTSWISS supplies the canvas, the 12px radius, the section grammar and every component anatomy. Hacksaw supplies the lit-letterform hero, the black condensed caps used for section headings, the marker swipe, and the full-bleed colour band. Crimson's *role* transfers wholesale onto BRRR violet; cyan keeps Hacksaw's highlighter job.

Tone: confident, numeric, technical. Sentence case states, uppercase declares.

## Design Tokens

### Colors

| Role | Value | Source |
|---|---|---|
| `--ink` | `#0B0B0F` | Observed. SOFTSWISS `background: #000000`, nudged off pure black so blooms have room. **The default canvas.** |
| `--ink-soft` | `#131319` | Inferred. Card fills on black. |
| `--paper` | `#FFFFFF` | Observed (both sites). The inverted bands. |
| `--paper-soft` | `#F2F2F4` | Observed. SOFTSWISS Deployment-Options card fill. |
| `--muted-on-ink` | `rgba(255,255,255,0.62)` | Inferred. |
| `--muted-on-paper` | `rgba(11,11,15,0.62)` | Inferred. |
| `--rule-on-ink` | `rgba(255,255,255,0.14)` | Observed — card hairlines, FAQ row dividers, the Compliance column split. |
| `--rule-on-paper` | `rgba(11,11,15,0.12)` | Observed (Hacksaw). |
| `--violet` | `#7C3AED` | BRRR house colour. **Takes SOFTSWISS's crimson role in full**: stat numerals, `01`–`0N` index, `+N` prefixes, primary button fill, icon strokes. |
| `--violet-hover` | `#6D28D9` | BRRR house colour. |
| `--violet-deep` | `#4C1D95` | BRRR house colour. Band and bloom base. |
| `--cyan` | `#22D3EE` | BRRR house colour. Keeps Hacksaw's yellow-highlighter role: marker swipe, active nav, focus rings. |
| Hero bloom | `#4C1D95` → `#7C3AED` → `#22D3EE` | Inferred. Hacksaw's volumetric stage light. |
| Close-panel wash | `#4C1D95` → `#7C3AED` → `#C026D3` | Inferred. Stands in for SOFTSWISS's chrome/crimson "Get in Touch" artwork. |
| SOFTSWISS crimson | `#E80037` | Observed (`primary`/`accent`). Documented only — **do not ship**. |
| SOFTSWISS green | `#26D76D` | Observed (`link`). Documented only — **do not ship**. |
| Hacksaw green / orange | `#4AAF6C` / `#F4760F` | Observed. Documented only — **do not ship**. |

Rules:
- Black is the canvas; white bands are deliberate interruptions, not the default.
- **Violet is now a fill.** This is the one rule the blend overturns — SOFTSWISS fills its primary CTA with the accent, so we do too. Hacksaw's black/white button pair survives as the secondary.
- Every number on the page is violet. Numbers are the accent's main job.
- Cyan never fills anything. Marker, active state, focus ring.

### Typography

Observed: Hacksaw runs **Staatliches + Roboto Condensed**; SOFTSWISS runs **Onweer Var** (display) **+ TT Turns Trial** (body) at `h1: 110px`. Both are licensed faces, so all three shipping faces are open substitutes.

| Voice | Face | Job |
|---|---|---|
| **Wide** (SOFTSWISS) | **Outfit** 200/300/400 | Hero and statement lines. Sentence case, light, wide, large. |
| **Condensed** (Hacksaw) | **Anton** 400 | Section headings. Uppercase, black weight, single weight only. |
| **Body** (Hacksaw) | **Roboto Condensed** 400/500/700 | Body copy, labels, nav, buttons. |

The two display voices never appear in the same block. A section is either *stated* (wide, sentence case) or *declared* (condensed, caps) — never both.

Scale:

| Token | Face | Size | Leading | Tracking | Case |
|---|---|---|---|---|---|
| `wide-hero` | Outfit 200 | `clamp(3rem, 6.5vw, 6.5rem)` | 0.98 | `-0.02em` | sentence |
| `wide-xl` | Outfit 300 | `clamp(2.5rem, 5vw, 4.5rem)` | 1.02 | `-0.02em` | sentence |
| `wide-lg` | Outfit 300 | `clamp(1.75rem, 2.6vw, 2.5rem)` | 1.1 | `-0.01em` | sentence |
| `display-xl` | Anton | `clamp(2.75rem, 6vw, 5rem)` | 0.88 | `0.005em` | upper |
| `display-md` | Anton | `clamp(1.5rem, 2.2vw, 2.25rem)` | 0.95 | `0.01em` | upper |
| `stat` | Outfit 300 | `clamp(2.75rem, 5vw, 4.5rem)` | 1 | `-0.03em` | —, violet |
| `index` | Outfit 300 | `1.5rem` | 1 | 0 | —, violet |
| `dek` | Roboto Condensed | `1.0625rem` | 1.55 | 0 | sentence |
| `label` | Roboto Condensed 700 | `0.8125rem` | 1.2 | `0.06em` | upper |

### Spacing And Layout

- Base unit `10px` (SOFTSWISS `baseUnit: 10`); Hacksaw's `4px` survives only in hairline offsets.
- **Radius `12px`** (SOFTSWISS buttons measure `12.5992px`). Newsletter and inline fields are `0px` with a bottom rule only — observed on the SOFTSWISS subscribe bar.
- Container `max-width: 1400px`, gutters `20px` / `40px`.
- Section rhythm `120px` desktop / `72px` mobile. Bands butt with no gap.
- Grid gap `20px`.
- **No shadows.** Depth is band inversion, hairline borders and the two gradient washes.
- Cards on black are `--ink-soft` with a `--rule-on-ink` hairline; cards on white are `--paper-soft` with no border.

## Components

**Split heading** — SOFTSWISS's universal section opener and the backbone of the page: heading left (roughly 5 of 12 columns), one 3–4 line paragraph right (6 of 12, offset). Applies to *every* section. The heading is wide-and-sentence-case or condensed-caps depending on the section's voice. Hacksaw's centered heading + centered dek is **retired**.

**Stat row** — 4 columns, left-aligned, on black. Violet `stat` numeral (`+250`), a 2-line label under it in 15px muted. No dividers between columns; one hairline under the row.

**Primary button** — violet fill, white text, radius 12px, `13px/700/uppercase/0.06em`, padding `14px 28px`. Hover `--violet-hover`.

**Secondary button** — white fill, ink text (both sites agree). Used on dark bands and over art.

**Product card** — black card, hairline border, radius 12px. Title top-left in `wide-lg`. An award pill top-right. A generated 3D-ish object centred. Description bottom-right in 15px. A **`+` glyph bottom-left** — SOFTSWISS's expand affordance, and the single most repeated detail on their page. Grid 2×2.

**Deployment card** — white band. `--paper-soft` fill, radius 12px, art bleeding off the left edge, title right, `+` bottom-left. Grid 2×2. **A full-bleed violet band runs behind this row** — Hacksaw's signature move, preserved inside a SOFTSWISS-structured section.

**Icon row** ("Why choose") — violet line icon, `wide-lg` title, 15px body, generous stack of four. Sits right of a heading + button on a gradient wash.

**Partner tile** — bordered rounded tile on black holding a wordmark. Marqueed continuously (Hacksaw's motion, SOFTSWISS's tile).

**Seal grid** — compliance marks on black in a 4-up grid, split down the middle by a vertical hairline. Generic seals only.

**News carousel** — a tabbed heading (active tab underlined, inactive muted), then horizontally scrolling cards: 16:10 art, title, date + author in 12px. A white "All news" button left, circular prev/next right. Card titles take the **cyan marker swipe** on hover.

**Newsletter bar** — bordered rounded panel, violet `@` glyph, heading + dek left, a **bare underline input** and submit right, "No spam. We promise." under it.

**FAQ** — numbered rows. Violet `01`–`0N` index, `wide-lg` question, chevron right. Rows are black and separated by hairlines; **the open row inverts to white**. This is SOFTSWISS's most distinctive component — keep the inversion.

**Close panel ("Get in touch")** — full-bleed violet-to-magenta wash, `wide-xl` heading, two-line dek, one button. Replaces Hacksaw's illustrated program band as the page's final statement.

**Footer** — black. Wordmark + email row, social marks in bordered pill tiles, four link columns under `wide-lg` headings, a bordered tech-partner strip, then legal.

**Nav** — transparent over the hero, solid `--ink` on scroll. 76px. Uppercase 13px labels, dropdown carets, cyan active. Violet "Contact us" button right.

## Page Patterns

Homepage order:

1. **Hero** — black. SOFTSWISS's split layout (wide light headline, dek, two buttons, left) carrying Hacksaw's lit letterform and chevron on the right.
2. **Stats** — black, 4-up, violet numerals
3. **Our products** — black, split heading, 2×2 `+` cards
4. **Deployment options** — white, split heading, 2×2 cards over the full-bleed violet band
5. **Partners & clients** — black, `+N` violet numeral in the heading, bordered tile marquee
6. **Why choose** — white, gradient wash, heading + button left, 4 icon rows right
7. **Compliance** — black, split heading, seal grid with centre hairline
8. **News** — black, tabbed heading, card carousel
9. **Newsletter** — black, bordered bar
10. **FAQ** — numbered rows, open row inverts to white
11. **Get in touch** — full-bleed violet wash
12. **Footer** — black

Inner pages: black hero band with the title in `wide-hero`, then the same rhythm.

Responsive: split headings stack, heading first. 2×2 grids → 1-up. Stat row 4 → 2 → 1. Carousel keeps overflow-scroll. The violet band grows to cover the stacked cards.

## Content Style

- Section headings are 1–3 words. Wide voice is sentence case (`Our products`, `Deployment options`, `Get in touch`); condensed voice is uppercase (`WHAT WE DO`).
- **Lead with the number, colour it violet**: `+250 games`, `800+ partners`, `01`. SOFTSWISS puts a number in almost every heading — copy that habit.
- Deks are 2–4 lines, left-aligned in the right column. Never centered.
- CTAs short and imperative: `Request a demo`, `Contact us`, `All news`, `About us`.
- News carries `Sep 9, 2026` plus an author name.

## Motion And Interaction

Hero bloom drifts; the letterform is static. Cards lift nothing — border and fill shift only. `+` rotates 45° on expand. FAQ rows invert with a 200ms fill transition. Carousel scrolls with snap. Marquee continuous. Section reveal is a single 16px fade-rise. `200–300ms ease-out`, all gated on `prefers-reduced-motion`.

## Agent Build Instructions

1. **Black is the default canvas.** `Section tone="ink"` is the default; white bands are opt-in.
2. Load **Outfit** (200/300/400), **Anton** (400) and **Roboto Condensed** (400/500/700). Never mix the two display voices inside one block.
3. Radius `12px`. Inline fields are underline-only.
4. **Every section opens with a split heading** — heading left, paragraph right. No centered headings.
5. Violet fills primary buttons and colours every numeral and index. Cyan marks and highlights, never fills.
6. Keep the `+` affordance bottom-left on every card. It is the page's connective tissue.
7. The FAQ's open row must invert to white.
8. Preserve two Hacksaw signatures exactly: the lit-letterform hero, and the full-bleed violet band behind the deployment cards.
9. Generate all product artwork and seals. Ship no third-party marks.

## Rerun Inputs
workflow: firecrawl-website-design-clone
source_url: https://www.softswiss.com/ + https://www.hacksawgaming.com/
target_stack: Next.js 16 (App Router) + Tailwind CSS v4 + framer-motion
output: DESIGN.md
