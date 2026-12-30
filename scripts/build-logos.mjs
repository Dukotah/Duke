// Makes every logo file from one set of letter shapes. Run: node scripts/build-logos.mjs
// The header and footer draw the same mark in src/components/LogoMark.tsx.
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";

const p = JSON.parse(readFileSync("scripts/logo-paths.json", "utf8"));
const COPPER = "#94501F";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;
const mark = (rx) => `<rect width="64" height="64" rx="${rx}" fill="${COPPER}"/><path fill="#fff" d="${p.cb}"/>`;

// Rounded for the web. Square edges for phones, which cut their own corners.
const rounded = svg(64, 64, mark(13));
const square = svg(64, 64, `<rect width="64" height="64" fill="${COPPER}"/><path fill="#fff" d="${p.cb}"/>`);

/** The mark and the name on one line, centered. */
const line = (w, h, size, name, tech, bg) => {
  const k = size / 100;
  const tile = size * 1.6;
  const gap = size * 0.42;
  const x = (w - tile - gap - p.nameWidth * k) / 2;
  const at = `translate(${x + tile + gap} ${h / 2 + size * 0.35}) scale(${k})`;
  return svg(w, h, `${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}<g transform="translate(${x} ${(h - tile) / 2}) scale(${tile / 64})">${mark(13)}</g><g transform="${at}"><path fill="${name}" d="${p.name}"/><path fill="${tech}" d="${p.tech}"/></g>`);
};

const png = (s, w) => sharp(Buffer.from(s), { density: 600 }).resize(w).png().toBuffer();
const files = {
  "logo-icon": [rounded, 250],
  "logo-square": [square, 512],
  "logo-horizontal": [line(1080, 360, 84, "#1A2326", "#834316", "#FFFFFF"), 1080],
  "logo-white": [line(500, 110, 42, "#FFFFFF", "#DDAA75", null), 1000],
};
for (const [name, [s, w]] of Object.entries(files)) {
  writeFileSync(`public/logos/${name}.svg`, s);
  writeFileSync(`public/logos/${name}.png`, await png(s, w));
}
writeFileSync("public/favicon.svg", rounded);
writeFileSync("src/app/icon.png", await png(rounded, 512));
writeFileSync("src/app/apple-icon.png", await png(square, 180));

// favicon.ico: three PNGs behind a small header.
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((n) => png(rounded, n)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
imgs.forEach((img, i) => {
  const at = 6 + 16 * i;
  head[at] = head[at + 1] = sizes[i];
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(img.length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += img.length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...imgs]));

// Share images: the mark sits in a 64px space at 80,84 on a white card.
const tile = await png(rounded, 64);
const blank = await sharp({ create: { width: 68, height: 68, channels: 3, background: "#fff" } }).png().toBuffer();
for (const f of ["og-image", "og/general", "og/tax", "og/tax-health", "og/tax-mortgage"]) {
  const path = `public/${f}.png`;
  const out = await sharp(path).composite([{ input: blank, left: 78, top: 82 }, { input: tile, left: 80, top: 84 }]).removeAlpha().png().toBuffer();
  writeFileSync(path, out);
}
console.log("Logo files made.");
