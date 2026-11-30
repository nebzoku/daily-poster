// Short looping previews of moving posters, for the archive grid: three seconds, no sound,
// small enough to play straight away. Made once per video (needs ffmpeg).
// Every snippet is a full cycle, so it repeats with no jump (Ben, 30 Nov 2026: they looked jumpy when they restarted):
//   - a poster that loops ("loops": n, the number of times its loop repeats in the file; motion.py writes 3): the
//     snippet is exactly one loop, cut by frame count from the start;
//   - a film that doesn't loop (Ben's own): "previewAt" (seconds, default 40% in) and "previewLength" (default 3) pick a
//     stretch, and its last half second is crossfaded into its first, so the end flows back into the start.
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
  } else {         // a stretch of the film, its end crossfaded back into its start
    const len = x.previewLength ?? 3, F = Math.min(0.5, len / 4), at = Math.max(0, Math.min(x.previewAt ?? dur * 0.4, dur - len - F));
    const fc = `[0:v]scale=720:-2:flags=lanczos,split=3[s1][s2][s3];[s1]trim=0:${F},setpts=PTS-STARTPTS[a];[s2]trim=${F}:${len},setpts=PTS-STARTPTS[b];` +
      `[s3]trim=${len}:${len + F},setpts=PTS-STARTPTS[c];[c][a]xfade=transition=fade:duration=${F}:offset=0[d];[b][d]concat=n=2:v=1:a=0[v]`;
    execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(at), "-t", String(len + F), "-i", src, "-filter_complex", fc, "-map", "[v]", ...enc]);
    console.log(`Preview for ${x.title}: ${out} (from ${at.toFixed(1)}s, ${len}s, end crossfaded into the start)`);
  }
  x.preview = out; changed = true;
}
if (changed) await writeFile(FILE, JSON.stringify(showcase, null, 2) + "\n");
else console.log("No new previews.");
