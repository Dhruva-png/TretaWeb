/* Builds every TretaWeb page into static HTML.
   Run from the repo root:  node build/build.mjs
   Edit content in build/*.mjs and prices in assets/js/data.js, then rebuild and commit the output. */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import {
  SITE, esc, num, aed, icon, waHref, page, pageHero, secHead, ticks, faqSection, ctaBand,
  tierCards, unitLabel, btnQuote, btnWA, btnBook, legalRows, more, setServices
} from "./site.mjs";
import { SERVICES } from "./services.mjs";
import { ARTICLES } from "./articles.mjs";
import { WORK } from "./work.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

/* ---------- data ---------- */
const ctx = { window: {} };
vm.runInNewContext(read("assets/js/data.js"), ctx);
const { TRETA_PRICING: CATS, TRETA_KIT: KIT, TRETA_EXTRAS: EXTRAS, TRETA_TERMS: TERMS, TRETA_PROOF: PROOF } = ctx.window;

setServices(SERVICES);
const V = crypto.createHash("md5").update(read("assets/css/styles.css") + read("assets/js/main.js") + read("assets/js/data.js") + read("assets/js/globe.js")).digest("hex").slice(0, 8);
const TODAY = new Date().toISOString().slice(0, 10);

const cat = (id) => CATS.find((c) => c.id === id);
const tierOf = (id, name) => cat(id).tiers.find((t) => t.name === name);
const svc = (id) => SERVICES.find((s) => s.id === id || s.slug === id);
const STEP_COLORS = ["var(--p1)", "var(--p2)", "var(--p3)", "var(--p4)", "var(--p5)", "var(--ink)"];

/* lowest one-time and monthly price for a service */
function fromPrices(s) {
  let once = Infinity, mo = Infinity;
  s.pricing.forEach((id) => cat(id).tiers.forEach((t) => {
    if (t.unit === "mo") mo = Math.min(mo, t.price); else once = Math.min(once, t.price);
    if (t.monthly) mo = Math.min(mo, t.monthly);
  }));
  return { once: isFinite(once) ? once : null, mo: isFinite(mo) ? mo : null };
}
const fromLine = (s) => {
  const f = fromPrices(s);
  return f.once != null ? `From <b>${aed(f.once)}</b> one-time` : `From <b>${aed(f.mo)}</b> per month`;
};

/* Launch Kit */
const KIT_ITEMS = KIT.items.map(([id, name, months]) => {
  const t = tierOf(id, name);
  return { id, t, months: months || 1, value: t.price * (months || 1) };
});
const KIT_VALUE = KIT_ITEMS.reduce((s, i) => s + i.value, 0);
const KIT_SAVE = KIT_VALUE - KIT.price;
const KIT_VAT = (KIT.price * 1.05).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const KIT_PART = Math.round(KIT.price / 3);
const KIT_SHORT = {
  "Logo Starter": "3 logo concepts, English and Arabic lockups, all file formats",
  "Startup Site": "Up to 6 pages on a content management system your team can edit",
  "Workspace Setup": "Company email and shared files for up to 10 users",
  "Care": "3 months of hosting, SSL, daily backups and updates"
};
/* Launch Kit terms. TretaWeb to confirm before publishing (see README). */
const KIT_TERMS = {
  revisions: "2 revision rounds on the logo and 2 on the website design",
  timeline: "About 3 weeks from when we receive your content",
  domain: "Registered or connected in your company's name. The yearly domain registration fee is not included."
};

/* ---------- shared bits ---------- */
const STEPS = [
  ["Discovery", "Free 30-minute call", "We talk through your goals, budget, timeline and what already exists.", "Your goals, plus any examples, brand assets or access you already have.", "No commitment at this stage."],
  ["Quote", "Within 48 hours", "You receive a fixed, itemised quote: scope, exclusions, timeline and payment milestones.", "Questions, then approval.", "Work starts only after you approve the quote."],
  ["Build", "Weekly demos", "We design and build in stages, with a demo every week on longer projects and one point of contact on WhatsApp or email.", "Content, access and feedback when we ask for it.", "You sign off the design before the full build."],
  ["Review", "Your sign-off", "You review everything on a private preview link, and we make changes in the agreed revision rounds.", "Combined feedback for each round.", "Final sign-off before launch."],
  ["Launch", "Full handover", "We go live, test everything and hand over every login in your company's name.", "Domain or account access where needed.", "Final payment milestone."],
  ["Support", "30-day warranty", "Bugs are fixed free for 30 days. Optional monthly plans keep things updated, secure and running.", "Tell us what you need next.", "Monthly plans cancel with 30 days' notice."]
];

const svcCard = (s) => `<a class="svc-card" href="/${s.slug}/">
  <span class="svc-ic">${icon(s.icon)}</span>
  <h3>${esc(s.name)}</h3>
  <p>${esc(s.outcome)}</p>
  <span class="svc-from">${fromLine(s)}</span>
  <span class="svc-go">Explore ${esc(s.name.split(" ")[0] === "AI" ? "AI & automation" : s.name.toLowerCase())}${icon("arr")}</span>
</a>`;

const frame = (img, url, lazy = true) => `<div class="frame"><div class="frame-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(url)}</span></div><img src="${img.src}" alt="${esc(img.alt)}" width="${img.w}" height="${img.h}"${lazy ? ' loading="lazy"' : ""} decoding="async" /></div>`;

const workCard = (w) => `<article class="work-card">
  <a class="work-img" href="/our-work/#${w.slug}" tabindex="-1" aria-hidden="true">${frame(w.images[0], w.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a>
  <div class="work-body">
    <p class="work-label">${esc(w.label)}</p>
    <h3><a href="/our-work/#${w.slug}">${esc(w.title)}.</a> <span class="mute">${esc(w.tagline)}</span></h3>
    <p>${esc(w.situation)}</p>
    <p class="work-out"><b>Result:</b> ${esc(w.outcome)}</p>
  </div>
</article>`;

const proofSection = (items) => !items.length ? "" : `<section class="section line" id="testimonials">
  <div class="wrap">
    ${secHead("Testimonials", "What clients say.")}
    <div class="proof-grid">${items.map((p) => `<figure class="proof"><blockquote>“${esc(p.quote)}”</blockquote><figcaption><b>${esc(p.name)}</b>${esc(p.role)}, ${esc(p.company)}</figcaption></figure>`).join("")}</div>
  </div>
</section>`;

const stepsGrid = () => `<ol class="flow">
${STEPS.map(([t, tag, text], i) => `<li class="flow-step reveal" style="--c:${STEP_COLORS[i]};--d:${i}"><span class="flow-node" aria-hidden="true"></span><p class="flow-meta"><span class="flow-n">0${i + 1}</span>${tag}</p><h3>${t}</h3><p>${text}</p></li>`).join("\n")}
</ol>`;

const kitCard = (heading = true) => `<div class="kit-card cross">
  ${heading ? '<p class="label-sm light">The Launch Kit</p>' : ""}
  <p class="kit-price"><span>AED</span>${num(KIT.price)}</p>
  <p class="kit-vat">Excluding 5% VAT (AED ${KIT_VAT} including VAT)</p>
  <p class="kit-save">${icon("check")}<span>Worth <s>${aed(KIT_VALUE)}</s> bought separately. You save <b>${aed(KIT_SAVE)}</b>.</span></p>
  <p class="kit-save">${icon("check")}<span>Or pay in 3 parts of ${aed(KIT_PART)} at 0% interest.</span></p>
  <a class="btn btn-light btn-block" href="/contact/?service=launch-kit">Get the Launch Kit${icon("arr")}</a>
  <a class="btn btn-out-l btn-block" href="${waHref("Hello TretaWeb, I'd like to know more about the Launch Kit.")}" target="_blank" rel="noopener">${icon("wa")}WhatsApp Us</a>
  <p class="fine light">After 3 months, Care continues at ${aed(KIT.after.price)} a month, or you can cancel.</p>
</div>`;

const orgSchema = {
  "@context": "https://schema.org", "@type": "Organization", name: "TretaWeb", alternateName: "TretaWeb by Treta World", url: SITE.url,
  logo: `${SITE.url}/assets/img/favicon.svg`, email: SITE.email,
  description: "TretaWeb is the technology division of Treta World, providing website and app development, branding, managed IT, cybersecurity, cloud and AI automation from Dubai to businesses in the UAE and worldwide.",
  parentOrganization: { "@type": "Organization", name: "Treta World", url: "https://tretaworld.com/" },
  areaServed: [{ "@type": "Country", name: "United Arab Emirates" }, "Worldwide"],
  ...(SITE.legal.company ? { legalName: SITE.legal.company } : {}),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, telephone: "+971529729294", availableLanguage: ["English", "Arabic"] }
};
const provider = { "@type": "Organization", name: "TretaWeb", url: SITE.url };

/* ---------- pages ---------- */
const pages = [];
const add = (p) => pages.push({ v: V, ...p });

