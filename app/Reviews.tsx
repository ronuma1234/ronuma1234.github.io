"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import SketchAvatar from "./SketchAvatar";

type Review = { head: string; em?: string; org: string; q: string; who: string; role: string; prev: string; ini: "TD" | "AK" | "AD" };

// Horizontal, scroll-snapped review cards. Swipe/trackpad scroll natively; the
// arrow buttons and arrow keys move one card. Only the track scrolls, never the page.
export default function Reviews({ items }: { items: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".rev");
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(t).columnGap || "0") : t.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="revs" aria-roledescription="carousel" aria-label="Reviews">
      <div
        className="rev-track"
        ref={track}
        onScroll={update}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}
      >
        {items.map((r, i) => (
          <figure className="rev" role="group" aria-roledescription="slide" aria-label={`Review ${i + 1} of ${items.length}`} key={r.who}>
            <p className="rev-org">{r.org}</p>
            <p className="rev-head">{r.head}</p>
            <blockquote><p>“{r.em && r.q.includes(r.em)
              ? <>{r.q.split(r.em)[0]}<strong className="rev-em">{r.em}</strong>{r.q.split(r.em).slice(1).join(r.em)}</>
              : r.q}”</p></blockquote>
            <figcaption>
              <SketchAvatar initials={r.ini} />
              <span className="who"><strong>{r.who}</strong><span>{r.role}</span><span>{r.prev}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wrap rev-nav">
        <button type="button" className="rev-btn" aria-label="Previous review" disabled={edge.start} onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6" /></svg>
        </button>
        <button type="button" className="rev-btn" aria-label="Next review" disabled={edge.end} onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
