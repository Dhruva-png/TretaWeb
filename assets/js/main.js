/* TretaWeb — site interactions (all pages) */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const EMAIL = "dhruva@tretaworld.com";
  const WA_NUMBER = "971529729294";
  const SITE = "https://web.tretaworld.com";
  const STORE_KEY = "tretaweb-estimate";
  const SPLIT_FROM = 3000;

  const num = (n) => Math.round(n).toLocaleString("en-US");
  const aed = (n) => "AED " + num(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const icon = (name) => `<svg class="i" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

  function openWA(text) {
    const a = document.createElement("a");
    a.href = waLink(text);
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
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

  /* ---------- analytics: Google Analytics loads only if SITE.ga4 is set and the visitor allows it ---------- */
  const GA = document.documentElement.dataset.ga4 || "";
  const CONSENT_KEY = "tretaweb-analytics";
  const getConsent = () => { try { return localStorage.getItem(CONSENT_KEY) || ""; } catch (e) { return ""; } };
  const setConsent = (v) => { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) { /* storage blocked */ } };

  function loadGA() {
    if (!GA || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
    document.head.appendChild(s);
  }
  /* counts an action. Never send names, emails or message text. */
  const track = (event, params) => { if (window.gtag && getConsent() === "yes") window.gtag("event", event, params || {}); };

  function askConsent() {
    if (!GA || $("#consent")) return;
    const bar = document.createElement("div");
    bar.className = "consent";
    bar.id = "consent";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie choice");
    bar.innerHTML = `<p>May we use Google Analytics cookies to see which pages help people? <a href="/privacy/">Privacy notice</a></p>
      <div><button type="button" class="btn btn-out-l btn-sm" data-v="no">No thanks</button><button type="button" class="btn btn-out-l btn-sm" data-v="yes">Allow</button></div>`;
    bar.addEventListener("click", (e) => {
      const v = e.target.closest("[data-v]");
      if (!v) return;
      const was = getConsent();
      setConsent(v.dataset.v);
      bar.remove();
      if (v.dataset.v === "yes") loadGA();
      else if (was === "yes") location.reload();   // stop a script that is already running
    });
    document.body.appendChild(bar);
  }
  if (GA) {
    if (getConsent() === "yes") loadGA();
    else if (!getConsent()) askConsent();
    $$("[data-consent-open]").forEach((b) => b.addEventListener("click", askConsent));
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      if (a.href.startsWith("https://wa.me/")) track("whatsapp_click", { page: location.pathname });
      else if (a.hasAttribute("data-book")) track("booking_click", { page: location.pathname });
    });
  }

  /* ---------- header ---------- */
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
  window.addEventListener("resize", () => { if (window.innerWidth > 1160) setMenu(false); });

  /* services dropdown: click the chevron, hover with a mouse, Escape or click outside to close */
  const dd = $(".dd");
  const ddBtn = dd && $(".dd-btn", dd);
  let ddT = 0;
  const setDD = (open) => {
    if (!dd) return;
    clearTimeout(ddT);
    dd.classList.toggle("open", open);
    ddBtn.setAttribute("aria-expanded", String(open));
  };
  if (dd) {
    ddBtn.addEventListener("click", () => setDD(!dd.classList.contains("open")));
    if (fine) {
      dd.addEventListener("pointerenter", () => setDD(true));
      dd.addEventListener("pointerleave", () => { ddT = setTimeout(() => setDD(false), 160); });
    }
    dd.addEventListener("focusout", (e) => { if (!dd.contains(e.relatedTarget)) setDD(false); });
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) setDD(false); });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dd && dd.classList.contains("open")) { setDD(false); ddBtn.focus(); }
    setMenu(false);
  });

  const prog = $(".progress");
  const onScroll = () => {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 8);
    if (prog) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.setProperty("--p", max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) : "0");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* phone bar: Get a Quote + WhatsApp. Shows after the first screen, hides over forms, CTA bands and the footer. */
  const mbar = $("#mbar");
  if (mbar && "IntersectionObserver" in window) {
    const blocking = new Set();
    let past = false;
    const update = () => mbar.classList.toggle("show", past && blocking.size === 0);
    const mio = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blocking.add(en.target) : blocking.delete(en.target)));
      update();
    }, { rootMargin: "0px 0px -20% 0px" });
    $$(".cta-band, .footer, form.form, #quote-builder").forEach((el) => mio.observe(el));
    window.addEventListener("scroll", () => {
      const p = window.scrollY > window.innerHeight * 0.6;
      if (p !== past) { past = p; update(); }
    }, { passive: true });
  }

  /* ---------- headline word reveal + section reveal ---------- */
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
  }
  const heads = reduce ? [] : $$(".sec-head h2, .cta-copy h2, .split-sec .sec-a h2");   // the hero headline is never delayed
  heads.forEach(splitWords);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add(en.target.classList.contains("sw") ? "on" : "in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    $$(".reveal").forEach((el) => io.observe(el));
    heads.forEach((h) => io.observe(h));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
    heads.forEach((h) => h.classList.add("on"));
  }

  /* soft highlight that follows the cursor on cards (mouse only) */
  if (fine && !reduce) {
    $$(".svc-card, .tier, .art-card, .bcard, .path, .work-card").forEach((el) => {
      el.classList.add("spot");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Dubai clock (GST is UTC+4 all year) ---------- */
  const clocks = $$(".dxb");
  if (clocks.length) {
    const tick = () => {
      const t = new Date(Date.now() + 4 * 3600e3).toISOString().slice(11, 16);
      clocks.forEach((el) => { el.textContent = t; el.setAttribute("datetime", t); });
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- enquiry forms ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldOf(input) { return input.closest(".field"); }
  function setErr(input, msg) {
    const f = fieldOf(input);
    if (!f) return;
    let m = $(".err-msg", f);
    if (msg) {
      if (!m) {
        m = document.createElement("span");
        m.className = "err-msg";
        m.id = `${input.form.id || "f"}-${input.name}-err`;
        f.appendChild(m);
      }
      m.textContent = msg;
      f.classList.add("err");
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", m.id);
    } else {
      if (m) m.remove();
      f.classList.remove("err");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  function validate(form) {
    const errs = [];
    const el = (n) => form.elements.namedItem(n);
    const check = (n, ok, msg) => {
      const input = el(n);
      if (!input || input.type === "hidden") return;
      setErr(input, ok ? "" : msg);
      if (!ok) errs.push(input);
    };
    check("name", el("name").value.trim().length > 1, "Please enter your name.");
    check("email", EMAIL_RE.test(el("email").value.trim()), "Please enter a valid email address.");
    const phone = el("phone");
    if (phone) check("phone", !phone.value.trim() || /^[+()\d\s-]{7,20}$/.test(phone.value.trim()), "Please enter a valid phone number, or leave it blank.");
    const svc = el("service");
    if (svc && svc.tagName === "SELECT") check("service", !!svc.value, "Please choose a service.");
    const msg = el("message");
    if (msg && msg.required) check("message", msg.value.trim().length >= 10, "Please add a few words about your project.");
    return errs;
  }

  function fallbackText(form) {
    const el = (n) => form.elements.namedItem(n);
    const parts = ["Hello TretaWeb,"];
    const svc = el("service");
    if (svc && svc.tagName === "SELECT" && svc.value) parts.push(`I'd like a quote for: ${svc.options[svc.selectedIndex].text}.`);
    const est = el("estimate");
    if (est && est.value) parts.push(est.value);
    if (el("message") && el("message").value.trim()) parts.push(el("message").value.trim());
    if (el("name") && el("name").value.trim()) parts.push(`${el("name").value.trim()}${el("email") && el("email").value ? ", " + el("email").value.trim() : ""}`);
    return parts.join("\n\n");
  }

  function showSent(form, name) {
    const box = document.createElement("div");
    box.className = "sent";
    box.setAttribute("tabindex", "-1");
    box.innerHTML = `<h2>Thanks${name ? ", " + esc(name.split(" ")[0]) : ""}. We've got it.</h2>
      <p>A person from TretaWeb will reply within one business day. We've sent a confirmation to your email.</p>
      <p>Need us sooner? <a class="ink" href="${waLink("Hello TretaWeb, I just sent an enquiry through your website.")}" target="_blank" rel="noopener">WhatsApp us</a>.</p>`;
    form.replaceWith(box);
    box.focus();
  }

  function setupForm(form, { beforeSend } = {}) {
    if (!form) return;
    const t = form.elements.namedItem("t");
    if (t) t.value = String(Date.now());
    const note = $(".form-note", form);
    const noteHTML = note ? note.innerHTML : "";
    form.addEventListener("input", (e) => { if (e.target.closest(".field.err")) setErr(e.target, ""); });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (beforeSend) beforeSend(form);
      const errs = validate(form);
      if (errs.length) { errs[0].focus(); if (note) { note.className = "fine light form-note err"; note.textContent = "Please check the highlighted fields."; } return; }
      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      if (note) { note.className = "fine light form-note"; note.textContent = "Sending…"; }
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || "send failed");
        track("generate_lead", { form: form.id === "contact-form" ? "contact" : "quote_builder", service: form.elements.namedItem("service").value });
        showSent(form, form.elements.namedItem("name").value.trim());
      } catch (err) {
        btn.disabled = false;
        if (note) {
          note.className = "fine light form-note err";
          note.innerHTML = `We couldn't send that just now. Please <a href="${waLink(fallbackText(form))}" target="_blank" rel="noopener">send it on WhatsApp</a> or email <a href="mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry from the TretaWeb website")}&body=${encodeURIComponent(fallbackText(form))}">${EMAIL}</a>. Nothing you typed has been lost.`;
        }
      }
    });
    form._resetNote = () => { if (note) { note.className = "fine light form-note"; note.innerHTML = noteHTML; } };
  }

  /* contact page: prefill from ?service=…&package=… */
  const contactForm = $("#contact-form");
  if (contactForm) {
    const q = new URLSearchParams(location.search);
    const svc = q.get("service"), pkg = q.get("package");
    const sel = contactForm.elements.namedItem("service");
    if (svc && sel && Array.from(sel.options).some((o) => o.value === svc)) sel.value = svc;
    if (pkg) {
      contactForm.elements.namedItem("package").value = pkg.slice(0, 80);
      const msg = contactForm.elements.namedItem("message");
      if (!msg.value) msg.value = `I'm interested in the ${pkg.slice(0, 80)} package.`;
    }
    setupForm(contactForm);
  }

  /* ---------- quote builder (pricing page) ---------- */
  const qbForm = $("#qb-form");
  const CATS = window.TRETA_PRICING || [];
  if (qbForm && CATS.length) {
    const EXTRAS = (window.TRETA_EXTRAS || []).filter((x) => x.id !== "hours");
    const KIT = window.TRETA_KIT;

    qbForm.innerHTML = CATS.map((c) => `<fieldset class="qb-group">
        <legend><span class="qb-gname">${esc(c.name)}</span><small>${esc(c.note)}</small></legend>
        <div class="qb-opts">${c.tiers.map((t, i) => `<label class="qb-opt"><input type="checkbox" name="pick" value="${c.id}:${i}" />
          <span class="qb-card"><b>${esc(t.name)}</b><em>${esc(t.level)}</em><span class="qb-blurb">${esc(t.blurb)}</span>
          <span class="qb-price">${aed(t.price)} <small>${t.unit === "mo" ? "per month" : "one-time"}${t.monthly ? ` + ${aed(t.monthly)}/mo hosting` : ""}</small></span></span></label>`).join("")}</div>
      </fieldset>`).join("") +
      (EXTRAS.length ? `<fieldset class="qb-group">
        <legend><span class="qb-gname">Optional extras</span><small>Never added unless you choose them.</small></legend>
        <div class="qb-opts">${EXTRAS.map((x) => `<label class="qb-opt"><input type="checkbox" name="pick" value="x:${x.id}" />
          <span class="qb-card"><b>${esc(x.name)}</b><em>Extra</em><span class="qb-blurb">${esc(x.note)}</span>
          <span class="qb-price">${aed(x.price)} <small>${x.unit === "mo" ? "per month" : "one-time"}</small></span></span></label>`).join("")}</div>
      </fieldset>` : "");

    const boxes = $$("input[name=pick]", qbForm);
    const picked = () => boxes.filter((b) => b.checked).map((b) => b.value);

    function items() {
      const once = [], mo = [];
      picked().forEach((v) => {
        const [id, ix] = v.split(":");
        if (id === "x") {
          const x = EXTRAS.find((e) => e.id === ix);
          if (x) (x.unit === "mo" ? mo : once).push({ label: x.name, price: x.price });
          return;
        }
        const c = CATS.find((k) => k.id === id);
        const t = c && c.tiers[+ix];
        if (!t) return;
        (t.unit === "mo" ? mo : once).push({ label: `${c.name}: ${t.name}`, price: t.price });
        if (t.monthly) mo.push({ label: `${t.name} hosting`, price: t.monthly });
      });
      return { once, mo };
    }

    const sum = (a) => a.reduce((s, i) => s + i.price, 0);
    const shareURL = () => `${SITE}/pricing/?q=${encodeURIComponent(picked().join(","))}#quote-builder`;

    function estimateText() {
      const { once, mo } = items();
      const L = ["TretaWeb estimate (indicative, excluding 5% VAT)"];
      if (once.length) { L.push("", "One-time:"); once.forEach((i) => L.push(`- ${i.label}: ${aed(i.price)}`)); L.push(`One-time total: ${aed(sum(once))}`); }
      if (mo.length) { L.push("", "Monthly:"); mo.forEach((i) => L.push(`- ${i.label}: ${aed(i.price)}/month`)); L.push(`Monthly total: ${aed(sum(mo))}/month`); }
      L.push("", `First 12 months: ${aed(sum(once) + 12 * sum(mo))}`, `Estimate link: ${shareURL()}`);
      return L.join("\n");
    }

    const list = (ul, arr, per) => {
      ul.innerHTML = arr.length
        ? arr.map((i) => `<li><span>${esc(i.label)}</span><b>${aed(i.price)}${per}</b></li>`).join("")
        : '<li class="empty">Nothing selected yet.</li>';
    };

    function recalc() {
      const { once, mo } = items();
      const o = sum(once), m = sum(mo);
      list($("#qb-once"), once, "");
      list($("#qb-mo"), mo, "/mo");
      $("#qb-once-t").textContent = aed(o);
      $("#qb-mo-t").textContent = m ? `${aed(m)}/mo` : aed(0);
      $("#qb-year").textContent = aed(o + 12 * m);
      $("#qb-split").textContent = o > SPLIT_FROM ? `Or pay the one-time fees in 3 parts of ${aed(Math.ceil(o / 3))} at 0% interest.` : "";

      /* Launch Kit hint when its one-time parts are all picked */
      const tip = $("#qb-tip");
      if (KIT && tip) {
        const names = picked().map((v) => { const [id, ix] = v.split(":"); const c = CATS.find((k) => k.id === id); return c && c.tiers[+ix] ? `${id}:${c.tiers[+ix].name}` : ""; });
        const has = KIT.items.filter(([id, , months]) => !months).every(([id, name]) => names.includes(`${id}:${name}`));
        tip.hidden = !has;
        if (has) tip.innerHTML = `These items are in the <a href="/launch-kit/">Launch Kit</a>, with 3 months of Care, for ${aed(KIT.price)}.`;
      }

      const any = once.length + mo.length > 0;
      ["#qb-send", "#qb-wa", "#qb-copy", "#qb-clear"].forEach((s) => { $(s).disabled = !any; });
      if (!any) $("#qb-enquiry").hidden = true;
      try { localStorage.setItem(STORE_KEY, picked().join(",")); } catch (e) { /* storage blocked */ }
    }

    function apply(str) {
      const want = new Set(String(str || "").split(",").filter(Boolean));
      boxes.forEach((b) => { b.checked = want.has(b.value); });
    }

    const fromURL = new URLSearchParams(location.search).get("q");
    let saved = "";
    try { saved = localStorage.getItem(STORE_KEY) || ""; } catch (e) { /* storage blocked */ }
    apply(fromURL || saved);
    qbForm.addEventListener("change", recalc);
    recalc();

    $("#qb-clear").addEventListener("click", () => { apply(""); recalc(); toast("Selection cleared."); });
    $("#qb-wa").addEventListener("click", () => openWA(`Hello TretaWeb, I'd like a quote.\n\n${estimateText()}`));
    $("#qb-copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(shareURL()); toast("Link copied. Anyone with it sees this estimate."); }
      catch (e) { window.prompt("Copy this link:", shareURL()); }
    });

    const enq = $("#qb-enquiry");
    $("#qb-send").addEventListener("click", () => {
      enq.hidden = false;
      enq.elements.namedItem("name").focus();
      enq.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    });
    setupForm(enq, { beforeSend: (f) => { f.elements.namedItem("estimate").value = estimateText(); } });
  }
})();
