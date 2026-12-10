// Renders check frames: node scripts/stills.mjs <outdir> [Story|StoryMobile] [frames...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const [outDir, id = "Story", ...fr] = process.argv.slice(2);
const frames = fr.length ? fr.map(Number) : [150, 330, 650, 950, 1300, 1500, 1680, 2010, 2220, 2500];
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id });
for (const frame of frames) {
  await renderStill({ serveUrl, composition, frame, output: path.join(outDir, `${id}-${frame}.jpg`), imageFormat: "jpeg", jpegQuality: 80, scale: 0.5 });
  console.log("frame", frame);
}
