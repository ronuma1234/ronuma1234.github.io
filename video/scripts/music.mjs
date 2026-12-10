// Original score for the story video, synthesised from scratch so there is no licence to track.
// Calm, confident, a little cinematic: warm pads, a plucked arpeggio, a soft pulse in the middle,
// a breakdown for the AI and quote scenes, and a resolving final chord.
// Usage: node scripts/music.mjs  ->  public/music.wav
import { readFileSync, writeFileSync } from "node:fs";
const nar = JSON.parse(readFileSync(new URL("../src/narration.json", import.meta.url)));
const starts = {}; { let t = 0; for (const s of nar.scenes) { starts[s.id] = t / 30; t += s.dur; } starts.total = t / 30; }

const SR = 44100;
const DUR = Math.ceil(starts.total); // seconds, matches the video
const N = SR * DUR;
const L = new Float32Array(N), R = new Float32Array(N);
const BPM = 100, BEAT = 60 / BPM, BAR = BEAT * 4;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Section times (seconds), aligned to the scenes in src/timeline.ts
const T = { arp: starts.name, drums: starts.foundations, breakdown: starts.ai, quote: starts.quote, end: starts.end };

// Dmaj7 | Bm7 | Gmaj7 | Asus4, two bars each
const prog = [
  { bass: 38, pad: [50, 54, 57, 61], arp: [62, 66, 69, 73] },
  { bass: 35, pad: [47, 50, 54, 57], arp: [59, 62, 66, 69] },
  { bass: 31, pad: [43, 47, 50, 54], arp: [62, 66, 67, 71] },
  { bass: 33, pad: [45, 50, 52, 57], arp: [64, 66, 69, 74] },
];
const CH = BAR * 2;
const chordAt = (t) => prog[Math.floor(t / CH) % prog.length];

// Simple deterministic noise
let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

const smooth = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const ramp = (t, a, b) => smooth((t - a) / (b - a));

// ---------- pads ----------
{
  const nChords = Math.ceil(DUR / CH) + 1;
  for (let c = 0; c < nChords; c++) {
    const ch = prog[c % prog.length];
    let start = c * CH, end = start + CH;
    const last = start >= T.end - 0.01;
    if (start >= DUR) break;
    // Final chord: hold Dmaj9 to the end
    const notes = last ? [50, 54, 57, 61, 64] : ch.pad;
    if (last) end = DUR;
    const att = 1.2, rel = last ? 5 : 1.8;
    const s0 = Math.floor(start * SR), s1 = Math.min(N, Math.floor((end + rel) * SR));
    notes.forEach((m, vi) => {
      const f = mtof(m);
      const det = [-0.11, 0, 0.09];
      const ph = det.map(() => Math.random());
      let lpL = 0, lpR = 0;
      for (let i = s0; i < s1; i++) {
        const t = i / SR, lt = t - start;
        let env = Math.min(1, lt / att);
        if (t > end) env *= Math.max(0, 1 - (t - end) / rel);
        if (env <= 0) continue;
        // detuned saws
        let sL = 0, sR = 0;
        for (let k = 0; k < 3; k++) {
          ph[k] += (f * Math.pow(2, det[k] / 12)) / SR;
          ph[k] -= Math.floor(ph[k]);
          const v = ph[k] * 2 - 1;
          sL += k === 2 ? v * 0.6 : v;
          sR += k === 0 ? v * 0.6 : v;
        }
        // brightness swells with the story, darker in the quote
        const bright = 0.035 + 0.05 * ramp(t, T.drums, T.drums + 8) - 0.045 * ramp(t, T.quote - 1, T.quote + 1) + 0.04 * ramp(t, T.end, T.end + 3);
        const lfo = 0.012 * Math.sin(t * 0.7 + vi);
        const a = Math.max(0.01, bright + lfo);
        lpL += a * (sL - lpL); lpR += a * (sR - lpR);
        const g = 0.05 * env * (vi === 0 ? 1.1 : 1);
        L[i] += lpL * g; R[i] += lpR * g;
      }
    });
  }
}

// ---------- sub bass ----------
{
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const m = t >= T.end ? 38 : chordAt(t).bass;
    ph += mtof(m + 12) / SR;
    const inBar = (t % CH) / CH;
    const env = Math.min(1, inBar * 20) * (0.8 + 0.2 * Math.cos(inBar * Math.PI));
    const lvl = 0.16 * ramp(t, 2, 8) * (1 - 0.6 * ramp(t, T.quote - 1, T.quote + 1)) * (1 - ramp(t, DUR - 4, DUR - 0.2));
    const v = Math.sin(2 * Math.PI * ph) * env * lvl;
    L[i] += v; R[i] += v;
  }
}

// ---------- plucked arpeggio ----------
{
  const step = BEAT / 2;
  const pat = [0, 1, 2, 3, 2, 1, 2, 0, 1, 2, 3, 1, 3, 2, 1, 2];
  for (let n = 0; ; n++) {
    const t0 = n * step;
    if (t0 >= DUR) break;
    if (t0 < T.arp - 0.01) continue;
    if (t0 >= T.quote && t0 < T.end) continue; // quiet under the quote
    if (t0 >= T.end + BAR * 1.5) continue;
    const ch = chordAt(t0);
    let m = ch.arp[pat[n % pat.length]];
    if (n % 8 === 7) m += 12;
    const f = mtof(m);
    const vel = (n % 4 === 0 ? 1 : 0.7) * (0.6 + 0.4 * ramp(t0, T.arp, T.arp + 6)) * (t0 >= T.breakdown && t0 < T.quote ? 0.8 : 1);
    const len = 1.1;
    const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(len * SR));
    const pan = Math.sin(n * 0.9) * 0.45;
    for (let i = s0; i < s1; i++) {
      const lt = (i - s0) / SR;
      const env = Math.exp(-lt * 5.5) * Math.min(1, lt * 400);
      const v = (Math.sin(2 * Math.PI * f * lt) + 0.25 * Math.sin(4 * Math.PI * f * lt) * Math.exp(-lt * 12)) * env * 0.055 * vel;
      L[i] += v * (1 - pan); R[i] += v * (1 + pan);
    }
  }
}

