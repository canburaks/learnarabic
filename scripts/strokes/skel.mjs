// Skeleton extraction for Amiri letter forms (authoring aid, not shipped).
// node scripts/strokes/skel.mjs <name> key...  → prints endpoints/junctions/components per form and writes .strokes-out/<name>.svg
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const ot = await import(path.join(ROOT, "node_modules/opentype.js/dist/opentype.mjs"));
const font = (ot.default ?? ot).parse(fs.readFileSync(path.join(ROOT, "public/fonts/amiri-arabic-400.woff")).buffer);
const lettersRaw = JSON.parse(fs.readFileSync(path.join(ROOT, "src/content/letters.json"), "utf8"));
const LETTERS = Array.isArray(lettersRaw) ? lettersRaw : lettersRaw.letters;
export const RES = 4; // font units per raster pixel

export const glyphFor = (key) => {
  const [id, pos] = key.split(":");
  const letter = LETTERS.find((l) => l.id === id);
  const cp = letter?.forms?.[pos];
  if (!cp) return null;
  const ch = String.fromCodePoint(parseInt(cp, 16));
  const p = font.getPath(ch, 0, 1000, 1000);
  return { letter, pos, path: p, d: p.toPathData(2), bbox: p.getBoundingBox() };
};

/** Flatten opentype path commands into closed polygons. */
export const flatten = (p) => {
  const polys = [];
  let cur = [],
    x = 0,
    y = 0;
  const N = 12;
  for (const c of p.commands) {
    if (c.type === "M") {
      if (cur.length) polys.push(cur);
      cur = [[c.x, c.y]];
      x = c.x;
      y = c.y;
    } else if (c.type === "L") {
      cur.push([c.x, c.y]);
      x = c.x;
      y = c.y;
    } else if (c.type === "Q") {
      for (let i = 1; i <= N; i++) {
        const t = i / N,
          u = 1 - t;
        cur.push([u * u * x + 2 * u * t * c.x1 + t * t * c.x, u * u * y + 2 * u * t * c.y1 + t * t * c.y]);
      }
      x = c.x;
      y = c.y;
    } else if (c.type === "C") {
      for (let i = 1; i <= N; i++) {
        const t = i / N,
          u = 1 - t;
        cur.push([
          u * u * u * x + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x,
          u * u * u * y + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y,
        ]);
      }
      x = c.x;
      y = c.y;
    } else if (c.type === "Z") {
      if (cur.length) polys.push(cur);
      cur = [];
    }
  }
  if (cur.length) polys.push(cur);
  return polys;
};

/** Nonzero-winding point-in-polygons test. */
export const isInside = (polys, px, py) => {
  let w = 0;
  for (const poly of polys)
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i],
        [x2, y2] = poly[(i + 1) % poly.length];
      if (y1 <= py) {
        if (y2 > py && (x2 - x1) * (py - y1) - (px - x1) * (y2 - y1) > 0) w++;
      } else if (y2 <= py && (x2 - x1) * (py - y1) - (px - x1) * (y2 - y1) < 0) w--;
    }
  return w !== 0;
};

const rasterize = (polys, bb) => {
  const ox = Math.floor(bb.x1 / RES) - 2,
    oy = Math.floor(bb.y1 / RES) - 2;
  const W = Math.ceil(bb.x2 / RES) - ox + 3,
    H = Math.ceil(bb.y2 / RES) - oy + 3;
  const g = new Uint8Array(W * H);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) if (isInside(polys, (i + ox + 0.5) * RES, (j + oy + 0.5) * RES)) g[j * W + i] = 1;
  return { g, W, H, ox, oy };
};

const thin = ({ g, W, H }) => {
  const at = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? 0 : g[j * W + i]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const step of [0, 1]) {
      const del = [];
      for (let j = 0; j < H; j++)
        for (let i = 0; i < W; i++) {
          if (!g[j * W + i]) continue;
          const n = [
            at(i, j - 1),
            at(i + 1, j - 1),
            at(i + 1, j),
            at(i + 1, j + 1),
            at(i, j + 1),
            at(i - 1, j + 1),
            at(i - 1, j),
            at(i - 1, j - 1),
          ];
          const B = n.reduce((a, b) => a + b, 0);
          if (B < 2 || B > 6) continue;
          let A = 0;
          for (let k = 0; k < 8; k++) if (!n[k] && n[(k + 1) % 8]) A++;
          if (A !== 1) continue;
          if (step === 0 ? n[0] * n[2] * n[4] || n[2] * n[4] * n[6] : n[0] * n[2] * n[6] || n[0] * n[4] * n[6])
            continue;
          del.push(j * W + i);
        }
      del.forEach((k) => (g[k] = 0));
      if (del.length) changed = true;
    }
  }
};

