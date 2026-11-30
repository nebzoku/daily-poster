// Short looping previews of moving posters, for the archive grid: three seconds, no sound,
// small enough to play straight away. Made once per video (needs ffmpeg).
// Every snippet is a full cycle, so it repeats with no jump (Ben, 30 Nov 2026: they looked jumpy when they restarted):
//   - a poster that loops ("loops": n, the number of times its loop repeats in the file; motion.py writes 3): the
//     snippet is exactly one loop, cut by frame count from the start;
//   - a film that doesn't loop (Ben's own): "previewAt" (seconds, default 40% in) and "previewLength" (default 3) pick a
//     plain stretch; it jump-cuts back to the start (Ben: no fade on those).
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const SITE = new URL("../site/", import.meta.url).pathname, FILE = join(SITE, "data", "showcase.json");
const showcase = JSON.parse(await readFile(FILE, "utf8"));
const todo = showcase.filter((x) => x.video && !(x.preview && existsSync(join(SITE, x.preview))));
const redo = process.argv.includes("--redo");   // remake existing previews (after changing previewAt/previewLength)
if (process.argv.includes("--check")) { console.log(todo.length); process.exit(0); }
let changed = false;
for (const x of showcase) {
  if (!x.video) continue;
  const out = x.video.replace(/\.[a-z0-9]+$/i, "-preview.mp4");
  if (!redo && x.preview === out && existsSync(join(SITE, out))) continue;
  const src = join(SITE, x.video);
  if (!existsSync(src)) { console.warn(`${x.video} is missing; skipping.`); continue; }
  const dur = +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).toString().trim() || 6;
  const enc = ["-an", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(SITE, out)];
  if (x.loops) {   // one whole loop, frame-exact
    const n = +execFileSync("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", src]).toString().trim();
    const per = Math.floor(n / x.loops);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-vf", `select=lt(n\\,${per}),setpts=N/FRAME_RATE/TB,scale=720:-2:flags=lanczos`, ...enc]);
    console.log(`Preview for ${x.title}: ${out} (one loop, ${per} frames)`);
  } else {         // a film that doesn't loop: a plain stretch of it, which simply jump-cuts back to its start (Ben, 30 Nov)
    const len = x.previewLength ?? 3, at = Math.max(0, Math.min(x.previewAt ?? dur * 0.4, dur - len));
    execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(at), "-t", String(len), "-i", src, "-vf", "scale=720:-2:flags=lanczos", ...enc]);
    console.log(`Preview for ${x.title}: ${out} (from ${at.toFixed(1)}s, ${len}s)`);
  }
  x.preview = out; changed = true;
}
if (changed) await writeFile(FILE, JSON.stringify(showcase, null, 2) + "\n");
else console.log("No new previews.");
