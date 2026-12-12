# TretaWeb

Marketing site for TretaWeb, the technology division of Treta World. Styled to match the Treta World brand (cream and ink, five-colour spectrum, square editorial layout). Prices in UAE dirhams, aimed at startups and SMEs. Static HTML, CSS and JS with no build step.

## Run locally

```powershell
python -m http.server 5173
```

Then open http://localhost:5173.

## Files

| Path | What it holds |
|---|---|
| `index.html` | Page markup and copy |
| `assets/css/styles.css` | Brand tokens (cream `#f6f3ec`, ink `#0d0d0e`, Treta red `#cf2a1e`, spectrum), layout, animation |
| `assets/js/data.js` | **All prices, plan features, the Launch Kit bundle** and the UAE market ranges used for "% under" |
| `assets/js/globe.js` | Hero globe: dotted continents (Natural Earth land, public domain, baked into a 1° mask), routes out of Dubai, drag to spin |
| `assets/js/main.js` | Service rows, pricing tabs, benchmark chart, quote builder, contact form |
| `assets/img/og.jpg` | 1200×630 share image for link previews (WhatsApp, LinkedIn, X, Slack) |

## Deploy

Live at `web.tretaworld.com`, on the tretaworld.com Namecheap shared hosting (cPanel).

- The site is a git clone of this repo in `~/web.tretaworld.com`, which is the domain's document root. An untracked `.htaccess` there turns off folder listings, hides `.git`, `.claude` and `README.md`, and redirects HTTP to HTTPS (cPanel's own "Force HTTPS Redirect" toggle is greyed out on this plan).
- **To publish a change:** push to `main`, then in cPanel → Terminal run `cd ~/web.tretaworld.com && git pull`. (Terminal needs SSH access on: cPanel → Manage Shell.)
- SSL is Namecheap's free certificate (SSL.com), installed by cPanel when the domain was added. The first one expires 28 June 2027; check it renews.

If the site moves to a different address, change `https://web.tretaworld.com/` in the `<head>` of `index.html` (canonical, `og:url`, `og:image`). Share previews are cached by each app; re-scrape a changed one with LinkedIn Post Inspector or the Facebook Sharing Debugger.

## Change prices

Edit `assets/js/data.js`. Service rows, pricing cards, the Launch Kit totals, the benchmark chart, the quote builder and the "% under" badges all read from it. Prices are AED, excluding 5% VAT.

Each service belongs to one of five pillars (Build, Brand, Run, Protect, Automate), which sets its colour from the Treta spectrum.

## Add client proof

The "Clients" section stays hidden until `window.TRETA_PROOF` in `assets/js/data.js` has entries. Add only real quotes you have permission to publish: `{ quote, name, role, company, result }`.

## How visitors reach you

- WhatsApp is the main route: hero, each pricing card, the quote builder, the contact form and a sticky bar on phones all open a chat with the details filled in.
- Email is the second route (the form's "Send by email" opens the visitor's email app).
- Quote builder picks are saved in the visitor's browser and can be shared as a link (`?q=web:1,care:0`).

## Before going live

- Contact email is `dhruva@tretaworld.com` (`index.html` contact button and footer, `main.js` `EMAIL`). WhatsApp `+971 52 972 9294` comes from tretaworld.com; swap it in `index.html` (search `971529729294`) and `main.js` (`WA_NUMBER`) if TretaWeb should use its own.
- The contact form opens the visitor's email app (`mailto:`). Swap for Formspree, Netlify Forms or your own endpoint to store submissions.
- Confirm these promises match how you work: 48h fixed quotes, Pay in 3 (0% on projects over AED 3,000), 30-day bug warranty, 30-day cancellation, 15% yearly discount, AED 199/hr ad-hoc rate, Launch Kit at AED 3,999.

## Pricing sources

Market ranges come from public 2026 UAE and Dubai pricing guides (web design, Shopify, app MVP, branding, SEO, managed IT, website maintenance, VAPT, WhatsApp chatbots and AI agents). Most TretaWeb prices sit 20–40% under the low end of each range. Where no UAE range exists the card says so instead of claiming a discount.
