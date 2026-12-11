#!/usr/bin/env node
// Generates the site icon set from the Amiri glyph of ح (Ḥā', the first letter of حرف "harf").
// Usage: node scripts/brand/icon.mjs            → writes public/icon.svg, PNGs and favicon.ico
//        node scripts/brand/icon.mjs --preview  → also writes .strokes-out/icon-preview.png
// Colours mirror the light-theme tokens in src/styles/globals.css (OKLCH → sRGB here,
// because static image files cannot read CSS variables).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const PUBLIC = path.join(ROOT, "public");
const ot = await import(path.join(ROOT, "node_modules/opentype.js/dist/opentype.mjs"));
const opentype = ot.default ?? ot;
// sharp ships with Next.js; resolve it from there instead of adding a dependency.
const sharp = createRequire(createRequire(import.meta.url).resolve("next/package.json"))("sharp");

// ── colour: OKLCH → hex ────────────────────────────────────────────────────
function oklch(l, c, hDeg) {
  const h = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
  const enc = (x) => {
    const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, v)) * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${lin.map(enc).join("")}`;
}

const COLOR = {
  tealLight: oklch(0.56, 0.1, 190), // --accent-teal family, lifted
  tealDeep: oklch(0.36, 0.075, 200), // below --primary for depth
  paper: oklch(0.985, 0.008, 85), // --background (desert paper)
  gold: oklch(0.78, 0.13, 80), // --gold (date-palm gold)
};

// ── glyph ──────────────────────────────────────────────────────────────────
const font = opentype.parse(fs.readFileSync(path.join(PUBLIC, "fonts/amiri-arabic-700.woff")).buffer);
const glyph = font.charToGlyph("ﺡ"); // ARABIC LETTER HAH ISOLATED FORM
const SIZE = 512;
const raw = glyph.getPath(0, 0, 1000);
const box = raw.getBoundingBox();
const rawD = raw.toPathData(2); // drawn once at 1000 px, then placed with an SVG transform

/** Places the letter so the glyph plus the writing line under it sit centred in the tile. */
function layout(glyphHeight, lineGap) {
  const scale = glyphHeight / (box.y2 - box.y1);
  const gw = (box.x2 - box.x1) * scale;
  const blockH = glyphHeight + lineGap;
  const top = (SIZE - blockH) / 2;
  const ox = (SIZE - gw) / 2 - box.x1 * scale;
  const oy = top - box.y1 * scale;
  const transform = `translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${scale.toFixed(5)})`;
  return { transform, lineY: top + glyphHeight + lineGap - 7 };
}

// ── tile ───────────────────────────────────────────────────────────────────
function svg({ rounded = true, pattern = true, small = false } = {}) {
  const r = rounded ? 116 : 0;
  // Favicon sizes: a bigger letter, no writing line, so it stays legible at 16 px.
  const { transform, lineY } = small ? layout(392, 0) : layout(312, 22);
  const dots = [];
  if (pattern) {
    // Mashrabiya dot lattice (docs/DESIGN.md §1), faint, fading toward the bottom.
    for (let y = 40; y < SIZE; y += 40)
      for (let x = (y / 40) % 2 ? 40 : 20; x < SIZE; x += 40)
        dots.push(`<circle cx="${x}" cy="${y}" r="3.2" opacity="${(0.13 * (1 - y / SIZE)).toFixed(3)}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${COLOR.tealLight}"/>
      <stop offset="1" stop-color="${COLOR.tealDeep}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.32" cy="0.22" r="0.75">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${COLOR.gold}" stop-opacity="0"/>
      <stop offset="0.18" stop-color="${COLOR.gold}"/>
      <stop offset="0.82" stop-color="${COLOR.gold}"/>
      <stop offset="1" stop-color="${COLOR.gold}" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#06282b" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect width="${SIZE}" height="${SIZE}" rx="${r}" fill="url(#bg)"/>
  <rect width="${SIZE}" height="${SIZE}" rx="${r}" fill="url(#glow)"/>
  <g fill="${COLOR.paper}">${dots.join("")}</g>
  ${small ? "" : `<rect x="70" y="${lineY.toFixed(1)}" width="${SIZE - 140}" height="14" rx="7" fill="url(#line)"/>`}
  <path d="${rawD}" transform="${transform}" fill="${COLOR.paper}" filter="url(#shadow)"/>
</svg>
`;
}

// Small sizes: no lattice, no shadow blur noise — just tile, line and letter.
function svgSmall() {
  return svg({ pattern: false, small: true }).replace(' filter="url(#shadow)"', "");
}

// ── outputs ────────────────────────────────────────────────────────────────
const png = (src, size) => sharp(Buffer.from(src)).resize(size, size).png().toBuffer();

/** PNG-in-ICO container (Vista+), one entry per size. */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const full = svg();
const small = svgSmall();
const square = svg({ rounded: false }); // iOS / Android apply their own mask

fs.writeFileSync(path.join(PUBLIC, "icon.svg"), full);
fs.writeFileSync(path.join(PUBLIC, "icon-192.png"), await png(square, 192));
fs.writeFileSync(path.join(PUBLIC, "icon-512.png"), await png(square, 512));
fs.writeFileSync(path.join(PUBLIC, "apple-touch-icon.png"), await png(square, 180));
const icoSizes = [16, 32, 48];
fs.writeFileSync(
  path.join(PUBLIC, "favicon.ico"),
  ico(await Promise.all(icoSizes.map(async (size) => ({ size, data: await png(small, size) })))),
);

// Web app manifest (install / home-screen icon). The brand name is a proper noun, not UI copy.
const manifest = {
  name: "Harf Harf",
  short_name: "Harf Harf",
  start_url: "/",
  display: "standalone",
  background_color: COLOR.paper,
  theme_color: COLOR.tealDeep,
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
  ],
};
fs.writeFileSync(path.join(PUBLIC, "site.webmanifest"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`theme colour ${COLOR.tealDeep}`);

if (process.argv.includes("--preview")) {
  const out = path.join(ROOT, ".strokes-out");
  fs.mkdirSync(out, { recursive: true });
  const tiles = await Promise.all(
    [
      [full, 512],
      [full, 128],
      [small, 64],
      [small, 32],
      [small, 16],
    ].map(async ([s, n]) => ({ n, data: await png(s, n) })),
  );
  let x = 24;
  const composite = tiles.map(({ n, data }) => {
    const c = { input: data, left: x, top: 24 + (512 - n) };
    x += n + 32;
    return c;
  });
  await sharp({ create: { width: x, height: 560, channels: 4, background: "#f3efe6" } })
    .composite(composite)
    .png()
    .toFile(path.join(out, "icon-preview.png"));
  console.log(`preview → ${path.join(out, "icon-preview.png")}`);
}
console.log("wrote public/icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png, favicon.ico, site.webmanifest");
