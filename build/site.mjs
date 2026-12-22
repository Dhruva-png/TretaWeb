/* Shared layout, components and helpers for every TretaWeb page. */

export const SITE = {
  name: "TretaWeb",
  url: "https://web.tretaworld.com",
  email: "dhruva@tretaworld.com",
  wa: "971529729294",
  waDisplay: "+971 52 972 9294",
  waText: "Hello TretaWeb, I would like a quote.",
  /* Google Analytics 4 measurement ID, e.g. "G-ABC123". Empty = no analytics and no consent bar.
     When set, Analytics loads only after the visitor allows it (see main.js). */
  ga4: "",
  /* Google Search Console HTML-tag verification token. Empty = no tag. */
  gsc: "fZJHceJ5V_zay6bBWk7QoeqiTK4W4texbry1JnCmbrE",
  /* Link to an online booking calendar. Empty = no "Book a call" button anywhere. */
  booking: "",
  /* Company details exactly as printed on the trade licence. Each line shows only when filled in. */
  legal: { company: "", licence: "", address: "", trn: "" },
  /* The people behind TretaWeb, for the About page. The section shows only when this has entries:
     { name: "Full Name", role: "What they do here", bio: "One or two sentences.", photo: "/assets/img/people/name.jpg", linkedin: "https://…" } */
  people: [],
  year: 2026
};

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const num = (n) => Math.round(n).toLocaleString("en-US");
export const aed = (n) => "AED " + num(n);
export const icon = (name, cls = "i") => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
export const waHref = (text = SITE.waText) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;

/* ---------- icons (one line style, 24px grid) ---------- */
const SYMBOLS = {
  arr: '<path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5"/>',
  chev: '<path d="M6.5 9.5l5.5 5.5 5.5-5.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  web: '<rect x="2.5" y="4" width="19" height="15" rx="1.5"/><path d="M2.5 8.5h19"/><path d="M5.5 6.25h.01M8 6.25h.01"/>',
  apps: '<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M10.5 18.5h3"/>',
  design: '<circle cx="8.5" cy="8.5" r="5"/><rect x="11" y="11" width="10" height="10" rx="1"/>',
  managed: '<rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M1.5 19.5h21"/><path d="M9.5 10l1.75 1.75L14.5 8.5"/>',
  security: '<path d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.4-7.5 10-4.4-1.6-7.5-5.4-7.5-10V5.8z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  cloud: '<path d="M7 18.5h10.5a4.25 4.25 0 0 0 .5-8.47A6 6 0 0 0 6.36 11.6 3.5 3.5 0 0 0 7 18.5z"/>',
  ai: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 7V3.5M14 7V3.5M10 20.5V17M14 20.5V17M7 10H3.5M7 14H3.5M20.5 10H17M20.5 14H17"/><path d="M10.5 12h3"/>',
  kit: '<path d="M14 4.5c3-1.3 5.5-1 5.5-1s.3 2.5-1 5.5L13 14.5 9.5 11z"/><path d="M9.5 11l-4-.5L8 8h4M13 14.5l.5 4L16 16v-4"/><path d="M6.5 15.5c-1.5.5-2.5 2.5-2.5 4.5 2 0 4-1 4.5-2.5"/>',
  doc: '<path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 15.5h6"/>',
  people: '<circle cx="9" cy="8.5" r="3.25"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><path d="M15.5 5.6a3.25 3.25 0 0 1 0 5.8M17.5 14.8c1.8.7 3 2.3 3.5 4.7"/>',
  chart: '<path d="M3.5 20.5h17"/><path d="M6.5 16.5v-5M11 16.5V7M15.5 16.5v-7M20 16.5V4.5"/>'
};
const WA_PATH = '<path fill="currentColor" stroke="none" d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/>';

