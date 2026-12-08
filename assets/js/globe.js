/* TretaWeb — dotted world globe with a Dubai hub (canvas 2D, no deps)
   Land comes from Natural Earth (public domain), baked into a 1° mask:
   rows run from 84°N down to 60°S, 360 columns from 180°W, one bit per cell. */
(function () {
  const canvas = document.getElementById("globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const LAND = "AAAAAAAAAAAAAAAAABwAAAD+/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//8/OOb//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAED+///3//////9/AAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAPj//3////////8fAAAAwD8AAHgAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAACPD//x/+//////8DAACA/z8AAAAAAAAAAP4EAAAAAAAAAAAAAAAAAAAAAAAQ+M7///j///////8BAAAA/wYAAAAAAAAAAGAfAAAAAAAAAAAAAAAAAAAAAPA4AADwP/D///////8BAAAAPA4AAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAPzHwPv9P+D///////8AAAAAEAAAAAAA/gEAAMD/HwAAAAAAAAAAAAAAAAAAAID/w7P/DwAA//////8AAAAAAAAAAADwHwAA4P//PwAA4N8DAAAAAAAAAAAAAD88ADD/DwAA+P////8AAAAAAAAAAAD4AAAA/P//DwAAgAgDAAAAAAAAAAAAgP8Bh/e5ewAA8P////8AAAAAAAAAAAA+AADg/////4cPAAYAAAAAAAAAAAAAwP9/x3f8/wAA4P///z8AAAAAAAAAAAAPAJ7u//////8fgP8BAAAAAwCAAAAAgO//B3f8/w8A8P///z8AAAAAAAAAAAAPgO////////8///8PAACAAAD8/wEAEMD/P/j4//8A4P///z8AAAAAAP4HAAAcgN//////////////DwCAAAD+///z/5//f/7Bz/8B4P7//w8AAAAAwP9/AAAAn////////////////89/A+D////////7B+zPh/8BgP///wEAAAAA8P//B4P7////////////////////H4D/////////////h/kPwP//BwAAAAAA/P//H/P//9///////////////////8H+////////////A/w/wP//AyAYAAAA/v//X////////////////////////vH/////////////wP8dgP8/APA/AAAA/+d/8P//////////////////////YMD/////////////w/8HAP8PAOA/AADA//H//v////////////////////9/AAb+///////////DDPAHAP8HAIAHAADw//z///////////////////////9/AID///////////8Aw8cDAPwDAAAAAAD+P/7///////////////////////9/AMD//////////38AwB8AAPwDAAAAAAD+P/7/////////////////////f/8DAOD///7//////z8AwH8AAMABAAAAAAD+P/z/////////////////////wP8AAAD8d4D//////z8AwH8MAAAAAAAAAAD+f/D///////////////////9/8AEAAAD0BwD8/////38AwP8fAAAAAAAAgAGcH/j//////////////////wMAeAAAAADADwDA//////8AgP8/AAAAAAAAwANAH/b//////////////////wAAfwAAAABwAACA//////8PgP9/AAAAAAAAwANwD/7/////////////////PwAAfwAAAAAeAAAA////////wf//AAAAAAAAwAOwA/7/////////////////HwCAPwAAAIABAAAA/v//////8///BwAAAAAAuA9w8f//////////////////nwCAPwAAAAAAAACA/P//////4///DwAAAAAAPA/+/////////////////////wUADwAAAAAAAAAA+P//////5///HwAAAAAAvD///////////////////////w8ABwAAAAAAAAAA8P//////////HwAAAAAAjJ///////////////////////w0AAwAAAAAAAAAA8P//////////DQAAAAAAwO///////////////////////w0AAAAAAAAAAAAA4P////////81PAAAAAAAAPz//////////////////////x0AAAAAAAAAAAAAgP////////8PfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAgP////////8H/gAAAAAAAP//////////////////////fwQAAAAAAAAAAAAAAP////////+fQAAAAAAAAPz//////f//////////////PwwAAAAAAAAAAAAAAP//////////AAAAAAAAAPz////j/v//////////////PwAAAAAAAAAAAAAAAP////////8dAAAAAAAAAPz/+f9h/P//////////////Dw4AAAAAAAAAAAAAAP///////z8EAAAAAAAA+P/P8/8B8P//////////////Bx4AAAAAAAAAAAAAgP///////z8AAAAAAAAA+H+gx/8A4P////////////9/AA8AAAAAAAAAAAAAgP///////x8AAAAAAAAA+H8gj//x4f////////////8/AAEAAAAAAAAAAAAAgP///////wcAAAAAAAAA+B8wvM///////////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+A8wEMf//////////////28OAAMAAAAAAAAAAAAAAP///////wEAAAAAAAAA/A8AGM7//////////////wMegAMAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcgD47//////////////z8cwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAwON/AAT//////////////z888AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAwP9/ACAg/////////////w8c/gEAAAAAAAAAAAAAAPj/////fwAAAAAAAAAA4P9/AAAA/////////////w+MfwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/ADwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BweA/////////////x/AAAAAAAAAAAAAAAAAAID/////BwAAAAAAAAAA/P//D//M/////////////z9AAAAAAAAAAAAAAAAAAAD7////BwAAAAAAAAAA/P///////////////////z8AAAAAAAAAAAAAAAAAAAD7//8HBwAAAAAAAAAA/P///////8///////////z8AAAAAAAAAAAAAAAAAAAD2/w8ADgAAAAAAAAAA/////////5///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////+//x///////////x8AAAAAAAAAAAAAAAAAAADY/wcAbAAAAAAAAADA//////8//z/k/////////w8AAAAAAAAAAAAAAAAAAACQ/wcADAAAAAAAAADg//////9//v/Y/////////w8AAAAAAAAAAAAAAAAAAAAw/wcAQAAAAAAAAADg//////9//v8cgP///////zcAAAAAAAAAAAAAAAAAAABg/gcAAAAAAAAAAADw/////////P9/AP///////zEAAAAAAAAAAAAAAAAAAAAA/AOAPwAAAAAAAAD4////////+f//AP7//////xAAAAAAAAAAAAAAAAAAAAAA/Acc8AAAAAAAAAD4////////+f//AP7/H///DwAAAAAAAAAAAAAAAAAAAAAA/AcewAMAAAAAAAD4////////+f9/APD/B/9/BAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAAD4////////4f8/APD/Af4/BgAAAAAAAAAAAAAAAAAAAAAA8P8PQPwCAAAAAADw////////4/8fAOD/APw/AiAAAAAAAAAAAAAAAAAAAAAAwP8PAAAAAAAAAAD4////////x/8PAOB/APx/AHAAAAAAAAAAAAAAAAAAAAAAAP8PAAAAAAAAAAD4////////x/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAMj/AAAAAAAAAAD4////////z/8AAMAPAOD/ATAAAAAAAAAAAAAAAAAAAAAAAID/AQAAAAAAAAD4////////nz8AAMAPAMD/AXAAAAAAAAAAAAAAAAAAAAAAAAD8AQAAAAAAAAD4////////vwcAAMAfAMD/A+AAAAAAAAAAAAAAAAAAAAAAAADwAQAAAAAAAAD4/////////wEAAIAPAMD+AwADAAAAAAAAAAAAAAAAAAAAAADgAXwAAAAAAADw////////f3AAAIAPAMD4AUACAAAAAAAAAAAAAAAAAAAAAADAAf97AAAAAADg/////////38AAAAPAMDwAMgBAAAAAAAAAAAAAAAAAAAAAACAM+9/AAAAAADA/////////38AAAAXAMBgAMQCAAAAAAAAAAAAAAAAAAAAAAAA7///AAAAAACA/////////z8AAAASAMAAAIAHAAAAAAAAAAAAAAAAAAAAAAAAyP//AwAAAACA/////////z8AAAA4AIABAMAHAAAAAAAAAAAAAAAAAAAAAAAAwP//BwAAAAAA/v///////x8AAAAwAAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAABAHgAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAGAD+/////w8AAAAAADAPwAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAADg/////wcAAAAAAOAO4AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wMAAAAAAOAP+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAP/gcYAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg/////wAAAAAAAIAP/vMZAAAAAAAAAAAAAAAAAAAAAAAA+P///xcAAAAAAADg////fwAAAAAAAAAP/kuAAwAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAf/HmAAwAAAAAAAAAAAAAAAAAAAAAA+P////8DAAAAAADg////HwAAAAAAAAA+/DkA9wEAAAAAAAAAAAAAAAAAAAAA+P////8fAAAAAADA////DwAAAAAAAAA80Hl0/w8QAAAAAAAAAAAAAAAAAAAA+P////9/AAAAAACA////DwAAAAAAAAA4AFgA+D8YAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAEgAwH8PAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAADgCQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//DwAAAAAAAACAPwAAwP8AAAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAAeHYGQM8BAAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAAAAgBAIQDEAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//DwAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAwP////9/AAAAAAAA/v//HwAAAAAAAAAAAAAAAwQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAADAHw4AAAAAAAAAAAAAAAAAAAAAgP////8fAAAAAAAA////HzAAAAAAAAAAAADADw4AAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzgAAAAAAAAAAADuDx4AAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////H3wAAAAAAAAAAAD/Hz4AAAAAAAAAAAAAAAAAAAAAAPz///8fAAAAAACA////Dz8AAAAAAAAAAID/Pz4AAACAAAAAAAAAAAAAAAAAAPD///8fAAAAAACA////Az8AAAAAAAAAAMD//z8AAABgAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////AR8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v//AB8AAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAP7///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8DAAYAAAAAAAAAAAAAAAAAAOD///8HAAAAAAAA/P//gA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD///8AAAAAAAAA/P//gA8AAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA/P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wAAAAAAAAAAwP8BAAAAAAAAAAAAgP8H/P8fAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A+P8PAAAAAAAAAAAAAAAAAAAAAPD/PwAAAAAAAAAAgAEAAAAAAAAAAAAAgAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8HAAAGAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAMAAAAAAAAAAAAAAAAAPz/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4AAAA8AAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOABAAAPAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAOABAAAAAAAAAAAAAAAAAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
  const M_TOP = 84, M_ROWS = 144, M_COLS = 360;
  const mask = Uint8Array.from(atob(LAND), (ch) => ch.charCodeAt(0));
  const isLand = (lat, lon) => {
    const r = Math.floor(M_TOP - lat);
    if (r < 0 || r >= M_ROWS) return false;
    const c = ((Math.floor(lon + 180) % M_COLS) + M_COLS) % M_COLS;
    const i = r * M_COLS + c;
    return (mask[i >> 3] & (1 << (i & 7))) !== 0;
  };

  const RAD = Math.PI / 180;
  const toXYZ = (lat, lon) => ({
    x: Math.cos(lat * RAD) * Math.sin(lon * RAD),
    y: Math.sin(lat * RAD),
    z: Math.cos(lat * RAD) * Math.cos(lon * RAD)
  });

  const CREAM = "246,243,236";
  const RED = "207,42,30";
  const HUB = { lat: 25.2, lon: 55.27, name: "Dubai" };
  const hub = toXYZ(HUB.lat, HUB.lon);

  /* ---- land dots: evenly spaced rows, fewer dots toward the poles ---- */
  const STEP = 1.35;
  const dots = [];
  for (let lat = M_TOP - STEP / 2, row = 0; lat > -58; lat -= STEP, row++) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / STEP));
    const off = row % 2 ? 0.5 : 0;
    for (let i = 0; i < n; i++) {
      const lon = -180 + ((i + off) * 360) / n;
      if (!isLand(lat, lon)) continue;
      const p = toXYZ(lat, lon);
      // closeness to Dubai (0..1), used to warm the dots around the hub
      const ang = Math.acos(Math.max(-1, Math.min(1, p.x * hub.x + p.y * hub.y + p.z * hub.z))) / RAD;
      p.h = ang < 13 ? 1 - ang / 13 : 0;
      dots.push(p);
    }
  }

  /* ---- routes out of Dubai ---- */
  const DEST = [
    [51.5, -0.12],   // London
    [50.11, 8.68],   // Frankfurt
    [41.01, 28.98],  // Istanbul
    [30.04, 31.24],  // Cairo
    [24.71, 46.68],  // Riyadh
    [21.49, 39.19],  // Jeddah
    [-1.29, 36.82],  // Nairobi
    [-26.2, 28.05],  // Johannesburg
    [24.86, 67.0],   // Karachi
    [19.07, 72.88],  // Mumbai
    [12.97, 77.59],  // Bengaluru
    [1.35, 103.82],  // Singapore
    [22.32, 114.17]  // Hong Kong
  ].map(([lat, lon]) => toXYZ(lat, lon));

  const arcs = [];
  let lastDest = -1;
  function addArc(di, t) {
    const B = DEST[di];
    const om = Math.acos(Math.max(-1, Math.min(1, hub.x * B.x + hub.y * B.y + hub.z * B.z)));
    arcs.push({ di, B, om, t, speed: 0.42 + Math.random() * 0.12, lift: 0.04 + om * 0.16, hit: t >= 1 ? 0 : -1 });
  }
  function spawnArc() {
    const free = DEST.map((_, i) => i).filter((i) => i !== lastDest && !arcs.some((a) => a.di === i));
    if (!free.length) return;
    lastDest = free[(Math.random() * free.length) | 0];
    addArc(lastDest, 0);
  }

  function slerp(A, B, om, t, h) {
    const s = Math.sin(om);
    const k1 = Math.sin((1 - t) * om) / s, k2 = Math.sin(t * om) / s;
    return { x: (A.x * k1 + B.x * k2) * h, y: (A.y * k1 + B.y * k2) * h, z: (A.z * k1 + B.z * k2) * h };
  }

  /* ---- view ---- */
  let W = 0, H = 0, DPR = 1, R = 0, CX = 0, CY = 0, TILT = 0.36, DOT = 1;
  const HOME = -40 * RAD;       // 40°E faces the viewer, so Dubai sits just right of centre
  let sway = 0, drag = 0, vel = 0, dragging = false, lastX = 0;
  let cY = 1, sY = 0, cT = 1, sT = 0;

  function project(p) {
    const x1 = p.x * cY + p.z * sY;
    const z1 = -p.x * sY + p.z * cY;
    const y2 = p.y * cT - z1 * sT;
    const z2 = p.y * sT + z1 * cT;
    return { sx: CX + x1 * R, sy: CY - y2 * R, z: z2 };
  }
  const behind = (q) => q.z < 0 && (q.sx - CX) ** 2 + (q.sy - CY) ** 2 < R * R;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    if (W <= 640) {            // phone: the top of the globe rises from the bottom edge
      R = W * 0.6;
      CX = W * 0.5;
      CY = H - R * 0.22;
      TILT = 0.1;
    } else if (W < 900) {      // tablet: tucked to the right, behind the copy
      R = Math.min(H * 0.42, W * 0.4);
      CX = W * 0.78;
      CY = H * 0.54;
      TILT = 0.3;
    } else {                   // desktop: whole globe on the right
      R = Math.min(H * 0.43, W * 0.25);
      CX = W * 0.72;
      CY = H * 0.52;
      TILT = 0.36;
    }
    DOT = Math.max(0.75, R * 0.0031);
    cT = Math.cos(TILT); sT = Math.sin(TILT);
    if (!running) draw(0);
  }

  /* ---- draw ---- */
  let time = 0;
  const BUCKETS = 6;
  const paths = Array.from({ length: BUCKETS }, () => []);

  function draw(dt) {
    time += dt;
    const rot = HOME + sway + drag;
    cY = Math.cos(rot); sY = Math.sin(rot);

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!W || !H) return;

    // faint halo and a soft lit face, no hard colour
    const halo = ctx.createRadialGradient(CX, CY, R * 0.96, CX, CY, R * 1.22);
    halo.addColorStop(0, `rgba(${CREAM},0.06)`);
    halo.addColorStop(1, `rgba(${CREAM},0)`);
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(CX, CY, R * 1.22, 0, Math.PI * 2); ctx.fill();

    const face = ctx.createRadialGradient(CX - R * 0.35, CY - R * 0.45, 0, CX, CY, R);
    face.addColorStop(0, "rgba(30,29,28,1)");
    face.addColorStop(1, "rgba(14,14,15,1)");
    ctx.fillStyle = face;
    ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(${CREAM},0.14)`;
    ctx.lineWidth = 1;
    ctx.stroke();

    // land dots, batched by depth so each band is one fill
    for (let b = 0; b < BUCKETS; b++) paths[b].length = 0;
    const warm = [];
    for (let i = 0; i < dots.length; i++) {
      const p = dots[i];
      const q = project(p);
      if (q.z <= 0.02) continue;
      if (p.h > 0) { warm.push(q, p.h); continue; }
      paths[Math.min(BUCKETS - 1, (q.z * BUCKETS) | 0)].push(q.sx, q.sy);
    }
    for (let b = 0; b < BUCKETS; b++) {
      const list = paths[b];
      if (!list.length) continue;
      const z = (b + 0.5) / BUCKETS;
      const r = DOT * (0.6 + 0.4 * z);
      ctx.fillStyle = `rgba(${CREAM},${(0.12 + 0.6 * Math.pow(z, 0.9)).toFixed(3)})`;
      ctx.beginPath();
      for (let k = 0; k < list.length; k += 2) { ctx.moveTo(list[k] + r, list[k + 1]); ctx.arc(list[k], list[k + 1], r, 0, Math.PI * 2); }
      ctx.fill();
    }
    // dots near Dubai warm toward Treta red
    for (let k = 0; k < warm.length; k += 2) {
      const q = warm[k], h = warm[k + 1];
      ctx.fillStyle = `rgba(${RED},${(0.25 + 0.65 * h) * Math.min(1, q.z * 1.6)})`;
      ctx.beginPath(); ctx.arc(q.sx, q.sy, DOT * (0.75 + 0.3 * h), 0, Math.PI * 2); ctx.fill();
    }

    // routes
    ctx.lineCap = "round";
    for (let k = arcs.length - 1; k >= 0; k--) {
      const a = arcs[k];
      a.t += dt * a.speed;
      const head = Math.min(a.t, 1);
      const tail = Math.max(0, Math.min(1, (a.t - 0.55) * 1.6));
      if (tail >= 1 && !reduce) { arcs.splice(k, 1); continue; }
      const steps = 56;
      const pts = [];
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        pts.push(project(slerp(hub, a.B, a.om, t, 1 + Math.sin(Math.PI * t) * a.lift)));
      }
      // faint full route
      const life = reduce ? 1 : Math.min(1, a.t * 3) * (1 - tail);
      ctx.strokeStyle = `rgba(${CREAM},${0.1 * life})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      let pen = false;
      for (const q of pts) {
        if (behind(q)) { pen = false; continue; }
        pen ? ctx.lineTo(q.sx, q.sy) : ctx.moveTo(q.sx, q.sy);
        pen = true;
      }
      ctx.stroke();
      // bright comet travelling along it
      const from = reduce ? 0 : Math.max(tail, head - 0.38);
      for (let s = 1; s <= steps; s++) {
        const t0 = (s - 1) / steps, t1 = s / steps;
        if (t1 < from || t0 > head) continue;
        const q0 = pts[s - 1], q1 = pts[s];
        if (behind(q0) || behind(q1)) continue;
        const f = reduce ? 0.7 : Math.max(0, (t1 - from) / Math.max(0.001, head - from));
        ctx.strokeStyle = `rgba(${RED},${(0.15 + 0.85 * f).toFixed(3)})`;
        ctx.lineWidth = 0.8 + f * 1.1;
        ctx.beginPath(); ctx.moveTo(q0.sx, q0.sy); ctx.lineTo(q1.sx, q1.sy); ctx.stroke();
      }
      const end = pts[steps];
      if (a.t < 1 && !reduce) {
        const q = pts[Math.round(head * steps)];
        if (!behind(q)) {
          ctx.fillStyle = `rgba(${CREAM},0.95)`;
          ctx.beginPath(); ctx.arc(q.sx, q.sy, 1.8, 0, Math.PI * 2); ctx.fill();
        }
      } else if (a.hit < 0) a.hit = time;
      // destination: small dot, one soft ring when the route lands
      if (end.z > 0) {
        ctx.fillStyle = `rgba(${CREAM},${0.85 * Math.min(1, end.z * 2)})`;
        ctx.beginPath(); ctx.arc(end.sx, end.sy, 1.6, 0, Math.PI * 2); ctx.fill();
        if (a.hit >= 0 && !reduce) {
          const e = Math.min(1, (time - a.hit) / 1.1);
          if (e < 1) {
            ctx.strokeStyle = `rgba(${CREAM},${0.5 * (1 - e)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(end.sx, end.sy, 2 + e * 12, 0, Math.PI * 2); ctx.stroke();
          }
        }
      }
    }

    // the hub
    const hq = project(hub);
    if (hq.z > 0.05) {
      const vis = Math.min(1, hq.z * 2);
      if (!reduce) {
        const pr = (time * 0.45) % 1;
        ctx.strokeStyle = `rgba(${RED},${0.55 * (1 - pr) * vis})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(hq.sx, hq.sy, 5 + pr * 26, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = `rgba(${RED},${vis})`;
      ctx.beginPath(); ctx.arc(hq.sx, hq.sy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(${CREAM},${vis})`;
      ctx.beginPath(); ctx.arc(hq.sx, hq.sy, 1.8, 0, Math.PI * 2); ctx.fill();
      // label
      const lx = hq.sx + 14, ly = hq.sy - 14;
      ctx.strokeStyle = `rgba(${CREAM},${0.35 * vis})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(hq.sx + 6, hq.sy - 6); ctx.lineTo(lx, ly); ctx.lineTo(lx + 8, ly); ctx.stroke();
      ctx.fillStyle = `rgba(${CREAM},${0.9 * vis})`;
      ctx.font = "600 10.5px 'Inter Tight', system-ui, sans-serif";
      if ("letterSpacing" in ctx) ctx.letterSpacing = "2px";
      ctx.textBaseline = "middle";
      ctx.fillText("DUBAI", lx + 12, ly + 0.5);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    }
  }

  /* ---- loop ---- */
  let running = false, raf = 0, last = 0, spawnClock = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    sway = Math.sin(time * 0.11) * 0.22;     // drift gently either side of home
    if (!dragging) {
      drag += vel;
      vel *= 0.92;
      drag *= 0.985;                          // then ease back so Dubai stays in view
    }
    spawnClock += dt;
    if (spawnClock > 0.85 && arcs.length < 6) { spawnClock = 0; spawnArc(); }
    draw(dt);
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduce) return;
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
    drag += dx * 0.005;
    vel = dx * 0.005;
    if (!running) draw(0);
  });
  const end = () => { dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  /* ---- init ---- */
  // reduced motion: a still picture with five routes drawn in full
  if (reduce) [0, 3, 9, 11, 7].forEach((i) => addArc(i, 1.25));
  else for (let i = 0; i < 3; i++) { spawnArc(); arcs[arcs.length - 1].t = 0.25 + i * 0.3; }

  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!running) draw(0); });
  let inView = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      inView = en.isIntersecting;
      inView ? start() : stop();
    });
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (inView) start();
  });
})();
