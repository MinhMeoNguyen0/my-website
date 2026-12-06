import * as THREE from "three";

// All textures are drawn on canvases, so the scene needs no image downloads
// besides the portrait photo.

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

function toTexture(c, { srgb = true, repeat = false } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function grain(ctx, w, h, amount = 10, alpha = 1) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
    d[i + 3] = d[i + 3] * alpha;
  }
  ctx.putImageData(img, 0, 0);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/* ---------- Walmart-style spark mug print ---------- */
// Canvas aspect matches the mug's circumference : height, so the spark stays round.
// u = 0.5 is the front of the mug (see the cylinder's thetaStart in world.js).
export function mugTexture() {
  const W = 1024, H = 362;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#f4f2ec";
  ctx.fillRect(0, 0, W, H);

  const cx = W / 2, cy = H / 2 - 6, S = 118;
  ctx.fillStyle = "#ffc220";
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a + Math.PI / 2);
    // one petal: narrow near the center, wide and rounded at the tip
    const r0 = S * 0.3, r1 = S * 0.98, w0 = S * 0.07, w1 = S * 0.13;
    ctx.beginPath();
    ctx.moveTo(-w0, -r0);
    ctx.lineTo(-w1, -r1 + w1);
    ctx.quadraticCurveTo(-w1, -r1, 0, -r1);
    ctx.quadraticCurveTo(w1, -r1, w1, -r1 + w1);
    ctx.lineTo(w0, -r0);
    ctx.quadraticCurveTo(0, -r0 + w0 * 0.8, -w0, -r0);
    ctx.fill();
    ctx.restore();
  }
  // the little dot next to the bottom-right petal
  ctx.beginPath();
  ctx.arc(cx + S * 0.5, cy + S * 0.92, S * 0.07, 0, Math.PI * 2);
  ctx.fill();
  grain(ctx, W, H, 6);
  return toTexture(c);
}

/* ---------- CRT terminal screen (redrawn every few frames) ---------- */
export function createScreen() {
  const W = 512, H = 400;
  const [c, ctx] = canvas(W, H);
  const tex = toTexture(c);
  tex.anisotropy = 1;

  const idleScript = [
    ["MINH-OS 1.0  (C) 2026 MEO SYSTEMS", 0],
    ["", 0],
    ["C:\\> whoami", 1],
    ["minh nguyen // software engineer", 0],
    ["walmart global tech, sunnyvale ca", 0],
    ["", 0],
    ["C:\\> type hello.txt", 1],
    ["click anything on the desk.", 0],
    ["every object is a section.", 0],
    ["", 0],
  ];
  const projScript = [
    ["C:\\MINH\\PROJECTS> dir", 1],
    ["", 0],
    [" ATHENA     <DIR>   AI JOB TRACKER", 0],
    [" 8BITDRIFT  <DIR>   1-BIT DRIVING", 0],
    [" WORLDJIG   <DIR>   DAILY PUZZLE", 0],
    [" JEVSUME    <DIR>   ATS REVIEW", 0],
    [" THREADBOT  <DIR>   CRON POSTER", 0],
    [" ENCRYPT    <DIR>   AES WEBAPP", 0],
    ["", 0],
    ["      6 dir(s)   ∞ ideas free", 0],
    ["", 0],
  ];

  let mode = "idle";
  let start = 0;
  let lastDraw = -1;

  function setMode(m, now) {
    if (m === mode) return;
    mode = m;
    start = now;
  }

  function draw(now) {
    if (now - lastDraw < 0.06) return;
    lastDraw = now;
    const t = now - start;
    const script = mode === "projects" ? projScript : idleScript;
    const speed = mode === "projects" ? 70 : 34; // characters per second

    ctx.fillStyle = "#07120b";
    ctx.fillRect(0, 0, W, H);
    // phosphor bloom at the center
    const g = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W * 0.7);
    g.addColorStop(0, "rgba(60,140,80,0.22)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.font = '26px "VT323", monospace';
    ctx.textBaseline = "top";
    ctx.shadowColor = "rgba(120,255,150,0.8)";
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#8dffa8";

    let budget = Math.floor(t * speed);
    let y = 22;
    let cursorX = 26, cursorY = y;
    const total = script.reduce((n, [s]) => n + s.length + 4, 0);
    for (const [line, typed] of script) {
      if (budget <= 0) break;
      const shown = typed ? line.slice(0, budget) : budget > 0 ? line : "";
      budget -= typed ? line.length + 4 : 4 + line.length / 6;
      ctx.fillText(shown, 26, y);
      cursorX = 26 + ctx.measureText(shown).width;
      cursorY = y;
      y += 32;
    }
    if (budget > 0) {
      cursorX = 26 + ctx.measureText("C:\\> ").width;
      cursorY = y;
      ctx.fillText("C:\\> ", 26, y);
    }
    if (Math.floor(now * 2) % 2 === 0) ctx.fillRect(cursorX + 2, cursorY + 2, 13, 22);
    ctx.shadowBlur = 0;

    // scanlines baked into the screen
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    for (let i = 0; i < H; i += 4) ctx.fillRect(0, i, W, 2);

    // restart the idle loop after a pause
    if (mode === "idle" && t * speed > total + speed * 6) start = now;
    tex.needsUpdate = true;
  }

  return { texture: tex, draw, setMode };
}

