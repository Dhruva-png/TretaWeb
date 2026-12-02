# TretaWeb

Marketing site for TretaWeb, the IT services division of Treta World. Static HTML, CSS and JS with no build step.

## Run locally

```powershell
python -m http.server 5173
```

Then open http://localhost:5173.

## Files

| Path | What it holds |
|---|---|
| `index.html` | Page markup and copy |
| `assets/css/styles.css` | Design tokens (black, white, Treta red `#E53935`), layout, animation |
| `assets/js/data.js` | **All prices and plan features**, plus market ranges used for "% under market" |
| `assets/js/globe.js` | Hero globe (canvas, drag to spin) |
| `assets/js/main.js` | Pricing tabs, benchmark chart, quote builder, contact form |

## Change prices

Edit `assets/js/data.js`. Pricing cards, the benchmark chart, the quote builder and the "% under" badges all read from it.

## Before going live

- `hello@tretaweb.com` is a placeholder. Search `index.html` and `main.js` for it.
- The contact form opens the visitor's email app (`mailto:`). Swap for Formspree, Netlify Forms or your own endpoint if you want submissions stored.
- Confirm the promises match how you actually work: 48h quotes, 15-min response on Business IT, 30-day bug warranty, 30-day cancellation, 15% yearly discount, $65/hr ad-hoc rate.

## Pricing sources

Market ranges come from public 2026 pricing guides (Clutch, Dribbble, WebFX, DesignRush, Ahrefs' SEO survey and MSP benchmark posts). TretaWeb prices sit 14–42% under the low end of each range, most between 20% and 35%.