const NB = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
];

/** Skeleton pixels, endpoints, junctions and filled components (dots/marks). */
const analyse = (r, raw) => {
  const { g, W, H, ox, oy } = r;
  const on = (i, j) => i >= 0 && j >= 0 && i < W && j < H && g[j * W + i] === 1;
  const toUnits = (i, j) => [Math.round((i + ox + 0.5) * RES), Math.round((j + oy + 0.5) * RES)];
  const pixels = [],
    endpoints = [],
    junctions = [];
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      if (!on(i, j)) continue;
      pixels.push([i, j]);
      const n = NB.map(([a, b]) => (on(i + a, j + b) ? 1 : 0));
      const deg = n.reduce((a, b) => a + b, 0);
      let cross = 0;
      for (let k = 0; k < 8; k++) if (!n[k] && n[(k + 1) % 8]) cross++;
      if (deg === 1) endpoints.push(toUnits(i, j));
      else if (cross >= 3) junctions.push(toUnits(i, j));
    }
  // merge nearby junction pixels
  const merged = [];
  junctions.forEach((p) => {
    if (!merged.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 5 * RES)) merged.push(p);
  });
  // filled components
  const comp = new Int32Array(W * H).fill(-1),
    comps = [];
  for (let k = 0; k < W * H; k++) {
    if (!raw[k] || comp[k] >= 0) continue;
    const id = comps.length,
      stack = [k],
      cells = [];
    let n = 0,
      sx = 0,
      sy = 0;
    comp[k] = id;
    while (stack.length) {
      const c = stack.pop();
      const ci = c % W,
        cj = (c - ci) / W;
      cells.push(toUnits(ci, cj));
      n++;
      sx += ci;
      sy += cj;
      for (const [a, b] of NB) {
        const ni = ci + a,
          nj = cj + b,
          nk = nj * W + ni;
        if (ni >= 0 && nj >= 0 && ni < W && nj < H && raw[nk] && comp[nk] < 0) {
          comp[nk] = id;
          stack.push(nk);
        }
      }
    }
    const mx = sx / n,
      my = sy / n;
    comps.push({
      id,
      area: n * RES * RES,
      centroid: toUnits(mx, my),
      radius: Math.round(Math.sqrt(n / Math.PI) * RES),
      cells,
    });
  }
  return { on, toUnits, pixels, endpoints, junctions: merged, comps, comp, W, ox, oy };
};

/** Shortest skeleton path (BFS, 8-conn) between the skeleton pixels nearest to a and b. */
const snap = (A, [x, y]) => {
  let best = null,
    bd = Infinity;
  for (const [i, j] of A.pixels) {
    const [ux, uy] = A.toUnits(i, j);
    const d = Math.hypot(ux - x, uy - y);
    if (d < bd) {
      bd = d;
      best = [i, j];
    }
  }
  return { px: best, dist: bd };
};
const bfs = (A, s, t, avoid) => {
  const key = (i, j) => `${i},${j}`;
  const prev = new Map([[key(...s), null]]);
  const q = [s];
  while (q.length) {
    const [i, j] = q.shift();
    if (i === t[0] && j === t[1]) break;
    for (const [a, b] of NB) {
      const n = [i + a, j + b],
        k = key(...n);
      if (!A.on(...n) || prev.has(k) || (avoid && avoid.has(k) && !(n[0] === t[0] && n[1] === t[1]))) continue;
      prev.set(k, [i, j]);
      q.push(n);
    }
  }
  if (!prev.has(key(...t))) return null;
  const out = [];
  let c = t;
  while (c) {
    out.unshift(c);
    c = prev.get(key(...c));
  }
  return out;
};
/** Straight line between two points (font units), densified for smoothing. */
const straight = ([ax, ay], [bx, by]) => {
  const n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) / RES));
  return Array.from({ length: n + 1 }, (_, k) => [
    Math.round(ax + ((bx - ax) * k) / n),
    Math.round(ay + ((by - ay) * k) / n),
  ]);
};

/**
 * Trace a stroke through waypoints. A waypoint [x, y] snaps to the skeleton and the
 * segment follows the skeleton; [x, y, 1] is "free": segments touching it are straight
 * lines (smoothed later) — for filled loops the skeleton cannot follow.
 */