/* ---------- PC case front panel ---------- */
export function caseFrontTexture() {
  const W = 1024, H = 240;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#d8cfb2";
  ctx.fillRect(0, 0, W, H);
  // vent grille on the left
  ctx.fillStyle = "#8f866c";
  for (let x = 40; x < 420; x += 16) ctx.fillRect(x, 50, 8, 150);
  // drive bays
  for (const [y] of [[48], [128]]) {
    ctx.fillStyle = "#c9bf9f";
    ctx.fillRect(560, y, 300, 62);
    ctx.fillStyle = "#3a352c";
    ctx.fillRect(600, y + 26, 220, 9);
    ctx.fillStyle = "#b5ab8c";
    ctx.fillRect(790, y + 44, 40, 10);
  }
  // power button + LEDs
  ctx.fillStyle = "#bdb293";
  ctx.beginPath();
  ctx.arc(930, 80, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e0482f";
  ctx.fillRect(915, 150, 12, 7);
  ctx.fillStyle = "#53d36a";
  ctx.fillRect(940, 150, 12, 7);
  grain(ctx, W, H, 10);
  return toTexture(c);
}

/* ---------- résumé sheet on the desk ---------- */
export function paperTexture() {
  const W = 512, H = 724;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#f3f0e8";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#24221e";
  ctx.font = "bold 34px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("MINH NGUYEN", W / 2, 72);
  ctx.font = "15px Georgia, serif";
  ctx.fillText("Software Engineer (Full Stack)", W / 2, 100);
  ctx.textAlign = "left";
  const sections = ["EXPERIENCE", "PROJECTS", "EDUCATION", "SKILLS"];
  let y = 140;
  for (const s of sections) {
    ctx.font = "bold 16px Georgia, serif";
    ctx.fillStyle = "#24221e";
    ctx.fillText(s, 44, y);
    ctx.fillRect(44, y + 6, W - 88, 2);
    y += 26;
    const n = s === "EXPERIENCE" ? 9 : 4;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = "rgba(40,38,34,0.45)";
      const len = (W - 110) * (0.55 + Math.random() * 0.45);
      ctx.fillRect(i % 4 === 0 ? 44 : 60, y, len, 6);
      y += 15;
    }
    y += 20;
  }
  grain(ctx, W, H, 8);
  return toTexture(c);
}

/* ---------- book spine ---------- */
export function spineTexture(text, bg, fg) {
  const W = 512, H = 64;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = fg;
  ctx.fillRect(0, 8, W, 3);
  ctx.fillRect(0, H - 11, W, 3);
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, W / 2, H / 2 + 1);
  grain(ctx, W, H, 14);
  return toTexture(c);
}