/* ===== HOME ===== */
{
  const priceRows = SERVICES.map((s) => {
    const f = fromPrices(s);
    const mo = f.mo != null ? `From ${aed(f.mo)}` : (s.id === "apps" ? "Support quoted separately" : "No monthly fee");
    const once = f.once != null ? `From ${aed(f.once)}` : "Monthly plans only";
    return `<tr><th scope="row"><a href="/${s.slug}/">${icon(s.icon)}${esc(s.name)}</a></th><td>${once}</td><td>${mo}</td></tr>`;
  }).join("\n");
  const homeFaqs = [
    ["How much do your services cost?", `Prices are published on our <a class="ink" href="/pricing/">pricing page</a>. Websites start at AED 999, Managed IT at AED 399 a month and automation at AED 2,999. ${TERMS.vat} Your written quote confirms the final price.`],
    ["How long does a project take?", "A one-page website takes about 5 working days, a company website about 2 weeks and an online store about 3 weeks, once we have your content. Every quote includes a timeline."],
    ["Do you work with businesses outside the UAE?", `Yes. We build websites and online stores remotely, with calls arranged around your time zone. See <a class="ink" href="/worldwide/">how it works from overseas</a>.`],
    ["Who owns the website and accounts?", "You do. Code, design files, domains and admin accounts are set up in your company's name. If you ever move on, you take everything with you."],
    ["What happens after launch?", "Bugs are fixed free for 30 days. After that, monthly plans cover hosting, updates and support, or we bill small changes at AED 199 an hour in 30-minute blocks."]
  ];

  add({
    path: "/", file: "index.html",
    title: "TretaWeb by Treta World | Websites and IT Services, Dubai",
    ogTitle: "TretaWeb by Treta World | Websites and online stores at a fixed price",
    description: "Websites, online stores, apps and IT services from Dubai, for businesses in the UAE and worldwide. Published prices, fixed written quotes and one accountable team.",
    schema: [orgSchema],
    scripts: ["globe.js"],
    bodyClass: "home",
    body: `
<section class="hero" id="top">
  <canvas id="globe" aria-hidden="true"></canvas>
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="wrap hero-inner">
    <p class="eyebrow light">Built in Dubai, for the UAE and worldwide</p>
    <h1>Websites and online stores. <span class="mute">Fixed price, live in weeks.</span></h1>
    <p class="hero-sub">You see the price before you call, one team runs the whole project, and everything is set up in your company's name. We look after apps, IT and automation too.</p>
    <div class="ctas">
      ${btnQuote("btn-light")}
      ${btnBook("btn-out-l") || '<a class="btn btn-out-l" href="/pricing/">See prices</a>'}
    </div>
    <ul class="hero-trust">
      <li>${icon("check")}Free 30-minute call</li>
      <li>${icon("check")}Written quote within 48 hours</li>
      <li>${icon("check")}Published prices</li>
    </ul>
    <p class="hero-alt">Prefer to chat? <a href="${waHref()}" target="_blank" rel="noopener">${icon("wa")}WhatsApp us</a></p>
  </div>
</section>

<nav class="paths" aria-label="Popular starting points">
  <div class="wrap paths-grid">
    ${[
      ["/launch-kit/", "kit", "Package", "Logo, website and email for " + aed(KIT.price)],
      ["/pricing/#quote-builder", "chart", "Quote builder", "Price your project, item by item, before you call"],
      ["/insights/business-website-cost-uae/", "doc", "Guide", "How much does a business website cost in the UAE?"],
      ["/worldwide/", "web", "Outside the UAE", "Launch an online store in the UAE from overseas"]
    ].map(([href, ic, k, t]) => `<a class="path" href="${href}"><span class="path-ic">${icon(ic)}</span><span class="path-t"><small>${k}</small>${esc(t)}</span>${icon("arr")}</a>`).join("\n    ")}
  </div>
</nav>

<section class="section" id="why">
  <div class="wrap">
    ${secHead("Why TretaWeb", 'Stop juggling freelancers. <span class="mute">One team does it all.</span>', "Most growing companies use one supplier for the website, another for IT and nobody for security. We handle all of it, with one accountable team and prices you can see before you call.")}
    <div class="diffs">
      <article class="diff reveal"><span class="diff-n">01</span><h3>Clear scope</h3><p>Every project starts with an itemised, written quote: what's included, what isn't and when it's delivered. Nothing starts until you approve it.</p></article>
      <article class="diff reveal" style="--d:1"><span class="diff-n">02</span><h3>Transparent pricing</h3><p>Our prices are published in dirhams, with one-time and monthly costs shown separately. Your fixed quote follows within 48 hours of a free call.</p></article>
      <article class="diff reveal" style="--d:2"><span class="diff-n">03</span><h3>Accountable delivery</h3><p>One team and one point of contact from first call to launch, with regular demos and every login handed over in your company's name.</p></article>
      <article class="diff reveal" style="--d:3"><span class="diff-n">04</span><h3>Ongoing support</h3><p>Bugs are fixed free for 30 days after launch. Monthly care, IT and cloud plans keep things running, with 30 days' notice to cancel.</p></article>
    </div>
    <p class="backed">TretaWeb is part of Treta World. Our sister team, <a href="https://tretaworld.com/" rel="noopener">Treta Partners</a>, runs GCC market entry, brand launches and e-commerce growth.</p>
  </div>
</section>

<section class="section alt svc-home" id="services">
  <div class="wrap">
    ${secHead("Services", 'Seven services. <span class="mute">One accountable team.</span>', "Start with what you need now and add the rest as you grow.", more("/services/", "All services"))}
    <div class="svc-grid">
      ${SERVICES.map(svcCard).join("\n      ")}
      <a class="svc-card svc-help" href="/contact/">
        <span class="svc-ic">${icon("mail")}</span>
        <h3>Not sure what you need?</h3>
        <p>Tell us the problem. We'll recommend the right mix, and tell you if you don't need us.</p>
        <span class="svc-go">Get a Quote${icon("arr")}</span>
      </a>
    </div>
  </div>
</section>

<section class="section" id="launch-kit">
  <div class="wrap kit">
    <div class="kit-copy">
      <p class="eyebrow">Launch Kit · for startups and small businesses</p>
      <h2>Logo, website and email. <span class="accent nowrap">AED ${num(KIT.price)}.</span></h2>
      <p class="body">Everything a new business needs to look established online, from one team, at one price.</p>
      <ul class="kit-list">
        ${KIT_ITEMS.map((i) => `<li><span class="k-name"><b>${esc(i.t.name)}${i.months > 1 ? ` · ${i.months} months` : ""}</b><small>${esc(KIT_SHORT[i.t.name])}</small></span><span class="k-price">${aed(i.value)}</span></li>`).join("\n        ")}
      </ul>
      <p class="kit-not"><b>Not included:</b> domain registration fees, Microsoft 365 or Google Workspace licences, copywriting and photography, and an Arabic version (available for AED 699).</p>
      ${more("/launch-kit/", "Full Launch Kit details")}
    </div>
    ${kitCard()}
  </div>
</section>

<section class="section alt" id="pricing">
  <div class="wrap">
    ${secHead("Pricing", 'Published prices. <span class="mute">No sales call needed to see them.</span>', "One-time project fees and monthly fees are listed separately, so you know what you'll pay now and what you'll pay each month.")}
    <div class="price-sum">
      <div class="table-wrap">
        <table class="ptable">
          <caption class="sr">Starting prices by service, in AED excluding VAT</caption>
          <thead><tr><th scope="col">Service</th><th scope="col">One-time fee</th><th scope="col">Monthly fee</th></tr></thead>
          <tbody>
${priceRows}
          </tbody>
        </table>
      </div>
      <aside class="price-notes">
        <div><h3>One-time fees</h3><p>Design, build, setup and launch. Fixed in your written quote, with a 30-day bug warranty.</p></div>
        <div><h3>Monthly fees</h3><p>Hosting, care, managed IT and cloud operations. Billed monthly, with 30 days' notice to cancel.</p></div>
        <div><h3>Paid to providers</h3><p>Domains, licences and cloud bills go to the provider, in your company's name.</p></div>
        <p class="fine">${TERMS.vat} ${TERMS.instalments}</p>
        <div class="ctas">${btnQuote("btn-dark", "/pricing/", "See full pricing")}<a class="btn btn-out" href="/pricing/#quote-builder">Build an estimate</a></div>
      </aside>
    </div>
  </div>
</section>

<section class="section" id="work">
  <div class="wrap">
    ${secHead("Our work", 'Real work only. <span class="mute">No mock-ups passed off as clients.</span>', "We publish client projects only with written permission.", more("/our-work/", "See our work"))}
    <div class="work-grid">${WORK.slice(0, 3).map(workCard).join("")}</div>
  </div>
</section>

<section class="section line" id="how">
  <div class="wrap">
    ${secHead("How we work", 'From first call to launch, <span class="mute">in six clear steps.</span>', "You always know what's next, what it costs and what we need from you.", more("/how-we-work/", "How we work"))}
    ${stepsGrid()}
  </div>
</section>

${proofSection(PROOF)}

${faqSection(homeFaqs, { title: "Questions, answered." })}

${ctaBand({ title: 'Start with a <span class="mute">conversation.</span>' })}
`
  });
}

