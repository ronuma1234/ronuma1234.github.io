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

const outer = curls(200, 190, 70, 62, Math.PI * 0.93, Math.PI * 2.07, 20, 7);
// bronze tips just inside the top edge
const tipMarks = Array.from({ length: 12 }, (_, i) => {
  const t = Math.PI * (1.12 + (0.76 * i) / 11);
  return { x: 200 + 62 * Math.cos(t), y: 190 + 54 * Math.sin(t) + (i % 2 ? 5 : 0) };
});
const marks = curlMarks(200, 192, 58, 46, 20, 7);

/** Shoulders: navy quarter-zip over a white tee (in the 400 x 480 portrait frame). */
function Body() {
  return (
    <>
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
    </>
  );
}

/** Head: short curly afro, glasses, moustache and short chin beard (in the 400 x 480 portrait frame). */
function Head() {
  return (
    <>
      {/* back hair: a short, close-cropped curly afro */}
      <path d={outer + " Q272 226 262 232 Q200 210 138 232 Q128 226 130 218 Z"} fill={HAIR} />
      {tipMarks.map((m, i) => (
        <path key={i} d={`M${(m.x - 5).toFixed(1)} ${m.y.toFixed(1)} q5 -7 10 0`} stroke={HAIR_TIP} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.75} />
      ))}
      {/* ears */}
      <ellipse cx={142} cy={248} rx={12} ry={19} fill={SKIN_SH} />
      <ellipse cx={258} cy={248} rx={12} ry={19} fill={SKIN} />
      <path d="M262 240 q-5 8 0 16" stroke={SKIN_SH} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* face: oval, slightly long */}
      <path d="M148 202 C148 150 252 150 252 202 L254 254 C254 302 230 338 200 342 C170 338 146 302 146 254 Z" fill={SKIN} />
      <path d="M148 202 C150 172 168 160 188 158 C164 180 158 232 166 304 C154 290 146 272 146 254 Z" fill={SKIN_SH} opacity={0.5} />
      <path d="M234 198 C244 210 246 226 244 240" stroke={SKIN_HI} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55} />
      {/* front hair: soft curly hairline over the forehead and temples */}
      <path d="M136 244 Q130 204 146 186 Q152 196 160 192 Q168 200 178 196 Q188 203 200 199 Q212 203 222 196 Q232 200 240 192 Q248 196 254 186 Q270 204 264 244 C274 200 262 156 200 150 C138 156 126 200 136 244 Z" fill={HAIR} />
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
    </>
  );
}

/** Head-and-shoulders portrait. */
export default function Portrait({ className, label = "Illustrated portrait of Robert Onuma" }: { className?: string; label?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 480" role="img" aria-label={label}>
      <Body />
      <Head />
    </svg>
  );
}

const STAKE = [
  { x: 610, y: 318, r: 30, body: "#c9cfd9", head: "#dfe3ea" },
  { x: 700, y: 290, r: 33, body: "#aeb7c5", head: "#cbd1dc" },
  { x: 782, y: 336, r: 29, body: "#d6dae2", head: "#e8ebf0" },
];

/** Hero scene: Robert presenting from an open laptop to a small group of stakeholders. */
export function HeroScene({ className, label = "Illustration of Robert presenting a chart on his laptop to three stakeholders" }: { className?: string; label?: string }) {
  return (
    <svg className={className} viewBox="0 150 820 370" role="img" aria-label={label}>
      {/* stakeholders: simple, faceless, turned toward Robert */}
      {STAKE.map((p, i) => (
        <g key={i}>
          <path d={`M${p.x - p.r * 2.3} 520 C${p.x - p.r * 2.2} ${p.y + p.r * 2.3} ${p.x - p.r * 1.3} ${p.y + p.r * 1.5} ${p.x} ${p.y + p.r * 1.45} C${p.x + p.r * 1.3} ${p.y + p.r * 1.5} ${p.x + p.r * 2.2} ${p.y + p.r * 2.3} ${p.x + p.r * 2.3} 520 Z`} fill={p.body} />
          <rect x={p.x - p.r * 0.32} y={p.y + p.r * 0.7} width={p.r * 0.64} height={p.r * 0.9} fill={p.body} />
          <circle cx={p.x} cy={p.y} r={p.r} fill={p.head} />
        </g>
      ))}
      {/* a small "agreed" bubble */}
      <g>
        <rect x={716} y={208} width={58} height={34} rx={17} fill="#ffffff" stroke="#d2d2d7" strokeWidth={2} />
        <path d="M726 240 L720 252 L736 241 Z" fill="#ffffff" stroke="#d2d2d7" strokeWidth={2} strokeLinejoin="round" />
        <path d="M733 241 L739 241" stroke="#ffffff" strokeWidth={3} />
        <path d="M733 225 L742 233 L757 217" stroke="#2fa86a" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Robert */}
      <g transform="translate(70 64) scale(0.95)">
        <Body />
        <Head />
      </g>
      {/* gesturing arm (his right, viewer's left) */}
      <path d="M180 456 C162 484 152 506 150 520" stroke={KNIT_SH} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d="M150 510 C174 484 200 456 224 436" stroke={KNIT} strokeWidth={28} fill="none" strokeLinecap="round" />
      <g transform="rotate(-24 236 424)">
        <ellipse cx={236} cy={424} rx={15} ry={19} fill={SKIN} />
        <path d="M226 410 L224 393 M233 407 L233 387 M240 407 L242 389 M247 412 L251 397" stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
        <path d="M222 428 L208 418" stroke={SKIN} strokeWidth={8} strokeLinecap="round" />
      </g>
      {/* open laptop held in his left arm, screen turned to the room */}
      <path d="M350 456 C366 486 382 508 386 520" stroke={KNIT} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d="M386 510 C420 496 454 480 484 468" stroke={KNIT_HI} strokeWidth={28} fill="none" strokeLinecap="round" />
      <path d="M350 452 L478 432 L512 456 L384 478 Z" fill="#c4c8cf" />
      <path d="M350 452 L478 432 L480 438 L352 458 Z" fill="#a9aeb7" />
      <path d="M352 452 L362 330 L486 316 L478 432 Z" fill="#2b2d31" />
      <path d="M362 444 L370 340 L478 328 L470 424 Z" fill="#f4f6fa" />
      <path d="M380 414 L382 396 L396 394 L394 412 Z M404 410 L407 380 L421 378 L418 408 Z M428 406 L432 362 L446 360 L442 404 Z" fill="#0a66ff" opacity={0.9} />
      <path d="M380 382 L410 366 L430 352 L456 344" stroke="#1d1d1f" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M380 428 L462 418" stroke="#c9ccd2" strokeWidth={3} />
      <ellipse cx={490} cy={462} rx={14} ry={10} fill={SKIN} transform="rotate(-12 490 462)" />
      <path d="M480 456 L470 452" stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
    </svg>
  );
}
