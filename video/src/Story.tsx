import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { scenes, TOTAL } from "./timeline";
import { Backdrop, C, Chip, Counter, Eyebrow, MONO, Rise, Scene, Words, ease, useLayout, useProgress, useSpring } from "./ui";

/** Centred content column with safe margins for both frames. */
function Frame({ children, align = "left", style }: { children: React.ReactNode; align?: "left" | "center"; style?: React.CSSProperties }) {
  const { pick, px } = useLayout();
  return (
    <AbsoluteFill
      style={{
        padding: pick(`${px(110)}px ${px(170)}px`, `${px(120)}px ${px(80)}px`),
        display: "flex", flexDirection: "column", justifyContent: "center",
        alignItems: align === "center" ? "center" : "stretch", textAlign: align, ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

// 1. Cold open --------------------------------------------------------------
function Open({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const cols = pick(16, 9), rows = pick(7, 9);
  const target = pick(11 + 4 * 16, 6 + 6 * 9);
  const found = useSpring(96);
  const scan = interpolate(f, [20, 110], [-0.1, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene dur={dur}>
      {/* field of dots; the scan line finds the one others walk past */}
      <AbsoluteFill style={{ display: "grid", placeItems: "center", opacity: 0.9 }}>
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: `repeat(${cols}, ${px(64)}px)`, gridAutoRows: px(64) }}>
          {Array.from({ length: cols * rows }).map((_, i) => {
            const isT = i === target;
            const col = i % cols;
            const lit = Math.max(0, 1 - Math.abs(scan * cols - col) / 1.6);
            const base = 0.12 + lit * 0.35;
            return (
              <div key={i} style={{ display: "grid", placeItems: "center" }}>
                <div style={{
                  width: px(isT ? 10 + 6 * found : 8), height: px(isT ? 10 + 6 * found : 8), borderRadius: 99,
                  background: isT && found > 0.02 ? C.blue : `rgba(255,255,255,${base})`,
                  boxShadow: isT ? `0 0 0 ${px(14 * found)}px rgba(10,102,255,${0.25 * found}), 0 0 ${px(50 * found)}px rgba(10,102,255,${0.7 * found})` : undefined,
                }} />
              </div>
            );
          })}
          <div style={{
            position: "absolute", top: -px(30), bottom: -px(30), width: 2, left: `${scan * 100}%`,
            background: `linear-gradient(transparent, ${C.acc}, transparent)`, opacity: scan > 0 && scan < 1 ? 0.8 : 0,
            boxShadow: `0 0 ${px(24)}px ${C.acc}`,
          }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 45% at 50% 50%, rgba(0,0,0,0.85), rgba(0,0,0,0) 100%)" }} />
      <Frame align="center">
        <Words text="Most problems hide in plain sight." delay={8} size={px(pick(96, 84))} weight={700} />
        <div style={{ height: px(26) }} />
        <Words text="I go looking for them." delay={104} size={px(pick(96, 84))} weight={700} color={C.accT} />
      </Frame>
      {portrait ? null : null}
    </Scene>
  );
}

// 2. Name ---------------------------------------------------------------------
function Name({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const img = useSpring(4);
  const zoom = interpolate(f, [0, dur], [1.08, 1.0]);
  const imgBox = (
    <div style={{
      width: pick(px(740), px(900)), aspectRatio: "3 / 2", borderRadius: px(36), overflow: "hidden", flex: "none",
      boxShadow: "0 40px 120px -30px rgba(10,102,255,0.45)", opacity: img, transform: `scale(${0.94 + 0.06 * img})`,
    }}>
      <Img src={staticFile("robert-colour.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
    </div>
  );
  const text = (
    <div style={{ flex: 1, textAlign: portrait ? "center" : "left" }}>
      <Words text="Robert Onuma." delay={18} size={px(pick(112, 116))} weight={800} tracking={-0.05} lineHeight={1} />
      <div style={{ height: px(20) }} />
      <Words text="I fix what others miss." delay={44} size={px(pick(60, 62))} weight={600} tracking={-0.03} hl={["miss"]} mark="miss" markAt={84} />
      <Rise delay={110}>
        <div style={{ marginTop: px(40), fontSize: px(30), color: C.mute, fontWeight: 500 }}>Where product, delivery and engineering meet.</div>
      </Rise>
    </div>
  );
  return (
    <Scene dur={dur}>
      <Frame>
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", alignItems: "center", gap: px(pick(80, 70)) }}>
          {imgBox}
          {text}
        </div>
      </Frame>
    </Scene>
  );
}

// 3. Foundations ---------------------------------------------------------------
function Foundations({ dur }: { dur: number }) {
  const { px, pick, portrait } = useLayout();
  const line = useProgress(60, 90);
  const steps = [
    { y: "2020–23", t: "BSc Computer Science", s: "First-class · Liverpool" },
    { y: "2023–24", t: "MSc Advanced Software Engineering", s: "Merit · King's College London" },
    { y: "2024–25", t: "MSc Computational Finance", s: "Merit · King's College London" },
  ];
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>Built on</Eyebrow>
        <Words text="Learn the machine." delay={8} size={px(pick(100, 92))} />
        <Words text="Then learn the money." delay={24} size={px(pick(100, 92))} color={C.accT} />
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(70, 50)), marginTop: px(pick(70, 64)), alignItems: portrait ? "stretch" : "flex-end" }}>
          {/* timeline */}
          <div style={{ flex: 1.6, position: "relative" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: px(14), height: 3, background: C.line }} />
            <div style={{ position: "absolute", left: 0, width: `${line * 100}%`, top: px(14), height: 3, background: C.acc, boxShadow: `0 0 ${px(16)}px ${C.acc}` }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: px(24) }}>
              {steps.map((s, i) => {
                const k = useSpring(66 + i * 30);
                return (
                  <div key={s.t} style={{ opacity: k, transform: `translateY(${(1 - k) * px(16)}px)` }}>
                    <div style={{ width: px(30), height: px(30), borderRadius: 99, background: i === 2 ? C.blue : C.text, transform: `scale(${k})`, boxShadow: i === 2 ? `0 0 0 ${px(8)}px rgba(10,102,255,0.25)` : undefined }} />
                    <div style={{ marginTop: px(26), fontSize: px(22), color: C.mute, fontWeight: 600 }}>{s.y}</div>
                    <div style={{ marginTop: px(6), fontSize: px(pick(30, 28)), fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{s.t}</div>
                    <div style={{ marginTop: px(8), fontSize: px(22), color: C.mute }}>{s.s}</div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* trial stat */}
          <Rise delay={170} style={{ flex: 1 }}>
            <div style={{ background: C.tile, borderRadius: px(32), padding: px(40) }}>
              <div style={{ fontSize: px(120), fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: C.accT }}><Counter to={96} delay={176} suf="%" /></div>
              <div style={{ marginTop: px(14), fontSize: px(26), lineHeight: 1.4 }}>of a 50-person trial backed SustainabilityCoin, the token I built and tested.</div>
            </div>
          </Rise>
        </div>
      </Frame>
    </Scene>
  );
}

// 4. Captify --------------------------------------------------------------------
function Captify({ dur }: { dur: number }) {
  const { px, pick, portrait } = useLayout();
  const before = useProgress(80, 30);
  const shrink = useProgress(140, 40, Easing.inOut(Easing.cubic));
  const after = 1 - shrink * 0.94;
  const big = useSpring(176);
  const bar = (label: string, val: string, w: number, acc: boolean, k: number) => (
    <div style={{ opacity: k }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: px(24), color: C.mute, fontWeight: 600, marginBottom: px(10) }}>
        <span>{label}</span><span style={{ color: acc ? C.accT : C.text }}>{val}</span>
      </div>
      <div style={{ height: px(34), borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${w * 100}%`, borderRadius: 99, background: acc ? C.blue : "rgba(255,255,255,0.32)", boxShadow: acc ? `0 0 ${px(26)}px rgba(10,102,255,0.6)` : undefined }} />
      </div>
    </div>
  );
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
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(80, 56)), alignItems: portrait ? "stretch" : "center", marginTop: px(70) }}>
          <div style={{ flex: 1.4, display: "grid", gap: px(34) }}>
            {bar("Before", "~1 work day", before, false, before)}
            {bar("After", shrink > 0.6 ? "minutes" : "…", before * after, true, before)}
          </div>
          <div style={{ flex: 1, opacity: big, transform: `scale(${0.9 + 0.1 * big})`, transformOrigin: "left center" }}>
            <div style={{ fontSize: px(pick(170, 150)), fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: C.accT }}><Counter to={92} delay={176} suf="%" /></div>
            <div style={{ fontSize: px(30), fontWeight: 600, marginTop: px(8) }}>faster sales collateral</div>
          </div>
        </div>
      </Frame>
    </Scene>
  );
}

// 5. Foresight ------------------------------------------------------------------
function Foresight({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const nodes = useSpring(60);
  const cut = useProgress(140, 24);
  const pipe = useProgress(170, 36);
  const save = useSpring(210);
  const box = (title: string, sub: string, style?: React.CSSProperties) => (
    <div style={{ background: C.tile, borderRadius: px(26), padding: `${px(26)}px ${px(30)}px`, minWidth: px(260), textAlign: "center", ...style }}>
      <div style={{ fontSize: px(30), fontWeight: 700, letterSpacing: "-0.02em" }}>{title}</div>
      <div style={{ fontSize: px(21), color: C.mute, marginTop: px(6) }}>{sub}</div>
    </div>
  );
  // packets travelling along the new pipeline
  const packets = Array.from({ length: 5 }).map((_, i) => ((f - 200) / 45 + i / 5) % 1);
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>Foresight Group · Founding Data Analyst</Eyebrow>
        <Words text="The £20k-a-month leak." delay={8} size={px(pick(116, 100))} weight={800} tracking={-0.045} hl={["£20k-a-month"]} />
        <Rise delay={34}>
          <div style={{ fontSize: px(pick(34, 32)), color: C.mute, fontWeight: 500, lineHeight: 1.35, marginTop: px(22), maxWidth: px(1250) }}>
            Investor data ran through an outside vendor. I spotted it, pitched the fix, and built the pipeline that replaced it.
          </div>
        </Rise>
        <div style={{ position: "relative", marginTop: px(pick(80, 70)), opacity: nodes, transform: `translateY(${(1 - nodes) * px(20)}px)` }}>
          <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", alignItems: "center", justifyContent: "space-between", gap: px(30) }}>
            {box("Salesforce", "CRM")}
            <div style={{ position: "relative", flex: 1, alignSelf: "stretch", display: "grid", placeItems: "center", minHeight: px(portrait ? 260 : 140) }}>
              {/* old route through the vendor */}
              <div style={{ position: "absolute", left: portrait ? "50%" : 0, right: portrait ? undefined : 0, top: portrait ? 0 : "50%", bottom: portrait ? 0 : undefined, width: portrait ? 2 : undefined, height: portrait ? undefined : 2, background: C.line, opacity: 1 - cut }} />
              <div style={{ position: "relative", opacity: 1 - 0.75 * cut, transform: `translateY(${portrait ? 0 : -cut * px(80)}px) translateX(${portrait ? -cut * px(250) : 0}px) scale(${1 - 0.12 * cut})` }}>
                {box("Outside vendor", "£20,000 / month", { background: "#26262a", boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.08)" })}
                <div style={{ position: "absolute", left: -px(10), right: -px(10), top: "50%", height: px(4), background: C.text, transformOrigin: "left", transform: `scaleX(${cut}) rotate(-4deg)`, borderRadius: 4 }} />
              </div>
              {/* new direct pipeline */}
              <div style={{
                position: "absolute", left: portrait ? "50%" : 0, top: portrait ? 0 : "50%",
                width: portrait ? 4 : `${pipe * 100}%`, height: portrait ? `${pipe * 100}%` : 4,
                marginLeft: portrait ? -2 : 0, marginTop: portrait ? 0 : -2, background: C.acc, boxShadow: `0 0 ${px(18)}px ${C.acc}`, borderRadius: 4,
              }} />
              {pipe >= 1 && packets.map((p, i) => (
                <div key={i} style={{
                  position: "absolute", width: px(12), height: px(12), borderRadius: 99, background: "#fff", boxShadow: `0 0 ${px(12)}px ${C.acc}`,
                  left: portrait ? "50%" : `${p * 100}%`, top: portrait ? `${p * 100}%` : "50%", marginLeft: -px(6), marginTop: -px(6),
                }} />
              ))}
              <div style={{ position: "absolute", [portrait ? "left" : "top"]: portrait ? "calc(50% + 24px)" : "calc(50% + 26px)", opacity: pipe, fontSize: px(22), color: C.accT, fontWeight: 600, fontFamily: MONO, whiteSpace: "nowrap", ...(portrait ? { top: "50%", transform: "translateY(-50%)" } : { left: "50%", transform: "translateX(-50%)" }) } as React.CSSProperties}>
                in-house ETL · Python · SQL
              </div>
            </div>
            {box("eFront", "Fund admin")}
          </div>
        </div>
        <Rise delay={210} style={{ marginTop: px(pick(60, 50)) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: px(20), flexWrap: "wrap", justifyContent: portrait ? "center" : "flex-start", opacity: save }}>
            <span style={{ fontSize: px(pick(110, 96)), fontWeight: 800, letterSpacing: "-0.05em", color: C.accT, lineHeight: 1 }}>£<Counter to={20} delay={212} dur={34} />k</span>
            <span style={{ fontSize: px(32), fontWeight: 600 }}>saved every month</span>
          </div>
        </Rise>
      </Frame>
    </Scene>
  );
}

// 6. Checkout.com ---------------------------------------------------------------
function Checkout({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick, portrait } = useLayout();
  const flowSteps = ["Request", "Impact", "Review", "Approved"];
  const phase2 = 200;
  const p1out = interpolate(f, [phase2 - 14, phase2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2in = interpolate(f, [phase2, phase2 + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const sq = (n: number, on: number, delay: number) => {
    const p = useProgress(delay, 50);
    const lit = Math.round(n - (n - on) * p);
    return (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(6, ${px(26)}px)`, gap: px(8), marginTop: px(20) }}>
        {Array.from({ length: n }).map((_, i) => (
          <div key={i} style={{ width: px(26), height: px(26), borderRadius: px(6), background: i < lit ? "#ff9f6b" : "rgba(77,141,255,0.55)", boxShadow: i < lit ? "0 0 12px rgba(255,159,107,0.45)" : undefined }} />
        ))}
      </div>
    );
  };
  const stat = (big: React.ReactNode, label: string, extra: React.ReactNode, d: number) => {
    const k = useSpring(phase2 + d);
    return (
      <div style={{ flex: 1, background: C.tile, borderRadius: px(32), padding: px(pick(40, 28)), opacity: k, transform: `translateY(${(1 - k) * px(30)}px)` }}>
        <div style={{ fontSize: px(pick(104, 72)), fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: C.accT, whiteSpace: "nowrap" }}>{big}</div>
        <div style={{ fontSize: px(25), lineHeight: 1.35, marginTop: px(14) }}>{label}</div>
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
        <div style={{ position: "relative", marginTop: px(pick(70, 48)), minHeight: px(pick(330, 640)) }}>
          {/* phase 1: the approval product */}
          <div style={{ position: "absolute", inset: 0, opacity: p1out }}>
            <Rise delay={50}>
              <div style={{ fontSize: px(pick(34, 32)), color: C.mute, fontWeight: 500, lineHeight: 1.35, maxWidth: px(1200) }}>
                I built an organisation-wide approval product, used by senior leaders and the C-suite.
              </div>
            </Rise>
            <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", alignItems: portrait ? "stretch" : "center", gap: px(pick(18, 14)), marginTop: px(46) }}>
              {flowSteps.map((s, i) => {
                const k = useSpring(80 + i * 16);
                const last = i === flowSteps.length - 1;
                return (
                  <React.Fragment key={s}>
                    <div style={{
                      opacity: k, transform: `scale(${0.85 + 0.15 * k})`, padding: `${px(22)}px ${px(30)}px`, borderRadius: px(22), fontSize: px(28), fontWeight: 700,
                      background: last ? C.blue : C.tile, color: C.text, display: "flex", alignItems: "center", gap: px(12), flex: portrait ? undefined : 1, justifyContent: "center",
                      boxShadow: last ? `0 0 ${px(40)}px rgba(10,102,255,${0.55 * k})` : undefined,
                    }}>
                      {last && <svg width={px(30)} height={px(30)} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - useProgress(150, 20)} /></svg>}
                      {s}
                    </div>
                    {!last && !portrait && <div style={{ width: px(40), height: 3, background: C.acc, opacity: k, transformOrigin: "left", transform: `scaleX(${k})` }} />}
                  </React.Fragment>
                );
              })}
            </div>
            <Rise delay={140} style={{ marginTop: px(34) }}>
              {["TypeScript", "Next.js", "PostgreSQL", "AWS Bedrock", "Python", "Gemini"].map((t) => <Chip key={t}>{t}</Chip>)}
            </Rise>
          </div>
          {/* phase 2: the delivery results */}
          <div style={{ position: "absolute", inset: 0, opacity: p2in, display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(24, 16)) }}>
            {stat(<><Counter from={4} to={0} delay={phase2 + 30} dur={40} /></>, "off-track deliverables, down from 4, across three launches", sq(4, 0, phase2 + 30), 6)}
            {stat(<><Counter from={12} to={3} delay={phase2 + 50} dur={50} /></>, "at-risk deliverables, down from 12", sq(12, 3, phase2 + 50), 20)}
            {stat(<Counter to={100} delay={phase2 + 70} dur={50} suf="%" />, "tracking coverage of eligible strategic initiatives", null, 34)}
          </div>
        </div>
      </Frame>
    </Scene>
  );
}

// 7. AI ------------------------------------------------------------------------
function AI({ dur }: { dur: number }) {
  const f = useCurrentFrame();
  const { px, pick } = useLayout();
  const card = useSpring(70);
  const typed = (s: string, d: number, cps = 1.4) => s.slice(0, Math.max(0, Math.floor((f - d) * cps)));
  const strike = useProgress(140, 16);
  const ship = useSpring(160);
  const a = "domains/planning-org/", b = "domains/org-structure/";
  const row = (k: string, v: React.ReactNode, style?: React.CSSProperties) => (
    <div style={{ display: "flex", gap: px(30), alignItems: "baseline", flexWrap: "wrap", ...style }}>
      <span style={{ width: px(210), fontSize: px(22), color: C.mute, fontWeight: 600, fontFamily: "inherit", flex: "none" }}>{k}</span>
      <span style={{ fontFamily: MONO, fontSize: px(pick(40, 34)), position: "relative" }}>{v}</span>
    </div>
  );
  return (
    <Scene dur={dur}>
      <Frame>
        <Eyebrow delay={4}>How I work with AI</Eyebrow>
        <Words text="AI builds fast." delay={8} size={px(pick(96, 84))} />
        <Words text="I make sure it builds the right thing." delay={24} size={px(pick(96, 84))} color={C.accT} />
        <div style={{ marginTop: px(64), background: C.tile, borderRadius: px(30), padding: px(pick(46, 38)), opacity: card, transform: `translateY(${(1 - card) * px(30)}px)`, maxWidth: px(1300) }}>
          {row("AI proposed", (
            <span style={{ color: strike > 0 ? C.mute : C.text }}>
              {typed(a, 82)}
              <span style={{ position: "absolute", left: 0, top: "52%", height: px(4), width: `${strike * 100}%`, background: "#ff6b6b", borderRadius: 4 }} />
            </span>
          ))}
          <div style={{ height: 1, background: C.line, margin: `${px(26)}px 0` }} />
          {row("Shipped", <span style={{ color: C.accT, opacity: ship }}>{typed(b, 166)}</span>)}
          <Rise delay={200}>
            <div style={{ marginTop: px(30), fontSize: px(26), color: C.mute, lineHeight: 1.4 }}>The domain already existed. A second name splits the language the business speaks. I check every plan against domain-driven design before it ships.</div>
          </Rise>
        </div>
      </Frame>
    </Scene>
  );
}

// 8. Quote ---------------------------------------------------------------------
function Quote({ dur }: { dur: number }) {
  const { px, pick } = useLayout();
  const mark = useSpring(2);
  return (
    <Scene dur={dur}>
      <Frame align="center">
        <div style={{ fontSize: px(240), lineHeight: 0.7, fontWeight: 700, fontFamily: "Georgia, 'Times New Roman', serif", color: C.acc, opacity: mark, transform: `scale(${0.7 + 0.3 * mark})`, height: px(110) }}>“</div>
        <Words text="He always gave it his all." delay={10} size={px(pick(104, 92))} weight={700} />
        <Rise delay={60}>
          <div style={{ fontSize: px(pick(34, 32)), color: C.mute, lineHeight: 1.45, maxWidth: px(1150), marginTop: px(34), fontWeight: 500 }}>
            “…with great attitude to learn and adapt even though we threw many different challenges at him.”
          </div>
        </Rise>
        <Rise delay={100}>
          <div style={{ marginTop: px(46), fontSize: px(30), fontWeight: 700 }}>Thomas Dobereiner</div>
          <div style={{ marginTop: px(6), fontSize: px(24), color: C.mute }}>Head of Strategy & Operations, Checkout.com</div>
        </Rise>
      </Frame>
    </Scene>
  );
}

// 9. End card ------------------------------------------------------------------
function End({ dur }: { dur: number }) {
  const { px, pick, portrait } = useLayout();
  const pill = useSpring(120);
  const words = ["Product.", "Delivery.", "Engineering."];
  return (
    <Scene dur={dur + 20 /* no fade-out: the video ends on this card */}>
      <Frame align="center">
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row", gap: px(pick(30, 6)), justifyContent: "center" }}>
          {words.map((w, i) => <Words key={w} text={w} delay={6 + i * 16} size={px(pick(112, 110))} weight={800} tracking={-0.05} color={i === 2 ? C.accT : C.text} />)}
        </div>
        <Rise delay={64}>
          <div style={{ marginTop: px(34), fontSize: px(pick(52, 50)), fontWeight: 600, letterSpacing: "-0.03em" }}>I fix what others miss.</div>
        </Rise>
        <div style={{ marginTop: px(58), opacity: pill, transform: `translateY(${(1 - pill) * px(20)}px)`, display: "flex", flexDirection: portrait ? "column" : "row", gap: px(20), alignItems: "center" }}>
          <span style={{ background: C.blue, color: "#fff", fontWeight: 600, fontSize: px(30), padding: `${px(18)}px ${px(38)}px`, borderRadius: 99, boxShadow: "0 16px 50px -10px rgba(10,102,255,0.7)" }}>Available January 2027</span>
          <span style={{ fontSize: px(30), fontWeight: 600, color: C.mute }}>robertonuma.com</span>
        </div>
      </Frame>
    </Scene>
  );
}

const map = { open: Open, name: Name, foundations: Foundations, captify: Captify, foresight: Foresight, checkout: Checkout, ai: AI, quote: Quote, end: End };

export const Story: React.FC<{ music?: boolean }> = ({ music = true }) => {
  let t = 0;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Backdrop />
      {scenes.map((s) => {
        const from = t; t += s.dur;
        const Comp = map[s.id];
        return (
          <Sequence key={s.id} from={from} durationInFrames={s.id === "end" ? TOTAL - from : s.dur} name={s.id}>
            <Comp dur={s.dur} />
          </Sequence>
        );
      })}
      {music && <Audio src={staticFile("music.wav")} />}
    </AbsoluteFill>
  );
};
