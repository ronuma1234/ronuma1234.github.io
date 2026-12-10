// Motion graphics made only for the film (nothing reused from the website's pictures or charts).
import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { C, Chip, Counter, Eyebrow, Frame, MONO, Rise, Scene, Words, ease, useLayout, useProgress, useSpring } from "./ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------------------------------------------------------------------------
// Three orbits (product, delivery, engineering) around one bright core.
export function Orbits({ size, delay = 0, labels = true, speed = 1 }: { size: number; delay?: number; labels?: boolean; speed?: number }) {
  const f = useCurrentFrame();
  const draw = interpolate(f, [delay, delay + 40], [0, 1], { ...clamp, easing: ease });
  const core = interpolate(f, [delay + 20, delay + 40], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const lab = interpolate(f, [delay + 40, delay + 60], [0, 1], clamp);
  const S = size, c = S / 2, rx = S * 0.44, ry = S * 0.15;
  const orbits = [
    { rot: -30, name: "Product", speed: 1 },
    { rot: 30, name: "Delivery", speed: 0.8 },
    { rot: 90, name: "Engineering", speed: 1.2 },
  ];
  const spin = (f / 30) * speed;
  return (
    <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#6aa1ff" />
          <stop offset="100%" stopColor="#0a66ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {orbits.map((o, i) => {
        const t = spin * o.speed + i * 2.1;
        const a = (o.rot * Math.PI) / 180;
        const pt = (ang: number) => {
          const x = rx * Math.cos(ang), y = ry * Math.sin(ang);
          return [c + x * Math.cos(a) - y * Math.sin(a), c + x * Math.sin(a) + y * Math.cos(a)];
        };
        const [px, py] = pt(t);
        const trail = Array.from({ length: 8 }).map((_, k) => pt(t - k * 0.07));
        const [lx, ly] = pt(0);
        return (
          <g key={o.name}>
            <ellipse cx={c} cy={c} rx={rx} ry={ry} transform={`rotate(${o.rot} ${c} ${c})`} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={S / 400}
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            {trail.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={(S / 70) * (1 - k / 9)} fill={C.acc} opacity={draw * (1 - k / 8) * 0.7} />)}
            <circle cx={px} cy={py} r={S / 60} fill="#fff" opacity={draw} />
            {labels && (
              <text x={lx + (i === 2 ? 0 : S * 0.02)} y={ly + (i === 2 ? -S * 0.03 : 0)} fill={C.mute} fontSize={S / 24} fontWeight={600}
                textAnchor={i === 2 ? "middle" : "start"} opacity={lab} style={{ fontFamily: "inherit" }}>{o.name}</text>
            )}
          </g>
        );
      })}
      <circle cx={c} cy={c} r={S * 0.16 * core * (1 + 0.06 * Math.sin(f / 9))} fill="url(#core)" opacity={0.9} />
      <circle cx={c} cy={c} r={S * 0.028 * core} fill="#fff" />
    </svg>
  );
}

// 2. Name --------------------------------------------------------------------
export function Name({ dur }: { dur: number }) {
  const { px, pick, portrait } = useLayout();
  return (
    <Scene dur={dur}>
      <Frame>
        <div style={{ display: "flex", flexDirection: portrait ? "column-reverse" : "row", alignItems: "center", gap: px(pick(40, 30)) }}>
          <div style={{ flex: 1, textAlign: portrait ? "center" : "left" }}>
            <Words text="Robert Onuma." delay={10} size={px(pick(140, 118))} weight={800} tracking={-0.05} lineHeight={1} />
            <div style={{ height: px(26) }} />
            <Words text="I fix what others miss." delay={34} size={px(pick(66, 62))} weight={600} tracking={-0.03} hl={["miss"]} mark="miss" markAt={74} />
            <Rise delay={100}>
              <div style={{ marginTop: px(44), fontSize: px(32), color: C.mute, fontWeight: 500 }}>Where product, delivery and engineering meet.</div>
            </Rise>
          </div>
          <div style={{ flex: "none" }}><Orbits size={px(pick(640, 600))} delay={4} /></div>
        </div>
      </Frame>
    </Scene>
  );
}

