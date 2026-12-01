// Small copies of the archive's posters for the grid (Ben, 1 Dec 2026: the archive got slow loading every poster at
// full print size, about 2 MB each). site/showcase/<name>.jpg -> site/showcase/thumbs/<name>.jpg, 720 px wide (sharp on
// a 2x screen at the grid's tile size), about 100 KB. The lightbox still opens the full-size file.
// A thumb is remade when its poster changes: thumbs/index.json keeps a hash of each source.
//   node scripts/thumbs.mjs           make the missing or stale thumbs
//   node scripts/thumbs.mjs --check   print how many are missing or stale
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import sharp from "sharp";

const DIR = "site/showcase", OUT = join(DIR, "thumbs"), INDEX = join(OUT, "index.json");
const check = process.argv.includes("--check");
await mkdir(OUT, { recursive: true });
const index = existsSync(INDEX) ? JSON.parse(await readFile(INDEX, "utf8")) : {};
const todo = [];
for (const f of (await readdir(DIR)).filter((f) => f.endsWith(".jpg")).sort()) {
  const buf = await readFile(join(DIR, f)), hash = createHash("sha1").update(buf).digest("hex").slice(0, 16);
  if (index[f] !== hash || !existsSync(join(OUT, f))) todo.push([f, buf, hash]);
}
if (check) { console.log(todo.length); process.exit(0); }
for (const [f, buf, hash] of todo) {
  await sharp(buf).resize({ width: 720, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(join(OUT, f));
  index[f] = hash;
  console.log(`thumb: ${f}`);
}
await writeFile(INDEX, JSON.stringify(index, null, 1) + "\n");
console.log(`${todo.length} thumb(s) made`);
