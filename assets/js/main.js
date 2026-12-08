/* TretaWeb — page interactions */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PILLARS = window.TRETA_PILLARS || [];
  const CATS = window.TRETA_PRICING || [];
  const KIT = window.TRETA_KIT;
  const BENCH = window.TRETA_BENCH || [];
  const EMAIL = "sandeep@tretaworld.com";
  const WA_NUMBER = "971529729294";
  const STORE_KEY = "tretaweb-quote";
  const YEARLY_OFF = 0.15;
  const SPLIT_FROM = 3000;

  /* ---------- helpers ---------- */
  const num = (n) => Math.round(n).toLocaleString("en-US");
  const fmt = (n) => "AED " + num(n);
  const k = (n) => {
    if (n < 1000) return String(n);
    const v = n / 1000;
    return (v >= 100 || Number.isInteger(v) ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")) + "k";
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pillar = (n) => PILLARS.find((p) => p.n === n) || { color: "#cf2a1e", ink: "#a8221a", name: "" };
  const cat = (id) => CATS.find((c) => c.id === id);
  const tier = (id, name) => { const c = cat(id); return c ? c.tiers.find((t) => t.name === name) : null; };
  const per = (t) => (t.unit === "mo" ? "/mo" : "");
  const under = (t) => (t.market && t.price < t.market[0] ? Math.round((1 - t.price / t.market[0]) * 100) : 0);
  const marketText = (t) => {
    if (t.marketNote) return t.marketNote;
    if (!t.market) return "";
    const [lo, hi] = t.market;
    return lo === hi ? `Typical UAE: from ${fmt(lo)}${per(t)}` : `Typical UAE: ${fmt(lo)}–${num(hi)}${per(t)}`;
  };
  const budgetFor = (price, unit) => {
    if (unit === "mo") return "Monthly plan";
    if (price < 5000) return "Under AED 5,000";
    if (price < 20000) return "AED 5,000 – 20,000";
    if (price < 60000) return "AED 20,000 – 60,000";
    return "AED 60,000+";
  };
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  function openWA(text) {
    const a = document.createElement("a");
    a.href = waLink(text);
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function tweenText(el, to, show) {
    if (!el) return;
    const from = el._v || 0;
    el._v = to;
    cancelAnimationFrame(el._raf);
    clearTimeout(el._t);
    if (reduce || from === to) { el.textContent = show(to); return; }
    const t0 = performance.now(), d = 450;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3);
      el.textContent = show(from + (to - from) * e);
      if (p < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
    el._t = setTimeout(() => { el.textContent = show(el._v); }, d + 80); // settle even if rAF is paused
  }

  let toastT = 0;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove("show"), 3800);
  }

  /* ---------- contact form helpers ---------- */
  const form = $("#contact-form");
  const F = (n) => (form ? form.elements.namedItem(n) : null);

  function prefill({ message, needs = [], budget }) {
    if (!form) return;
    if (message && F("message")) F("message").value = message;
    const sel = F("budget");
    if (budget && sel) {
      const opt = Array.from(sel.options).find((o) => o.text === budget);
      if (opt) sel.value = opt.value;
    }
    needs.forEach((id) => {
      const cb = form.querySelector(`input[name="need"][value="${id}"]`);
      if (cb) cb.checked = true;
    });
  }

  /* ---------- static renders ---------- */
  set("#pillars", PILLARS.map((p) => `<li><span class="dot" style="--c:${p.color}"></span>${esc(p.name)}</li>`).join(""));

  set("#service-rows", CATS.map((c, i) => {
    const p = pillar(c.pillar);
    const low = c.tiers.reduce((a, t) => (t.price < a.price ? t : a));
    return `<a class="row reveal" href="#pricing" data-tab="${c.id}" style="--c:${p.color};--ct:${p.ink};--d:${i % 3}">
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      <span class="ttl">${esc(c.name)}</span>
      <span class="desc">${esc(c.line)}</span>
      <span class="tag"><span class="dot"></span>${esc(p.name)}</span>
      <span class="from">From <b>${fmt(low.price)}${per(low)}</b></span>
      <span class="arr" aria-hidden="true">→</span>
    </a>`;
  }).join(""));

  set("#footer-services", CATS.map((c) => `<a class="flink" href="#pricing" data-tab="${c.id}">${esc(c.name)}</a>`).join(""));

  set("#need-checks", CATS.map((c) =>
    `<label class="chk"><input type="checkbox" name="need" value="${c.id}"><span><i class="dot" style="--c:${pillar(c.pillar).color}"></i>${esc(c.tab)}</span></label>`
  ).join(""));

  /* hero "I need" shortcuts: jump straight to the right pricing tab */
  const NEEDS = [["web", "A website"], ["apps", "A mobile app"], ["design", "A brand"], ["managed", "IT support"], ["security", "Security"], ["ai", "AI & automation"]];
  set("#need-chips", NEEDS.filter(([id]) => cat(id)).map(([id, label]) =>
    `<a class="chip" href="#pricing" data-tab="${id}"><i class="dot" style="--c:${pillar(cat(id).pillar).color}"></i>${esc(label)}</a>`
  ).join(""));

  /* client proof: only rendered once real entries exist in data.js */
  const PROOF = window.TRETA_PROOF || [];
  const proofSec = $("#proof");
  if (proofSec && PROOF.length) {
    set("#proof-grid", PROOF.map((p, i) =>
      `<figure class="proof reveal" style="--d:${i % 3}">
        ${p.result ? `<div class="proof-result">${esc(p.result)}</div>` : ""}
        <blockquote>“${esc(p.quote)}”</blockquote>
        <figcaption><b>${esc(p.name)}</b>${esc([p.role, p.company].filter(Boolean).join(", "))}</figcaption>
      </figure>`
    ).join(""));
    proofSec.hidden = false;
  }

  /* ---------- launch kit ---------- */
  if (KIT) {
    let separate = 0;
    const rows = KIT.items.map(([cid, tname, months]) => {
      const c = cat(cid), t = tier(cid, tname);
      if (!c || !t) return "";
      const qty = months || 1;
      const cost = t.price * qty;
      separate += cost;
      const meta = t.unit === "mo" ? `${c.name} · ${qty} months` : c.name;
      return `<li><span class="dot" style="--c:${pillar(c.pillar).color}"></span><span class="k-name">${esc(tname)}<small>${esc(meta)}</small></span><span class="k-price">${fmt(cost)}</span></li>`;
    }).join("");
    set("#kit-list", rows);
    set("#kit-was", fmt(separate));
    set("#kit-save", fmt(separate - KIT.price));

    const cta = $("#kit-cta");
    if (cta) cta.addEventListener("click", () => {
      prefill({
        message: `I'd like the ${KIT.name} (${fmt(KIT.price)}): ${KIT.items.map((i) => i[1]).join(", ")}.`,
        needs: KIT.items.map((i) => i[0]),
        budget: budgetFor(KIT.price, "once")
      });
    });
  }

  /* ---------- pricing ---------- */
  const tabsEl = $("#price-tabs");
  const tiersEl = $("#tiers");
  const introEl = $("#price-intro");
  const billing = $("#billing");
  const sw = billing ? $(".switch", billing) : null;
  let current = CATS.length ? CATS[0].id : null;
  let yearly = false;

  function moveInk() {
    if (!tabsEl) return;
    const ink = $(".tab-ink", tabsEl);
    const b = $(`.tab[data-id="${current}"]`, tabsEl);
    if (!ink || !b) return;
    ink.style.width = b.offsetWidth + "px";
    ink.style.transform = `translateX(${b.offsetLeft}px)`;
  }

  function renderTiers() {
    const c = cat(current);
    if (!c || !tiersEl) return;
    const p = pillar(c.pillar);
    tiersEl.innerHTML = c.tiers.map((t, i) => {
      const mo = t.unit === "mo";
      const price = mo && yearly ? t.price * (1 - YEARLY_OFF) : t.price;
      const unitLabel = mo ? (yearly ? "per month, billed yearly" : "per month") : "one-time";
      const alt = [];
      if (mo && yearly) alt.push(`${fmt(price * 12)} a year, you save ${fmt(t.price * 12 * YEARLY_OFF)}`);
      else if (mo) alt.push("Month to month. Cancel anytime.");
      if (!mo && t.price >= SPLIT_FROM) alt.push(`or 3 × ${fmt(Math.ceil(t.price / 3))}, 0% interest`);
      if (t.monthly) alt.push(`+ ${fmt(t.monthly)}/mo hosting`);
      const u = under(t);
      const mk = marketText(t);
      const market = mk || u
        ? `<div class="t-market">${u ? `<span class="under"><span class="dot" style="--c:currentColor"></span>${u}% under</span>` : ""}<span>${esc(mk)}</span></div>`
        : "";
      return `<article class="tier spot${t.popular ? " pop" : ""}" style="--c:${p.color};--i:${i}">
        <div class="t-top"><h3 class="t-name">${esc(t.name)}</h3>${t.popular ? '<span class="t-badge">Most picked</span>' : ""}</div>
        <p class="t-blurb">${esc(t.blurb)}</p>
        <div class="t-price"><span class="cur">AED</span><b>${num(price)}</b><span class="per">${unitLabel}</span></div>
        <p class="t-alt">${alt.join(" · ")}</p>
        ${market}
        <ul class="t-feats">${t.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <a href="#contact" class="btn ${t.popular ? "btn-light" : "btn-out"} btn-block" data-enquire="${c.id}|${esc(t.name)}">Choose ${esc(t.name)} <span class="arr" aria-hidden="true">→</span></a>
        <a class="t-ask" href="${waLink(`Hello TretaWeb, I have a question about ${t.name} (${c.name}, from ${fmt(t.price)}${per(t)}).`)}" target="_blank" rel="noopener">Questions? Ask on WhatsApp</a>
      </article>`;
    }).join("");
  }

  function selectTab(id) {
    const c = cat(id);
    if (!c) return;
    current = id;
    if (tabsEl) {
      $$(".tab", tabsEl).forEach((b) => {
        const on = b.dataset.id === id;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        if (on) {
          const l = b.offsetLeft, r = l + b.offsetWidth;
          if (l < tabsEl.scrollLeft || r > tabsEl.scrollLeft + tabsEl.clientWidth) {
            tabsEl.scrollTo({ left: Math.max(0, l - 24), behavior: reduce ? "auto" : "smooth" });
          }
        }
      });
    }
    if (tiersEl) tiersEl.setAttribute("aria-labelledby", "tab-" + id);
    if (introEl) introEl.textContent = c.intro;
    if (billing) billing.hidden = !c.tiers.some((t) => t.unit === "mo");
    renderTiers();
    moveInk();
  }

  if (tabsEl) {
    tabsEl.innerHTML = CATS.map((c) =>
      `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="tiers" aria-selected="false" tabindex="-1" data-id="${c.id}"><span class="dot" style="--c:${pillar(c.pillar).color}"></span>${esc(c.tab)}</button>`
    ).join("") + '<span class="tab-ink" aria-hidden="true"></span>';

    tabsEl.addEventListener("click", (e) => {
      const b = e.target.closest(".tab");
      if (b) selectTab(b.dataset.id);
    });
    tabsEl.addEventListener("keydown", (e) => {
      const tabs = $$(".tab", tabsEl);
      const i = tabs.findIndex((t) => t.dataset.id === current);
      let j = null;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      selectTab(tabs[j].dataset.id);
      tabs[j].focus();
    });
  }

  if (sw) sw.addEventListener("click", () => {
    yearly = !yearly;
    sw.setAttribute("aria-checked", String(yearly));
    renderTiers();
  });

  if (current) selectTab(current);
  window.addEventListener("resize", moveInk);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInk);

  /* links that open a pricing tab, and "Choose" buttons */
  document.addEventListener("click", (e) => {
    const tabLink = e.target.closest("a[data-tab]");
    if (tabLink) selectTab(tabLink.dataset.tab);

    const en = e.target.closest("[data-enquire]");
    if (en) {
      const [cid, tname] = en.dataset.enquire.split("|");
      const c = cat(cid), t = tier(cid, tname);
      if (c && t) prefill({
        message: `I'm interested in ${c.name}: ${t.name} (from ${fmt(t.price)}${per(t)}).`,
        needs: [cid],
        budget: budgetFor(t.price, t.unit)
      });
    }
  });

  /* ---------- benchmark ---------- */
  const bench = $("#bench");
  const tip = $("#tip");
  const benchRows = BENCH.map(([cid, tname, label]) => ({ c: cat(cid), t: tier(cid, tname), label }))
    .filter((r) => r.c && r.t && r.t.market);

  if (bench) {
    bench.innerHTML = benchRows.map(({ c, t, label }, i) => {
      const [lo, hi] = t.market;
      const max = hi * 1.1;
      const pc = (v) => (v / max) * 100;
      return `<div class="b-row" role="row" tabindex="0" style="--i:${i}" data-i="${i}">
        <div class="b-label" role="rowheader"><span>${esc(label)}</span><small>${esc(c.name)}</small></div>
        <div class="b-track" role="cell" aria-label="Typical UAE range ${fmt(lo)} to ${fmt(hi)}${per(t)}">
          <span class="b-axis"></span>
          <span class="b-range" style="left:${pc(lo).toFixed(2)}%;width:${(pc(hi) - pc(lo)).toFixed(2)}%"></span>
          <span class="b-dot" style="left:${pc(t.price).toFixed(2)}%"></span>
        </div>
        <div class="b-val" role="cell"><b>${fmt(t.price)}${per(t)}</b><span class="b-ends">vs AED ${k(lo)}–${k(hi)}</span></div>
      </div>`;
    }).join("");
  }

  function placeTip(x, y) {
    const r = tip.getBoundingClientRect();
    let left = x + 16, top = y + 16;
    if (left + r.width > window.innerWidth - 12) left = x - r.width - 16;
    if (top + r.height > window.innerHeight - 12) top = y - r.height - 16;
    tip.style.left = Math.max(12, left) + "px";
    tip.style.top = Math.max(12, top) + "px";
  }
  function showTip(row, x, y) {
    const d = benchRows[+row.dataset.i];
    if (!d || !tip) return;
    const { t, label } = d;
    tip.innerHTML = `<strong>${esc(label)}</strong>
      <div class="tt-row"><span>TretaWeb</span><b>${fmt(t.price)}${per(t)}</b></div>
      <div class="tt-row"><span>Typical UAE</span><b>${fmt(t.market[0])}–${num(t.market[1])}${per(t)}</b></div>
      <div class="tt-row good"><span>Under the low end</span><b>${under(t)}%</b></div>`;
    tip.classList.add("show");
    placeTip(x, y);
  }
  const hideTip = () => tip && tip.classList.remove("show");

  if (bench && tip) {
    let active = null;
    bench.addEventListener("pointermove", (e) => {
      const row = e.target.closest(".b-row");
      if (!row) { hideTip(); active = null; return; }
      if (row !== active) { active = row; showTip(row, e.clientX, e.clientY); }
      else placeTip(e.clientX, e.clientY);
    });
    bench.addEventListener("pointerleave", () => { active = null; hideTip(); });
    bench.addEventListener("focusin", (e) => {
      const row = e.target.closest(".b-row");
      if (!row) return;
      const r = row.getBoundingClientRect();
      showTip(row, r.left + r.width * 0.45, r.bottom - 8);
    });
    bench.addEventListener("focusout", hideTip);
    window.addEventListener("scroll", () => { if (tip.classList.contains("show") && !bench.contains(document.activeElement)) hideTip(); }, { passive: true });
  }

  /* ---------- quote builder ---------- */
  const list = $("#builder-list");
  const sendBtn = $("#send-quote");
  const emailBtn = $("#email-quote");
  const copyBtn = $("#copy-quote");
  const picks = {};
  let quote = { items: [], once: 0, month: 0, year: 0 };

  function recalc() {
    let once = 0, month = 0, mOnce = 0, mMonth = 0;
    const items = [];
    CATS.forEach((c) => {
      const i = picks[c.id];
      if (i == null || i < 0) return;
      const t = c.tiers[i];
      const lo = t.market ? Math.max(t.market[0], t.price) : t.price;
      if (t.unit === "mo") { month += t.price; mMonth += lo; }
      else { once += t.price; mOnce += lo; }
      if (t.monthly) { month += t.monthly; mMonth += t.monthly; }
      items.push({ c, t });
    });
    const year = once + month * 12;
    const mYear = mOnce + mMonth * 12;
    const save = Math.max(0, mYear - year);

    tweenText($("#sum-once"), once, fmt);
    tweenText($("#sum-month"), month, fmt);
    tweenText($("#sum-year"), year, fmt);
    tweenText($("#sum-market"), mYear, fmt);
    tweenText($("#sum-save"), save, fmt);
    const wrap = $("#sum-save-wrap");
    if (wrap) wrap.classList.toggle("zero", save <= 0);

    const split = $("#sum-split");
    if (split) {
      split.textContent = once >= SPLIT_FROM
        ? `Or pay the one-time part as 3 × ${fmt(Math.ceil(once / 3))}, 0% interest.`
        : once > 0 ? `Pay in 3 is available from ${fmt(SPLIT_FROM)}.` : "";
    }

    set("#sum-items", items.length
      ? items.map(({ c, t }) =>
          `<li><i class="dot" style="--c:${pillar(c.pillar).color}"></i><span>${esc(c.name)} · ${esc(t.name)}</span><b>${fmt(t.price)}${per(t)}${t.monthly ? ` + ${num(t.monthly)}/mo` : ""}</b></li>`
        ).join("")
      : '<li class="empty">Nothing picked yet.</li>');

    [sendBtn, emailBtn, copyBtn].forEach((b) => { if (b) b.disabled = !items.length; });
    quote = { items, once, month, year };
  }

  function quoteText() {
    const lines = quote.items.map(({ c, t }) =>
      `- ${c.name}: ${t.name} (${fmt(t.price)}${per(t)}${t.monthly ? ` + ${fmt(t.monthly)}/mo` : ""})`
    );
    return [
      "Quote builder estimate:",
      ...lines,
      "",
      `One-time: ${fmt(quote.once)}`,
      `Monthly: ${fmt(quote.month)}`,
      `First-year total: ${fmt(quote.year)} (excl. 5% VAT)`
    ].join("\n");
  }

  /* picks are kept on this device and can be shared as ?q=web:1,apps:1 */
  const pickString = () => Object.keys(picks).filter((id) => picks[id] >= 0).map((id) => `${id}:${picks[id]}`).join(",");
  function saveQuote() {
    try { localStorage.setItem(STORE_KEY, pickString()); } catch (e) { /* storage unavailable */ }
  }
  function applyPicks(str) {
    if (!str || !list) return 0;
    let n = 0;
    str.split(",").forEach((part) => {
      const [id, raw] = part.split(":");
      const c = cat(id), i = parseInt(raw, 10);
      if (!c || !(i >= 0 && i < c.tiers.length)) return;
      picks[id] = i;
      n++;
      $$(`.seg button[data-c="${id}"]`, list).forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.t === i)));
    });
    return n;
  }

  if (list) {
    list.innerHTML = CATS.map((c) => {
      const p = pillar(c.pillar);
      const btns = [`<button type="button" aria-pressed="true" data-c="${c.id}" data-t="-1"><b>None</b><small>Not needed</small></button>`]
        .concat(c.tiers.map((t, i) =>
          `<button type="button" aria-pressed="false" data-c="${c.id}" data-t="${i}"><b>${esc(t.name)}</b><small>${fmt(t.price)}${per(t)}${t.monthly ? ` + ${num(t.monthly)}/mo` : ""}</small></button>`
        )).join("");
      return `<div class="q-cat">
        <div class="q-name"><span class="dot" style="--c:${p.color}"></span><div><b>${esc(c.name)}</b><small>${esc(p.name)}</small></div></div>
        <div class="seg" role="group" aria-label="${esc(c.name)}">${btns}</div>
      </div>`;
    }).join("");

    list.addEventListener("click", (e) => {
      const b = e.target.closest(".seg button");
      if (!b) return;
      picks[b.dataset.c] = +b.dataset.t;
      $$(`.seg button[data-c="${b.dataset.c}"]`, list).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      recalc();
      saveQuote();
    });
  }

  let shared = "";
  let stored = "";
  try { shared = new URLSearchParams(window.location.search).get("q") || ""; } catch (e) { /* old browser */ }
  try { stored = localStorage.getItem(STORE_KEY) || ""; } catch (e) { /* storage unavailable */ }
  const loadedShared = applyPicks(shared) > 0;
  if (!loadedShared) applyPicks(stored);
  recalc();
  if (loadedShared) {
    saveQuote();
    const goToBuilder = () => { const b = $("#builder"); if (b) b.scrollIntoView({ behavior: "instant" }); };
    if (document.readyState === "complete") goToBuilder();
    else window.addEventListener("load", goToBuilder, { once: true });
    setTimeout(() => toast("Shared quote loaded. Change anything you like."), 600);
  }

  if (sendBtn) sendBtn.addEventListener("click", () => {
    if (!quote.items.length) return;
    openWA(`Hello TretaWeb, I'd like a fixed quote for this:\n\n${quoteText()}`);
  });

  if (emailBtn) emailBtn.addEventListener("click", () => {
    if (!quote.items.length) return;
    prefill({
      message: quoteText(),
      needs: quote.items.map((i) => i.c.id),
      budget: quote.once > 0 ? budgetFor(quote.once, "once") : "Monthly plan"
    });
    const contact = $("#contact");
    if (contact) contact.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    toast("Quote added to the form. Add your name, then send.");
  });

  if (copyBtn) copyBtn.addEventListener("click", () => {
    if (!quote.items.length) return;
    const url = `${window.location.origin}${window.location.pathname}?q=${encodeURIComponent(pickString())}#builder`;
    const done = () => toast("Link copied. Share it with your co-founder or team.");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done, () => window.prompt("Copy this link:", url));
    } else {
      window.prompt("Copy this link:", url);
    }
  });

  /* ---------- contact form ---------- */
  /* Two ways to send: WhatsApp (needs a name only) or email (needs a valid email too). */
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const via = e.submitter && e.submitter.value === "email" ? "email" : "wa";
    const note = $("#form-note");
    const name = F("name"), email = F("email"), company = F("company");
    const nameV = name.value.trim(), emailV = email.value.trim(), companyV = company ? company.value.trim() : "";
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailV);
    const badName = !nameV;
    const badEmail = via === "email" ? !validEmail : emailV !== "" && !validEmail;
    name.closest(".field").classList.toggle("err", badName);
    email.closest(".field").classList.toggle("err", badEmail);
    if (badName || badEmail) {
      const msg = badName && badEmail ? "Please add your name and a valid email."
        : badName ? "Please add your name."
        : emailV ? "Please check your email address."
        : "Add your email, or send on WhatsApp instead.";
      if (note) { note.textContent = msg; note.className = "fine light err"; }
      (badName ? name : email).focus();
      return;
    }
    const needs = $$('input[name="need"]:checked', form).map((i) => (cat(i.value) || {}).name).filter(Boolean);
    const body = [
      `Name: ${nameV}`,
      emailV ? `Email: ${emailV}` : "",
      `Company: ${companyV || "-"}`,
      `Budget: ${F("budget").value}`,
      `Needs: ${needs.join(", ") || "-"}`,
      "",
      F("message").value.trim()
    ].filter((line, i) => line !== "" || i === 5).join("\n");

    if (via === "wa") {
      openWA(`Hello TretaWeb,\n\n${body}`);
      if (note) { note.textContent = "WhatsApp is opening with your message. Just press send."; note.className = "fine light ok"; }
      return;
    }
    const subject = `TretaWeb enquiry from ${nameV}${companyV ? ` (${companyV})` : ""}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (note) { note.textContent = `Opening your email app. If nothing opens, write to ${EMAIL}.`; note.className = "fine light ok"; }
  });

  /* ---------- counters ---------- */
  function runCount(el) {
    const to = +el.dataset.count;
    if (reduce) { el.textContent = num(to); return; }
    const t0 = performance.now(), d = 1400;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3);
      el.textContent = num(to * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => { el.textContent = num(to); }, d + 100);
  }

  /* ---------- headline word reveal ---------- */
  /* Each word is wrapped in a mask and rises into place. The heading keeps
     its full text as an aria-label, so screen readers hear one sentence. */
  function splitWords(h) {
    const label = h.textContent.replace(/\s+/g, " ").trim();
    let wi = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((ch) => {
        if (ch.nodeType === 1) { walk(ch); return; }
        if (ch.nodeType !== 3) return;
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          const inner = document.createElement("span");
          w.className = "w";
          w.setAttribute("aria-hidden", "true");
          inner.textContent = part;
          inner.style.setProperty("--wi", wi++);
          w.appendChild(inner);
          frag.appendChild(w);
        });
        ch.replaceWith(frag);
      });
    };
    walk(h);
    h.setAttribute("aria-label", label);
    h.classList.add("sw");
    /* the words carry the motion now, so the heading itself should not also fade in */
    const host = h.closest(".reveal");
    if (host === h) h.classList.remove("reveal");
    else if (host) {
      host.classList.remove("reveal");
      Array.from(host.children).forEach((c) => { if (c !== h) c.classList.add("reveal"); });
    }
  }
  const splitHeads = reduce ? [] : $$(".hero h1, main h2");
  splitHeads.forEach(splitWords);

  /* ---------- reveal + counters on scroll ---------- */
  const counters = $$("[data-count]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach((el) => io.observe(el));

    const hio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("on");
        hio.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    splitHeads.forEach((h) => hio.observe(h));

    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        runCount(en.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
    splitHeads.forEach((h) => h.classList.add("on"));
    counters.forEach((el) => { el.textContent = num(+el.dataset.count); });
  }

  /* ---------- pointer polish (mouse and trackpad only) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    /* card spotlight follows the cursor */
    document.addEventListener("pointermove", (e) => {
      const s = e.target.closest && e.target.closest(".spot");
      if (!s) return;
      const r = s.getBoundingClientRect();
      s.style.setProperty("--mx", `${e.clientX - r.left}px`);
      s.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    /* key buttons lean a few pixels toward the cursor */
    if (!reduce) $$(".mag").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `translate(${(x * 14).toFixed(1)}px, ${(y * 10).toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- reading progress ---------- */
  const prog = $(".progress");
  const setProg = () => {
    if (!prog) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.setProperty("--p", max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) : "0");
  };
  window.addEventListener("scroll", setProg, { passive: true });
  window.addEventListener("resize", setProg);
  setProg();

  /* ---------- Dubai clock (GST is UTC+4 all year, no daylight saving) ---------- */
  const clocks = $$(".dxb");
  if (clocks.length) {
    const tick = () => {
      const t = new Date(Date.now() + 4 * 3600e3).toISOString().slice(11, 16);
      clocks.forEach((el) => { el.textContent = t; el.setAttribute("datetime", t); });
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const burger = $(".burger");
  const setMenu = (open) => {
    if (!nav || !burger) return;
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  if (burger) burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$("#mobile-menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1000) setMenu(false); });

  /* phone quote bar: shows once the hero is gone, hides over the contact form and footer */
  const mbar = $("#mbar");
  if (mbar && "IntersectionObserver" in window) {
    const blocking = new Set();
    const mio = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blocking.add(en.target) : blocking.delete(en.target)));
      mbar.classList.toggle("show", blocking.size === 0);
    }, { rootMargin: "0px 0px -35% 0px" });
    [$(".hero"), $("#contact"), $(".footer")].forEach((el) => el && mio.observe(el));
  }

  const onScroll = () => { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    const links = $$(".nav-links .lnk");
    const byId = {};
    links.forEach((a) => { byId[a.getAttribute("href").slice(1)] = a; });
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove("active"));
        const a = byId[en.target.id];
        if (a) a.classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => sio.observe(s));
  }
})();