// 3. Foundations: a digital signal that turns into a market line -------------------
export function Foundations({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const W = px(pick(820, 920)), H = px(280);
  const draw = useProgress(50, 110, Easing.inOut(Easing.cubic));
  // left half: square wave (bits); right half: a rising price line
  const pts: [number, number][] = [];
  const N = 120;
  let price = 0.72, seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i <= N; i++) {
    const x = (i / N) * W;
    let y: number;
    if (i < N / 2) {
      const bit = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1][Math.floor(i / 6) % 10];
      y = bit ? 0.3 : 0.7;
    } else {
      price += (rnd() - 0.62) * 0.06;
      price = Math.max(0.1, Math.min(0.85, price));
      y = price;
    }
    pts.push([x, y * H]);
  }
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const head = pts[Math.min(N, Math.floor(draw * N))];
  const bits = "10110100111001011010";
  const ring = useProgress(170, 50);
  const degs = ["BSc Computer Science · First-class", "MSc Advanced Software Engineering", "MSc Computational Finance"];
  const R = px(pick(100, 120));
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>Built on</Eyebrow>
        <Words text="Learn the machine." delay={8} size={px(pick(100, 88))} />
        <Words text="Then learn the money." delay={24} size={px(pick(100, 88))} color={C.accT} />
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(60, 44)), marginTop: px(pick(56, 50)), alignItems: portrait ? "stretch" : "center" }}>
          <div style={{ flex: "none", position: "relative" }}>
            <svg width={W} height={H + px(50)} style={{ overflow: "visible" }}>
              {/* faint bits behind the code half */}
              {Array.from({ length: 5 }).map((_, r) => (
                <text key={r} x={0} y={px(40) + r * px(56)} fill="rgba(255,255,255,0.06)" fontSize={px(36)} fontFamily={MONO} letterSpacing={px(8)}>
                  {bits.slice(r * 2, r * 2 + 12)}
                </text>
              ))}
              <line x1={W / 2} x2={W / 2} y1={0} y2={H} stroke={C.line} strokeDasharray="4 8" />
              <path d={d} fill="none" stroke={C.acc} strokeWidth={px(5)} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}
                style={{ filter: `drop-shadow(0 0 ${px(10)}px ${C.acc})` }} />
              {draw > 0 && draw < 1 && <circle cx={head[0]} cy={head[1]} r={px(9)} fill="#fff" />}
              <text x={0} y={H + px(46)} fill={C.mute} fontSize={px(24)} fontWeight={600} opacity={draw > 0.05 ? 1 : 0}>Code</text>
              <text x={W} y={H + px(46)} textAnchor="end" fill={C.accT} fontSize={px(24)} fontWeight={600} opacity={draw > 0.6 ? 1 : 0}>Finance</text>
            </svg>
            <div style={{ marginTop: px(26) }}>
              {degs.map((t, i) => <Rise key={t} delay={90 + i * 14} style={{ display: "inline-block" }}><Chip acc={i === 2}>{t}</Chip></Rise>)}
            </div>
          </div>
          {/* 50 people around a ring; 48 light up */}
          <Rise delay={164} style={{ flex: 1, display: "flex", alignItems: "center", gap: px(34), justifyContent: portrait ? "flex-start" : "center" }}>
            <svg width={R * 2 + px(20)} height={R * 2 + px(20)} style={{ flex: "none" }}>
              {Array.from({ length: 50 }).map((_, i) => {
                const a = (i / 50) * Math.PI * 2 - Math.PI / 2;
                const on = i < Math.round(48 * ring);
                return <circle key={i} cx={R + px(10) + R * Math.cos(a)} cy={R + px(10) + R * Math.sin(a)} r={px(6)} fill={on ? C.acc : "rgba(255,255,255,0.18)"} />;
              })}
              <text x={R + px(10)} y={R + px(28)} textAnchor="middle" fill={C.text} fontSize={px(54)} fontWeight={800}>{Math.round(96 * ring)}%</text>
            </svg>
            <div style={{ fontSize: px(26), lineHeight: 1.4, maxWidth: px(330) }}>of a 50-person trial backed SustainabilityCoin, the token I built and tested.</div>
          </Rise>
        </div>
      </Frame>
    </Scene>
  );
}

