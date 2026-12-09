"use client";
import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";

// A list that shows the first few points, then a "Show more" button that always
// sits underneath the last visible item. Without JavaScript every point shows.
export default function MorePoints({ points, shown = 3 }: { points: string[]; shown?: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const toggle = () => {
    const closing = open;
    flushSync(() => setOpen(!open));
    if (!closing || !btn.current) return;
    // Collapsing removes points above the button. Only if that leaves the button
    // off the top of the screen, jump (no animation) so it sits just below the nav.
    const top = btn.current.getBoundingClientRect().top;
    if (top < 72) {
      const html = document.documentElement;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, window.scrollY + top - 120);
      html.style.scrollBehavior = prev;
    }
  };

  // Phones show the first `shown` points; wide screens (two columns) show one full row.
  const cls = (i: number) => (i < Math.min(shown, 2) ? undefined : i < shown ? "wide-extra" : "extra");
  const hasMore = points.length > Math.min(shown, 2);

  return (
    <div className={`detail${open ? " open" : ""}${points.length > shown ? " has-more" : ""}`}>
      <ul id={id}>{points.map((p, i) => <li key={p} className={cls(i)}>{p}</li>)}</ul>
      {hasMore && (
        <button ref={btn} type="button" className="more-btn" aria-expanded={open} aria-controls={id} onClick={toggle}>
          {open ? "Show less" : "Show more"}<span aria-hidden="true">{open ? " −" : " +"}</span>
        </button>
      )}
    </div>
  );
}