const SPRITE = `<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false"><defs>
${Object.entries(SYMBOLS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`).join("\n")}
<symbol id="i-wa" viewBox="0 0 24 24">${WA_PATH}</symbol>
</defs></svg>`;

/* ---------- brand ---------- */
export const brand = (light = false) =>
  `<a href="/" class="brand${light ? " light" : ""}" aria-label="TretaWeb home"><span class="brand-word">treta</span><span class="brand-dot" aria-hidden="true"></span><span class="brand-sub">Web</span></a>`;

/* ---------- buttons ---------- */
export const btnQuote = (cls = "btn-dark", href = "/contact/", label = "Get a Quote") =>
  `<a class="btn ${cls}" href="${href}">${label}${icon("arr")}</a>`;
export const btnWA = (cls = "btn-out", text) =>
  `<a class="btn ${cls}" href="${waHref(text)}" target="_blank" rel="noopener">${icon("wa")}WhatsApp Us<span class="sr"> (opens WhatsApp)</span></a>`;
/* shown only when SITE.booking is set */
export const btnBook = (cls = "btn-out") => (SITE.booking
  ? `<a class="btn ${cls}" data-book href="${SITE.booking}" target="_blank" rel="noopener">Book a free call<span class="sr"> (opens our calendar)</span></a>`
  : "");
/* [label, value] pairs for the company details that have been filled in */
export const legalRows = () => [
  ["Registered company", SITE.legal.company],
  ["Trade licence", SITE.legal.licence],
  ["Registered address", SITE.legal.address],
  ["Tax registration number (TRN)", SITE.legal.trn]
].filter(([, v]) => v);
export const more = (href, label) => `<a class="more" href="${href}">${label}${icon("arr")}</a>`;

/* ---------- navigation ---------- */
export const NAV = [
  ["/services/", "Services"],
  ["/launch-kit/", "Launch Kit"],
  ["/pricing/", "Pricing"],
  ["/our-work/", "Our Work"],
  ["/how-we-work/", "How We Work"],
  ["/about/", "About"],
  ["/insights/", "Insights"],
  ["/contact/", "Contact"]
];

let SERVICE_LIST = [];
export const setServices = (list) => { SERVICE_LIST = list; };

const isCurrent = (path, href, services) => {
  if (href === "/services/") return path === "/services/" || services.some((s) => path === `/${s.slug}/`);
  return path === href || (href !== "/" && path.startsWith(href));
};

function header(path) {
  const cur = (href) => (isCurrent(path, href, SERVICE_LIST) ? ' aria-current="page"' : "");
  const svcLinks = SERVICE_LIST.map((s) =>
    `<a href="/${s.slug}/"${path === `/${s.slug}/` ? ' aria-current="page"' : ""}>${icon(s.icon)}<span><b>${esc(s.name)}</b><small>${esc(s.short)}</small></span></a>`).join("");
  const links = NAV.map(([href, label]) => {
    if (href !== "/services/") return `<a class="nl" href="${href}"${cur(href)}>${label}</a>`;
    return `<div class="dd">
        <a class="nl" href="/services/"${cur(href)}>Services</a>
        <button class="dd-btn" type="button" aria-expanded="false" aria-controls="dd-services"><span class="sr">Show the seven services</span>${icon("chev")}</button>
        <div class="dd-panel" id="dd-services">
          <div class="dd-grid">${svcLinks}</div>
          <a class="dd-all" href="/services/">All services${icon("arr")}</a>
        </div>
      </div>`;
  }).join("\n      ");
  const mLinks = NAV.map(([href, label]) => {
    const a = `<a class="mm-l" href="${href}"${cur(href)}>${label}</a>`;
    if (href !== "/services/") return a;
    return a + `<div class="mm-sub">${SERVICE_LIST.map((s) => `<a href="/${s.slug}/">${esc(s.name)}</a>`).join("")}</div>`;
  }).join("\n    ");

  return `<header class="nav" id="nav">
  <div class="wrap nav-inner">
    ${brand()}
    <nav class="nav-links" aria-label="Main">
      ${links}
    </nav>
    <div class="nav-end">
      <a class="btn btn-dark btn-sm nav-cta" href="/contact/">Get a Quote</a>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    </div>
  </div>
  <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile">
    ${mLinks}
    <div class="mm-ctas">${btnQuote("btn-dark")}${btnWA("btn-out")}</div>
  </nav>
  <span class="progress" aria-hidden="true"></span>
