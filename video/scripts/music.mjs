// Original score for the story video, synthesised from scratch so there is no licence to track.
// Bright and confident: D major with no minor chords (D | A | G | A), 120 BPM, a bouncy pluck,
// a driving eighth-note bass, four-on-the-floor kick with claps and offbeat hats, a lighter
// (but still bright) section under the AI and quote lines, and a big resolving finish.
// Usage: node scripts/music.mjs  ->  public/music.wav
import { readFileSync, writeFileSync } from "node:fs";
const nar = JSON.parse(readFileSync(new URL("../src/narration.json", import.meta.url)));
const starts = {}; { let t = 0; for (const s of nar.scenes) { starts[s.id] = t / 30; t += s.dur; } starts.total = t / 30; }

const SR = 44100;
const DUR = Math.ceil(starts.total); // seconds, matches the video
const N = SR * DUR;
const L = new Float32Array(N), R = new Float32Array(N);
const BPM = 120, BEAT = 60 / BPM, BAR = BEAT * 4;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Section times (seconds), aligned to the scenes in src/timeline.ts
const T = { arp: starts.name, drums: starts.foundations, breakdown: starts.ai, quote: starts.quote, end: starts.end };

// D | A | G | A  (I V IV V), one bar each: all major, always lifting back home
const prog = [
  { bass: 38, pad: [50, 54, 57, 62], arp: [62, 66, 69, 74] },
  { bass: 33, pad: [45, 49, 52, 57], arp: [61, 64, 69, 73] },
  { bass: 31, pad: [43, 47, 50, 55], arp: [62, 67, 71, 74] },
  { bass: 33, pad: [45, 49, 52, 57], arp: [64, 69, 73, 76] },
];
const CH = BAR;
const chordAt = (t) => prog[Math.floor(t / CH) % prog.length];

let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const smooth = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const ramp = (t, a, b) => smooth((t - a) / (b - a));
const full = (t) => t >= T.drums && t < T.breakdown || t >= T.end;
const light = (t) => t >= T.breakdown && t < T.end;

// ---------- pads (bright, open voicings) ----------
{
  const nChords = Math.ceil(DUR / CH) + 1;
  for (let c = 0; c < nChords; c++) {
    const ch = prog[c % prog.length];
    let start = c * CH, end = start + CH;
    if (start >= DUR) break;
    const last = start >= T.end + BAR * 4 - 0.01;
    if (start > T.end + BAR * 4 + 0.01) break;
    const notes = last ? [50, 54, 57, 62, 64, 69] : ch.pad; // final Dadd9, held
    if (last) end = DUR;
    const att = 0.25, rel = last ? 4 : 0.5;
    const s0 = Math.floor(start * SR), s1 = Math.min(N, Math.floor((end + rel) * SR));
    notes.forEach((m, vi) => {
      const f = mtof(m);
      const det = [-0.09, 0, 0.08];
      const ph = det.map((_, k) => (k * 0.37 + vi * 0.13) % 1);
      let lpL = 0, lpR = 0;
      for (let i = s0; i < s1; i++) {
        const t = i / SR, lt = t - start;
        let env = Math.min(1, lt / att);
        if (t > end) env *= Math.max(0, 1 - (t - end) / rel);
        if (env <= 0) continue;
        // gentle sidechain-style pump on each beat when the beat is full
        const bp = (t % BEAT) / BEAT;
        const pump = full(t) && !last ? 0.55 + 0.45 * smooth(bp * 2.5) : 1;
        let sL = 0, sR = 0;
        for (let k = 0; k < 3; k++) {
          ph[k] += (f * Math.pow(2, det[k] / 12)) / SR;
          ph[k] -= Math.floor(ph[k]);
          const v = ph[k] * 2 - 1;
          sL += k === 2 ? v * 0.6 : v;
          sR += k === 0 ? v * 0.6 : v;
        }
        const bright = 0.06 + 0.06 * ramp(t, T.drums, T.drums + 6) + 0.05 * ramp(t, T.end, T.end + 2);
        lpL += bright * (sL - lpL); lpR += bright * (sR - lpR);
        const g = 0.042 * env * pump;
        L[i] += lpL * g; R[i] += lpR * g;
      }
    });
  }
}

