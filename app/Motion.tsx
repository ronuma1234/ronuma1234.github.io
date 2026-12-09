"use client";
import { useEffect } from "react";

// One small client island for all motion: reveal-on-scroll, count-up figures,
// the chapter progress line and the active nav link. Content is fully rendered
// without it, so no-JS visitors and crawlers see everything.
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveal
    const reveal = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => (still ? el.classList.add("in") : reveal.observe(el)));

    // Count-up
    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.to), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
      const t0 = performance.now(), dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = pre + Math.round(to * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const counters = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { count(e.target as HTMLElement); counters.unobserve(e.target); } }),
      { threshold: 0.6 }
    );
    if (!still) document.querySelectorAll<HTMLElement>("[data-to]").forEach((el) => counters.observe(el));

    // Progress line + active chapter + active nav link
    const log = document.querySelector<HTMLElement>(".chs");
    const chs = Array.from(document.querySelectorAll<HTMLElement>(".ch"));
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id], main > header[id]"));
    const links = new Map(Array.from(document.querySelectorAll<HTMLAnchorElement>("nav .links a")).map((a) => [a.hash.slice(1), a]));
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.55;
      root.style.setProperty("--hp", Math.min(1, window.scrollY / window.innerHeight).toFixed(4));
      if (log) {
        const r = log.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
        root.style.setProperty("--log", p.toFixed(4));
      }
      chs.forEach((c) => { const r = c.getBoundingClientRect(); c.classList.toggle("on", r.top < mid && r.bottom > mid * 0.4); });
      let cur = "";
      sections.forEach((s) => { if (s.getBoundingClientRect().top < mid) cur = s.id; });
      links.forEach((a, id) => {
        const on = id === cur;
        a.classList.toggle("cur", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    };
    // Fade the nav's right edge only while there are more links to scroll to.
    const bar = document.querySelector<HTMLElement>("nav .links");
    const edge = () => { if (bar) bar.classList.toggle("more", bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 2); };
    bar?.addEventListener("scroll", edge, { passive: true });
    const onScroll = () => { edge(); if (!raf) raf = requestAnimationFrame(update); };
    edge();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      reveal.disconnect(); counters.disconnect();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); bar?.removeEventListener("scroll", edge);
    };
  }, []);
  return null;
}