</header>`;
}

function footer() {
  const col = (title, links) =>
    `<div class="footer-col"><p class="f-h">${title}</p>${links.map(([h, l, ext]) => `<a class="flink" href="${h}"${ext ? ' rel="noopener"' : ""}>${l}</a>`).join("")}</div>`;
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${brand(true)}
        <p>Websites, online stores and IT, built in Dubai for businesses in the UAE and worldwide. One accountable team, with published prices.</p>
        <div class="f-ctas">${btnQuote("btn-light btn-sm")}${btnWA("btn-out-l btn-sm")}</div>
      </div>
      ${col("Services", SERVICE_LIST.map((s) => [`/${s.slug}/`, esc(s.name)]))}
      ${col("Company", [["/launch-kit/", "Launch Kit"], ["/pricing/", "Pricing"], ["/pricing/#quote-builder", "Quote builder"], ["/worldwide/", "Outside the UAE"], ["/our-work/", "Our Work"], ["/how-we-work/", "How We Work"], ["/about/", "About"], ["/insights/", "Insights"]])}
      <div class="footer-col">
        <p class="f-h">Contact</p>
        <a class="flink" href="mailto:${SITE.email}">${SITE.email}</a>
        <a class="flink" href="${waHref()}" target="_blank" rel="noopener">WhatsApp ${SITE.waDisplay}</a>
        <a class="flink" href="/contact/">Enquiry form</a>
        <p class="f-time">Dubai, UAE · <time class="dxb">--:--</time> GST</p>
        <p class="f-h f-gap">Treta World</p>
        <a class="flink" href="https://tretaworld.com/" rel="noopener">tretaworld.com</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${SITE.year} TretaWeb, a Treta World company</span>
      <span>Prices in AED, excluding 5% VAT</span>
      <span class="f-legal"><a href="/privacy/">Privacy notice</a><a href="/terms/">Website terms</a>${SITE.ga4 ? '<button type="button" class="f-btn" data-consent-open>Cookie choice</button>' : ""}</span>
    </div>${legalRows().length ? `
    <p class="f-reg">${legalRows().map(([k, v]) => `${k}: ${esc(v)}`).join(" · ")}</p>` : ""}
  </div>
  <div class="footer-mark" aria-hidden="true"><span>treta</span><i></i></div>
</footer>`;
}

const floating = () => `<a class="wa-float" href="${waHref()}" target="_blank" rel="noopener" aria-label="WhatsApp TretaWeb (opens WhatsApp)">${icon("wa")}<span>WhatsApp Us</span></a>
<div class="mbar" id="mbar">
  <a class="btn btn-light" href="/contact/">Get a Quote</a>
  <a class="btn btn-out-l" href="${waHref()}" target="_blank" rel="noopener">${icon("wa")}WhatsApp Us</a>
</div>`;

/* ---------- head ---------- */
function head(o) {
  const url = SITE.url + o.path;
  const ld = [];
  if (o.crumbs && o.crumbs.length) {
    const items = [["Home", "/"], ...o.crumbs];
    ld.push({
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + p }))
    });
  }
  if (o.schema) ld.push(...[].concat(o.schema));
  return `<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.description)}" />
  ${o.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`}
  <meta name="theme-color" content="#0d0d0e" />
  ${SITE.gsc ? `<meta name="google-site-verification" content="${SITE.gsc}" />` : ""}
  <meta property="og:type" content="${o.ogType || "website"}" />
  <meta property="og:site_name" content="TretaWeb by Treta World" />
  <meta property="og:locale" content="en_AE" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(o.ogTitle || o.title)}" />
  <meta property="og:description" content="${esc(o.description)}" />
  <meta property="og:image" content="${SITE.url}/assets/img/og.jpg" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="TretaWeb: websites and online stores at a fixed price, live in weeks. A dotted globe shows routes out of Dubai." />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/css/styles.css?v=${o.v}" />
  <script>document.documentElement.classList.add("js");</script>
  ${ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n  ")}
</head>`;
}

/* ---------- full page ---------- */
export function page(o) {
  const scripts = (o.scripts || []).map((s) => `<script src="/assets/js/${s}?v=${o.v}" defer></script>`).join("\n");
  return `<!doctype html>
<html lang="en"${SITE.ga4 ? ` data-ga4="${SITE.ga4}"` : ""}>
${head(o)}
<body${o.bodyClass ? ` class="${o.bodyClass}"` : ""}>
${SPRITE}
<a class="skip" href="#main">Skip to content</a>
<div class="stripe" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
${header(o.path)}
<main id="main">
${o.body}
</main>
${footer()}
${floating()}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
${scripts}
<script src="/assets/js/main.js?v=${o.v}" defer></script>
</body>
</html>
`;
}

/* ---------- page parts ---------- */
export const crumbsHTML = (crumbs) => {
  const items = [["Home", "/"], ...crumbs];
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([n, p], i) =>
    i === items.length - 1 ? `<li><span aria-current="page">${esc(n)}</span></li>` : `<li><a href="${p}">${esc(n)}</a></li>`).join("")}</ol></nav>`;
};

