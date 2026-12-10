import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { scenes, speech, TOTAL } from "./timeline";
import { Backdrop, C, Counter, Eyebrow, Frame, MONO, Rise, Scene, Words, useLayout, useProgress, useSpring } from "./ui";
import { AI, Captify, Checkout, Foundations, Name, Orbits } from "./scenes";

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
                {/* money dripping out of the vendor until the cut */}
                {Array.from({ length: 6 }).map((_, i) => {
                  const t = ((f - 50 + i * 9) % 54) / 54;
                  const on = f > 50 && cut < 0.5;
                  return <div key={i} style={{ position: "absolute", left: `${22 + (i * 13) % 60}%`, top: `calc(100% + ${t * px(110)}px)`, opacity: on ? (1 - t) * 0.9 : 0,
                    fontSize: px(26), fontWeight: 800, color: "#ff9f6b" }}>£</div>;
                })}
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

// 8. Quote ---------------------------------------------------------------------
function Quote({ dur }: { dur: number }) {
  const { px, pick } = useLayout();
  const mark = useSpring(2);
  return (
    <Scene dur={dur}>
      <Frame align="center">
        <div style={{ fontSize: px(240), lineHeight: 0.7, fontWeight: 700, fontFamily: "Georgia, 'Times New Roman', serif", color: C.acc, opacity: mark, transform: `scale(${0.7 + 0.3 * mark})`, height: px(110) }}>“</div>
        <Words text="A very strong member of our team." delay={10} size={px(pick(86, 84))} weight={700} hl={["very", "strong"]} mark="strong" markAt={50} />
        <Rise delay={60}>
          <div style={{ fontSize: px(pick(34, 32)), color: C.mute, lineHeight: 1.45, maxWidth: px(1150), marginTop: px(34), fontWeight: 500 }}>
            “…he always gave it his all, with great attitude to learn and adapt even though we threw many different challenges at him.”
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
      <AbsoluteFill style={{ display: "grid", placeItems: "center", opacity: 0.18 }}><Orbits size={px(pick(1300, 1000))} labels={false} speed={0.6} /></AbsoluteFill>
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

export const Story: React.FC<{ music?: boolean; voice?: boolean }> = ({ music = true, voice = true }) => {
  let t = 0;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Backdrop />
      {scenes.map((s) => {
        const from = t; t += s.dur;
        const Comp = map[s.id] as React.FC<{ dur: number }>;
        return (
          <Sequence key={s.id} from={from} durationInFrames={s.id === "end" ? TOTAL - from : s.dur} name={s.id}>
            <Comp dur={s.dur} />
          </Sequence>
        );
      })}
      {/* narrator, one clip per scene */}
      {voice && (() => {
        let t0 = 0;
        return scenes.map((s) => {
          const from = t0 + s.voStart; t0 += s.dur;
          return <Sequence key={`vo-${s.id}`} from={from} durationInFrames={s.voFrames + 6} name={`vo-${s.id}`}><Audio src={staticFile(`vo/${s.id}.wav`)} volume={1} /></Sequence>;
        });
      })()}
      {/* music dips under the narrator and comes back up between lines */}
      {music && <Audio src={staticFile("music.wav")} volume={(f) => {
        if (!voice) return 0.5;
        let d = 0;
        for (const [a, b] of speech) d = Math.max(d, interpolate(f, [a - 10, a, b, b + 20], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
        return 0.45 - 0.33 * d; // ~0.12 under the voice, 0.45 between lines
      }} />}
    </AbsoluteFill>
  );
};
