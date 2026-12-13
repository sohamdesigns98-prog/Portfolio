// =====================================================================
//  PROCEDURAL GARDEN II — a golden creeper with fluffy cloud blooms
//  3D vine (projected) + φ-spaced branches + recursive spray clouds
//  p5.js 2.x · single file · Canvas 800x1000 (4:5) · Click = regrow
// =====================================================================

// ---------- CANVAS ----------
const W = 800, H = 1000;

// ---------- GOLDEN MATHS ----------
const PHI = (1 + Math.sqrt(5)) / 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

// ---------- CAMERA (fake 3D) ----------
const FOCAL = 900;
const CAM_TILT = 0.18;
const DEPTH_DIM = 0.55;

// ---------- VINE ----------
const VINE_BASE_Y = H - 50;
const VINE_STEPS = 140;
const VINE_STEP_LEN = 4.6;
const COIL_RADIUS = 46;
const COIL_TURNS = PHI * 1.5;
const MEANDER = 38;
const VINE_WEIGHT = 2.6;
const VINE_COLOR = [120, 210, 90];
const VINE_FRAMES = 720;

// ---------- BRANCHES ----------
const BRANCH_FIRST = 0.28;
const BRANCH_COUNT = 8;
const BRANCH_STEPS = 34;
const BRANCH_LEN = 150;
const BRANCH_LIFT = 0.9;
const BRANCH_FRAMES = 340;
const TENDRIL_CHANCE = 0.618;

// ---------- BLOOMS (fluffy cloud) ----------
const BLOOM_PRIMARIES = 46;
const BLOOM_RADIUS = 96;
const SPRAY_DEPTH = 4;
const SPRAY_SPLIT = [2, 3];
const SPRAY_SPREAD = 0.6;
const SPRAY_JITTER = 0.4;
const SILHOUETTE = 0.6;
const UP_BIAS = 0.4;
const FIL_WEIGHT = 0.7;
const FIL_ALPHA = 0.48;           // richer colour body (was 0.26 → washed out)
const BLOOM_FRAMES = 300;
const NECK_COLOR = [140, 205, 120];
const TIP_COLOR = [255, 255, 255];
const TIP_SIZE = 0.7;             // smaller tips (was 1.2)
const TIP_CHANCE = 0.3;           // fewer tips (was 0.7 → additive white wash)
// richer lilac / blue / pink — no white in the body
const PALETTE = [
  [72, 48, 200],    // deep indigo-violet (inner)
  [110, 80, 235],   // rich lilac
  [150, 110, 245],  // periwinkle
  [200, 120, 235],  // orchid
  [245, 130, 200],  // vivid pink
  [255, 155, 185]   // soft coral-pink (outer wisps)
];

// ---------- MOTION ----------
const SWAY_AMOUNT = 16;
const BREATH_FRAMES = 720;
const SPIN_SPEED = 0.0006;
const FLUTTER = 0.6;
const FLUTTER_SPEED = 0.01;

// ---------- PERF ----------
const MAX_PRIMS = 28000;

let ctx, garden, born = 0;

function setup() {
  createCanvas(W, H);
  pixelDensity(min(2, displayDensity()));
  ctx = drawingContext;
  regrow();
}
function mousePressed() { regrow(); }

function regrow() {
  const seed = floor(random(1e9));
  randomSeed(seed); noiseSeed(seed);
  garden = new Garden();
  born = frameCount;
}

function draw() {
  background(0);
  garden.show(frameCount - born, frameCount);
}

const ease = t => -(Math.cos(Math.PI * t) - 1) / 2;
const clamp01 = t => t < 0 ? 0 : t > 1 ? 1 : t;
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function paletteAt(t) {
  const n = PALETTE.length - 1;
  const x = clamp01(t) * n;
  const i = Math.min(n - 1, floor(x));
  return mix(PALETTE[i], PALETTE[i + 1], x - i);
}

function project(x, y, z, time) {
  const h = y / 700;
  const breath = Math.sin(time * TWO_PI / BREATH_FRAMES) * 0.75 + (noise(time * 0.0012, 3) - 0.5) * 0.5;
  const s = time * SPIN_SPEED, cs = Math.cos(s), sn = Math.sin(s);
  let rx = x * cs - z * sn, rz = x * sn + z * cs;
  rx += breath * SWAY_AMOUNT * h * h;
  const ty = y * Math.cos(CAM_TILT) - rz * Math.sin(CAM_TILT);
  const tz = rz * Math.cos(CAM_TILT) + y * Math.sin(CAM_TILT) * 0.2;
  const k = FOCAL / (FOCAL - tz);
  return { x: W / 2 + rx * k, y: VINE_BASE_Y - ty * k, k, z: tz };
}

