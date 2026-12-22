# TretaWeb design system

The site keeps the Treta World brand: cream and ink, a five-colour spectrum, square corners and one typeface. Every value below is a CSS variable in `assets/css/styles.css`; pages use the names, never raw values.

## Colour

| Token | Value | Role |
|---|---|---|
| `--cream` | `#f6f3ec` | Page background |
| `--alt` | `#ece8df` | Alternate section background, icon tiles |
| `--paper` | `#fbf9f5` | Cards on cream |
| `--ink` | `#0d0d0e` | Text, primary buttons, dark sections (hero, quote builder, contact, footer) |
| `--ink-2` / `--ink-3` | ink at 72% / 58% | Body copy / secondary labels |
| `--line` / `--line-2` | ink at 14% / 24% | Dividers / card borders |
| `--red` | `#cf2a1e` | Brand dot, eyebrow dot, "Recommended" badge, focus ring |
| `--red-d` | `#a8221a` | Red text on cream (passes 4.5:1), button hover fill |
| `--p1`…`--p5` | red, orange, yellow, green, deep green | The spectrum: top stripe, scroll progress, process steps. Never for text |
| `--good` / `--good-l` | `#2f6b12` / `#a9d86a` | Ticks and confirmations on light / dark |

One accent only: red. The spectrum is decoration that marks order (steps 1 to 6), never meaning.

## Typography

One family: **Inter Tight**, weights 400, 500 and 600. No icon fonts, no text arrows: icons are an inline SVG sprite.

| Use | Size | Weight | Tracking |
|---|---|---|---|
| H1 | 40–74px fluid, line-height 1.02 | 500 | -0.035em |
| H2 | 30–50px fluid, line-height 1.08 | 500 | -0.028em |
| H3 | 20px | 600 | -0.012em |
| Lead | 18–21px | 400 | 0 |
| Body | 17px (16px on phones) | 400 | 0 |
| Eyebrow, labels, buttons | 14–16px, sentence case | 500 | 0 |

**Two-tone headings** carry the hierarchy without a second font: a strong statement in ink, then a muted continuation (`<span class="mute">`). Use it on section headings, not on body copy.

## Logo

`treta` 34px/600, a red 8px dot on the baseline, then `WEB` 11px/600 with 0.2em tracking. WEB's cap height equals the dot (8px), so the two share a top and bottom line. Gaps: 7px before the dot, 6px after (the W's slanted edge adds optical space). On phones: 30px word, 7px dot, WEB 10px, gaps 6px and 5px.

## Spacing and shape

- Content width 1240px, side gutter 20–48px fluid, section padding 64–120px fluid.
- Square corners everywhere (radius 0). The only round things are dots, the WhatsApp pill and status lights.
- One shadow: a soft drop under floating panels (dropdown, browser frames). Cards are separated by 1px lines, not shadows.

## Components

- **Buttons:** `btn-dark` (primary on cream), `btn-light` (primary on ink), `btn-out` / `btn-out-l` (secondary). The fill wipes up on hover. Labels are always "Get a Quote" and "WhatsApp Us".
- **Cards:** 1px line grids (`svc-grid`, `benefit-grid`, `tiers`); the recommended tier is the one dark card. On a mouse, cards get a soft red highlight that follows the cursor.
- **Lists of facts:** ruled rows (`terms`, `extras`, `kit-list`) instead of boxes.
- **Process:** the connected flow (`flow`) on the home page; numbered cards (`proc`) on service pages; sticky stacked cards on How We Work.
- **Phones:** the home page shows a short version (compact service rows, step titles only). The full detail stays on each inner page.
- **Hero:** the home headline and buttons are never animated in, so they show as soon as the page loads.
- **Proof:** real screenshots only, inside a browser frame (`frame`). Testimonials appear only when real and approved.

## Techniques taken from reference sites

Studied in December 2026: Significa, Linear, Clay, Designjoy, Electric and Mercury. Patterns only; no copied assets or copy.

- Two-tone headings (Significa, Linear)
- Quick-path tiles under the hero instead of a logo wall (Significa)
- Process as a connected flow (Linear)
- Product screenshots in a frame as the main proof visual (Linear, Mercury)
- A short reassurance line under the hero buttons (Designjoy)
- A cursor-following highlight on cards (Linear)

Left out on purpose: gradient text, glassmorphism, rounded "app" cards, logo walls and stat counters (no verified numbers yet).
