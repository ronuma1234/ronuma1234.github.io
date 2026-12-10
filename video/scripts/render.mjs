// Renders every file the site and LinkedIn need into ../public/video and ./out.
//   node scripts/render.mjs
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";

const site = path.resolve("../public/video");
const out = path.resolve("out");
mkdirSync(site, { recursive: true }); mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const log = (name) => ({ onProgress: ({ progress }) => { if (Math.round(progress * 100) % 10 === 0) process.stdout.write(`\r${name} ${Math.round(progress * 100)}%   `); } });

const jobs = [
  // Site hero, desktop: 1280x720 keeps it light; flat graphics compress well.
  { id: "Story", file: path.join(site, "story-1280.mp4"), scale: 2 / 3, crf: 27 },
  // Site hero, phones: 4:5 at 720x900.
  { id: "StoryMobile", file: path.join(site, "story-720x900.mp4"), scale: 2 / 3, crf: 28 },
  // Full quality for LinkedIn and sharing.
  { id: "Story", file: path.join(out, "robert-onuma-story-1080p.mp4"), scale: 1, crf: 18 },
  { id: "StoryMobile", file: path.join(out, "robert-onuma-story-4x5.mp4"), scale: 1, crf: 18 },
];
const only = process.argv[2];
for (const j of jobs) {
  if (only && !j.file.includes(only)) continue;
  const composition = await selectComposition({ serveUrl, id: j.id });
  await renderMedia({
    serveUrl, composition, codec: "h264", outputLocation: j.file, scale: j.scale, crf: j.crf,
    audioCodec: "aac", audioBitrate: "128k", pixelFormat: "yuv420p", x264Preset: "slow", concurrency: 6, ...log(path.basename(j.file)),
  });
  console.log("\nwrote", j.file);
}
// Posters: the name scene, used before the video plays and for reduced motion.
if (!only || only === "poster") {
  for (const [id, name, scale] of [["Story", "poster-1280.jpg", 2 / 3], ["StoryMobile", "poster-720x900.jpg", 2 / 3]]) {
    const composition = await selectComposition({ serveUrl, id });
    await renderStill({ serveUrl, composition, frame: 330, output: path.join(site, name), imageFormat: "jpeg", jpegQuality: 82, scale });
    console.log("wrote", name);
  }
}