const traceVia = (A, via) => {
  const pts = [];
  const used = new Set();
  const isFree = (w) => w.length > 2 && w[2];
  for (let k = 0; k < via.length - 1; k++) {
    const a = via[k],
      b = via[k + 1];
    let seg;
    if (isFree(a) || isFree(b)) {
      const pa = isFree(a) ? a.slice(0, 2) : A.toUnits(...snap(A, a).px);
      const pb = isFree(b) ? b.slice(0, 2) : A.toUnits(...snap(A, b).px);
      seg = straight(pa, pb);
    } else {
      const s = snap(A, a).px,
        t = snap(A, b).px;
      const px = bfs(A, s, t, used) ?? bfs(A, s, t, null);
      if (!px) throw new Error(`no skeleton path ${a} → ${b}`);
      px.slice(0, -1).forEach(([i, j]) => used.add(`${i},${j}`));
      seg = px.map(([i, j]) => A.toUnits(i, j));
    }
    pts.push(...(k ? seg.slice(1) : seg));
  }
  return pts;
};

/** Extend an open end along its tangent until it leaves the glyph (reaches the stroke tip). */
const extend = (polys, pts, atStart) => {
  const n = pts.length;
  if (n < 4) return pts;
  const [p, q] = atStart ? [pts[0], pts[Math.min(5, n - 1)]] : [pts[n - 1], pts[Math.max(n - 6, 0)]];
  const dx = p[0] - q[0],
    dy = p[1] - q[1],
    L = Math.hypot(dx, dy) || 1;
  let e = 0;
  while (e < 80 && isInside(polys, p[0] + (dx / L) * (e + 4), p[1] + (dy / L) * (e + 4))) e += 4;
  const tip = [Math.round(p[0] + (dx / L) * e * 0.85), Math.round(p[1] + (dy / L) * e * 0.85)];
  return atStart ? [tip, ...pts] : [...pts, tip];
};