/* ===== WORLDWIDE ===== */
{
  /* The dirham is pegged at AED 3.6725 to the US dollar. Rounded to the nearest 5. */
  const usd = (n) => `USD ${num(Math.round(n / 3.6725 / 5) * 5)}`;
  const web = cat("web").tiers, store = web.find((t) => t.name === "Online Store"), site = web.find((t) => t.name === "Startup Site");
  const care = cat("care").tiers.find((t) => t.name === "Care");
  const quoteStore = `/contact/?service=website-development-uae&amp;package=${encodeURIComponent(store.name)}`;
  const faqs = [
    ["Do I need a UAE company before we start?", "Not to plan or build the website. To sell in the UAE you'll usually need a licence or a local partner, and payment providers normally ask for one before they approve an account. TretaWeb doesn't handle licensing, but our sister team, Treta Partners, works on GCC market entry and can talk it through with you."],
    ["We don't sell in the UAE. Can you still build our website?", "Yes. We build websites and stores for businesses in any country. Tell us your market and we'll quote for the payment methods and languages it needs."],
    ["What time zone do you work in?", "Dubai, which is UTC+4 all year. In January, 2pm here is 10am in London and 11am in Paris, and 10am here is 5pm in Sydney. We'll suggest call times that fall in both working days where we can."],
    ["Can you build the site in Arabic?", `Yes. We can add a full Arabic version with a right-to-left layout. On the ${esc(site.name)} it costs AED 699. For an online store we quote it, because it depends on how many products need translating.`],
    ["How do we pay from abroad?", "Your written quote states the currency, the payment method and the payment dates, and nothing is billed until you approve it. Projects over AED 3,000 can be paid in three equal parts, at kick-off, at the midpoint and at launch."],
    ["Who owns the store?", "You do. The domain, store account, website files and admin logins are set up in your company's name and handed over at launch."]
  ];
  const rows = [
    [store.name, "Shopify or WooCommerce, up to 100 products loaded", store.price, "one-time", "About 3 weeks"],
    [site.name, "Up to 6 pages your team can edit", site.price, "one-time", "About 2 weeks"],
    [`${care.name} plan`, "Hosting, backups, updates and email support", care.price, "a month", "Optional"]
  ];
  add({
    path: "/worldwide/", file: "worldwide/index.html",
    title: "Online Stores for Brands Launching in the UAE | TretaWeb",
    description: "Launching in the UAE from overseas? TretaWeb in Dubai builds online stores and websites with local payments and Arabic, at published prices with a fixed quote.",
    crumbs: [["Outside the UAE", "/worldwide/"]],
    schema: [{
      "@context": "https://schema.org", "@type": "Service", name: "Websites and online stores for businesses outside the UAE", serviceType: "E-commerce website development",
      description: "Online stores and websites built in Dubai for overseas businesses, including brands launching in the UAE.",
      url: `${SITE.url}/worldwide/`, provider, areaServed: "Worldwide",
      offers: { "@type": "AggregateOffer", priceCurrency: "AED", lowPrice: site.price, highPrice: store.price, offerCount: 2 }
    }],
    body: `
${pageHero({
      crumbs: [["Outside the UAE", "/worldwide/"]], eyebrow: "For businesses outside the UAE",
      h1: "Launching in the UAE? Open with a store that's ready to sell.",
      lead: "We build online stores and websites from Dubai for businesses in other countries. Local payment options, Arabic when you need it, and a price you can see before you call.",
      ctas: btnQuote("btn-dark", quoteStore) + (btnBook("btn-out") || btnWA("btn-out", "Hello TretaWeb, we're based outside the UAE and would like a quote.")),
      aside: `<aside class="glance" aria-label="At a glance">
      <p class="glance-h">${icon("web")}At a glance</p>
      <dl>
        <div><dt>Online store</dt><dd>${aed(store.price)} <small>about ${usd(store.price)}</small></dd></div>
        <div><dt>Website, up to 6 pages</dt><dd>${aed(site.price)} <small>about ${usd(site.price)}</small></dd></div>
        <div><dt>Your quote</dt><dd>Fixed, within 48 hours of a call</dd></div>
        <div><dt>Time in Dubai</dt><dd><time class="dxb">--:--</time> <small>UTC+4 all year</small></dd></div>
      </dl>
      <a class="more light" href="#prices">See what's included${icon("arr")}</a>
    </aside>`
    })}

<section class="section" id="uae-ready">
  <div class="wrap">
    ${secHead("Ready for the UAE", 'What we set up <span class="mute">for selling here.</span>', "A store that works at home often needs changes before it works in the UAE. These are part of the Online Store package unless we say otherwise.")}
    <div class="benefit-grid">
      <article class="bcard"><span class="b-n">01</span><h3>Local payments</h3><p>Cards and Apple Pay, plus instalments through Tabby or Tamara. Each provider approves merchants itself, so we tell you early what it will ask you for.</p></article>
      <article class="bcard"><span class="b-n">02</span><h3>Shipping and VAT</h3><p>Prices in dirhams, UAE shipping rules and 5% VAT set up at checkout, with order and cart emails that match.</p></article>
      <article class="bcard"><span class="b-n">03</span><h3>Arabic</h3><p>A full right-to-left version of your store, not just translated buttons. This is optional, and we quote it separately.</p></article>
      <article class="bcard"><span class="b-n">04</span><h3>WhatsApp</h3><p>We can add a WhatsApp button, so customers can ask a question before they buy.</p></article>
    </div>
    <p class="backed">Need more than a store? Our sister team, <a href="https://tretaworld.com/" rel="noopener">Treta Partners</a>, runs GCC market entry, brand launches and e-commerce growth.</p>
  </div>
</section>

<section class="section alt" id="prices">
  <div class="wrap">
    ${secHead("Prices", 'Published prices, <span class="mute">easy to convert.</span>', "We price in UAE dirhams. The dirham is fixed to the US dollar, so the dollar figure barely moves.")}
    <div class="table-wrap">
      <table class="ptable wtable">
        <caption class="sr">Main packages in AED with approximate US dollar prices, excluding VAT</caption>
        <thead><tr><th scope="col">Package</th><th scope="col">Price</th><th scope="col">About</th><th scope="col">Live in</th></tr></thead>
        <tbody>
${rows.map(([n, d, p, per, when]) => `<tr><th scope="row">${esc(n)}<small>${esc(d)}</small></th><td>${aed(p)} <small>${per}</small></td><td>${usd(p)}</td><td>${when}</td></tr>`).join("\n")}
        </tbody>
      </table>
    </div>
    <p class="fine">Dollar prices are approximate, at the official rate of AED 3.6725. Prices exclude 5% VAT, and your quote will say whether it applies to you. Timelines start once we have your content. Domains, Shopify, paid apps and payment fees are billed to you by the provider.</p>
    <div class="ctas">${more("/pricing/", "All packages and prices")}${more("/pricing/#quote-builder", "Build an estimate")}</div>
  </div>
</section>

<section class="section" id="remote">
  <div class="wrap">
    ${secHead("Working from a distance", 'Four steps, <span class="mute">no flights.</span>')}
    <ol class="proc four">
      ${[
        ["Free call", "Day 1", "Thirty minutes on what you sell, where you're launching and what already exists.", "A time that suits you"],
        ["Fixed quote", "Within 48 hours", "Scope, exclusions, price, currency, payment dates and timeline, in writing.", "Your approval"],
        ["Build and review", "2 to 3 weeks", "You follow progress on a private preview link and send comments when it suits your day.", "Content, product data and feedback"],
        ["Launch and handover", "Launch day", "We go live, hand over every login in your company's name and fix bugs free for 30 days.", "Domain access"]
      ].map(([t, when, d, you], i) => `<li class="proc-step" style="--c:${STEP_COLORS[i]}"><span class="proc-n">0${i + 1}</span><div class="proc-body"><p class="proc-when">${when}</p><h3>${t}</h3><p>${d}</p><p class="proc-you"><b>From you:</b> ${you}</p></div></li>`).join("\n      ")}
    </ol>
  </div>
</section>

${faqSection(faqs, { title: "Questions from overseas." })}

${ctaBand({ title: 'Tell us where <span class="mute">you\'re launching.</span>', text: "Send us your website and your target market. A person replies within one business day, and the first call is free." })}
`
  });
}

/* ===== SERVICES OVERVIEW ===== */
add({
  path: "/services/", file: "services/index.html",
  title: "IT and Digital Services in the UAE | TretaWeb",
  description: "Website and app development, branding, managed IT, cybersecurity, cloud and AI automation for UAE businesses, from one accountable team with published AED prices.",
  crumbs: [["Services", "/services/"]],
  body: `
${pageHero({
    crumbs: [["Services", "/services/"]], eyebrow: "Services",
    h1: "IT and digital services for UAE businesses",
    lead: "Seven services, one accountable team. Start with the one you need now and add the rest as you grow, with prices published for every package.",
    ctas: btnQuote("btn-dark") + btnWA("btn-out")
  })}
<section class="section">
  <div class="wrap">
    <div class="svc-rows">
${SERVICES.map((s, i) => `      <a class="svc-row" href="/${s.slug}/">
        <span class="svc-ic">${icon(s.icon)}</span>
        <span class="sr-main"><span class="sr-num">0${i + 1}</span><h2>${esc(s.name)}</h2><span class="sr-out">${esc(s.outcome)}</span></span>
        <span class="sr-incl">${s.deliver.map((d) => esc(d[0])).join(" · ")}</span>
        <span class="sr-from">${fromLine(s)}</span>
        <span class="sr-go">${icon("arr")}</span>
      </a>`).join("\n")}
    </div>
  </div>
</section>
<section class="section alt">
  <div class="wrap kit-band">
    <div>
      <p class="eyebrow">Launching a new business?</p>
      <h2>The Launch Kit bundles a logo, website and email <span class="accent nowrap">for AED ${num(KIT.price)}.</span></h2>
    </div>
    <div class="ctas">${more("/launch-kit/", "See what's included")}</div>
  </div>
</section>
${ctaBand({ title: 'Not sure which service <span class="mute">you need?</span>', text: "Tell us the problem you're trying to solve. We'll recommend the right mix, with a written quote within 48 hours of a free call." })}
`
});

