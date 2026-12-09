"use client";
import { useId, useRef, useState } from "react";

// A list that shows the first few points, then a "Show more" button that always
// sits underneath the last visible item. Without JavaScript every point shows.
export default function MorePoints({ points, shown = 3 }: { points: string[]; shown?: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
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
