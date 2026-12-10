// Scene timings in frames at 30 fps. Lengths come from the narration (scripts/narrate.mjs):
// each scene is at least as long as its designed length, and long enough for its line.
// The music (scripts/music.mjs) follows these too.
import narration from "./narration.json";

export const FPS = 30;
export type SceneId = "open" | "name" | "foundations" | "captify" | "foresight" | "checkout" | "ai" | "quote" | "end";
export const scenes = narration.scenes as { id: SceneId; dur: number; voStart: number; voFrames: number }[];
export const TOTAL = scenes.reduce((a, s) => a + s.dur, 0);
export const startOf = (id: SceneId) => {
  let t = 0;
  for (const s of scenes) { if (s.id === id) return t; t += s.dur; }
  return 0;
};
/** Frames where the narrator is speaking, for ducking the music. */
export const speech = (() => {
  let t = 0;
  return scenes.map((s) => { const a = t + s.voStart; t += s.dur; return [a, a + s.voFrames] as const; });
})();
