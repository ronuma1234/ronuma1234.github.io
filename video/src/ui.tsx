import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: SANS } = loadInter("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: MONO } = loadMono("normal", { weights: ["500"], subsets: ["latin"] });

// Night palette from the site
export const C = {
  bg: "#000000",
  bg2: "#101011",
  tile: "#1c1c1e",
  text: "#f5f5f7",
  mute: "#a1a1a6",
  line: "#38383b",
  acc: "#4d8dff",
  accT: "#6aa1ff",
  blue: "#0a66ff",
};

export const ease = Easing.bezier(0.2, 0.7, 0.2, 1);

/** Layout helper: one design, two frames (16:9 and 4:5). */
export function useLayout() {
  const { width, height } = useVideoConfig();
  const portrait = height > width;
  const u = portrait ? width / 1080 : height / 1080;
  const pick = <T,>(land: T, port: T) => (portrait ? port : land);
  return { portrait, u, width, height, pick, px: (n: number) => n * u };
}

/** 0→1 between two frames, eased. */
export function useProgress(from: number, dur: number, e = ease) {
  const f = useCurrentFrame();
  return interpolate(f, [from, from + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
}

export function useSpring(delay: number, config = { damping: 200, mass: 0.6 }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config });
}

/** Wraps a scene: fades and lifts in, fades out at the end. */
export function Scene({ dur, children, style }: { dur: number; children: React.ReactNode; style?: React.CSSProperties }) {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const outP = interpolate(f, [dur - 14, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const { px } = useLayout();
  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(inP, outP),
        transform: `translateY(${(1 - inP) * px(18) - (1 - outP) * px(10)}px)`,
        filter: outP < 1 ? `blur(${(1 - outP) * 6}px)` : undefined,
        fontFamily: SANS,
        color: C.text,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

/** Headline that rises in word by word behind a mask. */
export function Words({
  text, delay = 0, stagger = 3, size, weight = 700, color = C.text, hl = [], hlColor = C.accT, style, lineHeight = 1.06, tracking = -0.035, mark, markAt = 0,
}: {
  text: string; delay?: number; stagger?: number; size: number; weight?: number; color?: string;
  hl?: string[]; hlColor?: string; style?: React.CSSProperties; lineHeight?: number; tracking?: number;
  /** a word to underline with a hand-drawn stroke, drawn from frame markAt */
  mark?: string; markAt?: number;
}) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ fontSize: size, fontWeight: weight, lineHeight, letterSpacing: `${tracking}em`, color, ...style }}>
      {words.map((w, i) => {
        const s = spring({ frame: f - delay - i * stagger, fps, config: { damping: 200, mass: 0.7 } });
        const clean = w.replace(/[.,:]/g, "");
        const m = mark === clean ? interpolate(f, [markAt, markAt + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease }) : 0;
        return (
          <span key={i} style={{ position: "relative", display: "inline-block", verticalAlign: "top" }}>
          {mark === clean && (
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" style={{ position: "absolute", left: "-4%", width: "86%", bottom: "-0.2em", height: "0.28em", overflow: "visible" }}>
              <path d="M4 14 Q 60 4 120 10 T 196 8" fill="none" stroke={C.acc} strokeWidth={6} strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - m} />
            </svg>
          )}
          <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${(1 - s) * 105}%)`,
                opacity: s > 0.01 ? 1 : 0,
                color: hl.includes(clean) ? hlColor : undefined,
              }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
          </span>
        );
      })}
    </div>
  );
}

/** Small fade-and-lift for supporting text. */
export function Rise({ delay = 0, children, style, dist = 24 }: { delay?: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number }) {
  const s = useSpring(delay);
  const { px } = useLayout();
  return <div style={{ opacity: s, transform: `translateY(${(1 - s) * px(dist)}px)`, ...style }}>{children}</div>;
}

export function Counter({ from = 0, to, delay, dur = 40, pre = "", suf = "" }: { from?: number; to: number; delay: number; dur?: number; pre?: string; suf?: string }) {
  const p = useProgress(delay, dur, Easing.out(Easing.quad));
  const v = Math.round(from + (to - from) * p);
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{pre}{v}{suf}</span>;
}

export function Eyebrow({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { px } = useLayout();
  return (
    <Rise delay={delay} dist={12}>
      <div style={{ fontSize: px(30), fontWeight: 600, color: C.accT, letterSpacing: "-0.01em", marginBottom: px(18) }}>{children}</div>
    </Rise>
  );
}

/** Persistent background: black with a slow blue glow that drifts per scene. */
export function Backdrop() {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const x = 50 + 22 * Math.sin(f / 260);
  const y = 40 + 14 * Math.cos(f / 330);
  const pulse = 0.17 + 0.04 * Math.sin(f / 50);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse ${Math.max(width, height) * 0.55}px ${Math.max(width, height) * 0.42}px at ${x}% ${y}%, rgba(10,102,255,${pulse}), rgba(10,102,255,0) 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
          backgroundSize: `${height / 12}px ${height / 12}px`,
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, #000 20%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, #000 20%, transparent 80%)",
        }}
      />
    </AbsoluteFill>
  );
}

export function Chip({ children, acc = false }: { children: React.ReactNode; acc?: boolean }) {
  const { px } = useLayout();
  return (
    <span
      style={{
        display: "inline-block", fontSize: px(22), fontWeight: 500, padding: `${px(8)}px ${px(18)}px`, borderRadius: 99,
        background: acc ? "rgba(77,141,255,0.16)" : "rgba(255,255,255,0.07)", color: acc ? C.accT : C.mute, marginRight: px(10), marginBottom: px(10),
      }}
    >
      {children}
    </span>
  );
}

/** Centred content column with safe margins for both frames. */
export function Frame({ children, align = "left", style }: { children: React.ReactNode; align?: "left" | "center"; style?: React.CSSProperties }) {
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

