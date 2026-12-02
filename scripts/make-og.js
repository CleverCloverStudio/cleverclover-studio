/**
 * make-og.js — build a 1200×630 Open Graph image from a single picture.
 *
 * Usage:
 *   node scripts/make-og.js <input> <output> [background]
 *
 *   input       source image (png/jpg/webp), any size or aspect ratio
 *   output      where to write the result; .jpg/.jpeg → JPEG, .png → PNG
 *   background  canvas colour as hex, default #0A0A0A (brand near-black)
 *
 * Example:
 *   node scripts/make-og.js public/images/work/tetherking/king-2.png \
 *     public/images/work/tetherking/og-tetherking.jpg "#0A0A0A"
 *
 * The image is scaled to fit inside 1200×630 and centred. Its blacks are lifted
 * to the background colour and its left/right edges are faded out, so a photo
 * on a dark backdrop blends into the canvas with no visible seam. The fade is
 * narrow near the top (protects details like a crown) and widens toward the
 * bottom (hides floors/ground). Works best on subjects shot against a dark
 * background. Uses sharp, which ships with Next.js — no extra dependency.
 */

const W = 1200;
const H = 630;

function parseHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) throw new Error(`Invalid background colour "${hex}" — use hex like #0A0A0A`);
  let h = m[1];
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

const smoothstep = (t) => t * t * (3 - 2 * t);
const clamp01 = (v) => Math.max(0, Math.min(1, v));

async function main() {
  const [input, output, background = "#0A0A0A"] = process.argv.slice(2);
  if (!input || !output) {
    console.error("Usage: node scripts/make-og.js <input> <output> [background]");
    process.exit(1);
  }

  const path = await import("node:path");
  const { default: sharp } = await import("sharp");

  if (path.resolve(input) === path.resolve(output)) {
    throw new Error("Output path must differ from input path");
  }

  const bg = parseHex(background);
  const bgHex = "#" + bg.map((c) => c.toString(16).padStart(2, "0")).join("");

  // Fit inside the canvas, preserving aspect ratio
  const meta = await sharp(input).metadata();
  const scale = Math.min(W / meta.width, H / meta.height);
  const iw = Math.round(meta.width * scale);
  const ih = Math.round(meta.height * scale);

  // Map 0 → background colour and 255 → 255 on each channel, so the photo's
  // blacks match the canvas exactly. Transparency is flattened to black first,
  // so it lands on the background colour after the lift (not lifted twice).
  const subject = await sharp(input)
    .flatten({ background: "#000000" })
    .resize(iw, ih)
    .linear(
      bg.map((c) => (255 - c) / 255),
      bg
    )
    .raw()
    .toBuffer();

  // Side fade: 36px wide over the top 55%, widening to 170px by 80% height
  const mask = Buffer.alloc(iw * ih);
  for (let y = 0; y < ih; y++) {
    const v = clamp01((y / ih - 0.55) / 0.25);
    const feather = 36 + (170 - 36) * v;
    for (let x = 0; x < iw; x++) {
      const t = clamp01(Math.min(x, iw - 1 - x) / feather);
      mask[y * iw + x] = Math.round(255 * smoothstep(t));
    }
  }

  const faded = await sharp(subject, { raw: { width: iw, height: ih, channels: 3 } })
    .joinChannel(mask, { raw: { width: iw, height: ih, channels: 1 } })
    .png()
    .toBuffer();

  const canvas = sharp({
    create: { width: W, height: H, channels: 3, background: bgHex },
  }).composite([
    { input: faded, left: Math.round((W - iw) / 2), top: Math.round((H - ih) / 2) },
  ]);

  const ext = path.extname(output).toLowerCase();
  if (ext === ".png") {
    await canvas.png({ compressionLevel: 9 }).toFile(output);
  } else if (ext === ".jpg" || ext === ".jpeg") {
    await canvas.jpeg({ quality: 88, mozjpeg: true }).toFile(output);
  } else {
    throw new Error(`Unsupported output extension "${ext}" — use .jpg or .png`);
  }

  const out = await sharp(output).metadata();
  console.log(`${output} — ${out.width}×${out.height} ${out.format}, background ${bgHex}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