// ---------- drums ----------
const drumsOn = (t) => t >= T.drums && t < T.breakdown;
{
  for (let b = 0; ; b++) {
    const t0 = b * BEAT;
    if (t0 >= DUR) break;
    // kick on 1 and 3, plus a pickup; lighter in the breakdown, gone for the quote
    const beatInBar = b % 4;
    const kickHere = drumsOn(t0) ? (beatInBar === 0 || beatInBar === 2) : (t0 >= T.breakdown && t0 < T.quote && beatInBar === 0);
    if (kickHere) {
      const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(0.45 * SR));
      let ph = 0;
      const g = drumsOn(t0) ? 0.42 * (0.7 + 0.3 * ramp(t0, T.drums, T.drums + 6)) : 0.25;
      for (let i = s0; i < s1; i++) {
        const lt = (i - s0) / SR;
        ph += (45 + 75 * Math.exp(-lt * 30)) / SR;
        const v = Math.sin(2 * Math.PI * ph) * Math.exp(-lt * 7) * g;
        L[i] += v; R[i] += v;
      }
    }
    // soft shaker on 8ths / 16ths
    if (drumsOn(t0)) {
      for (let k = 0; k < 4; k++) {
        const ts = t0 + (k * BEAT) / 4;
        const acc = k === 2 ? 1 : 0.45;
        const s0 = Math.floor(ts * SR), s1 = Math.min(N, s0 + Math.floor(0.08 * SR));
        let hp = 0, prev = 0;
        const g = 0.03 * acc * ramp(ts, T.drums + 2, T.drums + 8);
        const pan = k % 2 ? 0.3 : -0.2;
        for (let i = s0; i < s1; i++) {
          const lt = (i - s0) / SR;
          const nz = rnd();
          hp = 0.9 * (hp + nz - prev); prev = nz;
          const v = hp * Math.exp(-lt * 55) * g;
          L[i] += v * (1 - pan); R[i] += v * (1 + pan);
        }
      }
      // gentle snap on 2 and 4 after the first section builds
      if ((beatInBar === 1 || beatInBar === 3) && t0 >= T.drums + BAR * 2) {
        const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(0.25 * SR));
        let bp = 0, lp = 0;
        for (let i = s0; i < s1; i++) {
          const lt = (i - s0) / SR;
          const nz = rnd();
          lp += 0.35 * (nz - lp); bp = nz - lp;
          const v = (bp * Math.exp(-lt * 22) * 0.07 + Math.sin(2 * Math.PI * 190 * lt) * Math.exp(-lt * 30) * 0.05);
          L[i] += v; R[i] += v;
        }
      }
    }
  }
  // riser into the final scene
  const r0 = T.end - 3, r1 = T.end;
  let lp = 0;
  for (let i = Math.floor(r0 * SR); i < Math.floor(r1 * SR); i++) {
    const t = i / SR, p = (t - r0) / (r1 - r0);
    lp += (0.02 + 0.3 * p * p) * (rnd() - lp);
    const v = lp * p * p * 0.08;
    L[i] += v; R[i] -= v * 0.3;
  }
}

// ---------- reverb (Schroeder/Freeverb style) ----------
function reverb(inp, offs) {
  const out = new Float32Array(N);
  const combs = [1116, 1188, 1277, 1356, 1422, 1491].map((d) => ({ buf: new Float32Array(d + offs), i: 0, lp: 0 }));
  const aps = [556, 441, 341].map((d) => ({ buf: new Float32Array(d + offs), i: 0 }));
  for (let n = 0; n < N; n++) {
    const x = inp[n] * 0.2;
    let s = 0;
    for (const c of combs) {
      const y = c.buf[c.i];
      c.lp = y * 0.65 + c.lp * 0.35;
      c.buf[c.i] = x + c.lp * 0.86;
      c.i = (c.i + 1) % c.buf.length;
      s += y;
    }
    for (const a of aps) {
      const b = a.buf[a.i];
      const y = -s + b;
      a.buf[a.i] = s + b * 0.5;
      a.i = (a.i + 1) % a.buf.length;
      s = y;
    }
    out[n] = s;
  }
  return out;
}
const wl = reverb(L, 0), wr = reverb(R, 23);

// ---------- master ----------
const buf = Buffer.alloc(44 + N * 4);
let peak = 0;
const mixL = new Float32Array(N), mixR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const fade = Math.min(1, t / 1.5) * (1 - ramp(t, DUR - 3.5, DUR));
  mixL[i] = Math.tanh((L[i] + wl[i] * 0.35) * 1.4) * fade;
  mixR[i] = Math.tanh((R[i] + wr[i] * 0.35) * 1.4) * fade;
  peak = Math.max(peak, Math.abs(mixL[i]), Math.abs(mixR[i]));
}
const norm = 0.85 / peak;
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mixL[i] * norm)) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mixR[i] * norm)) * 32767), 46 + i * 4);
}
writeFileSync(new URL("../public/music.wav", import.meta.url), buf);
console.log("wrote public/music.wav, peak before norm", peak.toFixed(3));
