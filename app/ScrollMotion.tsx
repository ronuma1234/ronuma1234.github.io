"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Scroll-linked motion on top of the CSS reveals in Motion.tsx. Everything here is
// decoration: the page reads the same without it, and none of it runs for visitors
// who ask for reduced motion.
export default function ScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();
    let splits: SplitText[] = [];

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Reading progress along the bottom of the nav
      gsap.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // 2. The film recedes into the page as you scroll past it
      gsap.to(".film-inner", {
        scale: 0.88, borderRadius: 36, opacity: 0.35, ease: "none",
        scrollTrigger: { trigger: ".film", start: "top top", end: "bottom top", scrub: true },
      });

      // 3. Hero intro: name, line and buttons rise in as the film hands over
      gsap.from(".hero > :not(.stage)", {
        y: 50, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".hero", start: "top 85%" },
      });
      // the sketch settles from slightly zoomed and tilted to flat
      gsap.fromTo(".stage", { scale: 0.86, rotateX: 18, y: 60, transformPerspective: 1400 }, {
        scale: 1, rotateX: 0, y: 0, ease: "none",
        scrollTrigger: { trigger: ".stage", start: "top bottom", end: "center 60%", scrub: true },
      });

      // 4. Section headlines rise word by word behind a mask
      document.querySelectorAll<HTMLElement>("main h2.rv, .rev-title").forEach((h) => {
        h.classList.remove("rv"); // GSAP takes over from the CSS reveal
        const st = SplitText.create(h, { type: "words", mask: "words" });
        splits.push(st);
        gsap.from(st.words, {
          yPercent: 110, duration: 0.9, stagger: 0.05, ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 88%" },
        });
      });

      // 5. Chapter figures count up, like the highlight tiles
      document.querySelectorAll<HTMLElement>(".figs dt").forEach((el) => {
        const m = el.textContent?.match(/^([£~]?)(\d+)(%?\+?k?)$/);
        if (!m) return;
        const [, pre, num, suf] = m;
        const o = { v: 0 };
        el.textContent = pre + "0" + suf;
        gsap.to(o, {
          v: Number(num), duration: 1.4, ease: "power2.out",
          onUpdate: () => { el.textContent = pre + Math.round(o.v) + suf; },
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      // 6. Cards drift at slightly different speeds for depth
      gsap.utils.toArray<HTMLElement>(".hl-card, .b-card, .imp").forEach((el, i) => {
        // a CSS variable feeds `translate`, so it never fights the reveal's `transform`
        gsap.fromTo(el, { "--py": `${30 + (i % 3) * 18}px` }, {
          "--py": `${-(i % 3) * 10}px`, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // 7. AI corrections: strike out what the AI proposed, then show what shipped
      gsap.utils.toArray<HTMLElement>(".catch").forEach((c) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: "top 75%" } });
        tl.fromTo(c, { "--strike": 0 }, { "--strike": 1, duration: 0.6, ease: "power2.inOut", delay: 0.4 })
          .from(c.querySelector(".add"), { opacity: 0, x: -12, duration: 0.5 }, ">-0.1");
      });

      // 8. Closing section: the portrait and headline scale up into place
      gsap.fromTo(".next .mini, #next-h", { scale: 0.8, opacity: 0.2 }, {
        scale: 1, opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".next", start: "top bottom", end: "top 35%", scrub: true },
      });

      return () => { splits.forEach((s) => s.revert()); splits = []; };
    });

    // Fonts change line lengths, so measure again once they have loaded
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
  return null;
}