/* ===== SERVICE PAGES ===== */
SERVICES.forEach((s) => {
  const f = fromPrices(s);
  const cats = s.pricing.map(cat);
  const work = WORK.filter((w) => w.services.includes(s.slug));
  const art = s.article && ARTICLES.find((a) => a.slug === s.article);
  const onceTiers = cats.flatMap((c) => c.tiers);
  const prices = onceTiers.map((t) => t.price);
  const aside = `<aside class="glance" aria-label="${esc(s.name)} at a glance">
      <p class="glance-h">${icon(s.icon)}At a glance</p>
      <dl>
        ${f.once != null ? `<div><dt>Starting price</dt><dd>${aed(f.once)} <small>one-time</small></dd></div>` : ""}
        ${f.mo != null ? `<div><dt>${f.once != null ? "Monthly plans" : "Monthly plans from"}</dt><dd>${f.once != null ? "From " : ""}${aed(f.mo)} <small>per month</small></dd></div>` : ""}
        <div><dt>Typical timeline</dt><dd>${esc(s.timeline)}</dd></div>
        <div><dt>Your quote</dt><dd>Written and itemised, within 48 hours of a call</dd></div>
      </dl>
      <a class="more light" href="#packages">See packages and prices${icon("arr")}</a>
    </aside>`;

  add({
    path: `/${s.slug}/`, file: `${s.slug}/index.html`,
    title: s.title, description: s.description,
    crumbs: [["Services", "/services/"], [s.name, `/${s.slug}/`]],
    schema: [{
      "@context": "https://schema.org", "@type": "Service", name: s.name, serviceType: s.name,
      description: s.outcome, url: `${SITE.url}/${s.slug}/`, provider,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      offers: { "@type": "AggregateOffer", priceCurrency: "AED", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length }
    }],
    body: `
${pageHero({
      crumbs: [["Services", "/services/"], [s.name, `/${s.slug}/`]],
      eyebrow: esc(s.name), h1: esc(s.h1), lead: esc(s.lead),
      ctas: btnQuote("btn-dark", `/contact/?service=${s.slug}`) + btnWA("btn-out", `Hello TretaWeb, I'd like a quote for ${s.name}.`),
      aside
    })}

<section class="section" id="problem">
  <div class="wrap split-sec">
    <div class="sec-a">
      <p class="eyebrow">The problem</p>
      <h2>When businesses <span class="mute">come to us.</span></h2>
    </div>
    <ol class="problems">
      ${s.problem.map((p, i) => `<li class="reveal" style="--d:${i}"><span>0${i + 1}</span><p>${esc(p)}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section class="section alt" id="deliver">
  <div class="wrap">
    ${secHead("What we deliver", `What's included <span class="mute">in ${esc(s.name.toLowerCase().replace("ai ", "AI "))}.</span>`, "Specific deliverables, not vague promises. Exact scope is confirmed in your written quote.")}
    <div class="deliver">
      ${s.deliver.map(([t, items]) => `<div class="dl-box"><h3>${esc(t)}</h3>${ticks(items.map(esc))}</div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section" id="benefits">
  <div class="wrap">
    ${secHead("Business benefits", `Why it's worth <span class="mute">paying for.</span>`)}
    <div class="benefit-grid">
      ${s.benefits.map(([t, d], i) => `<article class="bcard reveal" style="--d:${i}"><span class="b-n">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section alt" id="packages">
  <div class="wrap">
    ${secHead("Packages and pricing", `Clear prices, <span class="mute">in dirhams.</span>`, esc(cats[0].note))}
    ${cats.map((c, i) => `${cats.length > 1 ? `<h3 class="tiers-h">${esc(c.name)}${i > 0 ? `<small>${esc(c.note)}</small>` : ""}</h3>` : ""}${tierCards(c, { serviceSlug: s.slug })}`).join("\n")}
    <div class="incl-grid">
      <div class="incl-box"><h3>Not included</h3>${ticks(s.excludes.map(esc), "crosses")}</div>
      <div class="incl-box"><h3>Optional extras</h3><ul class="extras">${s.extras.map(([n, p]) => `<li><span>${esc(n)}</span><b>${esc(p)}</b></li>`).join("")}</ul></div>
    </div>
    <p class="fine">${TERMS.vat} ${TERMS.instalments} ${TERMS.quote}</p>
    <div class="ctas">${more("/pricing/", "Compare all prices")}${more("/pricing/#quote-builder", "Build an estimate")}</div>
  </div>
</section>

<section class="section" id="process">
  <div class="wrap">
    ${secHead("Delivery process", `How a ${esc(s.name.toLowerCase().replace("ai ", "AI "))} project <span class="mute">runs.</span>`, esc(s.timelineNote))}
    <ol class="proc">
      ${s.process.map(([t, d, you, when], i) => `<li class="proc-step" style="--c:${STEP_COLORS[i]}"><span class="proc-n">0${i + 1}</span><div class="proc-body"><p class="proc-when">${esc(when)}</p><h3>${esc(t)}</h3><p>${esc(d)}</p><p class="proc-you"><b>From you:</b> ${esc(you)}</p></div></li>`).join("\n      ")}
    </ol>
  </div>
</section>

${work.length ? `<section class="section line" id="proof">
  <div class="wrap">
    ${secHead("Proof", "Work we can show you.", "", more("/our-work/", "See all work"))}
    <div class="work-grid">${work.map(workCard).join("")}</div>
  </div>
</section>` : ""}

${faqSection(s.faqs, { title: `${esc(s.name)} questions.` })}

<section class="section related">
  <div class="wrap">
    ${secHead("Related", "Often paired with this service.")}
    <div class="svc-grid three">
      ${s.related.map((id) => svcCard(svc(id))).join("\n      ")}
    </div>
    ${art ? `<p class="read-more">${icon("doc")}<span>Read our guide: <a class="ink" href="/insights/${art.slug}/">${esc(art.h1)}</a></span></p>` : ""}
  </div>
</section>

${ctaBand({ title: `Get a quote for <span class="mute">${esc(s.name.toLowerCase().replace("ai ", "AI "))}.</span>` })}
`
  });
});

/* ===== LAUNCH KIT ===== */
{
  const kitFaqs = [
    ["Is VAT included?", `No. The Launch Kit is ${aed(KIT.price)} excluding 5% VAT, which comes to AED ${KIT_VAT} including VAT.`],
    ["What happens after the 3 months of Care?", `Care continues at ${aed(KIT.after.price)} a month, or you can cancel and host the site elsewhere. We hand over everything you need.`],
    ["Can I add an Arabic version?", "Yes. A full Arabic version of the website is AED 699."],
    ["Can I swap parts of the kit?", `The kit is priced as a bundle. If you need something different, use the <a class="ink" href="/pricing/#quote-builder">quote builder</a> or ask us for a custom quote.`],
    ["Do I need a domain already?", "No. We can register one in your company's name. The yearly registration fee is paid by you."],
    ["How do I pay?", `In full, or in three equal parts of ${aed(KIT_PART)} plus VAT: at kick-off, at the midpoint and at launch. There's no interest.`]
  ];
  add({
    path: "/launch-kit/", file: "launch-kit/index.html",
    title: "Startup Website Package UAE | Launch Kit AED 3,999 | TretaWeb",
    description: `Logo, 6-page website, business email and 3 months of hosting for AED ${num(KIT.price)} excluding VAT. A startup website package for new UAE businesses.`,
    crumbs: [["Launch Kit", "/launch-kit/"]],
    schema: [{
      "@context": "https://schema.org", "@type": "Service", name: "Launch Kit", serviceType: "Startup website package",
      description: "A logo, a website of up to 6 pages, business email setup and 3 months of website care for new businesses.",
      url: `${SITE.url}/launch-kit/`, provider, areaServed: { "@type": "Country", name: "United Arab Emirates" },
      offers: { "@type": "Offer", priceCurrency: "AED", price: KIT.price, url: `${SITE.url}/launch-kit/` }
    }],
    body: `
${pageHero({
      crumbs: [["Launch Kit", "/launch-kit/"]], eyebrow: "Startup website package",
      h1: `The Launch Kit: logo, website and business email for ${aed(KIT.price)}`,
      lead: "Everything a new business in the UAE needs to look established online on day one, from one team, at one price, with one handover.",
      ctas: btnQuote("btn-dark", "/contact/?service=launch-kit", "Get the Launch Kit") + btnWA("btn-out", "Hello TretaWeb, I'd like to know more about the Launch Kit."),
      aside: kitCard(false), cls: "kit-hero"
    })}

<section class="section" id="who">
  <div class="wrap">
    ${secHead("Who it's for", 'Built for businesses <span class="mute">going online for the first time.</span>')}
    <div class="benefit-grid three">
      <article class="bcard"><span class="b-n">01</span><h3>New companies</h3><p>You've got a trade licence and need a professional presence before the first sales conversations.</p></article>
      <article class="bcard"><span class="b-n">02</span><h3>Small businesses</h3><p>You're running on a social media page or a DIY site and want something that matches the quality of your work.</p></article>
      <article class="bcard"><span class="b-n">03</span><h3>Busy founders</h3><p>You'd rather have one team handle the logo, website and email than manage three suppliers.</p></article>
    </div>
    <p class="note-line"><b>Not the right fit if</b> you need an online store, an app or more than 6 pages. See <a class="ink" href="/website-development-uae/">Website Development</a> or <a class="ink" href="/contact/">ask for a quote</a>.</p>
  </div>
</section>

<section class="section alt" id="included">
  <div class="wrap">
    ${secHead("What's included", `Four packages, <span class="mute">worth ${aed(KIT_VALUE)} separately.</span>`)}
    <div class="deliver">
      ${KIT_ITEMS.map((i) => `<div class="dl-box"><p class="dl-val">${aed(i.value)} value</p><h3>${esc(i.t.name)}${i.months > 1 ? ` · ${i.months} months` : ""}</h3>${ticks(i.t.features.filter((x) => !/^Live in|^About|weeks?$/.test(x)).map(esc))}</div>`).join("\n      ")}
    </div>
    <dl class="terms">
      <div><dt>Pages</dt><dd>Up to 6 pages, for example Home, About, Services, a service detail page, Contact and a privacy notice.</dd></div>
      <div><dt>Design</dt><dd>A mobile-first design in your new brand, built on a content management system your team can edit.</dd></div>
      <div><dt>Forms and integrations</dt><dd>Contact and lead forms, a WhatsApp button and Google Maps.</dd></div>
      <div><dt>Revision rounds</dt><dd>${esc(KIT_TERMS.revisions)}.</dd></div>
      <div><dt>Hosting</dt><dd>3 months of Care hosting included: SSL, daily backups, updates and uptime monitoring. Then ${aed(KIT.after.price)} a month, or move it elsewhere.</dd></div>
      <div><dt>Domain</dt><dd>${esc(KIT_TERMS.domain)}</dd></div>
      <div><dt>Business email</dt><dd>Microsoft 365 or Google Workspace for up to 10 users. Licences are billed by Microsoft or Google, per user per month.</dd></div>
    </dl>
  </div>
</section>

<section class="section" id="exclusions">
  <div class="wrap incl-grid">
    <div class="incl-box"><h3>Not included</h3>${ticks(["Domain registration fees", "Microsoft 365 or Google Workspace licences", "Copywriting and photography", "Paid themes, plugins or stock images", "Online store features (see Online Store)", "Printing"], "crosses")}</div>
    <div class="incl-box"><h3>Optional paid extras</h3><ul class="extras">
      <li><span>Arabic version of the website</span><b>AED 699</b></li>
      <li><span>Extra pages beyond 6</span><b>Quoted</b></li>
      <li><span>Copywriting for your pages</span><b>Quoted</b></li>
      <li><span>Upgrade to an online store</span><b>Quoted</b></li>
      <li><span>Changes outside Care</span><b>AED 199 an hour</b></li>
    </ul></div>
  </div>
</section>

<section class="section alt" id="timeline">
  <div class="wrap split-sec">
    <div class="sec-a">
      <p class="eyebrow">Timeline</p>
      <h2>Live in about <span class="mute">three weeks.</span></h2>
      <p class="body">${esc(KIT_TERMS.timeline)}. The quicker we get your content and feedback, the sooner you launch.</p>
    </div>
    <div>
      <ol class="tl">
        <li><b>Week 0</b><span>Free call, then a written quote within 48 hours. You approve and pay the first instalment.</span></li>
        <li><b>Week 1</b><span>Logo concepts and refinement. Business email goes live. You send page content and images.</span></li>
        <li><b>Week 2</b><span>Website design in your new brand, then the build on a private preview link.</span></li>
        <li><b>Week 3</b><span>Your review and changes, then launch on your domain and full handover.</span></li>
      </ol>
      <h3 class="sub-h">What you supply</h3>
      ${ticks(["Your company name and any brand preferences", "Text for each page, or ask us to quote for copywriting", "Photos, or approval of stock images", "Access to your domain, or approval to register one", "Feedback at each review, from one decision-maker"])}
    </div>
  </div>
</section>

<section class="section" id="handover">
  <div class="wrap incl-grid">
    <div class="incl-box"><h3>Ownership and handover</h3>${ticks(["Domain registered in your company's name", "Hosting account and website files", "Website administrator access", "Logo source files in every format", "Email admin access for Microsoft 365 or Google Workspace", "All credentials handed over securely at launch"])}</div>
    <div class="incl-box"><h3>Support after launch</h3>${ticks(["Bugs fixed free for 30 days after launch", "3 months of Care: hosting, SSL, daily backups, updates and uptime monitoring", "Email support during Care", `After 3 months: Care at ${aed(KIT.after.price)} a month, or cancel`])}</div>
  </div>
</section>

${faqSection(kitFaqs, { title: "Launch Kit questions." })}

${ctaBand({ title: `Launch with one team, <span class="mute">at one price.</span>`, text: `Get the Launch Kit for ${aed(KIT.price)} excluding VAT, or pay in 3 parts. A person replies within one business day.` })}
`
  });
}

/* ===== PRICING ===== */
{
  const pricingFaqs = [
    ["Are these prices final?", "They're starting prices for the scope listed. After a free call we send a fixed, itemised quote within 48 hours, and that's the price you pay unless you change the scope."],
    ["Do prices include VAT?", "No. All prices are in UAE dirhams and exclude 5% VAT, which is added to the invoice."],
    ["Can I pay from outside the UAE?", `Yes. The dirham is fixed to the US dollar, so prices convert predictably. Your written quote states the currency and payment method before work starts. See <a class="ink" href="/worldwide/">working with us from overseas</a>.`],
    ["What's the difference between one-time and monthly fees?", "One-time fees cover a project: design, build, setup and launch. Monthly fees cover ongoing services such as hosting, care, managed IT and cloud operations."],
    ["Can I pay in instalments?", "Yes. Projects over AED 3,000 can be split into three equal payments: at kick-off, at the midpoint and at launch. No interest, no third-party financing."],
    ["How long is a quote valid?", "Written quotes are valid for 30 days. After that, we'll confirm the price again before starting."],
    ["What could change the final price?", "A change in scope, extra features or pages, content you'd like us to produce, or a change in third-party costs such as licences. We agree any change in writing before work starts."],
    ["Are there long contracts on monthly plans?", "No. Monthly plans cancel with 30 days' notice. There are no 12-month contracts."]
  ];
  add({
    path: "/pricing/", file: "pricing/index.html",
    title: "Website Development Cost in the UAE | Pricing in AED | TretaWeb",
    description: "Published prices in AED for websites, apps, branding, managed IT, cybersecurity, cloud and AI automation in the UAE. One-time and monthly fees shown separately.",
    crumbs: [["Pricing", "/pricing/"]],
    scripts: ["data.js"],
    bodyClass: "pricing",
    body: `
${pageHero({
      crumbs: [["Pricing", "/pricing/"]], eyebrow: "Pricing",
      h1: "Pricing for websites, apps and IT in the UAE",
      lead: "Published prices in UAE dirhams. One-time project fees and monthly fees are shown separately, so you can see what you'll pay now and what you'll pay each month.",
      ctas: `<a class="btn btn-dark" href="#quote-builder">Build an estimate${icon("arr")}</a>` + btnWA("btn-out"),
      aside: `<aside class="glance" aria-label="Pricing terms">
      <p class="glance-h">${icon("doc")}The basics</p>
      <dl>
        <div><dt>Currency</dt><dd>UAE dirhams, excluding 5% VAT</dd></div>
        <div><dt>Instalments</dt><dd>3 parts at 0% on projects over AED 3,000</dd></div>
        <div><dt>Quote validity</dt><dd>Written quotes are valid for 30 days</dd></div>
        <div><dt>Monthly plans</dt><dd>30 days' notice to cancel</dd></div>
      </dl>
    </aside>`
    })}

<section class="section" id="how-pricing-works">
  <div class="wrap">
    ${secHead("How pricing works", 'Three kinds of cost, <span class="mute">always shown apart.</span>')}
    <div class="benefit-grid three">
      <article class="bcard"><span class="b-n">01</span><h3>One-time project fees</h3><p>Design, build, setup, testing and launch. Fixed in your written quote and covered by a 30-day bug warranty.</p></article>
      <article class="bcard"><span class="b-n">02</span><h3>Monthly fees</h3><p>Hosting, website care, managed IT, cloud operations and assistant hosting. Billed monthly, with 30 days' notice to cancel.</p></article>
      <article class="bcard"><span class="b-n">03</span><h3>Third-party costs</h3><p>Domains, software licences, cloud bills and platform fees. Billed by the provider, in your company's name.</p></article>
    </div>
  </div>
</section>

<section class="section alt" id="packages">
  <div class="wrap">
    ${secHead("Packages", 'Essential, Business and Advanced, <span class="mute">for every service.</span>')}
    <nav class="jump" aria-label="Jump to a service">${SERVICES.map((s) => `<a href="#p-${s.id}">${icon(s.icon)}${esc(s.name)}</a>`).join("")}</nav>
${SERVICES.map((s) => `    <div class="price-block" id="p-${s.id}">
      <div class="pb-head"><h2>${esc(s.name)}</h2><a class="more" href="/${s.slug}/">About this service${icon("arr")}</a></div>
      ${s.pricing.map((id) => { const c = cat(id); return `${s.pricing.length > 1 ? `<h3 class="tiers-h">${esc(c.name)}</h3>` : ""}<p class="pb-note">${esc(c.note)}</p>${tierCards(c, { serviceSlug: s.slug })}`; }).join("\n      ")}
    </div>`).join("\n")}
  </div>
</section>

<section class="section" id="extras">
  <div class="wrap incl-grid">
    <div class="incl-box"><h3>Optional extras</h3><ul class="extras">
      ${EXTRAS.map((e) => `<li><span>${esc(e.name)}<small>${esc(e.note)}</small></span><b>${aed(e.price)}${e.id === "hours" ? " an hour" : ""}</b></li>`).join("")}
      <li><span>Hosting for the WhatsApp AI Assistant<small>Added automatically when you choose the assistant.</small></span><b>AED 199 a month</b></li>
      <li><span>Extra pages, users, features or workflows<small>Priced to your scope.</small></span><b>Quoted</b></li>
    </ul></div>
    <div class="incl-box"><h3>Not included unless quoted</h3>${ticks(["Third-party software licences and paid plugins", "Domain registration and renewal fees", "Cloud provider bills (AWS, Azure) and Microsoft 365 or Google Workspace licences", "Platform and payment fees (Shopify, gateways, WhatsApp messaging)", "Content production: copywriting, photography and video", "Hardware"], "crosses")}</div>
  </div>
  <div class="wrap">
    <div class="validity">
      <h3>Quote validity</h3>
      <p>Online prices and estimates are indicative. Your written quote confirms the scope, timeline and price, and is valid for 30 days. The final price only changes if the scope changes, if you add features or content, or if third-party costs change, and we agree any change with you in writing first.</p>
    </div>
  </div>
</section>

<section class="section dark qb-sec" id="quote-builder">
  <div class="wrap">
    ${secHead("Quote builder", 'Build an estimate <span class="mute">in a minute.</span>', "Choose what you need. One-time and monthly costs are itemised separately, and nothing is selected for you.")}
    <div class="qb">
      <form class="qb-list" id="qb-form" aria-label="Choose services for your estimate">
        <noscript><p class="lead light">The quote builder needs JavaScript. You can still <a href="/contact/">request a quote</a>.</p></noscript>
      </form>
      <aside class="qb-sum" id="qb-sum" aria-labelledby="qb-sum-h">
        <p class="label-sm light" id="qb-sum-h">Your estimate</p>
        <div class="qb-block">
          <p class="qb-bh">One-time fees</p>
          <ul class="qb-items" id="qb-once"><li class="empty">Nothing selected yet.</li></ul>
          <p class="qb-total"><span>One-time total</span><b id="qb-once-t">AED 0</b></p>
        </div>
        <div class="qb-block">
          <p class="qb-bh">Monthly fees</p>
          <ul class="qb-items" id="qb-mo"><li class="empty">Nothing selected yet.</li></ul>
          <p class="qb-total"><span>Monthly total</span><b id="qb-mo-t">AED 0</b></p>
        </div>
        <p class="qb-year"><span>First 12 months</span><b id="qb-year">AED 0</b></p>
        <p class="qb-note" id="qb-split"></p>
        <p class="qb-tip" id="qb-tip" hidden></p>
        <p class="fine light">Indicative estimate, excluding 5% VAT. Your written quote confirms scope, requirements and third-party costs, and is valid for 30 days.</p>
        <div class="qb-actions">
          <button class="btn btn-light btn-block" id="qb-send" type="button" disabled>Send this estimate${icon("arr")}</button>
          <button class="btn btn-out-l btn-block" id="qb-wa" type="button" disabled>${icon("wa")}WhatsApp this estimate</button>
          <button class="qb-link" id="qb-copy" type="button" disabled>Copy a link to this estimate</button>
          <button class="qb-link" id="qb-clear" type="button" disabled>Clear selection</button>
        </div>
        <form class="form qb-form" id="qb-enquiry" action="/enquiry.php" method="post" hidden novalidate>
          <p class="qb-bh">Send it to us</p>
          <label class="field"><span>Name</span><input name="name" autocomplete="name" required maxlength="100" /></label>
          <label class="field"><span>Business email</span><input name="email" type="email" autocomplete="email" required maxlength="160" /></label>
          <label class="field"><span>Phone or WhatsApp <em>(optional)</em></span><input name="phone" type="tel" autocomplete="tel" maxlength="30" /></label>
          <label class="field"><span>Anything we should know? <em>(optional)</em></span><textarea name="message" rows="3" maxlength="3000"></textarea></label>
          <input type="hidden" name="service" value="quote-builder" />
          <input type="hidden" name="estimate" value="" />
          <input type="hidden" name="t" value="" />
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" /></label>
          <button class="btn btn-light btn-block" type="submit">Send estimate${icon("arr")}</button>
          <p class="fine light form-note" role="status">We use these details only to reply to you. See our <a href="/privacy/">privacy notice</a>.</p>
        </form>
      </aside>
    </div>
  </div>
</section>

${faqSection(pricingFaqs, { title: "Pricing questions." })}

${ctaBand()}
`
  });
}

/* ===== OUR WORK ===== */
add({
  path: "/our-work/", file: "our-work/index.html",
  title: "Our Work | Projects and Case Studies | TretaWeb",
  description: "Projects delivered by TretaWeb, with the situation, scope, timeline and verified outcome for each. Client work is published only with permission.",
  crumbs: [["Our Work", "/our-work/"]],
  body: `
${pageHero({
    crumbs: [["Our Work", "/our-work/"]], eyebrow: "Our work",
    h1: "Our work",
    lead: "Real projects only. We publish client work with written permission, state results only when they're verified, and never present concept work as a client project.",
    ctas: btnQuote("btn-dark") + btnWA("btn-out")
  })}
${WORK.map((w) => `<section class="section case" id="${w.slug}">
  <div class="wrap">
    <div class="case-head">
      <p class="work-label">${esc(w.label)}</p>
      <h2>${esc(w.title)}</h2>
      <p class="lead">${esc(w.situation)}</p>
    </div>
    <div class="case-shots">
      ${w.images.map((im) => `<figure>${frame(im, w.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</figure>`).join("\n      ")}
    </div>
    <div class="case-grid">
      <div class="incl-box"><h3>Scope of work</h3>${ticks(w.scope.map(esc))}</div>
      <dl class="terms case-facts">
        <div><dt>Client</dt><dd>${esc(w.client)}</dd></div>
        <div><dt>Services</dt><dd>${w.services.map((sl) => `<a class="ink" href="/${sl}/">${esc(svc(sl).name)}</a>`).join(", ")}</dd></div>
        <div><dt>Timeline</dt><dd>${esc(w.timeline)}</dd></div>
        <div><dt>Deliverables</dt><dd>${w.deliverables.map(esc).join(", ")}</dd></div>
        <div><dt>Outcome</dt><dd>${esc(w.outcome)}</dd></div>
        ${w.url ? `<div><dt>Live site</dt><dd><a class="ink" href="${w.url}">${w.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a></dd></div>` : ""}
      </dl>
    </div>
  </div>
</section>`).join("\n")}
<section class="section alt">
  <div class="wrap split-sec">
    <div class="sec-a">
      <p class="eyebrow">Client case studies</p>
      <h2>Published with <span class="mute">permission.</span></h2>
    </div>
    <div>
      <p class="body">Each client case study shows the customer's situation, the scope we delivered, screenshots, the timeline and deliverables, and results backed by evidence. If you'd like examples relevant to your project, ask us on a call.</p>
      <div class="ctas">${btnQuote("btn-dark")}</div>
    </div>
  </div>
</section>
${proofSection(PROOF)}
${ctaBand({ title: 'Your project <span class="mute">could be next.</span>' })}
`
});

/* ===== HOW WE WORK ===== */
{
  const howFaqs = [
    ["Do you charge for the first call?", "No. The discovery call is free and there's no obligation."],
    ["When do I pay?", "Projects over AED 3,000 are paid in three equal parts: at kick-off, at the midpoint and at launch. Smaller projects are paid as set out in your quote."],
    ["What if I want to change something mid-project?", "Tell us. We'll confirm what it changes in time and price, in writing, before doing the work."],
    ["How do we communicate?", "Through one point of contact on WhatsApp or email, in English or Arabic. A person replies within one business day."],
    ["What happens after the 30-day warranty?", "You can choose a monthly plan for updates and support, or we bill small changes at AED 199 an hour in 30-minute blocks."]
  ];
  add({
    path: "/how-we-work/", file: "how-we-work/index.html",
    title: "How We Work | Process, Approvals and Support | TretaWeb",
    description: "How TretaWeb projects run: discovery, written quote, build, review, launch and support, with clear approvals, payment milestones and post-launch support.",
    crumbs: [["How We Work", "/how-we-work/"]],
    body: `
${pageHero({
      crumbs: [["How We Work", "/how-we-work/"]], eyebrow: "How we work",
      h1: "How we work",
      lead: "A simple, written process from the first call to launch and beyond. You always know what's next, what it costs and what we need from you.",
      ctas: btnQuote("btn-dark") + btnWA("btn-out")
    })}
<section class="section">
  <div class="wrap">
    ${secHead("The process", 'Six stages, <span class="mute">one owner.</span>')}
    <ol class="stack">
      ${STEPS.map(([t, tag, text, you, ok], i) => `<li class="m-card" style="--i:${i};--c:${STEP_COLORS[i]}"><span class="m-num">0${i + 1}</span><div class="m-body"><p class="m-tag">${tag}</p><h3 class="m-ttl">${t}</h3><p>${text}</p><dl class="m-meta"><div><dt>From you</dt><dd>${you}</dd></div><div><dt>Milestone</dt><dd>${ok}</dd></div></dl></div></li>`).join("\n      ")}
    </ol>
  </div>
</section>
<section class="section alt">
  <div class="wrap">
    ${secHead("The ground rules", 'What you can <span class="mute">count on.</span>')}
    <div class="benefit-grid">
      <article class="bcard"><span class="b-n">01</span><h3>Approvals in writing</h3><p>Nothing starts until you approve the quote. Design is signed off before the full build, and the finished work before launch.</p></article>
      <article class="bcard"><span class="b-n">02</span><h3>Payment milestones</h3><p>${esc(TERMS.instalments)} Payments fall at kick-off, at the midpoint and at launch.</p></article>
      <article class="bcard"><span class="b-n">03</span><h3>One point of contact</h3><p>One person owns your project and keeps you updated on WhatsApp or email, in English or Arabic, with a reply within one business day.</p></article>
      <article class="bcard"><span class="b-n">04</span><h3>Changes agreed first</h3><p>If the scope changes, we confirm the effect on time and price in writing before doing the work.</p></article>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap incl-grid">
    <div class="incl-box"><h3>What we need from you</h3>${ticks(["One decision-maker who can approve work", "Content: text, images and brand assets, or a request for us to quote for them", "Access to domains, hosting or systems we'll work on", "Combined feedback at each review"])}</div>
    <div class="incl-box"><h3>Support after launch</h3>${ticks(["Bugs fixed free for 30 days after launch", "Every login handed over in your company's name", "Optional monthly plans for care, IT and cloud, with 30 days' notice to cancel", "Small changes at AED 199 an hour, in 30-minute blocks"])}</div>
  </div>
</section>
${faqSection(howFaqs, { title: "Process questions." })}
${ctaBand()}
`
  });
}

/* ===== ABOUT ===== */
add({
  path: "/about/", file: "about/index.html",
  title: "About TretaWeb | Technology Partner for UAE Businesses",
  description: "TretaWeb is the technology division of Treta World. We help startups, SMEs and established businesses in the UAE and GCC launch, run and improve their technology.",
  crumbs: [["About", "/about/"]],
  body: `
${pageHero({
    crumbs: [["About", "/about/"]], eyebrow: "About",
    h1: "About TretaWeb",
    lead: "TretaWeb is the technology division of Treta World. From Dubai, we help startups, SMEs and established businesses in the UAE and overseas launch, run and improve their websites, apps and IT.",
    ctas: btnQuote("btn-dark") + btnWA("btn-out")
  })}
<section class="section">
  <div class="wrap split-sec">
    <div class="sec-a">
      <p class="eyebrow">What we do</p>
      <h2>Seven services, <span class="mute">one team.</span></h2>
    </div>
    <ul class="about-svcs">
      ${SERVICES.map((s) => `<li><a href="/${s.slug}/">${icon(s.icon)}<span><b>${esc(s.name)}</b>${esc(s.outcome)}</span></a></li>`).join("\n      ")}
    </ul>
  </div>
</section>
${SITE.people.length ? `<section class="section line" id="people">
  <div class="wrap">
    ${secHead("Who we are", 'The people <span class="mute">you\'ll deal with.</span>')}
    <div class="people">
      ${SITE.people.map((p) => `<article class="person">${p.photo ? `<img src="${p.photo}" alt="${esc(p.name)}" width="320" height="320" loading="lazy" decoding="async" />` : ""}<h3>${esc(p.name)}</h3><p class="person-role">${esc(p.role)}</p>${p.bio ? `<p>${esc(p.bio)}</p>` : ""}${p.linkedin ? `<a class="more" href="${p.linkedin}" target="_blank" rel="noopener">LinkedIn${icon("arr")}</a>` : ""}</article>`).join("\n      ")}
    </div>
  </div>
</section>` : ""}
<section class="section alt">
  <div class="wrap">
    ${secHead("Who we work with", 'From first website <span class="mute">to growing operations.</span>')}
    <div class="benefit-grid three">
      <article class="bcard"><span class="b-n">01</span><h3>Startups</h3><p>A first website, a brand, company email and an app MVP, priced for companies at the start.</p></article>
      <article class="bcard"><span class="b-n">02</span><h3>SMEs</h3><p>Managed IT, security checks and automation that take routine work off a small team.</p></article>
      <article class="bcard"><span class="b-n">03</span><h3>Established businesses</h3><p>Specific projects, such as a new app, a penetration test or a move to the cloud.</p></article>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap split-sec">
    <div class="sec-a">
      <p class="eyebrow">How we deliver</p>
      <h2>One accountable team, <span class="mute">start to finish.</span></h2>
    </div>
    <div>
      <p class="body">Every project has one point of contact who owns delivery, from the first call through launch and support. You get a written quote before anything starts, regular demos while we build, and every login in your company's name at handover.</p>
      <p class="backed">TretaWeb is part of Treta World. Our sister team, <a href="https://tretaworld.com/" rel="noopener">Treta Partners</a>, runs GCC market entry, brand launches and e-commerce growth.</p>
    </div>
  </div>
</section>
<section class="section alt">
  <div class="wrap split-sec">
    <div class="sec-a">
      <p class="eyebrow">Where we operate</p>
      <h2>Based in Dubai. <span class="mute">Working in the UAE and worldwide.</span></h2>
    </div>
    <div>
      <p class="body">We work across the UAE and the wider GCC, and we build websites and online stores remotely for <a class="ink" href="/worldwide/">businesses in other countries</a>. Support runs on WhatsApp and email in English and Arabic. In the UAE, our Team and Secure managed IT plans include a monthly on-site visit.</p>
      <dl class="terms">
        <div><dt>Company</dt><dd>TretaWeb, a Treta World company</dd></div>${legalRows().map(([k, v]) => `
        <div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
        <div><dt>Based in</dt><dd>Dubai, United Arab Emirates</dd></div>
        <div><dt>Email</dt><dd><a class="ink" href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a class="ink" href="${waHref()}" target="_blank" rel="noopener">${SITE.waDisplay}</a></dd></div>
        <div><dt>Group</dt><dd><a class="ink" href="https://tretaworld.com/" rel="noopener">tretaworld.com</a></dd></div>
      </dl>
    </div>
  </div>
</section>
${ctaBand()}
`
});

/* ===== INSIGHTS ===== */
const fmtDate = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
add({
  path: "/insights/", file: "insights/index.html",
  title: "Insights | Practical Technology Guides for UAE Businesses | TretaWeb",
  description: "Practical guides on websites, IT, cybersecurity and automation for startups and SMEs in the UAE, from the TretaWeb team.",
  crumbs: [["Insights", "/insights/"]],
  body: `
${pageHero({
    crumbs: [["Insights", "/insights/"]], eyebrow: "Insights",
    h1: "Insights",
    lead: "Practical guides on websites, IT, security and automation for businesses in the UAE. Plain English, useful next steps."
  })}
<section class="section">
  <div class="wrap">
    <div class="art-list">
${ARTICLES.map((a) => `      <article class="art-card">
        <p class="art-meta"><time datetime="${a.date}">${fmtDate(a.date)}</time> · ${a.mins} min read</p>
        <h2><a href="/insights/${a.slug}/">${esc(a.h1)}</a></h2>
        <p>${esc(a.excerpt)}</p>
        ${more(`/insights/${a.slug}/`, "Read the guide")}
      </article>`).join("\n")}
    </div>
  </div>
</section>
${ctaBand()}
`
});

ARTICLES.forEach((a) => {
  const s = svc(a.service);
  const crumbs = [["Insights", "/insights/"], [a.h1, `/insights/${a.slug}/`]];
  add({
    path: `/insights/${a.slug}/`, file: `insights/${a.slug}/index.html`,
    title: a.title, description: a.description, ogType: "article",
    crumbs,
    schema: [{
      "@context": "https://schema.org", "@type": "Article", headline: a.h1, description: a.description,
      datePublished: a.date, dateModified: a.date, mainEntityOfPage: `${SITE.url}/insights/${a.slug}/`,
      image: `${SITE.url}/assets/img/og.jpg`,
      author: { "@type": "Organization", name: "TretaWeb", url: SITE.url }, publisher: { "@type": "Organization", name: "TretaWeb", url: SITE.url }
    }],
    body: `
${pageHero({ crumbs, eyebrow: "Insights", h1: esc(a.h1), lead: esc(a.excerpt), cls: "art-hero" })}
<section class="section art-sec">
  <div class="wrap art-grid">
    <article class="prose">
      <p class="art-meta">By TretaWeb · <time datetime="${a.date}">${fmtDate(a.date)}</time> · ${a.mins} min read</p>
      ${a.body}
    </article>
    <aside class="art-side">
      <div class="glance">
        <p class="glance-h">${icon(s.icon)}${esc(s.name)}</p>
        <p class="glance-p">${esc(s.outcome)}</p>
        <p class="glance-p">${fromLine(s)}</p>
        <a class="btn btn-light btn-block" href="/${s.slug}/">See the service${icon("arr")}</a>
        <a class="btn btn-out-l btn-block" href="/contact/?service=${s.slug}">Get a Quote</a>
      </div>
      <div class="side-kit">
        <p><b>Starting a business?</b> The <a class="ink" href="/launch-kit/">Launch Kit</a> bundles a logo, website and email for ${aed(KIT.price)}.</p>
      </div>
    </aside>
  </div>
</section>
${ctaBand({ title: 'Want a quote <span class="mute">you can compare?</span>' })}
`
  });
});

/* ===== CONTACT ===== */
{
  const opts = [...SERVICES.map((s) => [s.slug, s.name]), ["launch-kit", "Launch Kit"], ["not-sure", "Not sure yet"]];
  add({
    path: "/contact/", file: "contact/index.html",
    title: "Contact TretaWeb | Get a Quote, UAE and Worldwide",
    description: "Get a quote from TretaWeb for a website, app, branding, managed IT, cybersecurity, cloud or AI project. A person replies within one business day.",
    crumbs: [["Contact", "/contact/"]],
    bodyClass: "contact-page",
    body: `
<section class="section dark contact-sec" id="contact">
  <div class="wrap contact">
    <div class="contact-copy">
      ${crumbsHTMLLight()}
      <p class="eyebrow light">Contact</p>
      <h1>Get a quote.</h1>
      <p class="lead light">Tell us what you need. A person replies within one business day, and your written quote follows within 48 hours of a free call.</p>
      <div class="ctas">
        ${btnBook("btn-light")}
        ${btnWA(SITE.booking ? "btn-out-l" : "btn-light")}
        <a class="btn btn-out-l" href="mailto:${SITE.email}">${icon("mail")}${SITE.email}</a>
      </div>
      <ol class="next">
        <li><b>We reply</b><span>Within one business day, to book a free 30-minute call.</span></li>
        <li><b>We talk</b><span>Your goals, budget, timeline and what already exists.</span></li>
        <li><b>You get a quote</b><span>Fixed and itemised, within 48 hours. Nothing is billed until you approve it.</span></li>
      </ol>
      <p class="clock"><span class="live" aria-hidden="true"></span><span>It's <time class="dxb">--:--</time> in Dubai right now.</span></p>
      <p class="fine light">Building an estimate first? Try the <a href="/pricing/#quote-builder">quote builder</a>. Based outside the UAE? See <a href="/worldwide/">how we work from overseas</a>.</p>${legalRows().length ? `
      <p class="fine light">${legalRows().map(([k, v]) => `${k}: ${esc(v)}`).join("<br />")}</p>` : ""}
    </div>

    <div>
    <p class="target-msg ok" id="sent" tabindex="-1">Thanks, your enquiry was sent. A person will reply within one business day.</p>
    <p class="target-msg err" id="send-error" tabindex="-1">Your enquiry didn't go through. Please check the form and try again, or WhatsApp us.</p>
    <form class="form" id="contact-form" action="/enquiry.php" method="post" novalidate>
      <div class="field-row">
        <label class="field"><span>Name</span><input name="name" autocomplete="name" required maxlength="100" /></label>
        <label class="field"><span>Business email</span><input name="email" type="email" autocomplete="email" required maxlength="160" /></label>
      </div>
      <div class="field-row">
        <label class="field"><span>Phone or WhatsApp <em>(optional)</em></span><input name="phone" type="tel" autocomplete="tel" maxlength="30" /></label>
        <label class="field"><span>Service required</span>
          <select name="service" required>
            <option value="">Choose a service</option>
            ${opts.map(([v, n]) => `<option value="${v}">${esc(n)}</option>`).join("\n            ")}
          </select>
        </label>
      </div>
      <label class="field"><span>Short description</span><textarea name="message" rows="5" required maxlength="3000" placeholder="What do you want to build, fix or launch? Any deadline or budget range helps."></textarea></label>
      <input type="hidden" name="package" value="" />
      <input type="hidden" name="t" value="" />
      <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" /></label>
      <button class="btn btn-light" type="submit">Send enquiry${icon("arr")}</button>
      <p class="fine light form-note" role="status">We use these details only to reply to your enquiry. See our <a href="/privacy/">privacy notice</a>.</p>
    </form>
    </div>
  </div>
</section>
`
  });
}
function crumbsHTMLLight() {
  return `<nav class="crumbs light" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><span aria-current="page">Contact</span></li></ol></nav>`;
}

/* ===== LEGAL ===== */
const legal = (p, title, h1, description, html) => add({
  path: p, file: `${p.slice(1)}index.html`, title, description,
  crumbs: [[h1, p]],
  body: `
${pageHero({ crumbs: [[h1, p]], h1, lead: `Last updated ${fmtDate(TODAY)}.`, cls: "art-hero" })}
<section class="section art-sec"><div class="wrap"><article class="prose">${html}</article></div></section>
`
});

legal("/privacy/", "Privacy Notice | TretaWeb", "Privacy notice",
  "How TretaWeb collects, uses and protects the information you share through this website.", `
<p>This notice explains what information TretaWeb collects through web.tretaworld.com, how we use it and the choices you have. TretaWeb is a Treta World company based in Dubai, United Arab Emirates. You can contact us about privacy at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<h2>What we collect</h2>
<ul>
  <li><b>Enquiry and quote details.</b> When you send the enquiry form or the quote builder, we receive your name, email address, optional phone number, the service you chose, your message and any estimate you built.</li>
  <li><b>Messages.</b> If you contact us on WhatsApp or by email, we receive what you send and your contact details.</li>
  <li><b>Technical data.</b> Our hosting provider keeps standard server logs, such as IP address, browser type, pages requested and the time of the request, to run and protect the site.</li>
  <li><b>Quote builder selections.</b> The packages you pick are saved in your own browser so they're still there when you come back. They're not sent to us unless you send the estimate.</li>${SITE.ga4 ? `
  <li><b>Analytics, only if you allow it.</b> If you choose "Allow", we use Google Analytics to see which pages are viewed and whether the enquiry form, WhatsApp button and booking link are used. Google sets cookies to do this. If you choose "No thanks", it never loads. You can change your mind with "Cookie choice" at the foot of any page.</li>` : ""}
</ul>
<h2>How we use it</h2>
<ul>
  <li>To reply to your enquiry and prepare a quote.</li>
  <li>To deliver services if you become a client.</li>
  <li>To keep records of our business dealings.</li>
  <li>To keep the website secure and prevent abuse, including spam.</li>
</ul>
<p>We don't sell your information, and we don't use it for advertising.</p>
<h2>Who we share it with</h2>
<p>We share information only with service providers who help us run the website and email, such as our hosting provider, and where the law requires it. This site loads fonts from Google Fonts, which receives your IP address when a page loads.</p>
<h2>How long we keep it</h2>
<p>We keep enquiry details for as long as we need them to respond and follow up, and longer only where we need them as business records.</p>
<h2>Your choices</h2>
<p>You can ask us to show you, correct or delete the information we hold about you by emailing <a href="mailto:${SITE.email}">${SITE.email}</a>. You can clear your quote builder selections at any time with the "Clear selection" button or by clearing your browser's site data.</p>
<h2>Changes to this notice</h2>
<p>If we change how we use your information, we'll update this page and the date at the top.</p>
`);

legal("/terms/", "Website Terms of Use | TretaWeb", "Website terms",
  "The terms that apply to using the TretaWeb website, including how prices and quotes on the site work.", `
<p>These terms apply to your use of web.tretaworld.com, run by TretaWeb, a Treta World company based in Dubai, United Arab Emirates. By using the site you agree to them.</p>
<h2>Prices and quotes</h2>
<ul>
  <li>Prices on this site are in UAE dirhams (AED) and exclude 5% VAT unless stated.</li>
  <li>Prices and quote builder estimates are indicative. They are not an offer. A project starts only when you approve a written quote, and that quote and any agreement we sign together set the scope, price and terms.</li>
  <li>Written quotes are valid for 30 days.</li>
</ul>
<h2>Using the site</h2>
<p>You may use the site to learn about our services and contact us. Please don't misuse it, for example by trying to break its security, sending spam through its forms or copying it in bulk.</p>
<h2>Our content</h2>
<p>The text, design and graphics on this site belong to TretaWeb or Treta World, unless stated otherwise. You may share links to our pages, but please don't reuse our content without permission.</p>
<h2>Information on the site</h2>
<p>We work to keep the information here accurate and up to date, including our Insights guides, but it's general information, not professional advice for your situation. We may change the site and our prices at any time.</p>
<h2>Links to other sites</h2>
<p>We link to other websites, such as WhatsApp and Treta World. We're not responsible for their content or how they handle your information.</p>
<h2>Liability</h2>
<p>To the extent the law allows, we're not liable for losses that come from using this website or relying on its general information. Nothing in these terms limits liability that can't be limited by law.</p>
<h2>Governing law</h2>
<p>These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai.</p>
<h2>Contact</h2>
<p>Questions about these terms: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
`);

/* ===== 404 ===== */
add({
  path: "/404.html", file: "404.html", noindex: true,
  title: "Page not found | TretaWeb",
  description: "This page doesn't exist. Find TretaWeb's services, pricing and contact details from here.",
  body: `
<section class="phero nf">
  <div class="wrap">
    <p class="eyebrow">Error 404</p>
    <h1>This page doesn't exist.</h1>
    <p class="lead">It may have moved when we rebuilt the site. These pages will get you back on track:</p>
    <div class="ctas">${btnQuote("btn-dark", "/", "Home page")}<a class="btn btn-out" href="/services/">Services</a><a class="btn btn-out" href="/pricing/">Pricing</a><a class="btn btn-out" href="/contact/">Contact</a></div>
  </div>
</section>
`
});

/* ---------- write ---------- */
let count = 0;
for (const p of pages) {
  const out = path.join(ROOT, p.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(p));
  count++;
}

const indexable = pages.filter((p) => !p.noindex);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *
Allow: /
Disallow: /build/
Disallow: /enquiry.php

Sitemap: ${SITE.url}/sitemap.xml
`);

/* sanity checks: one h1 per page, unique titles and descriptions */
const titles = new Set(), descs = new Set();
for (const p of pages) {
  const html = page(p);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) console.warn(`! ${p.path}: ${h1s} h1 elements`);
  if (titles.has(p.title)) console.warn(`! duplicate title: ${p.title}`);
  if (descs.has(p.description)) console.warn(`! duplicate description on ${p.path}`);
  titles.add(p.title); descs.add(p.description);
  if (p.title.length > 70) console.warn(`! long title (${p.title.length}) on ${p.path}`);
  if (p.description.length > 165) console.warn(`! long description (${p.description.length}) on ${p.path}`);
}
console.log(`Built ${count} pages, sitemap with ${indexable.length} URLs. Asset version ${V}.`);