/** Catmull-Rom through points → cubic Bézier path data. */
export const smoothPath = (pts) => {
  if (pts.length < 2) return "";
  const f = (v) => Math.round(v);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  if (pts.length === 2) return `${d}L${f(pts[1][0])} ${f(pts[1][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
};

export const rdp = (pts, eps) => {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  let idx = 0,
    max = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const d =
      Math.abs((b[1] - a[1]) * x - (b[0] - a[0]) * y + b[0] * a[1] - b[1] * a[0]) /
      (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
    if (d > max) {
      max = d;
      idx = i;
    }
  }
  if (max <= eps) return [a, b];
  return [...rdp(pts.slice(0, idx + 1), eps).slice(0, -1), ...rdp(pts.slice(idx), eps)];
};

/** Moving average that keeps both ends fixed. */
const movingAverage = (pts, w) =>
  pts.map((p, i) => {
    if (i === 0 || i === pts.length - 1) return p;
    const k = Math.min(w, i, pts.length - 1 - i);
    let x = 0,
      y = 0;
    for (let j = i - k; j <= i + k; j++) {
      x += pts[j][0];
      y += pts[j][1];
    }
    return [x / (2 * k + 1), y / (2 * k + 1)];
  });

export const analyseKey = (key) => {
  const gl = glyphFor(key);
  if (!gl) return null;
  const polys = flatten(gl.path);
  const r = rasterize(polys, gl.bbox);
  const raw = r.g.slice();
  thin(r);
  return { key, gl, polys, A: analyse(r, raw) };
};

/** Build strokes for a plan: { strokes: [{ kind, via?: [[x,y]..], comp?: n, isDelayed?, extend?: "both"|"start"|"end"|"none" }] } */
export const buildStrokes = (an, plan) =>
  plan.strokes.map((st) => {
    if (st.via) {
      let pts = traceVia(an.A, st.via);
      const ext = st.extend ?? "both";
      if (ext === "both" || ext === "start") pts = extend(an.polys, pts, true);
      if (ext === "both" || ext === "end") pts = extend(an.polys, pts, false);
      const passes = st.smooth ?? 3;
      for (let k = 0; k < passes; k++) pts = movingAverage(pts, 4);
      return { ...st, d: smoothPath(rdp(pts, st.kind === "body" ? 6 : 3)) };
    }
    if (st.dot) {
      // a pen dot: short stroke through the centroid, top-right → bottom-left
      const [cx, cy] = st.dot,
        r = st.r ?? 22;
      return { ...st, d: `M${cx + r} ${cy - r}L${cx - r} ${cy + r}` };
    }
    throw new Error("stroke needs via or dot");
  });

const COLORS = { body: "#d33", dot: "#16c", mark: "#c80" };

export const renderPlan = (an, strokes, gx, gy, CELL, { showSkeleton = true } = {}) => {
  const bb = an.gl.bbox,
    pad = 90;
  const x0 = bb.x1 - pad,
    y0 = Math.min(bb.y1, 700) - pad,
    x1 = bb.x2 + pad,
    y1 = Math.max(bb.y2, 1000) + pad;
  const s = Math.min((CELL - 30) / (x1 - x0), (CELL - 50) / (y1 - y0));
  let g = `<g transform="translate(${gx + 15},${gy + 40}) scale(${s}) translate(${-x0},${-y0})">`;
  for (let x = Math.ceil(x0 / 100) * 100; x <= x1; x += 100)
    g += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="#eee" stroke-width="${1 / s}"/><text x="${x + 2 / s}" y="${y0 + 12 / s}" font-size="${10 / s}" fill="#999">${x}</text>`;
  for (let y = Math.ceil(y0 / 100) * 100; y <= y1; y += 100)
    g += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${y === 1000 ? "#4a9" : "#eee"}" stroke-width="${(y === 1000 ? 2 : 1) / s}"/><text x="${x0 + 2 / s}" y="${y - 2 / s}" font-size="${10 / s}" fill="#999">${y}</text>`;
  g += `<path d="${an.gl.d}" fill="#c9d2e0"/>`;
  if (showSkeleton) {
    an.A.pixels.forEach(([i, j]) => {
      const [x, y] = an.A.toUnits(i, j);
      g += `<rect x="${x - 1.5}" y="${y - 1.5}" width="3" height="3" fill="#889"/>`;
    });
    an.A.endpoints.forEach(
      ([x, y]) =>
        (g += `<circle cx="${x}" cy="${y}" r="${4 / s}" fill="none" stroke="#090" stroke-width="${1.5 / s}"/><text x="${x + 6 / s}" y="${y + 4 / s}" font-size="${10 / s}" fill="#090">${x},${y}</text>`),
    );
    an.A.junctions.forEach(
      ([x, y]) =>
        (g += `<rect x="${x - 4 / s}" y="${y - 4 / s}" width="${8 / s}" height="${8 / s}" fill="none" stroke="#a0a" stroke-width="${1.5 / s}"/><text x="${x + 6 / s}" y="${y - 4 / s}" font-size="${10 / s}" fill="#a0a">${x},${y}</text>`),
    );
  }
  strokes.forEach((st, n) => {
    const c = COLORS[st.kind] ?? "#333";
    g += `<path d="${st.d}" fill="none" stroke="${c}" stroke-width="${(st.kind === "dot" ? 9 : 4) / s}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" marker-end="url(#arr)"/>`;
    const m = st.d.match(/M(-?\d+) (-?\d+)/);
    if (m)
      g += `<circle cx="${m[1]}" cy="${m[2]}" r="${10 / s}" fill="${c}"/><text x="${m[1]}" y="${+m[2] + 4 / s}" font-size="${12 / s}" fill="#fff" text-anchor="middle" font-family="Helvetica" font-weight="bold">${n + 1}</text>`;
  });
  g += `</g><text x="${gx + 15}" y="${gy + 26}" font-size="18" font-family="Helvetica">${an.key}</text>`;
  return g;
};

export const sheet = (cells) => {
  const CELL = 700,
    COLS = cells.length > 1 ? 2 : 1,
    rows = Math.ceil(cells.length / COLS);
  const body = cells.map((fn, i) => fn((i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL)).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * CELL}" height="${rows * CELL}"><defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#222"/></marker></defs><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`;
};

// CLI: node skel.mjs <name> key...   → skeleton sheet with endpoints/junctions + JSON summary
if (import.meta.url === `file://${process.argv[1]}`) {
  const [name, ...keys] = process.argv.slice(2);
  const dir = path.join(ROOT, ".strokes-out");
  fs.mkdirSync(dir, { recursive: true });
  const cells = keys.map((k) => {
    const an = analyseKey(k);
    console.log(
      JSON.stringify({
        key: k,
        endpoints: an.A.endpoints,
        junctions: an.A.junctions,
        comps: an.A.comps.map(({ id, area, centroid, radius }) => ({ id, area, centroid, radius })),
      }),
    );
    return (gx, gy, C) => renderPlan(an, [], gx, gy, C);
  });
  fs.writeFileSync(path.join(dir, `${name}.svg`), sheet(cells));
}