class Stroke {
  constructor(p0, c, p1, start, dur, col, alpha, weight, tip, phase) {
    this.square = false;
    this.p0 = p0; this.c = c; this.p1 = p1;
    this.start = start; this.dur = dur;
    this.col = col; this.alpha = alpha; this.weight = weight;
    this.tip = tip; this.phase = phase;
    this.depth = (p0[2] + p1[2]) / 2;
  }
}

class Garden {
  constructor() {
    this.prims = [];
    this.buildVine();
    this.prims.sort((a, b) => a.depth - b.depth);
  }

  add(p) { if (this.prims.length < MAX_PRIMS) this.prims.push(p); }

  buildVine() {
    const pts = [];
    let y = 0;
    for (let i = 0; i <= VINE_STEPS; i++) {
      const t = i / VINE_STEPS;
      const theta = t * COIL_TURNS * TWO_PI;
      const r = COIL_RADIUS * (1 - t * 0.6);
      const ax = Math.sin(t * PI * PHI) * MEANDER;
      pts.push([ax + Math.cos(theta) * r, y, Math.sin(theta) * r]);
      y += VINE_STEP_LEN * (1 - t * 0.25);
    }
    this.chain(pts, 0, VINE_FRAMES, VINE_WEIGHT, 0.9, VINE_COLOR);

    const fracs = [];
    for (let i = 1; i <= BRANCH_COUNT; i++) fracs.push((i * PHI) % 1);
    fracs.sort();
    fracs.forEach((f, i) => {
      const t = BRANCH_FIRST + f * (0.93 - BRANCH_FIRST);
      const idx = floor(t * VINE_STEPS);
      const node = pts[idx];
      const tNode = t * VINE_FRAMES;
      const az = i * GOLDEN_ANGLE;
      const len = BRANCH_LEN * Math.pow(1 / PHI, t * 1.6);
      const end = this.branch(node, az, len, tNode);
      const size = 0.45 + 0.4 * (1 - t) + 0.1 * ((i * PHI) % 1);
      this.bloom(end, size, tNode + BRANCH_FRAMES * 0.95, i);
      if (((i * PHI * PHI) % 1) < TENDRIL_CHANCE) this.tendril(node, az + PI, tNode);
    });
    this.bloom(pts[pts.length - 1], 1, VINE_FRAMES * 0.97, 99);
  }

