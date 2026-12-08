"use client";

import { useEffect } from "react";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Scroll-driven effects: reveal on intersection, per-element progress variables.
export default function Fx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-c-root]");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.setAttribute("data-js", "");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const through = Array.from(root.querySelectorAll<HTMLElement>("[data-p]"));
    const enter = Array.from(root.querySelectorAll<HTMLElement>("[data-enter]"));
    const fills = Array.from(root.querySelectorAll<HTMLElement>("[data-fill]"));
    const hero = root.querySelector<HTMLElement>("[data-hero]");
    const max = new WeakMap<HTMLElement, number>();
    const last = new WeakMap<HTMLElement, Record<string, string>>();
    let raf = 0;

    // Only write a custom property when its value actually changed.
    const set = (el: HTMLElement, prop: string, v: number) => {
      const s = v.toFixed(3);
      const seen = last.get(el) ?? {};
      if (seen[prop] === s) return;
      seen[prop] = s;
      last.set(el, seen);
      el.style.setProperty(prop, s);
    };

    const update = () => {
      raf = 0;
      // 1) Read every measurement first (no writes in between, so no forced layouts).
      const vh = window.innerHeight;
      const y = window.scrollY;
      const heroH = hero ? hero.offsetHeight : 1;
      const rThrough = through.map((el) => el.getBoundingClientRect());
      const rEnter = enter.map((el) => el.getBoundingClientRect());
      const rFill = fills.map((el) => el.getBoundingClientRect());

      // 2) Then write.
      if (hero) {
        set(hero, "--hp", clamp(y / heroH));
        hero.toggleAttribute("data-scrolled", y > 4);
      }
      through.forEach((el, i) => {
        const r = rThrough[i];
        if (r.bottom < -200 || r.top > vh + 200) return;
        set(el, "--p", clamp((vh - r.top) / (vh + r.height)));
      });
      enter.forEach((el, i) => {
        const r = rEnter[i];
        if (r.top > vh + 200) return;
        set(el, "--p", clamp((vh - r.top) / (vh * 0.75)));
      });
      fills.forEach((el, i) => {
        const r = rFill[i];
        const p = clamp((vh * 0.92 - r.top) / (r.height + vh * 0.42));
        const m = Math.max(p, max.get(el) ?? 0);
        max.set(el, m);
        set(el, "--pm", m);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.removeAttribute("data-js");
    };
  }, []);
  return null;
}
