// Stroke authoring (dev tool, not shipped).
// node scripts/strokes/plan.mjs <family> [key...]
//   reads scripts/strokes/plans/<family>.json, writes src/content/strokes/<family>.json
//   and a check sheet .strokes-out/plan-<family>.svg (render: qlmanage -t -s 1400 -o .strokes-out <svg>)
// Plan per form "letterId:position": { strokes: [{ kind: "body"|"mark", via: [[x,y],...], isDelayed?, extend?, smooth? }],
//   like?: "siblingKey" (reuse a sibling's plan), dots?: "none", notDots?: [componentId], source?: "general-rule"|"mastering-arabic-script"|"authored" }
// Waypoints are font units (y down, baseline y=1000), snapped to the glyph skeleton; dots are added automatically.
import fs from "node:fs";
import path from "node:path";
import { analyseKey, buildStrokes, renderPlan, sheet } from "./skel.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const here = path.dirname(new URL(import.meta.url).pathname);
const DOT_AREA = 9600; // font units² of one Amiri dot
const DOT_MAX_AREA = DOT_AREA * 3.6; // larger components are not dots (merged 2–3 dot clusters are)

/** Split a merged dot cluster into k dots (k-means on its pixels, farthest-point init). */
const splitDots = (comp) => {
  const k = Math.max(1, Math.round(comp.area / DOT_AREA));
  if (k === 1) return [comp.centroid];
  const pts = comp.cells;
  const centres = [pts[0]];
  while (centres.length < k) {
    let best = pts[0],
      bd = -1;
    for (const p of pts) {
      const d = Math.min(...centres.map((c) => Math.hypot(p[0] - c[0], p[1] - c[1])));
      if (d > bd) {
        bd = d;
        best = p;
      }
    }
    centres.push(best);
  }
  for (let it = 0; it < 20; it++) {
    const sums = centres.map(() => [0, 0, 0]);
    for (const p of pts) {
      let j = 0,
        bd = Infinity;
      centres.forEach((c, i) => {
        const d = Math.hypot(p[0] - c[0], p[1] - c[1]);
        if (d < bd) {
          bd = d;
          j = i;
        }
      });
      sums[j][0] += p[0];
      sums[j][1] += p[1];
      sums[j][2]++;
    }
    sums.forEach((s, i) => {
      if (s[2]) centres[i] = [Math.round(s[0] / s[2]), Math.round(s[1] / s[2])];
    });
  }
  return centres;
};
const [family, ...only] = process.argv.slice(2);
const plans = JSON.parse(fs.readFileSync(path.join(here, "plans", `${family}.json`), "utf8"));
const out = {};
const cells = [];
for (const [key, raw] of Object.entries(plans)) {
  if (key.startsWith("_") || (only.length && !only.includes(key))) continue;
  // { "like": "otherKey" } reuses a sibling's plan (same body, different dots).
  const plan = raw.like ? { ...plans[raw.like], ...raw, like: undefined } : raw;
  const an = analyseKey(key);
  if (!an) {
    console.error("no form", key);
    continue;
  }
  const strokes = [...plan.strokes];
  if (plan.dots !== "none") {
    const main = an.A.comps.reduce((a, b) => (b.area > a.area ? b : a));
    const r = Math.round(Math.sqrt(DOT_AREA / Math.PI) * 0.45);
    const dots = an.A.comps
      .filter((c) => c !== main && c.area < DOT_MAX_AREA && !(plan.notDots ?? []).includes(c.id))
      .flatMap(splitDots)
      // right to left; for dots stacked at the same x, top first
      .sort((a, b) => (Math.abs(a[0] - b[0]) > 20 ? b[0] - a[0] : a[1] - b[1]));
    dots.forEach((c) => strokes.push({ kind: "dot", dot: c, r }));
  }
  let built;
  try {
    built = buildStrokes(an, { strokes });
  } catch (e) {
    console.error(key, e.message);
    continue;
  }
  out[key] = {
    reviewStatus: "unreviewed",
    source: plan.source ?? "general-rule",
    strokes: built.map(({ kind, d, isDelayed }) => ({ kind, d, ...(isDelayed ? { isDelayed: true } : {}) })),
  };
  cells.push((gx, gy, C) => renderPlan(an, built, gx, gy, C, { showSkeleton: plan.showSkeleton ?? false }));
}
const target = path.join(ROOT, "src/content/strokes", `${family}.json`);
fs.mkdirSync(path.dirname(target), { recursive: true });
const prev = !only.length || !fs.existsSync(target) ? {} : JSON.parse(fs.readFileSync(target, "utf8"));
fs.writeFileSync(target, JSON.stringify({ ...prev, ...out }, null, 2) + "\n");
const outDir = path.join(ROOT, ".strokes-out");
fs.mkdirSync(outDir, { recursive: true });
const svg = path.join(outDir, `plan-${family}.svg`);
fs.writeFileSync(svg, sheet(cells));
console.log(`wrote ${Object.keys(out).length} forms → ${target}\n${svg}.png`);