/* ---------- corkboard with notes ---------- */
export function corkTexture() {
  const W = 768, H = 500;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#a9794a";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(80,50,25,0.35)" : "rgba(220,180,130,0.3)";
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }
  const notes = [
    { x: 60, y: 60, r: -0.06, c: "#f2e27a", t: ["SHIP IT", "(safely)"] },
    { x: 290, y: 50, r: 0.05, c: "#f6f3ea", t: ["650M+", "msgs / day"] },
    { x: 520, y: 80, r: -0.03, c: "#9fd3c7", t: ["LGTM", "✓✓"] },
    { x: 120, y: 270, r: 0.04, c: "#f4a7a0", t: ["leetcode", "every day"] },
    { x: 400, y: 280, r: -0.05, c: "#f2e27a", t: ["Java 8→21", "done ✓"] },
  ];
  for (const n of notes) {
    ctx.save();
    ctx.translate(n.x + 85, n.y + 75);
    ctx.rotate(n.r);
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(-80, -66, 170, 150);
    ctx.fillStyle = n.c;
    ctx.fillRect(-85, -75, 170, 150);
    ctx.fillStyle = "#2a2622";
    ctx.font = '40px "VT323", monospace';
    ctx.textAlign = "center";
    ctx.fillText(n.t[0], 0, -5);
    ctx.font = '30px "VT323", monospace';
    ctx.fillText(n.t[1], 0, 35);
    ctx.fillStyle = "#c0392b";
    ctx.beginPath();
    ctx.arc(0, -60, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // wooden frame
  ctx.strokeStyle = "#6b4a2b";
  ctx.lineWidth = 26;
  ctx.strokeRect(0, 0, W, H);
  grain(ctx, W, H, 10);
  return toTexture(c);
}

/* ---------- wall clock (live time) ---------- */
export function createClock() {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  const tex = toTexture(c);
  let lastSec = -1;
  function draw() {
    const now = new Date();
    const sec = now.getSeconds();
    if (sec === lastSec) return;
    lastSec = sec;
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = "#efeadc";
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2 - 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2b2926";
    ctx.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.lineWidth = i % 3 === 0 ? 7 : 3;
      ctx.beginPath();
      ctx.moveTo(S / 2 + Math.sin(a) * 100, S / 2 - Math.cos(a) * 100);
      ctx.lineTo(S / 2 + Math.sin(a) * 114, S / 2 - Math.cos(a) * 114);
      ctx.stroke();
    }
    const hand = (a, len, w, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(S / 2, S / 2);
      ctx.lineTo(S / 2 + Math.sin(a) * len, S / 2 - Math.cos(a) * len);
      ctx.stroke();
    };
    const h = now.getHours() % 12, m = now.getMinutes();
    hand(((h + m / 60) / 12) * Math.PI * 2, 60, 9, "#2b2926");
    hand(((m + sec / 60) / 60) * Math.PI * 2, 92, 6, "#2b2926");
    hand((sec / 60) * Math.PI * 2, 100, 2, "#b03a2e");
    tex.needsUpdate = true;
  }
  draw();
  return { texture: tex, draw };
}

/* ---------- sticky note on the monitor ---------- */
export function stickyTexture() {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  ctx.fillStyle = "#f2e27a";
  ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, S, 30);
  ctx.fillStyle = "#2a2622";
  ctx.font = '54px "VT323", monospace';
  ctx.textAlign = "center";
  ctx.fillText("TODO:", S / 2, 100);
  ctx.fillText("hire me", S / 2, 160);
  ctx.font = '60px "VT323", monospace';
  ctx.fillText(":)", S / 2, 215);
  return toTexture(c);
}

/* ---------- subtle surface noise (desk, wall) ---------- */
export function noiseTexture(base, amount = 12, size = 256) {
  const [c, ctx] = canvas(size, size);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  grain(ctx, size, size, amount);
  return toTexture(c, { repeat: true });
}

/* ---------- jigsaw puzzle (World Jigsaw) ---------- */
// 6 x 5 pieces; the pieces listed in `missing` are not on the board yet.
export const JIGSAW = {
  cols: 6,
  rows: 5,
  missing: [[0, 5], [1, 4], [2, 2], [2, 3], [3, 3], [3, 4], [4, 1], [4, 2]],
};

// Which side of each interior edge carries the tab. Seeded, so the board texture
// and the loose 3D pieces always agree.
const tabs = (() => {
  let s = 11;
  const next = () => ((s = (s * 16807) % 2147483647) % 2 ? 1 : -1);
  const grid = () => Array.from({ length: JIGSAW.rows + 1 }, () => Array.from({ length: JIGSAW.cols + 1 }, next));
  return { h: grid(), v: grid() };
})();

// Draws one edge of a piece from (x0,y0) to (x1,y1), clockwise in y-down coordinates.
// b = +1 bulges outward, -1 inward, 0 is a straight border. `p` is a canvas context or a THREE.Shape.
function traceEdge(p, x0, y0, x1, y1, b) {
  if (!b) return p.lineTo(x1, y1);
  const dx = x1 - x0, dy = y1 - y0;
  const nx = dy * b, ny = -dx * b;
  const pt = (s, h) => [x0 + dx * s + nx * h, y0 + dy * s + ny * h];
  p.lineTo(...pt(0.37, 0));
  p.bezierCurveTo(...pt(0.42, 0.01), ...pt(0.4, 0.06), ...pt(0.38, 0.09));
  p.bezierCurveTo(...pt(0.3, 0.19), ...pt(0.7, 0.19), ...pt(0.62, 0.09));
  p.bezierCurveTo(...pt(0.6, 0.06), ...pt(0.58, 0.01), ...pt(0.63, 0));
  p.lineTo(x1, y1);
}