// 4. Captify: a whole work day on the clock collapses to minutes; decks pour out ---------
export function Captify({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const fill = useProgress(70, 50, Easing.inOut(Easing.quad));
  const shrink = useProgress(140, 34, Easing.inOut(Easing.cubic));
  const arc = fill * (1 - shrink * 0.95);
  const R = px(150), SW = px(26);
  const circ = 2 * Math.PI * R;
  const big = useSpring(196);
  const label = shrink > 0.5 ? "minutes" : "1 work day";
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>Captify · Insights Analyst · 2025</Eyebrow>
        <Words text="Nobody asked." delay={8} size={px(pick(140, 124))} weight={800} tracking={-0.05} />
        <Rise delay={34}>
          <div style={{ fontSize: px(pick(36, 34)), color: C.mute, fontWeight: 500, lineHeight: 1.35, marginTop: px(24), maxWidth: px(1200) }}>
            Sales decks took a full work day each. So I built a tool on Flashdocs and Gemini that makes them in minutes.
          </div>
        </Rise>
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", alignItems: "center", gap: px(pick(70, 40)), marginTop: px(pick(56, 50)) }}>
          <div style={{ display: "flex", alignItems: "center", gap: px(30), flex: "none" }}>
            <svg width={R * 2 + SW} height={R * 2 + SW + px(64)} style={{ overflow: "visible" }}>
              <g transform={`translate(${R + SW / 2} ${R + SW / 2})`}>
                <circle r={R} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={SW} />
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (i / 12) * Math.PI * 2;
                  return <line key={i} x1={Math.sin(a) * (R - SW)} y1={-Math.cos(a) * (R - SW)} x2={Math.sin(a) * (R - SW - px(12))} y2={-Math.cos(a) * (R - SW - px(12))} stroke="rgba(255,255,255,0.3)" strokeWidth={px(3)} />;
                })}
                <circle r={R} fill="none" stroke={shrink > 0.3 ? C.blue : "rgba(255,255,255,0.55)"} strokeWidth={SW} strokeLinecap="round"
                  strokeDasharray={`${circ * arc} ${circ}`} transform="rotate(-90)" style={{ filter: shrink > 0.3 ? `drop-shadow(0 0 ${px(14)}px ${C.blue})` : undefined }} />
                <line x1={0} y1={0} x2={Math.sin(arc * Math.PI * 2) * (R - px(50))} y2={-Math.cos(arc * Math.PI * 2) * (R - px(50))} stroke="#fff" strokeWidth={px(5)} strokeLinecap="round" />
                <circle r={px(9)} fill="#fff" />
                <text y={R + SW + px(48)} textAnchor="middle" fill={shrink > 0.5 ? C.accT : C.mute} fontSize={px(28)} fontWeight={600}>{label}</text>
              </g>
            </svg>
            {/* decks streaming out once it's fast */}
            <div style={{ position: "relative", width: px(pick(420, 360)), height: px(240) }}>
              {Array.from({ length: 9 }).map((_, i) => {
                const t = interpolate(f, [180 + i * 9, 214 + i * 9], [0, 1], { ...clamp, easing: ease });
                const x = t * px(pick(250, 210)) + (i % 3) * px(14);
                const y = px(70) + ((i % 3) - 1) * px(54) * t;
                return (
                  <div key={i} style={{
                    position: "absolute", left: x, top: y, width: px(120), height: px(76), borderRadius: px(10), opacity: t > 0 ? Math.min(1, t * 3) : 0,
                    background: C.tile, boxShadow: `inset 0 0 0 1px ${C.line}`, transform: `rotate(${(i % 3 - 1) * 6 * t}deg)`, padding: px(12),
                  }}>
                    <div style={{ height: px(8), width: "60%", background: C.acc, borderRadius: 4 }} />
                    <div style={{ height: px(6), width: "85%", background: "rgba(255,255,255,0.18)", borderRadius: 4, marginTop: px(10) }} />
                    <div style={{ height: px(6), width: "70%", background: "rgba(255,255,255,0.18)", borderRadius: 4, marginTop: px(6) }} />
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ flex: 1, opacity: big, transform: `scale(${0.9 + 0.1 * big})`, transformOrigin: "left center", textAlign: portrait ? "center" : "left" }}>
            <div style={{ fontSize: px(pick(170, 140)), fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: C.accT }}><Counter to={92} delay={196} suf="%" /></div>
            <div style={{ fontSize: px(30), fontWeight: 600, marginTop: px(8) }}>faster sales collateral</div>
          </div>
        </div>
      </Frame>
    </Scene>
  );
}

