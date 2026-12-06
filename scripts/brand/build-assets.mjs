/**
 * Builds every static brand asset from the geometry in
 * src/components/brand and src/components/illustrations:
 *
 *   public/assets/images/logo/huurbaken-logo.svg        logo for light backgrounds
 *   public/assets/images/logo/huurbaken-logo-light.svg  logo for dark backgrounds
 *   public/assets/images/logo/huurbaken-mark.svg        mark only
 *   public/assets/images/icons/icon-192.png, icon-512.png, icon-maskable-512.png
 *   public/assets/images/og-image.png                   social preview (1200 × 630)
 *   src/app/icon.svg                                    favicon (modern browsers)
 *   src/app/favicon.ico                                 favicon (16, 32, 48 px)
 *   src/app/apple-icon.png                              iOS home screen (180 px)
 *
 * The favicon files stay in src/app: Next.js only adds the <link> tags
 * for them automatically from there.
 *
 * Usage: npm run brand   (requires Node 22.18+ for TypeScript imports)
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { brandColors, lockup, mark } from "../../src/components/brand/geometry.ts";
import { wordmark } from "../../src/components/brand/wordmark.ts";
import { FACADE_HEIGHT, FACADE_WIDTH, buildFacade } from "../../src/components/illustrations/facade.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const out = (...p) => path.join(root, ...p);

const { dusk, beacon, plaster } = brandColors;
const svg = (viewBox, body, attrs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${attrs}>${body}</svg>\n`;

const windowRect = ({ x, y, width, height }) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${beacon}"/>`;

const markBody = (fill) => `<path d="${mark.gable}" fill="${fill}"/>${windowRect(mark.window)}`;

const lockupBody = (fill) =>
  `${markBody(fill)}<path d="${wordmark.path}" transform="${lockup.wordmarkTransform}" fill="${fill}"/>`;

const logoSvg = (fill) =>
  svg(
    `0 0 ${lockup.width} ${lockup.height}`,
    `<title>Huurbaken</title>${lockupBody(fill)}`,
    ` width="${lockup.width * 2}" height="${lockup.height * 2}"`,
  );

/** App icon: plaster mark on a dusk tile. `inset` is the padding ratio. */
function appIconSvg({ size = 64, radius = 14, inset = 0.19 } = {}) {
  const h = size * (1 - inset * 2);
  const s = h / mark.height;
  const w = mark.width * s;
  const tx = (size - w) / 2;
  const ty = (size - h) / 2;
  return svg(
    `0 0 ${size} ${size}`,
    `<rect width="${size}" height="${size}" rx="${radius}" fill="${dusk}"/>` +
      `<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})">${markBody(plaster)}</g>`,
  );
}

function ogImageSvg() {
  const width = 1200;
  const height = 630;
  const facade = buildFacade();
  const fy = height - FACADE_HEIGHT;
  const tones = { a: "#2A4C61", b: "#2F5469" };

  const street =
    facade.buildings.map((b) => `<path d="${b.d}" fill="${tones[b.tone]}"/>`).join("") +
    facade.cornices
      .map((c) => `<rect x="${c.x}" y="${c.y}" width="${c.width}" height="${c.height}" fill="#3A5D72"/>`)
      .join("") +
    facade.doors
      .map(
        (d) =>
          `<rect x="${d.x}" y="${d.y}" width="${d.width}" height="${d.height}" rx="1.5" fill="#152A37"/>`,
      )
      .join("") +
    facade.windows
      .map(
        (w) =>
          `<rect x="${w.x}" y="${w.y}" width="${w.width}" height="${w.height}" fill="${w.lit ? beacon : "#152A37"}"/>`,
      )
      .join("") +
    `<path d="${facade.mullions}" stroke="#2A4C61" stroke-width="1.6" fill="none"/>`;

  const logoWidth = 520;
  const s = logoWidth / lockup.width;
  const lx = (width - logoWidth) / 2;
  const ly = 120;

  return svg(
    `0 0 ${width} ${height}`,
    `<rect width="${width}" height="${height}" fill="${dusk}"/>` +
      `<g transform="translate(${lx} ${ly}) scale(${s.toFixed(4)})">${lockupBody(plaster)}</g>` +
      `<g transform="translate(0 ${fy}) scale(${(width / FACADE_WIDTH).toFixed(4)})">${street}</g>`,
  );
}

/** Minimal ICO writer: one PNG-compressed image per size (supported since Windows Vista). */
async function buildIco(sizes) {
  const images = await Promise.all(
    sizes.map((size) =>
      sharp(
        Buffer.from(appIconSvg({ size: 64, radius: size <= 16 ? 10 : 14, inset: size <= 16 ? 0.14 : 0.19 })),
      )
        .resize(size, size)
        .png()
        .toBuffer(),
    ),
  );
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);

  let offset = 6 + 16 * sizes.length;
  const entries = sizes.map((size, i) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(images[i].length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += images[i].length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images]);
}

const png = (svgString, size) =>
  sharp(Buffer.from(svgString), { density: 384 }).resize(size, size).png().toBuffer();

async function main() {
  const images = "public/assets/images";
  await mkdir(out(images, "logo"), { recursive: true });
  await mkdir(out(images, "icons"), { recursive: true });

  const files = {
    [`${images}/logo/huurbaken-logo.svg`]: logoSvg(dusk),
    [`${images}/logo/huurbaken-logo-light.svg`]: logoSvg(plaster),
    [`${images}/logo/huurbaken-mark.svg`]: svg(`0 0 ${mark.width} ${mark.height}`, markBody(dusk)),
    "src/app/icon.svg": appIconSvg(),
  };
  for (const [file, content] of Object.entries(files)) {
    await writeFile(out(file), content);
  }

  await writeFile(out("src/app/favicon.ico"), await buildIco([16, 32, 48]));
  // iOS applies its own corner mask, so the apple icon is a full-bleed square.
  await writeFile(out("src/app/apple-icon.png"), await png(appIconSvg({ radius: 0, inset: 0.2 }), 180));
  await writeFile(out(images, "icons/icon-192.png"), await png(appIconSvg(), 192));
  await writeFile(out(images, "icons/icon-512.png"), await png(appIconSvg(), 512));
  await writeFile(
    out(images, "icons/icon-maskable-512.png"),
    await png(appIconSvg({ radius: 0, inset: 0.27 }), 512),
  );
  await writeFile(
    out(images, "og-image.png"),
    await sharp(Buffer.from(ogImageSvg())).png({ compressionLevel: 9 }).toBuffer(),
  );

  console.log("Brand assets written.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