export const pageHero = ({ crumbs, eyebrow, h1, lead, ctas = "", aside = "", cls = "" }) => `<section class="phero${cls ? " " + cls : ""}">
  <div class="wrap phero-grid${aside ? "" : " solo"}">
    <div class="phero-copy">
      ${crumbsHTML(crumbs)}
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
      <h1>${h1}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ""}
      ${ctas ? `<div class="ctas">${ctas}</div>` : ""}
    </div>
    ${aside}
  </div>
</section>`;

export const secHead = (eyebrow, h2, lead = "", extra = "") => `<div class="sec-head">
      <div class="sec-a">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}<h2>${h2}</h2></div>
      ${lead || extra ? `<div class="sec-b">${lead ? `<p class="lead">${lead}</p>` : ""}${extra}</div>` : ""}
    </div>`;

export const ticks = (items, cls = "ticks") =>
  `<ul class="${cls}">${items.map((t) => `<li>${icon(cls === "crosses" ? "x" : "check")}<span>${t}</span></li>`).join("")}</ul>`;

export const faqList = (items) => `<div class="faq-list">
${items.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary><span>${q}</span><i aria-hidden="true"></i></summary><div class="faq-a"><p>${a}</p></div></details>`).join("\n")}
</div>`;

export const faqSection = (items, { title = "Questions, answered.", eyebrow = "FAQ", id = "faq", cls = "alt" } = {}) => `<section class="section ${cls}" id="${id}">
  <div class="wrap faq-grid">
    <div class="faq-head">
      <p class="eyebrow">${eyebrow}</p>
      <h2>${title}</h2>
      <p class="body">Something else on your mind? <a class="ink" href="/contact/">Send us a question</a> or <a class="ink" href="${waHref()}" target="_blank" rel="noopener">WhatsApp us</a>. A person replies within one business day.</p>
    </div>
    ${faqList(items)}
  </div>
</section>`;

export const ctaBand = ({ title = "Tell us what you need.", text = "Request a quote, build an estimate in the quote builder, or message us on WhatsApp. A person replies within one business day." } = {}) => `<section class="section dark cta-band">
  <div class="wrap cta-inner">
    <div class="cta-copy">
      <span class="dot big" aria-hidden="true"></span>
      <h2>${title}</h2>
      <p class="lead light">${text}</p>
    </div>
    <div class="cta-actions">
      ${btnQuote("btn-light")}
      <a class="btn btn-out-l" href="/pricing/#quote-builder">Use the quote builder</a>
      ${btnWA("btn-out-l")}
    </div>
  </div>
</section>`;

/* ---------- pricing cards ---------- */
export const unitLabel = (t) => (t.unit === "mo" ? "per month" : "one-time");

export function tierCards(cat, { serviceSlug, compact = false } = {}) {
  return `<div class="tiers">
${cat.tiers.map((t) => {
    const q = `/contact/?service=${encodeURIComponent(serviceSlug || cat.service)}&amp;package=${encodeURIComponent(t.name)}`;
    return `<article class="tier${t.popular ? " pop" : ""}">
  <div class="t-top"><span class="t-level">${t.level}</span>${t.popular ? '<span class="t-badge">Recommended</span>' : ""}</div>
  <h3 class="t-name">${esc(t.name)}</h3>
  <p class="t-blurb">${esc(t.blurb)}</p>
  <p class="t-price"><span class="cur">AED</span><b>${num(t.price)}</b><span class="per">${unitLabel(t)}</span></p>
  ${t.monthly ? `<p class="t-alt">Plus AED ${num(t.monthly)} per month for hosting</p>` : `<p class="t-alt">${t.unit === "mo" ? "Billed monthly, 30 days' notice to cancel" : "Fixed in your written quote"}</p>`}
  ${compact ? "" : `<ul class="t-feats">${t.features.map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>`}
  <a class="btn ${t.popular ? "btn-light" : "btn-dark"} btn-block" href="${q}">Get a Quote${icon("arr")}</a>
</article>`;
  }).join("\n")}
</div>`;
}