// 6. Checkout.com: a signal climbs the organisation, then the risk lines fall ---------------
export function Checkout({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const phase2 = 200;
  const p1out = interpolate(f, [phase2 - 14, phase2], [1, 0], clamp);
  const p2in = interpolate(f, [phase2, phase2 + 16], [0, 1], { ...clamp, easing: ease });
  const tiers = [
    { n: 9, label: "Teams" }, { n: 6, label: "Leads" }, { n: 3, label: "Senior leaders" }, { n: 1, label: "C-suite" },
  ];
  const W = px(pick(900, 900)), TH = px(78);
  const climb = interpolate(f, [70, 170], [0, tiers.length], { ...clamp, easing: Easing.inOut(Easing.quad) });

  const Spark = ({ from, to, delay }: { from: number; to: number; delay: number }) => {
    const p = useProgress(delay, 60, Easing.inOut(Easing.cubic));
    const w = px(260), h = px(80);
    const steps = 6;
    const pts = Array.from({ length: steps + 1 }).map((_, i) => {
      const v = from + (to - from) * Math.pow(i / steps, 0.8);
      return [(i / steps) * w, h - (v / from) * h * 0.9] as const;
    });
    const d = pts.map(([x, y], i) => (i ? `H${x.toFixed(1)} V${y.toFixed(1)}` : `M${x} ${y}`)).join(" ");
    return (
      <svg width={w} height={h + px(6)} style={{ marginTop: px(18), overflow: "visible" }}>
        <path d={d} fill="none" stroke={C.acc} strokeWidth={px(4)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeLinejoin="round" />
        <circle cx={pts[0][0]} cy={pts[0][1]} r={px(6)} fill="#ff9f6b" />
      </svg>
    );
  };
  const Ring = ({ delay }: { delay: number }) => {
    const p = useProgress(delay, 50);
    const r = px(40);
    return (
      <svg width={r * 2 + px(12)} height={r * 2 + px(12)} style={{ marginTop: px(14) }}>
        <circle cx={r + px(6)} cy={r + px(6)} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={px(10)} />
        <circle cx={r + px(6)} cy={r + px(6)} r={r} fill="none" stroke={C.acc} strokeWidth={px(10)} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} transform={`rotate(-90 ${r + px(6)} ${r + px(6)})`} />
      </svg>
    );
  };
  const stat = (big: React.ReactNode, label: string, extra: React.ReactNode, d: number) => {
    const k = useSpring(phase2 + d);
    return (
      <div style={{ flex: 1, background: C.tile, borderRadius: px(32), padding: px(pick(40, 26)), opacity: k, transform: `translateY(${(1 - k) * px(30)}px)`, display: portrait ? "flex" : "block", alignItems: "center", gap: px(24) }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: px(pick(104, 70)), fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: C.accT, whiteSpace: "nowrap" }}>{big}</div>
          <div style={{ fontSize: px(25), lineHeight: 1.35, marginTop: px(12) }}>{label}</div>
        </div>
        {extra}
      </div>
    );
  };
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>Checkout.com · 2026</Eyebrow>
        <Words text="Hired as an analyst." delay={8} size={px(pick(96, 76))} />
        <Words text="Trusted with the product." delay={26} size={px(pick(96, 76))} color={C.accT} />
        <div style={{ position: "relative", marginTop: px(pick(56, 48)), minHeight: px(pick(380, 640)) }}>
          <div style={{ position: "absolute", inset: 0, opacity: p1out, display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(60, 40)), alignItems: portrait ? "stretch" : "center" }}>
            <div style={{ flex: 1 }}>
              <Rise delay={44}>
                <div style={{ fontSize: px(pick(34, 32)), color: C.mute, fontWeight: 500, lineHeight: 1.35 }}>
                  I built an organisation-wide approval product, used all the way up to the C-suite.
                </div>
              </Rise>
              <Rise delay={120} style={{ marginTop: px(30) }}>
                {["TypeScript", "Next.js", "PostgreSQL", "AWS Bedrock"].map((t) => <Chip key={t}>{t}</Chip>)}
              </Rise>
            </div>
            {/* the organisation, bottom to top; the signal climbs it */}
            <svg width={W * (portrait ? 1 : 0.72)} height={TH * tiers.length} style={{ overflow: "visible", flex: "none" }}>
              {tiers.map((t, ti) => {
                const y = TH * (tiers.length - 1 - ti) + TH / 2;
                const ww = W * (portrait ? 0.7 : 0.5);
                const lit = Math.max(0, Math.min(1, climb - ti));
                return (
                  <g key={t.label}>
                    {Array.from({ length: t.n }).map((_, i) => {
                      const x = t.n === 1 ? ww / 2 : (i / (t.n - 1)) * ww;
                      const nextY = y - TH;
                      return (
                        <g key={i}>
                          {ti < tiers.length - 1 && (
                            <line x1={x} y1={y} x2={ww / 2 + (x - ww / 2) * (tiers[ti + 1].n / t.n)} y2={nextY} stroke={lit >= 1 ? "rgba(77,141,255,0.5)" : "rgba(255,255,255,0.1)"} strokeWidth={px(2)} />
                          )}
                          <circle cx={x} cy={y} r={px(t.n === 1 ? 18 : 11)} fill={lit > 0.3 ? C.blue : "rgba(255,255,255,0.22)"}
                            style={{ filter: lit > 0.3 ? `drop-shadow(0 0 ${px(10 * lit)}px ${C.blue})` : undefined }} />
                        </g>
                      );
                    })}
                    <text x={ww + px(40)} y={y + px(9)} fill={lit > 0.3 ? C.text : C.mute} fontSize={px(26)} fontWeight={ti === 3 ? 700 : 500}>{t.label}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: p2in, display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(24, 16)) }}>
            {stat(<Counter from={4} to={0} delay={phase2 + 30} dur={56} />, "off-track deliverables, down from 4, across three launches", <Spark from={4} to={0} delay={phase2 + 30} />, 6)}
            {stat(<Counter from={12} to={3} delay={phase2 + 50} dur={56} />, "at-risk deliverables, down from 12", <Spark from={12} to={3} delay={phase2 + 50} />, 20)}
            {stat(<Counter to={100} delay={phase2 + 70} dur={50} suf="%" />, "tracking coverage of eligible strategic initiatives", <Ring delay={phase2 + 70} />, 34)}
          </div>
        </div>
      </Frame>
    </Scene>
  );
}

