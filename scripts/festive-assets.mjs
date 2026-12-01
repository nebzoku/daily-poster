// A Christmas asset library for the Twelve Posters of Christmas (Ben, 1 Dec 2026), sourced ahead of time so it can be
// curated before 25 December: public-domain Christmas prints, cards, wrapping papers and patterns from the Met and the
// Art Institute of Chicago (CC0), and photos of fairy lights and festive textures from Unsplash (Unsplash License).
// Saved to experiments/claude-posters/festive/{museum,lights,textures}/ with credits in festive/assets.json.
// The 3D baubles and decorations are rendered by the "Festive assets" workflow with scripts/objects.mjs.
//   node scripts/festive-assets.mjs          (needs UNSPLASH_ACCESS_KEY for the photos; the museums need no key)
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { unsplash, artic, met } from "./lib/images.mjs";

const OUT = new URL("../experiments/claude-posters/festive/", import.meta.url).pathname;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = { "user-agent": "daily-poster (github.com/nebzoku/daily-poster)" };

const SETS = {
  museum: {
    queries: ["christmas card", "christmas", "holly", "mistletoe", "wrapping paper", "christmas tree", "santa claus",
      "wreath", "snowflake", "christmas ornament", "yule", "gingerbread", "fir branch", "winter pattern", "poinsettia",
      // Ben, 1 Dec: more cards, and cooler ones: Wiener Werkstatte postcards, Japanese New Year prints, winter woodblocks
      "Prang Christmas card", "New Year card", "Wiener Werkstatte postcard", "Christmas postcard", "surimono New Year",
      "snow woodblock print", "winter landscape print", "chromolithograph christmas", "trade card christmas", "greeting card"],
    per: 5, max: 60, sources: [met, artic],
  },
  // Ben, 1 Dec: Victorian wrapping papers and decorated papers, for patterns
  papers: {
    queries: ["decorated paper", "paste paper", "block printed paper", "wallpaper sample", "brocade paper", "end paper",
      "Victorian wallpaper", "wrapping paper pattern", "printed paper pattern", "textile pattern holly"],
    per: 4, max: 30, sources: [met, artic],
  },
  lights: {
    queries: ["fairy lights bokeh", "string lights dark", "christmas lights close up", "fairy lights night", "christmas tree lights bokeh", "fairy lights jar"],
    per: 4, max: 18, sources: [unsplash],
  },
  textures: {
    queries: ["wrapping paper texture", "tinsel close up", "pine needles close up", "glitter texture", "frost window", "red ribbon"],
    per: 2, max: 12, sources: [unsplash],
  },
};

const index = existsSync(join(OUT, "assets.json")) ? JSON.parse(await readFile(join(OUT, "assets.json"), "utf8")) : {};
for (const [set, { queries, per, max, sources }] of Object.entries(SETS)) {
  const dir = join(OUT, set); await mkdir(dir, { recursive: true });
  // never fetch again what's here or what was dropped when curating (index.dropped), and never reuse a file name
  const have = (index[set] ||= []), seen = new Set([...have.map((x) => x.id), ...(index.dropped || [])]);
  let next = 1; const free = () => { while (existsSync(join(dir, `${set}-${String(next).padStart(2, "0")}.jpg`))) next++; return `${set}-${String(next).padStart(2, "0")}.jpg`; };
  for (const q of queries) {
    for (const src of sources) {
      if (have.length >= max) break;
      let found = [];
      // the Met refuses (403) when asked too fast: pause between searches, and wait and try again once if refused
      for (let tries = 0; tries < 3; tries++) {
        try { found = await src(q, per); break; }
        catch (e) { console.warn(`${set} "${q}" (${src.name}): ${e.message}`); if (!/403|429/.test(e.message)) break; await sleep(45000 * (tries + 1)); }
      }
      if (src === met) await sleep(6000);
      for (const c of found) {
        if (have.length >= max || seen.has(c.id) || !c.src) continue;
        seen.add(c.id);
        const file = free();
        try {
          const res = await fetch(c.src, { headers: UA, signal: AbortSignal.timeout(30000) });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          await sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 2160, height: 2160, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(dir, file));
          const { thumb, query, block, polyId, ...meta } = c;
          have.push({ ...meta, query: q, file: `${set}/${file}` });
          console.log(`${set}/${file}: ${c.title} (${c.source})`);
        } catch (e) { console.warn(`couldn't save ${c.id}: ${e.message}`); }
      }
    }
  }
}
await writeFile(join(OUT, "assets.json"), JSON.stringify(index, null, 1) + "\n");
console.log(Object.entries(index).map(([k, v]) => `${k}: ${v.length}`).join(", "));
