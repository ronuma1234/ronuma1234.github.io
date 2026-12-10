"use client";
import { useEffect, useRef, useState } from "react";

const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";
const V = `${BP}/video`;
// Two cuts of the same film: 16:9 for wide screens, 4:5 for phones held upright.
const cuts = {
  wide: { src: `${V}/story-1280.mp4`, poster: `${V}/poster-1280.jpg` },
  tall: { src: `${V}/story-720x900.mp4`, poster: `${V}/poster-720x900.jpg` },
};

type State = "idle" | "playing" | "paused" | "ended";

/** The 90-second story film that opens the page. Autoplays muted, never with sound until asked. */
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>("idle");
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);
  const [cc, setCc] = useState(false);
  const [ask, setAsk] = useState(false); // show the big play button (reduced motion, data saver, or autoplay refused)
  const wanted = useRef(true); // false once the visitor pauses; we never fight them

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const tall = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
    const cut = tall ? cuts.tall : cuts.wide;
    v.poster = cut.poster;
    v.src = cut.src;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (still || saveData) { wanted.current = false; v.preload = "none"; setAsk(true); return; }
    v.play().catch(() => { setState("paused"); setAsk(true); });

    // Pause while off-screen, carry on when back (unless the visitor paused or it finished).
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { if (!v.paused) v.pause(); }
      else if (wanted.current && v.paused && !v.ended) v.play().catch(() => {});
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const v = () => ref.current!;
  const toggleSound = () => {
    const el = v();
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted && (el.paused || el.ended)) { if (el.ended) el.currentTime = 0; wanted.current = true; el.play(); }
  };
  const toggleCc = () => {
    const t = v().textTracks[0];
    if (!t) return;
    t.mode = t.mode === "showing" ? "hidden" : "showing";
    setCc(t.mode === "showing");
  };
  const togglePlay = () => {
    const el = v();
    if (el.ended) { el.currentTime = 0; wanted.current = true; el.play(); return; }
    if (el.paused) { wanted.current = true; el.play(); } else { wanted.current = false; el.pause(); }
  };
  const skip = () => {
    const el = v();
    if (!el.paused) { wanted.current = false; el.pause(); }
    document.getElementById("top")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const playLabel = state === "ended" ? "Replay" : state === "playing" ? "Pause" : "Play";

  return (
    <section className="film" id="film" aria-label="Robert's story in 90 seconds">
      <div className="film-inner">
        <picture className="film-poster">
          <source media="(max-aspect-ratio: 1/1)" srcSet={cuts.tall.poster} />
          <img src={cuts.wide.poster} alt="" fetchPriority="high" />
        </picture>
        <video
          ref={ref}
          className={ready ? "on" : undefined}
          muted
          playsInline
          preload="metadata"
          aria-describedby="film-desc"
          onPlaying={() => { setState("playing"); setReady(true); setAsk(false); }}
          onPause={(e) => setState(e.currentTarget.ended ? "ended" : "paused")}
          onEnded={() => setState("ended")}
        >
          <track kind="captions" srcLang="en" label="English" src={`${V}/captions.vtt`} />
        </video>
        <p id="film-desc" className="sr-only">
          A short film with a narrator, music and on-screen text. Most problems hide in plain sight; Robert goes looking for them.
          He holds a first-class BSc in Computer Science and two MScs from King&apos;s College London. At Captify, nobody asked,
          but he built a tool that made sales decks 92% faster. At Foresight Group he replaced a £20,000-a-month vendor with an
          in-house pipeline. At Checkout.com he was hired as an analyst and trusted with the product: an approval product used
          up to the C-suite, off-track deliverables from 4 to 0, at-risk from 12 to 3. He makes sure AI builds the right thing.
          Thomas Dobereiner of Checkout.com: &ldquo;Robert was a very strong member of our team.&rdquo; Product, delivery, engineering. Available January 2027.
        </p>

        {ask && (
          <button type="button" className="film-play" onClick={togglePlay}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
            <span>Watch my story <small>90 seconds</small></span>
          </button>
        )}

        <div className="film-ctl">
          <button type="button" className="fbtn" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
            {muted ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M17 9l5 6M22 9l-5 6" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" /></svg>
            )}
            <span className="hide-sm">{muted ? "Sound on" : "Sound off"}</span>
          </button>
          <button type="button" className="fbtn" onClick={toggleCc} aria-pressed={cc} aria-label={cc ? "Hide captions" : "Show captions"}>
            <span className="cc">CC</span>
          </button>
          <button type="button" className="fbtn" onClick={togglePlay} aria-label={playLabel}>
            {state === "playing" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
            ) : state === "ended" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8H8" /><path d="M10 1L7 4l3 3" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" className="fill" /></svg>
            )}
            <span className="hide-sm">{playLabel}</span>
          </button>
        </div>

        <button type="button" className="film-skip" onClick={skip}>
          <span>{state === "ended" ? <>Explore<span className="hide-xs"> the site</span></> : <>Skip<span className="hide-xs"> to the site</span></>}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </div>
    </section>
  );
}
