/* TretaWeb — dotted network globe, Dubai hub (canvas 2D, no deps) */
(function () {
  const canvas = document.getElementById("globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0, H = 0, DPR = 1, R = 0, CX = 0, CY = 0;
  let rotY = -0.965;          // Dubai (55.27°E) faces the viewer
  const TILT = 0.38;          // lean north pole toward viewer
  let vel = 0, dragging = false, lastX = 0;
  let running = false, raf = 0, last = 0, time = 0;

  /* Treta spectrum, tuned to read on ink */
  const SPECTRUM = ["207,42,30", "232,119,46", "227,176,35", "106,163,31", "63,164,95"];
  const RED = "207,42,30";
  const CREAM = "246,243,236";

  /* ---- sphere points (fibonacci) ---- */
  const N = 1500;
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r, tw: Math.random(), ph: Math.random() * Math.PI * 2 });
  }

  /* ---- cities (index 0 is the hub) ---- */
  const cities = [
    [25.2, 55.27],   // Dubai (hub)
    [24.45, 54.38],  // Abu Dhabi
    [24.71, 46.68],  // Riyadh
    [21.49, 39.19],  // Jeddah
    [25.29, 51.53],  // Doha
    [29.38, 47.98],  // Kuwait City
    [23.59, 58.41],  // Muscat
    [26.23, 50.59],  // Manama
    [19.07, 72.88],  // Mumbai
    [12.97, 77.59],  // Bengaluru
    [24.86, 67.0],   // Karachi
    [30.04, 31.24],  // Cairo
    [51.5, -0.12],   // London
    [1.35, 103.82]   // Singapore
  ];
  const toXYZ = (lat, lon) => {
    const la = (lat * Math.PI) / 180, lo = (lon * Math.PI) / 180;
    return { x: Math.cos(la) * Math.sin(lo), y: Math.sin(la), z: Math.cos(la) * Math.cos(lo) };
  };
  const nodes = cities.map((c, i) => ({ ...toXYZ(c[0], c[1]), ph: i * 0.37 }));

  /* ---- arcs ---- */
  const arcs = [];
  let colorIx = 0;
  function spawnArc() {
    const a = Math.random() < 0.55 ? 0 : (Math.random() * nodes.length) | 0;
    let b = (Math.random() * nodes.length) | 0;
    if (a === b) b = (b + 5) % nodes.length;
    const A = nodes[a], B = nodes[b];
    const dot = Math.max(-1, Math.min(1, A.x * B.x + A.y * B.y + A.z * B.z));
    const om = Math.acos(dot);
    if (om < 0.05) return;
    arcs.push({
      A, B, om, t: 0,
      speed: 0.3 + Math.random() * 0.2,
      lift: 0.03 + (om / Math.PI) * 0.42,
      col: SPECTRUM[colorIx++ % SPECTRUM.length]
    });
  }
  for (let i = 0; i < 7; i++) { spawnArc(); if (arcs.length) arcs[arcs.length - 1].t = Math.random(); }

  function slerp(A, B, om, t, h) {
    const s = Math.sin(om);
    const k1 = Math.sin((1 - t) * om) / s, k2 = Math.sin(t * om) / s;
    return { x: (A.x * k1 + B.x * k2) * h, y: (A.y * k1 + B.y * k2) * h, z: (A.z * k1 + B.z * k2) * h };
  }

  /* ---- projection ---- */
  const cT = Math.cos(TILT), sT = Math.sin(TILT);
  let cY = 1, sY = 0;
  function project(p) {
    const x1 = p.x * cY + p.z * sY;
    const z1 = -p.x * sY + p.z * cY;
    const y2 = p.y * cT - z1 * sT;
    const z2 = p.y * sT + z1 * cT;
    return { sx: CX + x1 * R, sy: CY - y2 * R, z: z2 };
  }
  const hidden = (q) => q.z < 0 && (q.sx - CX) ** 2 + (q.sy - CY) ** 2 < R * R;

  /* ---- size: the canvas fills the hero ---- */
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    if (W <= 640) {            // phone: globe rises from the bottom edge
      R = W * 0.62;
      CX = W / 2;
      CY = H - R * 0.18;
    } else if (W < 900) {      // tablet: tucked to the right, behind the copy
      R = Math.min(H * 0.46, W * 0.42);
      CX = W * 0.8;
      CY = H * 0.55;
    } else {                   // desktop: right half
      R = Math.min(H * 0.5, W * 0.3);
      CX = W * 0.74;
      CY = H * 0.56;
    }
    if (!running) draw(0);
  }

  /* ---- draw ---- */
  function draw(dt) {
    time += dt;
    cY = Math.cos(rotY); sY = Math.sin(rotY);

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!W || !H) return;

    // atmosphere rim
    const rim = ctx.createRadialGradient(CX, CY, R * 0.9, CX, CY, R * 1.28);
    rim.addColorStop(0, `rgba(${RED},0)`);
    rim.addColorStop(0.22, `rgba(${RED},0.22)`);
    rim.addColorStop(0.45, `rgba(${RED},0.06)`);
    rim.addColorStop(1, `rgba(${RED},0)`);
    ctx.fillStyle = rim;
    ctx.beginPath(); ctx.arc(CX, CY, R * 1.28, 0, Math.PI * 2); ctx.fill();

    // body
    const body = ctx.createRadialGradient(CX - R * 0.2, CY - R * 0.7, R * 0.05, CX, CY, R);
    body.addColorStop(0, "rgba(44,36,33,1)");
    body.addColorStop(0.5, "rgba(20,18,18,1)");
    body.addColorStop(1, "rgba(11,11,12,1)");
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();

    // rim highlight line
    ctx.strokeStyle = `rgba(${CREAM},0.22)`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(CX, CY, R, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();

    // dots
    for (let i = 0; i < N; i++) {
      const p = pts[i];
      const q = project(p);
      if (q.z < -0.05) continue;
      const depth = Math.max(0, q.z);
      const size = 0.55 + depth * 1.05;
      if (p.tw > 0.96) {
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.6 + p.ph);
        const col = SPECTRUM[(i >> 2) % SPECTRUM.length];
        ctx.fillStyle = `rgba(${col},${(0.25 + pulse * 0.75) * (0.3 + depth * 0.7)})`;
        ctx.beginPath(); ctx.arc(q.sx, q.sy, size + 0.4, 0, Math.PI * 2); ctx.fill();
        continue;
      }
      ctx.fillStyle = `rgba(${CREAM},${0.07 + depth * 0.58})`;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, size, 0, Math.PI * 2); ctx.fill();
    }

    // arcs
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let k = arcs.length - 1; k >= 0; k--) {
      const arc = arcs[k];
      arc.t += dt * arc.speed;
      const head = Math.min(arc.t, 1);
      const tail = Math.max(0, arc.t - 0.55);
      if (tail >= 1) { arcs.splice(k, 1); continue; }
      const steps = 44;
      let prev = null;
      for (let s = 0; s <= steps; s++) {
        const t = tail + ((head - tail) * s) / steps;
        const h = 1 + Math.sin(Math.PI * t) * arc.lift;
        const q = project(slerp(arc.A, arc.B, arc.om, t, h));
        if (prev && !hidden(q) && !hidden(prev)) {
          const f = s / steps; // 0 at tail, 1 at head
          ctx.strokeStyle = `rgba(${arc.col},${0.05 + f * 0.85})`;
          ctx.lineWidth = 0.6 + f * 1.4;
          ctx.beginPath(); ctx.moveTo(prev.sx, prev.sy); ctx.lineTo(q.sx, q.sy); ctx.stroke();
        }
        prev = q;
      }
      if (arc.t < 1 && prev && !hidden(prev)) {
        const g = ctx.createRadialGradient(prev.sx, prev.sy, 0, prev.sx, prev.sy, 10);
        g.addColorStop(0, `rgba(${CREAM},0.85)`);
        g.addColorStop(0.35, `rgba(${arc.col},0.5)`);
        g.addColorStop(1, `rgba(${arc.col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(prev.sx, prev.sy, 10, 0, Math.PI * 2); ctx.fill();
      }
    }

    // nodes
    for (let i = 0; i < nodes.length; i++) {
      const q = project(nodes[i]);
      if (q.z < 0.02) continue;
      const vis = Math.min(1, q.z * 2.5);
      const hub = i === 0;
      const pr = (time * 0.6 + nodes[i].ph) % 1;
      // pulse ring
      ctx.strokeStyle = `rgba(${RED},${(1 - pr) * 0.7 * vis})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, 3 + pr * (hub ? 24 : 12), 0, Math.PI * 2); ctx.stroke();
      // glow
      const gr = hub ? 20 : 10;
      const g = ctx.createRadialGradient(q.sx, q.sy, 0, q.sx, q.sy, gr);
      g.addColorStop(0, `rgba(${RED},${0.85 * vis})`);
      g.addColorStop(1, `rgba(${RED},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, gr, 0, Math.PI * 2); ctx.fill();
      // core
      ctx.fillStyle = `rgba(${CREAM},${vis})`;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, hub ? 3 : 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  /* ---- loop ---- */
  let spawnClock = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (!dragging) {
      rotY += vel;
      vel *= 0.94;
      if (!reduce) rotY += dt * 0.06;
    }
    spawnClock += dt;
    if (!reduce && spawnClock > 0.5 && arcs.length < 10) { spawnClock = 0; spawnArc(); }
    draw(reduce ? 0 : dt);
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true; last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  /* ---- drag to spin ---- */
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; lastX = e.clientX; vel = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    rotY += dx * 0.0055;
    vel = dx * 0.0055;
    if (!running) draw(0);
  });
  const end = () => { dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  /* ---- init ---- */
  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();
  if (reduce) draw(0);
  let inView = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      inView = en.isIntersecting;
      inView && !reduce ? start() : stop();
    });
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (inView && !reduce) start();
  });
})();
