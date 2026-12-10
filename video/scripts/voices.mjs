// Try Kokoro's male voices on one line and measure how deep each one is.
import { KokoroTTS } from "kokoro-js";
const out = process.argv[2];
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
const line = "Most problems hide in plain sight. Some people walk right past them. Robert Onuma doesn't.";
const voices = ["am_michael", "am_fenrir", "am_onyx", "am_adam", "am_eric", "am_liam", "am_echo", "am_puck", "bm_george", "bm_fable", "bm_lewis", "bm_daniel"];
function f0(a, sr) {
  const vals = [];
  const W = 2048;
  for (let s = 0; s + W < a.length; s += 1024) {
    let e = 0; for (let i = 0; i < W; i++) e += a[s + i] ** 2;
    if (e / W < 1e-4) continue;
    let best = 0, bl = 0;
    for (let lag = Math.floor(sr / 300); lag < Math.floor(sr / 60); lag++) {
      let c = 0; for (let i = 0; i < W - lag; i++) c += a[s + i] * a[s + i + lag];
      if (c > best) { best = c; bl = lag; }
    }
    if (bl) vals.push(sr / bl);
  }
  vals.sort((x, y) => x - y);
  return vals[Math.floor(vals.length / 2)];
}
for (const v of voices) {
  const audio = await tts.generate(line, { voice: v, speed: 0.9 });
  await audio.save(`${out}/${v}.wav`);
  console.log(v, "F0≈", f0(audio.audio, audio.sampling_rate).toFixed(0), "Hz", (audio.audio.length / audio.sampling_rate).toFixed(1) + "s");
}
