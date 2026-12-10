// Narration with Kokoro, an open-source voice model that runs locally (no account, no upload).
//   node scripts/narrate.mjs [voice]      default bm_lewis
// Writes public/vo/<scene>.wav and src/narration.json (each scene's length is stretched to fit its line).
import { KokoroTTS } from "kokoro-js";
import { mkdirSync, writeFileSync } from "node:fs";

export const LINES = {
  open: "Most problems hide in plain sight. Some people walk right past them.",
  name: "Robert Onuma doesn't. He fixes what others miss.",
  foundations: "First, he learned the machine. Then, he learned the money. A first in Computer Science, and two master's degrees in London.",
  captify: "At Captify, every sales deck took a full day to build. Nobody asked him to fix it. He did anyway. Now it takes minutes.",
  foresight: "At Foresight, twenty thousand pounds a month was leaking to an outside vendor. He spotted it, and built the pipeline that replaced it.",
  checkout: "At Checkout dot com, he was hired as an analyst, and trusted with the product. His work reached all the way to the C suite. And his tooling helped the team take off-track deliverables from four, to zero.",
  ai: "A I builds fast. Robert makes sure it builds the right thing.",
  quote: "Checkout dot com's Head of Strategy and Operations put it simply. A very strong member of our team.",
  end: "Product. Delivery. Engineering. Robert Onuma. Available from January, twenty twenty-seven.",
};
// Base scene lengths (frames at 30 fps), as designed for the visuals.
const BASE = { open: 180, name: 210, foundations: 300, captify: 330, foresight: 330, checkout: 420, ai: 270, quote: 240, end: 240 };
const LEAD = 18, TAIL = 24; // narration starts 0.6 s into a scene and leaves 0.8 s of air after it

const voice = process.argv[2] || "bm_lewis";
const DEEPEN = Number(process.argv[3] || 0.94); // play back slower: lower, slower, more gravitas
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
mkdirSync(new URL("../public/vo/", import.meta.url), { recursive: true });

function wav(samples, sr) {
  const b = Buffer.alloc(44 + samples.length * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + samples.length * 2, 4); b.write("WAVE", 8); b.write("fmt ", 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(samples.length * 2, 40);
  let peak = 0; for (const s of samples) peak = Math.max(peak, Math.abs(s));
  const g = 0.89 / (peak || 1);
  samples.forEach((s, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s * g)) * 32767), 44 + i * 2));
  return b;
}
// Resample to play slower: pitch and formants drop together, like a bigger voice.
function deepen(a, r) {
  const out = new Float32Array(Math.floor(a.length / r));
  for (let i = 0; i < out.length; i++) { const x = i * r, j = Math.floor(x), t = x - j; out[i] = (a[j] ?? 0) * (1 - t) + (a[j + 1] ?? 0) * t; }
  return out;
}
// Trim leading/trailing silence
function trim(a) {
  let s = 0, e = a.length - 1;
  while (s < e && Math.abs(a[s]) < 0.01) s++;
  while (e > s && Math.abs(a[e]) < 0.01) e--;
  return a.slice(Math.max(0, s - 600), Math.min(a.length, e + 2400));
}

const scenes = [];
for (const [id, text] of Object.entries(LINES)) {
  const audio = await tts.generate(text, { voice, speed: 0.92 });
  const a = deepen(trim(audio.audio), DEEPEN);
  writeFileSync(new URL(`../public/vo/${id}.wav`, import.meta.url), wav(a, audio.sampling_rate));
  const frames = Math.ceil((a.length / audio.sampling_rate) * 30);
  const dur = Math.max(BASE[id], LEAD + frames + TAIL);
  scenes.push({ id, dur, voStart: LEAD, voFrames: frames });
  console.log(id.padEnd(12), (frames / 30).toFixed(1) + "s speech,", "scene", (dur / 30).toFixed(1) + "s");
}
writeFileSync(new URL("../src/narration.json", import.meta.url), JSON.stringify({ voice, deepen: DEEPEN, scenes }, null, 1));
// Captions for the site's <video> (narration text, timed to each line)
const ts = (f) => { const t = f / 30, m = Math.floor(t / 60), sec = (t % 60).toFixed(3).padStart(6, "0"); return `00:${String(m).padStart(2, "0")}:${sec}`; };
let t0 = 0, vtt = "WEBVTT\n\n";
for (const s of scenes) { vtt += `${ts(t0 + s.voStart)} --> ${ts(t0 + s.voStart + s.voFrames)}\n${LINES[s.id].replace("A I", "AI").replace(/Checkout dot com/g, "Checkout.com").replace("C suite", "C-suite")}\n\n`; t0 += s.dur; }
mkdirSync(new URL("../../public/video/", import.meta.url), { recursive: true });
writeFileSync(new URL("../../public/video/captions.vtt", import.meta.url), vtt);
console.log("total", (scenes.reduce((a, s) => a + s.dur, 0) / 30).toFixed(1) + "s");