// ---------- bass: long notes at first, driving eighths once the beat starts ----------
{
  for (let n = 0; ; n++) {
    const t0 = n * BEAT / 2;
    if (t0 >= DUR - 2) break;
    const drive = full(t0) || light(t0);
    if (!drive && n % 8 !== 0) continue;
    if (t0 > T.end + BAR * 4) break;
    const m = chordAt(t0).bass + (drive && n % 2 ? 12 : 0);
    const f = mtof(m + 12);
    const len = drive ? BEAT / 2 * 0.9 : BAR;
    const lvl = (drive ? (light(t0) ? 0.09 : 0.13) : 0.12) * ramp(t0, 1, 6);
    const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(len * SR));
    let ph = 0, lp = 0;
    for (let i = s0; i < s1; i++) {
      const lt = (i - s0) / SR;
      ph += f / SR; ph -= Math.floor(ph);
      const saw = ph * 2 - 1;
      lp += 0.06 * (saw - lp);
      const env = Math.min(1, lt * 300) * Math.min(1, (len - lt) * 60);
      const v = (Math.sin(2 * Math.PI * ph) * 0.7 + lp * 0.6) * env * lvl;
      L[i] += v; R[i] += v;
    }
  }
}

// ---------- plucked arpeggio, rising, bouncy ----------
{
  const step = BEAT / 2;
  const pat = [0, 1, 2, 3, 1, 2, 3, 2];
  for (let n = 0; ; n++) {
    const t0 = n * step;
    if (t0 >= DUR) break;
    if (t0 < T.arp - 0.01) continue;
    if (t0 >= T.end + BAR * 4) continue;
    const ch = chordAt(t0);
    let m = ch.arp[pat[n % pat.length]];
    if (n % 16 === 14) m += 12; // little lift at the end of each 2 bars
    const f = mtof(m);
    const vel = (n % 2 === 0 ? 1 : 0.75) * (0.6 + 0.4 * ramp(t0, T.arp, T.arp + 4)) * (light(t0) ? 0.85 : 1);
    const len = 0.6;
    const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(len * SR));
    const pan = Math.sin(n * 0.9) * 0.4;
    for (let i = s0; i < s1; i++) {
      const lt = (i - s0) / SR;
      const env = Math.exp(-lt * 7) * Math.min(1, lt * 500);
      const w = 2 * Math.PI * f * lt;
      const v = (Math.sin(w) + 0.35 * Math.sin(2 * w) * Math.exp(-lt * 10) + 0.15 * Math.sin(3 * w) * Math.exp(-lt * 18)) * env * 0.05 * vel;
      L[i] += v * (1 - pan); R[i] += v * (1 + pan);
    }
  }
}

// ---------- bell hook: a short rising motif every 4 bars in the full sections ----------
{
  const motif = [[0, 74], [0.5, 76], [1, 78], [1.5, 81], [2.5, 78], [3, 81]]; // D E F# A ... F# A (in beats)
  for (let b = 0; ; b++) {
    const bar0 = b * BAR * 4;
    if (bar0 >= DUR) break;
    if (!(full(bar0) && full(bar0 + BAR * 2)) || bar0 >= T.end + BAR * 4) continue;
    for (const [bt, m] of motif) {
      const t0 = bar0 + BAR * 2 + bt * BEAT; // answers in the 3rd bar
      const f = mtof(m);
      const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(1.2 * SR));
      for (let i = s0; i < s1; i++) {
        const lt = (i - s0) / SR;
        const env = Math.exp(-lt * 4) * Math.min(1, lt * 600);
        const w = 2 * Math.PI * f * lt;
        const v = (Math.sin(w + 0.8 * Math.sin(w * 3.5) * Math.exp(-lt * 6))) * env * 0.03;
        L[i] += v * 0.8; R[i] += v * 1.2;
      }
    }
  }
}