export function tracePiece(p, r, c, cs) {
  const { rows, cols } = JIGSAW;
  const top = r > 0 ? tabs.h[r][c] : 0;
  const bottom = r < rows - 1 ? -tabs.h[r + 1][c] : 0;
  const left = c > 0 ? tabs.v[r][c] : 0;
  const right = c < cols - 1 ? -tabs.v[r][c + 1] : 0;
  const x = c * cs, y = r * cs;
  p.moveTo(x, y);
  traceEdge(p, x, y, x + cs, y, top);
  traceEdge(p, x + cs, y, x + cs, y + cs, right);
  traceEdge(p, x + cs, y + cs, x, y + cs, bottom);
  traceEdge(p, x, y + cs, x, y, left);
  p.closePath();
}

function ridge(ctx, W, base, amp, freq, phase, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, base + 3);
  for (let x = 0; x <= W; x += 6) {
    const t = x / W;
    const y = base - amp * (0.55 + 0.3 * Math.sin(t * freq * 6.283 + phase) + 0.15 * Math.sin(t * freq * 17 + phase * 2));
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, base + 3);
  ctx.closePath();
  ctx.fill();
}

// A dusk harbour with lanterns: every piece shows something different.
function landscape(ctx, W, H) {
  const hz = H * 0.58;
  const sky = ctx.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, "#2a3f7a");
  sky.addColorStop(0.5, "#c9627f");
  sky.addColorStop(1, "#ffc98a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, hz);

  const sx = W * 0.64, sy = hz - H * 0.05, sr = H * 0.085;
  const halo = ctx.createRadialGradient(sx, sy, sr * 0.5, sx, sy, sr * 4);
  halo.addColorStop(0, "rgba(255,236,170,0.85)");
  halo.addColorStop(1, "rgba(255,200,140,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, hz);
  ctx.fillStyle = "#fff1bd";
  ctx.beginPath();
  ctx.arc(sx, sy, sr, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,175,185,0.5)";
  for (const [x, y, w] of [[0.18, 0.2, 0.2], [0.5, 0.12, 0.16], [0.86, 0.3, 0.18], [0.3, 0.38, 0.14]]) {
    ctx.beginPath();
    ctx.ellipse(W * x, H * y, W * w * 0.5, H * 0.022, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ridge(ctx, W, hz, H * 0.2, 0.9, 0.4, "#7a5f98");
  ridge(ctx, W, hz + 4, H * 0.14, 1.3, 2.1, "#4d4a85");

  const sea = ctx.createLinearGradient(0, hz, 0, H);
  sea.addColorStop(0, "#4a78b4");
  sea.addColorStop(1, "#16305c");
  ctx.fillStyle = sea;
  ctx.fillRect(0, hz, W, H - hz);
  // sun glitter
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    const y = hz + 6 + Math.pow(t, 1.5) * (H - hz) * 0.85;
    const w = 14 + t * 130 + ((i * 37) % 23);
    ctx.fillStyle = `rgba(255,228,160,${0.8 - t * 0.5})`;
    ctx.fillRect(sx - w / 2 + Math.sin(i * 2.3) * 14, y, w, 3 + t * 3);
  }
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 60; i++) ctx.fillRect(((i * 197) % W), hz + 20 + ((i * 89) % (H - hz - 20)), 26 + (i % 5) * 10, 2);

  // sailboat
  const bx = W * 0.3, by = hz + H * 0.1;
  ctx.fillStyle = "#1b1630";
  ctx.beginPath();
  ctx.moveTo(bx - 46, by);
  ctx.lineTo(bx + 46, by);
  ctx.lineTo(bx + 30, by + 15);
  ctx.lineTo(bx - 32, by + 15);
  ctx.fill();
  ctx.fillRect(bx - 1, by - 74, 3, 74);
  ctx.fillStyle = "#f5e6c4";
  ctx.beginPath();
  ctx.moveTo(bx + 5, by - 72);
  ctx.lineTo(bx + 5, by - 6);
  ctx.lineTo(bx + 44, by - 6);
  ctx.fill();
  ctx.fillStyle = "#e9ad63";
  ctx.beginPath();
  ctx.moveTo(bx - 5, by - 60);
  ctx.lineTo(bx - 5, by - 6);
  ctx.lineTo(bx - 34, by - 6);
  ctx.fill();

  // headland, bottom right
  ctx.fillStyle = "#1f3b3a";
  ctx.beginPath();
  ctx.moveTo(W, H * 0.66);
  ctx.quadraticCurveTo(W * 0.82, H * 0.7, W * 0.72, H);
  ctx.lineTo(W, H);
  ctx.fill();

  // lantern string across the top left
  ctx.strokeStyle = "#2b2430";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.06);
  ctx.quadraticCurveTo(W * 0.3, H * 0.2, W * 0.62, H * 0.05);
  ctx.stroke();
  const colors = ["#e8412f", "#f2a93a", "#e8412f", "#f6d04a", "#e8412f", "#f2a93a"];
  colors.forEach((col, i) => {
    const t = (i + 0.7) / (colors.length + 0.6);
    const x = W * 0.62 * t;
    const y = H * (0.06 + 0.15 * 2 * t * (1 - t) * 1.0) + 8;
    const glow = ctx.createRadialGradient(x, y + 22, 4, x, y + 22, 46);
    glow.addColorStop(0, "rgba(255,200,110,0.55)");
    glow.addColorStop(1, "rgba(255,200,110,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - 50, y - 24, 100, 100);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x, y + 22, 17, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3a2a1f";
    ctx.fillRect(x - 8, y - 3, 16, 5);
    ctx.fillRect(x - 1, y + 44, 2, 14);
  });
}

// Returns the assembled-board texture (holes where pieces are missing) and the
// complete picture, which the loose 3D pieces are cut from.
export function jigsawTextures() {
  const { cols, rows, missing } = JIGSAW;
  const CS = 160, W = cols * CS, H = rows * CS;
  const [ic, ictx] = canvas(W, H);
  landscape(ictx, W, H);
  grain(ictx, W, H, 8);

  const [bc, ctx] = canvas(W, H);
  ctx.fillStyle = "#454a63";
  ctx.fillRect(0, 0, W, H);
  grain(ctx, W, H, 10);

  const absent = new Set(missing.map(([r, c]) => r * cols + c));
  const present = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (!absent.has(r * cols + c)) present.push([r, c]);

  // shadows first, so they only land on the backing board inside the holes
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#000";
  for (const [r, c] of present) {
    ctx.beginPath();
    tracePiece(ctx, r, c, CS);
    ctx.fill();
  }
  ctx.restore();

  for (const [r, c] of present) {
    ctx.save();
    ctx.beginPath();
    tracePiece(ctx, r, c, CS);
    ctx.clip();
    ctx.drawImage(ic, 0, 0);
    ctx.restore();
    ctx.lineJoin = "round";
    ctx.beginPath();
    tracePiece(ctx, r, c, CS);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(18,12,28,0.6)";
    ctx.stroke();
    ctx.save();
    ctx.translate(-1.5, -1.5);
    ctx.beginPath();
    tracePiece(ctx, r, c, CS);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.stroke();
    ctx.restore();
  }
  return { board: toTexture(bc), image: toTexture(ic) };
}

/* ---------- toy car (8-Bit Drift) ---------- */
// Pixel "8" for the roof, like the number on a race car. Drawn rotated so it
// reads along the car when seen from behind.
export function carRoofTexture() {
  const [c, ctx] = canvas(64, 64);
  ctx.fillStyle = "#f1eee6";
  ctx.fillRect(0, 0, 64, 64);
  const glyph = [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."];
  ctx.fillStyle = "#1d1d20";
  const s = 7;
  ctx.translate(32, 32);
  ctx.rotate(-Math.PI / 2);
  glyph.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === "#") ctx.fillRect((x - 2.5) * s, (y - 3.5) * s, s, s);
    });
  });
  const t = toTexture(c);
  t.magFilter = THREE.NearestFilter;
  return t;
}

// Two curved tyre marks fading away behind the car (car-local: +x forward).
// 1280 px per metre; the car's rear axle sits at x = 486, y = 160.
export function skidTexture() {
  const W = 640, H = 320;
  const [c, ctx] = canvas(W, H);
  ctx.lineCap = "round";
  for (const y0 of [160 - 42, 160 + 42]) {
    const N = 90;
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const pt = (t) => [486 - t * 440, y0 - 110 * Math.pow(t, 1.7)];
      const [xa, ya] = pt(t0), [xb, yb] = pt(t1);
      ctx.strokeStyle = `rgba(22,20,26,${0.62 * Math.pow(1 - t0, 1.25)})`;
      ctx.lineWidth = 14 - t0 * 4;
      ctx.beginPath();
      ctx.moveTo(xa, ya);
      ctx.lineTo(xb, yb);
      ctx.stroke();
    }
  }
  return toTexture(c);
}
