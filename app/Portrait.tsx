// An original flat-vector illustrated portrait of Robert, hand-built in SVG.
// Warm brown skin, a full rounded afro of loose curls with bronze tips, thin dark rectangular glasses,
// moustache and short chin beard with light stubble, small stud earring, navy quarter-zip knit over a white tee.

const SKIN = "#91603f", SKIN_SH = "#77492d", SKIN_HI = "#a7724d", SKIN_DEEP = "#5f3822";
const HAIR = "#1b1310", HAIR_MID = "#3a2519", HAIR_TIP = "#a06a3c";
const BEARD = "#1f1612";
const KNIT = "#1e2842", KNIT_HI = "#2a3657", KNIT_SH = "#161d33", TEE = "#f3f2ee", ZIP = "#c9c9cc";

// Curly outline: rounded bumps around an ellipse arc.
function curls(cx: number, cy: number, rx: number, ry: number, from: number, to: number, n: number, bump: number) {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    const x = cx + rx * Math.cos(t), y = cy + ry * Math.sin(t);
    if (i === 0) { d += `M${x.toFixed(1)} ${y.toFixed(1)}`; continue; }
    const tm = from + ((to - from) * (i - 0.5)) / n;
    const qx = cx + (rx + bump) * Math.cos(tm), qy = cy + (ry + bump) * Math.sin(tm);
    d += ` Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

// Small curl strokes scattered on the hair (deterministic).
function curlMarks(cx: number, cy: number, rx: number, ry: number, n: number, seed: number) {
  const out: { x: number; y: number; r: number }[] = [];
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const t = Math.PI * (1.02 + 0.96 * rnd()), k = 0.35 + 0.6 * rnd();
    out.push({ x: cx + rx * k * Math.cos(t), y: cy + ry * k * Math.sin(t), r: 4 + 3 * rnd() });
  }
  return out;
}

export default function Portrait({ className, label = "Illustrated portrait of Robert Onuma" }: { className?: string; label?: string }) {
  const outer = curls(200, 182, 112, 104, Math.PI * 0.86, Math.PI * 2.14, 22, 13);
  // bronze sun-kissed tips just inside the top edge
  const tipMarks = Array.from({ length: 18 }, (_, i) => {
    const t = Math.PI * (1.1 + (0.8 * i) / 17);
    return { x: 200 + 100 * Math.cos(t), y: 182 + 92 * Math.sin(t) + (i % 2 ? 8 : 0) };
  });
  const marks = curlMarks(200, 182, 96, 88, 30, 7);
  return (
    <svg className={className} viewBox="0 0 400 480" role="img" aria-label={label}>
      {/* quarter-zip knit */}
      <path d="M14 480 C22 418 72 390 146 376 L200 404 L254 376 C328 390 378 418 386 480 Z" fill={KNIT} />
      <path d="M14 480 C22 432 52 404 96 390 C80 420 74 452 76 480 Z" fill={KNIT_SH} />
      <path d="M386 480 C378 432 348 404 304 390 C320 420 326 452 324 480 Z" fill={KNIT_HI} opacity={0.7} />
      {/* neck */}
      <path d="M174 296 L174 372 Q200 392 226 372 L226 296 Z" fill={SKIN_SH} />
      <path d="M174 318 Q200 344 226 318 L226 296 L174 296 Z" fill={SKIN_DEEP} opacity={0.45} />
      {/* white tee in the open zip */}
      <path d="M176 368 Q200 388 224 368 L214 408 L200 424 L186 408 Z" fill={TEE} />
      {/* standing collar, open at the zip */}
      <path d="M146 376 L160 340 Q170 336 176 346 L200 424 L192 432 Z" fill={KNIT_HI} />
      <path d="M254 376 L240 340 Q230 336 224 346 L200 424 L208 432 Z" fill={KNIT} />
      <path d="M160 340 Q170 336 176 346 M240 340 Q230 336 224 346" stroke={KNIT_SH} strokeWidth={3} fill="none" />
      <path d="M197 424 L197 480 M203 424 L203 480" stroke={ZIP} strokeWidth={1.6} opacity={0.75} />
      <rect x={195} y={430} width={10} height={24} rx={3} fill={ZIP} />
      {/* back hair: a full rounded afro of loose curls */}
      <path d={outer + " Q304 236 286 246 Q200 214 114 246 Q96 236 98 224 Z"} fill={HAIR} />
      {tipMarks.map((m, i) => (
        <path key={i} d={`M${(m.x - 5).toFixed(1)} ${m.y.toFixed(1)} q5 -7 10 0`} stroke={HAIR_TIP} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.75} />
      ))}
      {/* ears + stud */}
      <ellipse cx={142} cy={248} rx={12} ry={19} fill={SKIN_SH} />
      <ellipse cx={258} cy={248} rx={12} ry={19} fill={SKIN} />
      <path d="M262 240 q-5 8 0 16" stroke={SKIN_SH} strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={262} cy={262} r={3.2} fill="#e2e2e5" stroke="#9a9aa0" strokeWidth={1} />
      {/* face: oval, slightly long */}
      <path d="M148 202 C148 150 252 150 252 202 L254 254 C254 302 230 338 200 342 C170 338 146 302 146 254 Z" fill={SKIN} />
      <path d="M148 202 C150 172 168 160 188 158 C164 180 158 232 166 304 C154 290 146 272 146 254 Z" fill={SKIN_SH} opacity={0.5} />
      <path d="M234 198 C244 210 246 226 244 240" stroke={SKIN_HI} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55} />
      {/* front hair: soft curly hairline over the forehead and temples */}
      <path d="M136 244 Q130 204 146 186 Q152 196 160 192 Q168 200 178 196 Q188 203 200 199 Q212 203 222 196 Q232 200 240 192 Q248 196 254 186 Q270 204 264 244 L268 146 L132 146 Z" fill={HAIR} />
      {marks.map((m, i) => (
        <path key={i} d={`M${(m.x - m.r).toFixed(1)} ${m.y.toFixed(1)} q${m.r} -${(m.r * 1.4).toFixed(1)} ${(m.r * 2).toFixed(1)} 0`} stroke={i % 3 === 0 ? HAIR_TIP : HAIR_MID} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={i % 3 === 0 ? 0.7 : 1} />
      ))}
      {/* brows: straight, calm */}
      <path d="M158 218 Q174 211 190 216 L190 221 Q174 217 158 223 Z" fill={HAIR} />
      <path d="M210 216 Q226 211 242 218 L242 223 Q226 217 210 221 Z" fill={HAIR} />
      {/* eyes: calm, slightly hooded */}
      <path d="M163 237 Q176 229 189 237 Q176 242 163 237 Z" fill="#f7f2ec" />
      <path d="M211 237 Q224 229 237 237 Q224 242 211 237 Z" fill="#f7f2ec" />
      <circle cx={176} cy={236.5} r={4.8} fill="#24150e" />
      <circle cx={224} cy={236.5} r={4.8} fill="#24150e" />
      <circle cx={177.6} cy={234.8} r={1.3} fill="#fff" />
      <circle cx={225.6} cy={234.8} r={1.3} fill="#fff" />
      <path d="M161 236 Q176 227 191 235" stroke={SKIN_DEEP} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M209 235 Q224 227 239 236" stroke={SKIN_DEEP} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      {/* thin dark rectangular glasses */}
      <g fill="none" stroke="#2a1f1a" strokeWidth={2.6} strokeLinejoin="round">
        <rect x={150} y={223} width={45} height={28} rx={6} fill="#ffffff" fillOpacity={0.08} />
        <rect x={205} y={223} width={45} height={28} rx={6} fill="#ffffff" fillOpacity={0.08} />
        <path d="M195 233 Q200 229.5 205 233" />
        <path d="M150 231 L140 233 M250 231 L260 233" />
      </g>
      <path d="M156 228 L166 228" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.35} />
      <path d="M211 228 L221 228" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.35} />
      {/* nose: straight bridge, rounded tip */}
      <path d="M201 248 C200 262 196 272 193 278" stroke={SKIN_SH} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M186 280 Q191 274 196 281 Q200 284 204 281 Q209 274 214 280 Q208 288 200 287 Q192 288 186 280 Z" fill={SKIN_SH} />
      <circle cx={192} cy={282} r={2.2} fill={SKIN_DEEP} />
      <circle cx={208} cy={282} r={2.2} fill={SKIN_DEEP} />
      {/* light stubble along the jaw */}
      <path d="M150 268 C156 306 176 334 200 338 C224 334 244 306 250 268 C244 292 230 312 200 316 C170 312 156 292 150 268 Z" fill={BEARD} opacity={0.38} />
      {/* moustache */}
      <path d="M182 297 Q191 290 200 293 Q209 290 218 297 Q216 300 210 299 Q200 297 190 299 Q184 300 182 297 Z" fill={BEARD} />
      <path d="M183 298 Q180 306 184 316 M217 298 Q220 306 216 316" stroke={BEARD} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.55} />
      {/* lips: full, neutral */}
      <path d="M185 303 Q193 298 200 300.5 Q207 298 215 303 Q200 306 185 303 Z" fill="#5e3123" />
      <path d="M186 304 Q200 316 214 304 Q200 307.5 186 304 Z" fill="#7d4434" />
      {/* chin beard */}
      <path d="M184 317 Q200 312 216 317 Q219 329 211 336 Q200 341 189 336 Q181 329 184 317 Z" fill={BEARD} opacity={0.88} />
      <path d="M194 316 Q200 314 206 316 L204 322 Q200 320 196 322 Z" fill={BEARD} />
    </svg>
  );
}
