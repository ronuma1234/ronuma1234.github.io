// An original flat-vector illustrated portrait of Robert, hand-built in SVG.
// Light-brown skin, voluminous short curly hair, trimmed full beard, collared shirt and dark blazer.

const SKIN = "#b27a54", SKIN_SH = "#93613f", SKIN_HI = "#c68f68", SKIN_DEEP = "#7c4f33";
const HAIR = "#1c1411", HAIR_HI = "#33261f", BEARD = "#2a1e17";
const BLAZER = "#1f2023", BLAZER_HI = "#2c2d31", SHIRT = "#f1f0ed", SHIRT_SH = "#d9d7d2";

// Curly outline: bumps around an ellipse arc.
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

export default function Portrait({ className, label = "Illustrated portrait of Robert Onuma", glasses = false }: { className?: string; label?: string; glasses?: boolean }) {
  const hairTop = curls(200, 182, 86, 88, Math.PI * 0.97, Math.PI * 2.03, 15, 15);
  return (
    <svg className={className} viewBox="0 0 400 480" role="img" aria-label={label}>
      {/* blazer + shirt */}
      <path d="M22 480 C30 420 70 392 140 376 L200 412 L260 376 C330 392 370 420 378 480 Z" fill={BLAZER} />
      <path d="M140 376 L172 470 L200 412 Z" fill={BLAZER_HI} />
      <path d="M260 376 L228 470 L200 412 Z" fill={BLAZER_HI} />
      <path d="M163 344 L200 412 L237 344 L230 400 L200 440 L170 400 Z" fill={SHIRT} />
      <path d="M163 344 L148 384 L184 404 L200 412 Z" fill={SHIRT} />
      <path d="M237 344 L252 384 L216 404 L200 412 Z" fill={SHIRT_SH} />
      {/* neck */}
      <path d="M168 300 L168 352 Q200 378 232 352 L232 300 Z" fill={SKIN_SH} />
      <path d="M168 330 Q200 356 232 330 L232 300 L168 300 Z" fill={SKIN_DEEP} opacity={0.45} />
      {/* back hair volume */}
      <path d={hairTop + " Q284 204 268 226 Q200 196 132 226 Q116 204 115 186 Z"} fill={HAIR} />
      {/* ears */}
      <ellipse cx={128} cy={238} rx={13} ry={21} fill={SKIN_SH} />
      <ellipse cx={272} cy={238} rx={13} ry={21} fill={SKIN} />
      <path d="M126 230 q6 8 0 18" stroke={SKIN_DEEP} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M274 230 q-6 8 0 18" stroke={SKIN_SH} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* face */}
      <path d="M134 196 C134 150 266 150 266 196 L268 250 C268 300 240 336 200 340 C160 336 132 300 132 250 Z" fill={SKIN} />
      <path d="M134 196 C134 168 160 154 186 152 C156 172 150 230 158 300 C142 286 132 268 132 250 Z" fill={SKIN_SH} opacity={0.55} />
      <path d="M238 186 C252 196 256 214 254 232" stroke={SKIN_HI} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* hairline / front curls */}
      <path d={curls(200, 196, 72, 40, Math.PI * 1.02, Math.PI * 1.98, 9, 10) + " Q200 168 128 200 Z"} fill={HAIR} />
      <path d="M132 222 Q124 180 152 156 L152 196 Q140 204 136 224 Z M268 222 Q276 180 248 156 L248 196 Q260 204 264 224 Z" fill={HAIR} />
      {[[150, 120], [178, 104], [206, 98], [234, 106], [258, 124], [166, 140], [196, 128], [226, 136], [140, 160], [262, 158]].map(([x, y], i) => (
        <path key={i} d={`M${x - 7} ${y + 2} q7 -10 14 0`} stroke={HAIR_HI} strokeWidth={3} fill="none" strokeLinecap="round" />
      ))}
      {/* brows */}
      <path d="M158 214 Q174 205 190 212 L190 217 Q174 211 158 219 Z" fill={HAIR} />
      <path d="M210 212 Q226 205 242 214 L242 219 Q226 211 210 217 Z" fill={HAIR} />
      {/* eyes */}
      <path d="M162 234 Q175 225 188 234 Q175 240 162 234 Z" fill="#fbf7f2" />
      <path d="M212 234 Q225 225 238 234 Q225 240 212 234 Z" fill="#fbf7f2" />
      <circle cx={176} cy={233} r={5.2} fill="#2a1a12" />
      <circle cx={224} cy={233} r={5.2} fill="#2a1a12" />
      <circle cx={178} cy={231} r={1.5} fill="#fff" />
      <circle cx={226} cy={231} r={1.5} fill="#fff" />
      <path d="M162 234 Q175 224 188 234" stroke={SKIN_DEEP} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <path d="M212 234 Q225 224 238 234" stroke={SKIN_DEEP} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      {glasses && (
        <g fill="none" stroke="#141414" strokeWidth={4}>
          <rect x={152} y={218} width={42} height={30} rx={9} />
          <rect x={206} y={218} width={42} height={30} rx={9} />
          <path d="M194 230 Q200 226 206 230 M152 228 L134 224 M248 228 L266 224" />
        </g>
      )}
      {/* nose */}
      <path d="M200 238 C198 256 192 266 188 272 Q200 280 212 272" stroke={SKIN_DEEP} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M190 274 Q200 279 210 274 Q200 284 190 274 Z" fill={SKIN_DEEP} opacity={0.5} />
      {/* beard: jaw, chin, moustache */}
      <g opacity={0.88}>
        <path d="M136 258 C140 304 166 338 200 342 C234 338 260 304 264 258 C258 276 250 290 240 298 C228 308 214 312 200 312 C186 312 172 308 160 298 C150 290 142 276 136 258 Z" fill={BEARD} />
        <path d="M168 312 C176 326 188 334 200 336 C212 334 224 326 232 312 C220 318 210 320 200 320 C190 320 180 318 168 312 Z" fill={BEARD} />
        <path d="M180 291 Q190 286 200 289 Q210 286 220 291 Q210 294 200 293 Q190 294 180 291 Z" fill={BEARD} />
      </g>
      {/* mouth */}
      <path d="M186 299 Q200 295 214 299 Q200 309 186 299 Z" fill="#82493a" />
      <path d="M187 299 Q200 302 213 299" stroke="#5a2f23" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* beard texture */}
      {[[160, 300], [172, 318], [188, 328], [212, 328], [228, 318], [240, 300], [150, 272], [250, 272]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} l2 4`} stroke="#3a2b22" strokeWidth={2} strokeLinecap="round" />
      ))}
    </svg>
  );
}