// 7. AI: the AI grows a duplicate branch on the domain tree; it's folded into the one that exists ---
export function AI({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const W = px(pick(1000, 900)), H = px(380);
  const tree = useProgress(56, 30);
  const sprout = useProgress(96, 24);
  const fold = useProgress(150, 34, Easing.inOut(Easing.cubic));
  const glow = interpolate(f, [176, 190, 230], [0, 1, 0.4], clamp);
  const root = { x: px(110), y: H / 2 };
  const kids = [
    { name: "org-structure/", y: H * 0.18 },
    { name: "approval/", y: H * 0.5 },
    { name: "intake/", y: H * 0.82 },
  ];
  const kx = px(pick(470, 420));
  // the AI's new branch starts below, then slides up into org-structure
  const dup = { x: kx + px(40) * (1 - fold), y: interpolate(fold, [0, 1], [H * 1.05, kids[0].y]) };
  const node = (x: number, y: number, label: string, style: { fill: string; text: string; dashed?: boolean; op?: number; scale?: number }) => (
    <g opacity={style.op ?? 1} transform={`translate(${x} ${y}) scale(${style.scale ?? 1})`}>
      <rect x={0} y={-px(30)} width={px(pick(300, 300))} height={px(60)} rx={px(14)} fill={style.fill} stroke={style.dashed ? "#ff6b6b" : "none"} strokeDasharray={style.dashed ? `${px(8)} ${px(6)}` : undefined} strokeWidth={px(2)} />
      <text x={px(22)} y={px(9)} fill={style.text} fontSize={px(25)} fontFamily={MONO}>{label}</text>
    </g>
  );
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>How I work with AI</Eyebrow>
        <Words text="AI builds fast." delay={8} size={px(pick(96, 84))} />
        <Words text="I make sure it builds the right thing." delay={24} size={px(pick(96, 84))} color={C.accT} />
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(50, 30)), alignItems: portrait ? "stretch" : "center", marginTop: px(pick(40, 46)) }}>
          <svg width={W} height={H + px(60)} style={{ overflow: "visible", flex: "none", opacity: tree }}>
            {/* root */}
            <g>
              <circle cx={root.x} cy={root.y} r={px(12)} fill="#fff" />
              <text x={root.x} y={root.y + px(50)} textAnchor="middle" fill={C.mute} fontSize={px(24)} fontFamily={MONO}>domains/</text>
            </g>
            {kids.map((k, i) => {
              const p = Math.max(0, Math.min(1, tree * 3 - i));
              return (
                <g key={k.name}>
                  <path d={`M${root.x} ${root.y} C ${root.x + px(160)} ${root.y}, ${kx - px(160)} ${k.y}, ${kx} ${k.y}`} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={px(2.5)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                  {node(kx, k.y, k.name, { fill: i === 0 && glow > 0 ? `rgba(10,102,255,${0.35 + 0.65 * glow})` : C.tile, text: i === 0 && glow > 0.2 ? "#fff" : C.text, op: p })}
                </g>
              );
            })}
            {/* the AI's proposal */}
            {sprout > 0 && fold < 1 && (
              <g>
                <path d={`M${root.x} ${root.y} C ${root.x + px(160)} ${root.y}, ${dup.x - px(160)} ${dup.y}, ${dup.x} ${dup.y}`} fill="none" stroke="#ff6b6b" strokeWidth={px(2.5)} strokeDasharray={`${px(8)} ${px(6)}`} opacity={sprout * (1 - fold)} />
                {node(dup.x, dup.y, "planning-org/", { fill: "rgba(255,107,107,0.12)", text: "#ff9a9a", dashed: true, op: sprout * (1 - fold * 0.9), scale: 1 - 0.3 * fold })}
                <text x={dup.x + px(320)} y={dup.y + px(9)} fill="#ff9a9a" fontSize={px(22)} fontWeight={600} opacity={sprout * (1 - fold * 3)}>AI proposed</text>
              </g>
            )}
            <text x={kx + px(320)} y={kids[0].y + px(9)} fill={C.accT} fontSize={px(22)} fontWeight={600} opacity={glow}>shipped</text>
          </svg>
          <Rise delay={196} style={{ flex: 1 }}>
            <div style={{ fontSize: px(28), color: C.mute, lineHeight: 1.45 }}>
              The domain already existed. A second name splits the language the business speaks. I check every plan against domain-driven design before it ships.
            </div>
          </Rise>
        </div>
      </Frame>
    </Scene>
  );
}