  chain(pts, t0, frames, w0, w1, col) {
    const n = pts.length - 1, step = frames / n;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[i + 1];
      const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      const w = w0 + (w1 - w0) * (i / n);
      this.add(new Stroke(a, c, b, t0 + i * step, step * 1.2, col, 0.9, w, false, 0));
    }
  }

  branch(from, az, len, t0) {
    const pts = [from];
    let [x, y, z] = from;
    for (let i = 1; i <= BRANCH_STEPS; i++) {
      const t = i / BRANCH_STEPS;
      const out = Math.pow(1 - t, 1 / PHI);
      const up = BRANCH_LIFT * Math.pow(t, PHI) + 0.15;
      const curl = az + t * GOLDEN_ANGLE * 0.35;
      const d = len / BRANCH_STEPS;
      x += Math.cos(curl) * out * d; z += Math.sin(curl) * out * d; y += up * d;
      pts.push([x, y, z]);
    }
    this.chain(pts, t0, BRANCH_FRAMES, 1.6, 0.75, mix(VINE_COLOR, [170, 230, 120], 0.3));
    return pts[pts.length - 1];
  }

  tendril(from, az, t0) {
    const pts = [from];
    const n = 24;
    for (let i = 1; i <= n; i++) {
      const a = i * 0.35, r = 2.2 * Math.pow(PHI, -i / 9) * 6;
      const p = pts[pts.length - 1];
      pts.push([p[0] + Math.cos(az) * r * Math.cos(a) * 0.6, p[1] + r * Math.sin(a) * 0.5 + 0.6, p[2] + Math.sin(az) * r * Math.cos(a) * 0.6]);
    }
    this.chain(pts, t0 + 60, 260, 0.9, 0.4, VINE_COLOR);
  }

  bloom(c, size, t0, id) {
    const R = BLOOM_RADIUS * size;
    const K = floor(BLOOM_PRIMARIES * (0.45 + 0.55 * size));
    const neck = [c[0], c[1] + R * 0.12, c[2]];
    this.add(new Stroke(c, [c[0], (c[1] + neck[1]) / 2, c[2]], neck,
      t0 - 30, 60, NECK_COLOR, 0.85, 1.4 * size + 0.6, false, 0));
    for (let i = 0; i < K; i++) {
      const u = (i + 0.5) / K;
      const yy = 1 - 1.9 * u;
      const rr = Math.sqrt(Math.max(0, 1 - yy * yy)), th = i * GOLDEN_ANGLE + id;
      const d = vnorm([Math.cos(th) * rr, yy + UP_BIAS, Math.sin(th) * rr]);
      const env = 1 - SILHOUETTE * 0.5 + SILHOUETTE * noise(id * 3.1 + Math.cos(th) * 1.4, yy * 1.6 + 7) * (0.6 + 0.8 * random());
      this.spray(neck, d, R * env * 0.4, 0, t0 + random(0, BLOOM_FRAMES * 0.3), size);
    }
  }

  spray(p, d, L, lvl, start, size) {
    const end = [p[0] + d[0] * L, p[1] + d[1] * L, p[2] + d[2] * L];
    const bend = random(-0.3, 0.3) * L;
    const side = vnorm([-d[2], 0, d[0]]);
    const ctl = [p[0] + d[0] * L * 0.5 + side[0] * bend, p[1] + d[1] * L * 0.5 + 0.08 * L, p[2] + d[2] * L * 0.5 + side[2] * bend];
    const t = lvl / SPRAY_DEPTH;
    let col = paletteAt(t * 0.85 + random(0, 0.15));
    if (lvl === 0) col = mix(NECK_COLOR, col, 0.55);
    const dur = BLOOM_FRAMES * 0.3 * Math.pow(1 / PHI, lvl * 0.4);
    const leaf = lvl >= SPRAY_DEPTH || L < 2.5;
    const outermost = leaf && lvl >= SPRAY_DEPTH;
    const s = new Stroke(p, ctl, end, start, dur, col, FIL_ALPHA * (1.1 - t * 0.25),
      FIL_WEIGHT * size * Math.pow(1 / PHI, lvl) + 0.22, outermost && random() < TIP_CHANCE, random(0.1, TWO_PI));
    s.square = random() < 0.5;
    this.add(s);
    if (leaf) return;
    const n = floor(random(SPRAY_SPLIT[0], SPRAY_SPLIT[1] + 1));
    for (let k = 0; k < n; k++) {
      if (lvl > 0 && random() < 0.12) continue;
      const a = (k - (n - 1) / 2) * SPRAY_SPREAD + random(-SPRAY_JITTER, SPRAY_JITTER);
      const b = random(-SPRAY_SPREAD, SPRAY_SPREAD);
      this.spray(end, vnorm(rotate3(d, a, b)), L / PHI * random(0.75, 1.25), lvl + 1, start + dur * 0.8, size);
    }
  }

  show(t, time) {
    ctx.lineCap = 'round';
    for (const s of this.prims) {
      const p = clamp01((t - s.start) / s.dur);
      if (p <= 0) continue;
      const e = ease(p);
      const fl = s.phase ? Math.sin(time * FLUTTER_SPEED + s.phase) * FLUTTER : 0;
      const a = project(s.p0[0], s.p0[1], s.p0[2], time);
      const c = project(s.c[0] + fl, s.c[1], s.c[2], time);
      const b = project(s.p1[0] + fl * 2, s.p1[1] + fl, s.p1[2], time);
      const k = (a.k + b.k) / 2;
      const bright = clamp01(1 - DEPTH_DIM + DEPTH_DIM * (k - 0.85) / 0.3);
      const qx = a.x + (c.x - a.x) * e, qy = a.y + (c.y - a.y) * e;
      const ex = qx + (c.x + (b.x - c.x) * e - qx) * e, ey = qy + (c.y + (b.y - c.y) * e - qy) * e;
      ctx.strokeStyle = rgba(s.col, s.alpha * bright);
      ctx.lineWidth = s.weight * k;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(qx, qy, ex, ey); ctx.stroke();
      if (s.tip && p > 0.85) {
        const r = TIP_SIZE * b.k, ta = (p - 0.85) / 0.15 * bright;
        ctx.fillStyle = rgba(TIP_COLOR, 0.55 * ta);
        if (s.square) ctx.fillRect(ex - r * 0.5, ey - r * 0.5, r, r);
        else { ctx.beginPath(); ctx.arc(ex, ey, r * 0.5, 0, TWO_PI); ctx.fill(); }
      }
    }
  }
}

function vnorm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function rotate3(d, a, b) {
  const ca = Math.cos(a), sa = Math.sin(a);
  const x = d[0] * ca - d[2] * sa, z = d[0] * sa + d[2] * ca, y = d[1];
  const h = Math.hypot(x, z) || 1e-6, cb = Math.cos(b), sb = Math.sin(b);
  const nh = h * cb - y * sb, ny = h * sb + y * cb;
  return [x / h * nh, ny, z / h * nh];
}