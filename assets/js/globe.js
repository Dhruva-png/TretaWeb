/* TretaWeb — dotted network globe (canvas 2D, no deps) */
(function () {
  const canvas = document.getElementById("globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0, H = 0, DPR = 1, R = 0, CX = 0, CY = 0;
  let rotY = -1.9;            // start with Asia / Indian Ocean facing us
  const TILT = 0.38;          // lean north pole toward viewer
  let vel = 0, dragging = false, lastX = 0;
  let running = false, raf = 0, last = 0, time = 0;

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

  /* ---- cities ---- */
  const cities = [
    [3.14, 101.69],  // Kuala Lumpur (hub)
    [1.35, 103.82],  // Singapore
    [19.07, 72.88],  // Mumbai
    [12.97, 77.59],  // Bengaluru
    [25.2, 55.27],   // Dubai
    [51.5, -0.12],   // London
    [50.11, 8.68],   // Frankfurt
    [40.71, -74.0],  // New York
    [37.77, -122.42],// San Francisco
    [43.65, -79.38], // Toronto
    [35.68, 139.69], // Tokyo
    [-33.87, 151.21],// Sydney
    [-23.55, -46.63],// São Paulo
    [-26.2, 28.04],  // Johannesburg
    [22.32, 114.17], // Hong Kong
    [-6.2, 106.85]   // Jakarta
  ];
  const toXYZ = (lat, lon) => {
    const la = (lat * Math.PI) / 180, lo = (lon * Math.PI) / 180;
    return { x: Math.cos(la) * Math.sin(lo), y: Math.sin(la), z: Math.cos(la) * Math.cos(lo) };
  };
  const nodes = cities.map((c, i) => ({ ...toXYZ(c[0], c[1]), ph: i * 0.7 }));

  /* ---- arcs ---- */
  const arcs = [];
  function spawnArc() {
    let a = Math.random() < 0.45 ? 0 : (Math.random() * nodes.length) | 0;
    let b = (Math.random() * nodes.length) | 0;
    if (a === b) b = (b + 3) % nodes.length;
    const A = nodes[a], B = nodes[b];
    const dot = Math.max(-1, Math.min(1, A.x * B.x + A.y * B.y + A.z * B.z));
    const om = Math.acos(dot);
    if (om < 0.15) return;
    arcs.push({ A, B, om, t: 0, speed: 0.28 + Math.random() * 0.18, lift: 0.12 + (om / Math.PI) * 0.32 });
  }
  for (let i = 0; i < 6; i++) { spawnArc(); arcs[arcs.length - 1] && (arcs[arcs.length - 1].t = Math.random()); }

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

  /* ---- size ---- */
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    R = W < 640 ? W * 0.62 : Math.min(W * 0.42, 560);
    CX = W / 2;
    CY = R + (W < 640 ? 24 : 34);
    if (!running) draw(0);
  }

  /* ---- draw ---- */
  function draw(dt) {
    time += dt;
    cY = Math.cos(rotY); sY = Math.sin(rotY);

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // atmosphere rim
    const rim = ctx.createRadialGradient(CX, CY, R * 0.86, CX, CY, R * 1.32);
    rim.addColorStop(0, "rgba(229,57,53,0)");
    rim.addColorStop(0.24, "rgba(229,57,53,0.30)");
    rim.addColorStop(0.42, "rgba(229,57,53,0.10)");
    rim.addColorStop(1, "rgba(229,57,53,0)");
    ctx.fillStyle = rim;
    ctx.beginPath(); ctx.arc(CX, CY, R * 1.32, 0, Math.PI * 2); ctx.fill();

    // body
    const body = ctx.createRadialGradient(CX - R * 0.15, CY - R * 0.75, R * 0.05, CX, CY, R);
    body.addColorStop(0, "rgba(60,16,18,1)");
    body.addColorStop(0.45, "rgba(18,8,10,1)");
    body.addColorStop(1, "rgba(7,6,8,1)");
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();

    // rim highlight line
    ctx.strokeStyle = "rgba(255,120,100,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(CX, CY, R, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();

    // dots
    for (let i = 0; i < N; i++) {
      const p = pts[i];
      const q = project(p);
      if (q.z < -0.05) continue;
      const depth = q.z; // 0..1
      const size = 0.55 + depth * 1.05;
      let a = 0.08 + depth * 0.62;
      if (p.tw > 0.955) {
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.6 + p.ph);
        ctx.fillStyle = `rgba(255,90,71,${(0.25 + pulse * 0.75) * (0.3 + depth * 0.7)})`;
        ctx.beginPath(); ctx.arc(q.sx, q.sy, size + 0.4, 0, Math.PI * 2); ctx.fill();
        continue;
      }
      ctx.fillStyle = `rgba(244,244,245,${a})`;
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
          ctx.strokeStyle = `rgba(255,${(70 + 80 * f) | 0},${(60 + 40 * f) | 0},${0.05 + f * 0.85})`;
          ctx.lineWidth = 0.6 + f * 1.4;
          ctx.beginPath(); ctx.moveTo(prev.sx, prev.sy); ctx.lineTo(q.sx, q.sy); ctx.stroke();
        }
        prev = q;
      }
      if (arc.t < 1 && prev && !hidden(prev)) {
        const g = ctx.createRadialGradient(prev.sx, prev.sy, 0, prev.sx, prev.sy, 10);
        g.addColorStop(0, "rgba(255,200,180,0.9)");
        g.addColorStop(1, "rgba(255,90,71,0)");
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
      ctx.strokeStyle = `rgba(255,90,71,${(1 - pr) * 0.6 * vis})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, 3 + pr * (hub ? 22 : 14), 0, Math.PI * 2); ctx.stroke();
      // glow
      const g = ctx.createRadialGradient(q.sx, q.sy, 0, q.sx, q.sy, hub ? 18 : 11);
      g.addColorStop(0, `rgba(255,90,71,${0.75 * vis})`);
      g.addColorStop(1, "rgba(255,90,71,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, hub ? 18 : 11, 0, Math.PI * 2); ctx.fill();
      // core
      ctx.fillStyle = `rgba(255,240,236,${vis})`;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, hub ? 2.8 : 1.9, 0, Math.PI * 2); ctx.fill();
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
      if (!reduce) rotY += dt * 0.09;
    }
    spawnClock += dt;
    if (!reduce && spawnClock > 0.55 && arcs.length < 9) { spawnClock = 0; spawnArc(); }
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
  if (reduce) { draw(0); }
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