// ---------- drums ----------
{
  for (let b = 0; ; b++) {
    const t0 = b * BEAT;
    if (t0 >= DUR - 2) break;
    if (t0 > T.end + BAR * 4) break;
    const beatInBar = b % 4;
    const F = full(t0), Lg = light(t0);
    // kick: four on the floor when full, 1 and 3 when light
    if (F || (Lg && (beatInBar === 0 || beatInBar === 2))) {
      const s0 = Math.floor(t0 * SR), s1 = Math.min(N, s0 + Math.floor(0.35 * SR));
      let ph = 0;
      const g = F ? 0.4 * (0.75 + 0.25 * ramp(t0, T.drums, T.drums + 4)) : 0.26;
      for (let i = s0; i < s1; i++) {
        const lt = (i - s0) / SR;
        ph += (50 + 90 * Math.exp(-lt * 35)) / SR;
        const v = Math.sin(2 * Math.PI * ph) * Math.exp(-lt * 9) * g;
        L[i] += v; R[i] += v;
      }
    }
    if (!(F || Lg)) continue;
    // offbeat hat (open-ish) and 16th ticks
    for (let k = 0; k < 4; k++) {
      const ts = t0 + (k * BEAT) / 4;
      const open = k === 2;
      if (Lg && !open) continue;
      const s0 = Math.floor(ts * SR), s1 = Math.min(N, s0 + Math.floor((open ? 0.16 : 0.05) * SR));
      let hp = 0, prev = 0;
      const g = (open ? 0.05 : 0.018) * ramp(ts, T.drums, T.drums + 3) * (Lg ? 0.7 : 1);
      const pan = open ? 0.25 : -0.25;
      for (let i = s0; i < s1; i++) {
        const lt = (i - s0) / SR;
        const nz = rnd();
        hp = 0.85 * (hp + nz - prev); prev = nz;
        const v = hp * Math.exp(-lt * (open ? 22 : 70)) * g;
        L[i] += v * (1 - pan); R[i] += v * (1 + pan);
      }
    }
    // clap on 2 and 4
    if ((beatInBar === 1 || beatInBar === 3) && (F ? t0 >= T.drums + BAR : true)) {
      for (const off of [0, 0.011, 0.022]) {
        const s0 = Math.floor((t0 + off) * SR), s1 = Math.min(N, s0 + Math.floor(0.2 * SR));
        let lp = 0;
        for (let i = s0; i < s1; i++) {
          const lt = (i - s0) / SR;
          const nz = rnd();
          lp += 0.4 * (nz - lp);
          const v = (nz - lp) * Math.exp(-lt * (off === 0.022 ? 18 : 60)) * (F ? 0.09 : 0.06);
          L[i] += v; R[i] += v;
        }
      }
    }
  }
  // upward riser into the final scene
  const r0 = T.end - 2.5, r1 = T.end;
  let lp = 0;
  for (let i = Math.floor(r0 * SR); i < Math.floor(r1 * SR); i++) {
    const t = i / SR, p = (t - r0) / (r1 - r0);
    lp += (0.03 + 0.4 * p * p) * (rnd() - lp);
    const v = lp * p * p * 0.08;
    L[i] += v; R[i] -= v * 0.3;
  }
  // crash on the downbeat of the final scene
  { const s0 = Math.floor(T.end * SR), s1 = Math.min(N, s0 + Math.floor(2.5 * SR)); let hp = 0, prev = 0;
    for (let i = s0; i < s1; i++) { const lt = (i - s0) / SR; const nz = rnd(); hp = 0.8 * (hp + nz - prev); prev = nz;
      const v = hp * Math.exp(-lt * 1.8) * 0.05; L[i] += v; R[i] += v * 0.9; } }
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
