"use client";
import { useId, useRef, useState } from "react";

// A list that shows the first few points, then a "Show more" button that always
// sits underneath the last visible item. Without JavaScript every point shows.
export default function MorePoints({ points, shown = 3 }: { points: string[]; shown?: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const first = points.slice(0, shown), rest = points.slice(shown);

  const toggle = () => {
    const closing = open;
    const before = btn.current?.getBoundingClientRect().top ?? 0;
    setOpen(!open);
    if (closing) {
      // Keep the button where the reader's eye is, instead of the page jumping.
      requestAnimationFrame(() => {
        const after = btn.current?.getBoundingClientRect().top ?? 0;
        if (after !== before) window.scrollBy({ top: after - before, behavior: "instant" as ScrollBehavior });
      });
    }
  };

  return (
    <div className="detail">
      <ul>{first.map((p) => <li key={p}>{p}</li>)}</ul>
      {rest.length > 0 && (
        <>
          <ul id={id} className={`more-list${open ? " open" : ""}`}>
            {rest.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <button ref={btn} type="button" className="more-btn" aria-expanded={open} aria-controls={id} onClick={toggle}>
            {open ? "Show less" : "Show more"}<span aria-hidden="true">{open ? " −" : " +"}</span>
          </button>
        </>
      )}
    </div>
  );
}
