/**
 * check-filenames.js — fail the build on asset filename problems that only show
 * up on Vercel's case-sensitive Linux filesystem.
 *
 * Usage:
 *   node scripts/check-filenames.js        (runs automatically as "prebuild")
 *
 * Checks:
 *   1. No file in public/ has an uppercase extension (.PNG, .JPG, ...).
 *   2. Every asset path referenced in src/ (e.g. "/images/x.png", or
 *      https://www.cleverclover.studio/images/x.png) matches a real file in
 *      public/ exactly, including case.
 *
 * When git is available, "real file" means tracked by git (git ls-files), so an
 * asset that exists locally but was never committed is caught before it ships.
 * Without git (e.g. inside Vercel's build), it compares against an exact,
 * case-sensitive directory listing instead.
 */

const ASSET_EXT = "png|jpe?g|webp|gif|svg|ico|avif|mp3|mp4|m4a|wav|webm|pdf";
const SOURCE_EXT = /\.(tsx?|jsx?|mdx?|css)$/;

async function main() {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { execSync } = await import("node:child_process");

  const root = path.resolve(__dirname, "..");
  const publicDir = path.join(root, "public");
  const errors = [];

  // ── Set of real public files, as paths relative to public/ ("images/x.png")
  const onDisk = [];
  const walk = (dir, rel) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) walk(path.join(dir, e.name), r);
      else onDisk.push(r);
    }
  };
  walk(publicDir, "");

  let files;
  let source;
  try {
    const out = execSync("git ls-files -z public", { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    files = out.split("\0").filter(Boolean).map((f) => f.slice("public/".length));
    source = "git ls-files";
  } catch {
    files = onDisk;
    source = "filesystem";
  }
  const fileSet = new Set(files);
  const lowerMap = new Map(files.map((f) => [f.toLowerCase(), f]));
  const topLevel = new Set(files.map((f) => f.split("/")[0]));

  // ── 1. Uppercase extensions in public/ (tracked or not)
  for (const f of new Set([...files, ...onDisk])) {
    const ext = path.extname(f);
    if (ext && ext !== ext.toLowerCase()) {
      errors.push(`public/${f}: uppercase extension "${ext}" — rename to "${ext.toLowerCase()}"`);
    }
  }

  // ── 2. Asset references in src/
  const sourceFiles = [];
  const walkSrc = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walkSrc(p);
      else if (SOURCE_EXT.test(e.name)) sourceFiles.push(p);
    }
  };
  walkSrc(path.join(root, "src"));

  // strict: "/x.png" right after a quote/paren, or on our own domain
  const strict = new RegExp(
    `(?:["'\`(]|cleverclover\\.studio)(/[\\w\\-./]+\\.(?:${ASSET_EXT}))(?![\\w.])`,
    "gi"
  );
  // template: `${BASE}/x.png` — checked only when the first segment is a public/ entry,
  // so external URLs like `.../vi/${id}/maxresdefault.jpg` are skipped
  const template = new RegExp(`\\}(/[\\w\\-./]+\\.(?:${ASSET_EXT}))(?![\\w.])`, "gi");

  let checked = 0;
  for (const file of sourceFiles) {
    const text = fs.readFileSync(file, "utf8");
    const rel = path.relative(root, file).split(path.sep).join("/");
    const refs = new Set();
    for (const m of text.matchAll(strict)) refs.add(m[1]);
    for (const m of text.matchAll(template)) {
      if (topLevel.has(m[1].slice(1).split("/")[0])) refs.add(m[1]);
    }
    for (const ref of refs) {
      checked++;
      const target = ref.slice(1);
      if (fileSet.has(target)) continue;
      const near = lowerMap.get(target.toLowerCase());
      errors.push(
        near
          ? `${rel}: "${ref}" — case mismatch, the file is "/${near}"`
          : `${rel}: "${ref}" — no such file in public/ (per ${source})`
      );
    }
  }

  if (errors.length) {
    console.error(`\n✖ check-filenames: ${errors.length} problem(s)\n`);
    for (const e of errors) console.error("  " + e);
    console.error("");
    process.exit(1);
  }
  console.log(`✓ check-filenames: ${files.length} public files, ${checked} asset references OK (${source})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
