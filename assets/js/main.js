/* TretaWeb — page interactions */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DATA = window.TRETA_PRICING || [];
  const BENCH = window.TRETA_BENCH || [];
  const ANNUAL_OFF = 0.15;

  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const kfmt = (n) => (n >= 1000 ? "$" + +(n / 1000).toFixed(n % 1000 && n < 10000 ? 1 : 0) + "k" : "$" + n);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const recurring = (u) => u === "mo" || u === "user";
  const unitLabel = { once: "one-time", mo: "/ month", user: "/ user / month", workload: "per workload" };
  const unitShort = { once: "", mo: "/mo", user: "/user/mo", workload: "" };
  const catIcons = {
    web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/></svg>',
    apps: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>',
    managed: '<svg viewBox="0 0 24 24"><path d="M4 13v-1a8 8 0 0116 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/></svg>',
    security: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 9.5C8 19.3 5 15.5 5 11V6l7-3z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24"><path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0118 8.5a4.75 4.75 0 01-.5 9.5H7z"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/></svg>',
    design: '<svg viewBox="0 0 24 24"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>',
    seo: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>',
    care: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/></svg>'
  };
  const check = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
  const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const down = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';

  /* ---------- toast ---------- */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  /* ---------- tween numbers ---------- */
  function tween(el, to, { dur = 700, format = fmt } = {}) {
    const from = +el.dataset.val || 0;
    el.dataset.val = to;
    if (reduce || from === to) { el.textContent = format(to); return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = clamp((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = format(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- year ---------- */
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const burger = $(".burger");
  const bar = $(".progress span");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$(".mobile-menu a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  const navLinks = $$(".nav-links a");
  const sectionIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["services", "pricing", "benchmark", "builder", "process", "faq", "contact"].forEach((id) => {
    const s = document.getElementById(id);
    if (s) sectionIO.observe(s);
  });

  /* ---------- hero cursor light ---------- */
  const hero = $(".hero");
  if (hero && !reduce) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--cx", e.clientX - r.left + "px");
      hero.style.setProperty("--cy", e.clientY - r.top + "px");
    });
  }

  /* ---------- statement word reveal ---------- */
  const st = $("#statement");
  let words = [];
  if (st) {
    const hl = new Set(["doesn't."]);
    st.innerHTML = st.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="sw${hl.has(w) ? " hl" : ""}">${w}</span>`)
      .join(" ");
    words = $$(".sw", st);
    if (reduce) words.forEach((w) => (w.style.opacity = 1));
  }

  /* ---------- process line ---------- */
  const stepsEl = $("#steps");
  const stepItems = stepsEl ? $$(".step", stepsEl) : [];

  /* ---------- scroll handler ---------- */
  let ticking = false;
  function onScroll() {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    nav.classList.toggle("scrolled", sy > 24);
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? sy / max : 0})`;

    if (words.length && !reduce) {
      const r = st.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      const lit = p * (words.length + 2);
      words.forEach((w, i) => (w.style.opacity = (0.16 + 0.84 * clamp(lit - i, 0, 1)).toFixed(3)));
    }

    if (stepsEl) {
      const r = stepsEl.getBoundingClientRect();
      const p = clamp((vh * 0.8 - r.top) / (vh * 0.5), 0, 1);
      stepsEl.style.setProperty("--prog", p);
      stepItems.forEach((s, i) => s.classList.toggle("lit", p * 3 + 0.05 >= i));
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- reveal ---------- */
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        revealIO.unobserve(en.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  $$(".reveal").forEach((el) => revealIO.observe(el));

  /* ---------- counters ---------- */
  const countIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        $$("[data-count]", en.target).forEach((el) => {
          tween(el, +el.dataset.count, { dur: 1600, format: (v) => Math.round(v) });
        });
        countIO.unobserve(en.target);
      });
    },
    { threshold: 0.4 }
  );
  $$(".stat").forEach((s) => countIO.observe(s));

  /* ---------- spotlight ---------- */
  $$(".spot").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- uptime bars ---------- */
  const bars = $("#uptime-bars");
  if (bars) {
    bars.innerHTML = Array.from({ length: 30 }, (_, i) => {
      const h = i === 17 ? 62 : 86 + Math.round(Math.sin(i * 1.7) * 7 + 7);
      return `<i class="${i === 17 ? "warn" : ""}" style="height:${h}%;transition-delay:${i * 22}ms"></i>`;
    }).join("");
  }

  /* =========================================================
     PRICING
     ========================================================= */
  const tabsEl = $("#price-tabs");
  const tiersEl = $("#tiers");
  const introEl = $("#price-intro");
  const billingEl = $("#billing");
  const sw = $(".switch", billingEl);
  let current = 0;
  let annual = false;

  tabsEl.innerHTML =
    DATA.map(
      (c, i) =>
        `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="tiers" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${c.tab}</button>`
    ).join("") + '<span class="tab-ink" aria-hidden="true"></span>';
  const tabBtns = $$(".tab", tabsEl);
  const ink = $(".tab-ink", tabsEl);

  function moveInk() {
    const b = tabBtns[current];
    ink.style.left = b.offsetLeft + "px";
    ink.style.width = b.offsetWidth + "px";
  }

  function priceFor(t) {
    return recurring(t.unit) && annual ? Math.round(t.price * (1 - ANNUAL_OFF)) : t.price;
  }

  function marketHTML(t) {
    if (t.marketNote) return `<span>Typical: ${t.marketNote}</span>`;
    if (!t.market) return "";
    const [lo, hi] = t.market;
    const range = lo === hi ? `~${kfmt(lo)}` : `${kfmt(lo)}–${kfmt(hi)}`;
    return `<span>Typical market: <s>${range}${unitShort[t.unit] || ""}</s></span>`;
  }

  function saveHTML(t) {
    if (!t.market) return "";
    const p = priceFor(t);
    if (p >= t.market[0]) return "";
    const pct = Math.round((1 - p / t.market[0]) * 100);
    return `<span class="save-tag">${down}${pct}% under</span>`;
  }

  function renderTiers() {
    const c = DATA[current];
    introEl.textContent = c.intro;
    tiersEl.setAttribute("aria-labelledby", "tab-" + c.id);
    billingEl.hidden = !c.tiers.some((t) => recurring(t.unit));
    tiersEl.innerHTML = c.tiers
      .map((t, i) => {
        const p = priceFor(t);
        let per = unitLabel[t.unit];
        if (recurring(t.unit) && annual) per += ", billed yearly";
        return `
        <article class="tier${t.popular ? " popular" : ""}" style="--k:${i}">
          <div class="tier-top">
            <h3 class="tier-name">${t.name}</h3>
            ${t.popular ? '<span class="badge">Most popular</span>' : ""}
          </div>
          <p class="tier-blurb">${t.blurb}</p>
          <div class="tier-price"><span class="amt"><sup>$</sup>${p.toLocaleString("en-US")}</span><span class="per">${per}</span></div>
          ${t.monthly ? `<p class="tier-addon">+ $${t.monthly}/mo hosting &amp; usage</p>` : ""}
          <div class="tier-market">${marketHTML(t)}${saveHTML(t)}</div>
          <ul>${t.features.map((f) => `<li>${check}<span>${f}</span></li>`).join("")}</ul>
          <a href="#contact" class="btn ${t.popular ? "btn-primary" : "btn-ghost"} btn-block" data-enquire="${c.id}|${i}">Get ${t.name} ${arrow}</a>
        </article>`;
      })
      .join("");
  }

  function selectTab(i, focus) {
    current = i;
    tabBtns.forEach((b, j) => {
      b.setAttribute("aria-selected", j === i);
      b.tabIndex = j === i ? 0 : -1;
    });
    if (focus) tabBtns[i].focus();
    moveInk();
    const b = tabBtns[i];
    tabsEl.scrollTo({ left: b.offsetLeft - tabsEl.clientWidth / 2 + b.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
    renderTiers();
  }

  tabsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b) selectTab(+b.dataset.i);
  });
  tabsEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); selectTab((current + 1) % DATA.length, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); selectTab((current - 1 + DATA.length) % DATA.length, true); }
  });
  sw.addEventListener("click", () => {
    annual = !annual;
    sw.setAttribute("aria-checked", annual);
    renderTiers();
  });

  // service cards + footer links jump to a pricing tab
  $$("[data-cat]").forEach((a) =>
    a.addEventListener("click", () => {
      const i = DATA.findIndex((c) => c.id === a.dataset.cat);
      if (i > -1) selectTab(i);
    })
  );

  renderTiers();
  requestAnimationFrame(moveInk);
  window.addEventListener("resize", moveInk);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInk);

  /* =========================================================
     BENCHMARK CHART
     ========================================================= */
  const benchEl = $("#bench");
  const tip = $("#tip");
  const findTier = (cid, name) => {
    const c = DATA.find((d) => d.id === cid);
    return c && c.tiers.find((t) => t.name === name);
  };
  const benchRows = BENCH.map(([cid, name, label]) => ({ t: findTier(cid, name), label })).filter((r) => r.t && r.t.market);

  benchEl.innerHTML = benchRows
    .map(({ t, label }, i) => {
      const [lo, hi] = t.market;
      const max = hi * 1.1;
      const pc = (v) => ((v / max) * 100).toFixed(2) + "%";
      return `
      <div class="b-row" role="row" tabindex="0" data-i="${i}">
        <div class="b-label" role="rowheader">${label}<small>${t.name} plan</small></div>
        <div class="b-track" role="cell" aria-label="TretaWeb ${fmt(t.price)}; typical market ${fmt(lo)} to ${fmt(hi)}">
          <span class="b-axis"></span>
          <span class="b-range" style="left:${pc(lo)};width:${(((hi - lo) / max) * 100).toFixed(2)}%;transition-delay:${i * 80}ms"></span>
          <span class="b-dot" data-left="${pc(t.price)}" style="transition-delay:${i * 80 + 200}ms"></span>
          <span class="b-val" data-left="${pc(t.price)}">${fmt(t.price)}</span>
          <span class="b-ends" style="left:${pc(lo)};transform:translateX(-50%)">${kfmt(lo)}</span>
          <span class="b-ends" style="left:${pc(hi)};transform:translateX(-50%)">${kfmt(hi)}</span>
        </div>
      </div>`;
    })
    .join("");

  // slide dots in once revealed
  const benchIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        $$(".b-dot, .b-val", en.target).forEach((d) => (d.style.left = d.dataset.left));
        benchIO.unobserve(en.target);
      });
    },
    { threshold: 0.2 }
  );
  benchIO.observe(benchEl);

  function tipHTML({ t, label }) {
    const [lo, hi] = t.market;
    const pct = Math.round((1 - t.price / lo) * 100);
    return `<b>${label}</b>
      <div class="tr"><span><i style="background:#E53935"></i>TretaWeb</span><span>${fmt(t.price)}</span></div>
      <div class="tr"><span><i style="background:rgba(255,255,255,.35)"></i>Typical market</span><span>${fmt(lo)}–${fmt(hi)}</span></div>
      <div class="tsave">${pct}% under the market low</div>`;
  }
  function placeTip(x, y) {
    const r = tip.getBoundingClientRect();
    let left = x + 16, top = y + 16;
    if (left + r.width > window.innerWidth - 12) left = x - r.width - 16;
    if (top + r.height > window.innerHeight - 12) top = y - r.height - 16;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  $$(".b-row", benchEl).forEach((row) => {
    const d = benchRows[+row.dataset.i];
    row.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      tip.innerHTML = tipHTML(d);
      tip.classList.add("show");
      placeTip(e.clientX, e.clientY);
    });
    row.addEventListener("pointermove", (e) => placeTip(e.clientX, e.clientY));
    row.addEventListener("pointerleave", () => tip.classList.remove("show"));
    row.addEventListener("focus", () => {
      tip.innerHTML = tipHTML(d);
      tip.classList.add("show");
      const r = row.getBoundingClientRect();
      placeTip(r.left + r.width * 0.5, r.top + r.height * 0.6);
    });
    row.addEventListener("blur", () => tip.classList.remove("show"));
  });
  window.addEventListener("scroll", () => tip.classList.remove("show"), { passive: true });

  /* =========================================================
     QUOTE BUILDER
     ========================================================= */
  const listEl = $("#builder-list");
  const sel = {};
  const qty = {};
  const qtyCfg = {
    user: { min: 5, max: 100, def: 10, label: (n) => `${n} users` },
    workload: { min: 1, max: 10, def: 1, label: (n) => `${n} workload${n > 1 ? "s" : ""}` }
  };

  listEl.innerHTML = DATA.map(
    (c) => `
    <div class="q-row" data-c="${c.id}">
      <div class="q-name"><span class="ico">${catIcons[c.id] || ""}</span><span>${c.tab}<small>from ${fmt(Math.min(...c.tiers.map((t) => t.price)))}</small></span></div>
      <div class="seg" role="group" aria-label="${c.tab} plan">
        <button type="button" class="none" aria-pressed="true" data-t="-1">None</button>
        ${c.tiers.map((t, i) => `<button type="button" aria-pressed="false" data-t="${i}">${t.name}</button>`).join("")}
      </div>
      <div class="seats">
        <span class="seats-label">Quantity</span>
        <input class="range" type="range" aria-label="${c.tab} quantity" />
        <output></output>
      </div>
    </div>`
  ).join("");

  function syncRange(row, c) {
    const t = c.tiers[sel[c.id]];
    const seats = $(".seats", row);
    const cfg = t && qtyCfg[t.unit];
    seats.style.display = cfg ? "" : "none";
    if (!cfg) return;
    const input = $("input", seats);
    input.min = cfg.min;
    input.max = cfg.max;
    if (!qty[c.id] || qty[c.id] < cfg.min || qty[c.id] > cfg.max) qty[c.id] = cfg.def;
    input.value = qty[c.id];
    $(".seats-label", seats).textContent = t.unit === "user" ? "Team size" : "Workloads";
    $("output", seats).textContent = cfg.label(qty[c.id]);
    input.style.setProperty("--p", ((qty[c.id] - cfg.min) / (cfg.max - cfg.min)) * 100 + "%");
  }

  $$(".q-row", listEl).forEach((row) => {
    const c = DATA.find((d) => d.id === row.dataset.c);
    sel[c.id] = -1;
    $(".seg", row).addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      sel[c.id] = +b.dataset.t;
      $$("button", row).forEach((x) => x.setAttribute("aria-pressed", x === b));
      row.classList.toggle("on", sel[c.id] > -1);
      syncRange(row, c);
      recalc();
    });
    $("input", row).addEventListener("input", (e) => {
      qty[c.id] = +e.target.value;
      syncRange(row, c);
      recalc();
    });
    syncRange(row, c);
  });

  const out = {
    once: $("#sum-once"),
    month: $("#sum-month"),
    year: $("#sum-year"),
    market: $("#sum-market"),
    save: $("#sum-save"),
    saveWrap: $("#sum-save-wrap"),
    items: $("#sum-items"),
    send: $("#send-quote")
  };
  let quoteLines = [];

  function recalc() {
    let once = 0, month = 0, mOnce = 0, mMonth = 0;
    const items = [];
    quoteLines = [];
    DATA.forEach((c) => {
      const i = sel[c.id];
      if (i == null || i < 0) return;
      const t = c.tiers[i];
      const q = qtyCfg[t.unit] ? qty[c.id] || qtyCfg[t.unit].def : 1;
      const cost = t.price * q;
      const low = t.market ? t.market[0] * q : cost;
      let priceText;
      if (recurring(t.unit)) {
        month += cost; mMonth += low;
        priceText = fmt(cost) + "/mo";
      } else {
        once += cost; mOnce += low;
        priceText = fmt(cost);
      }
      if (t.monthly) { month += t.monthly; mMonth += t.monthly; priceText += ` + ${fmt(t.monthly)}/mo`; }
      const qtyText = qtyCfg[t.unit] ? ` × ${qtyCfg[t.unit].label(q)}` : "";
      items.push(`<li><span>${c.tab} · ${t.name}${qtyText}</span><span>${priceText}</span></li>`);
      quoteLines.push(`- ${c.name}: ${t.name}${qtyText} (${priceText})`);
    });
    const year = once + month * 12;
    const mYear = mOnce + mMonth * 12;
    const save = Math.max(0, mYear - year);
    tween(out.once, once);
    tween(out.month, month);
    tween(out.year, year);
    tween(out.market, mYear);
    tween(out.save, save);
    out.saveWrap.classList.toggle("zero", save === 0);
    out.items.innerHTML = items.length ? items.join("") : '<li class="empty">Nothing picked yet. Choose a plan on the left.</li>';
    out.send.disabled = !items.length;
    if (items.length) {
      quoteLines.push("", `One-time: ${fmt(once)} | Monthly: ${fmt(month)} | First year: ${fmt(year)}`);
    }
  }
  recalc();

  /* =========================================================
     CONTACT
     ========================================================= */
  const form = $("#contact-form");
  const F = (n) => form.elements.namedItem(n);
  const needs = $("#need-checks");
  needs.innerHTML = DATA.map(
    (c) => `<label class="check"><input type="checkbox" name="need" value="${c.tab}" /><span>${c.tab}</span></label>`
  ).join("");

  function tickNeed(tab) {
    const box = $$('input[name="need"]', needs).find((x) => x.value === tab);
    if (box) box.checked = true;
  }

  out.send.addEventListener("click", () => {
    DATA.forEach((c) => { if (sel[c.id] > -1) tickNeed(c.tab); });
    F("message").value = "Quote from the TretaWeb quote builder:\n" + quoteLines.join("\n") + "\n\nA bit about our project:\n";
    F("budget").value = "Monthly plan";
    const once = +out.once.dataset.val || 0;
    if (once > 0) F("budget").value = once < 2000 ? "Under $2,000" : once < 10000 ? "$2,000 – $10,000" : once < 40000 ? "$10,000 – $40,000" : "$40,000+";
    document.getElementById("contact").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setTimeout(() => F("name").focus({ preventScroll: true }), 700);
    toast("Your quote is in the form. Add your details and send.");
  });

  // tier "Get X" buttons
  tiersEl.addEventListener("click", (e) => {
    const a = e.target.closest("[data-enquire]");
    if (!a) return;
    const [cid, i] = a.dataset.enquire.split("|");
    const c = DATA.find((d) => d.id === cid);
    const t = c.tiers[+i];
    tickNeed(c.tab);
    const p = priceFor(t);
    const line = `I'm interested in ${c.name}: ${t.name} (${fmt(p)} ${unitLabel[t.unit]}${recurring(t.unit) && annual ? ", yearly" : ""}).`;
    if (!F("message").value.includes(line)) F("message").value = (F("message").value ? F("message").value + "\n" : "") + line;
    setTimeout(() => F("name").focus({ preventScroll: true }), 700);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = F("name").value.trim();
    const email = F("email").value.trim();
    let ok = true;
    [["name", !!name], ["email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)]].forEach(([f, valid]) => {
      F(f).closest(".field").classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      toast("Please add your name and a valid email.");
      (name ? F("email") : F("name")).focus();
      return;
    }
    const needList = $$('input[name="need"]:checked', needs).map((x) => x.value);
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      F("company").value.trim() ? `Company: ${F("company").value.trim()}` : "",
      `Budget: ${F("budget").value}`,
      needList.length ? `Services: ${needList.join(", ")}` : "",
      "",
      F("message").value.trim()
    ].filter((l, i, arr) => l !== "" || (i > 0 && arr[i - 1] !== "")).join("\n");
    const subject = `Project enquiry: ${F("company").value.trim() || name}`;
    window.location.href = `mailto:hello@tretaweb.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Opening your email app…");
  });

  onScroll();
})();
