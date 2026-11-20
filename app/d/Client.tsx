"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import s from "./d.module.css";

/* Reveal on intersection. Content is visible by default; only elements that are
   below the fold when JS starts are hidden, then shown as they enter. */
export function RevealInit() {
  useEffect(() => {
    const root = document.querySelector(`.${s.root}`);
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.reveal = "in";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.92) {
        el.dataset.reveal = "armed";
        io.observe(el);
      }
    }
    // Safety net: never leave anything hidden.
    const t = window.setTimeout(() => {
      for (const el of els) if (el.dataset.reveal === "armed") el.dataset.reveal = "in";
      io.disconnect();
    }, 3000);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);
  return null;
}

export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    const step = card ? card.offsetWidth + gap : 260;
    const n = Math.max(1, Math.floor(el.clientWidth / step) - 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step * n, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={s.carousel}>
      <div ref={ref} className={s.carouselTrack} role="group" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className={s.carouselNav} data-idle={edge.start && edge.end}>
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}

type Day = {
  day: string;
  label: string;
  photo: string;
  items: { track: string; title: string; time?: string; place: string; color: string }[];
};

/* Schedule: sticky heading, a phone frame that swaps photo per day, and the days list. */
export function ScheduleSticky({ days, heading }: { days: Day[]; heading: ReactNode }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={s.scheduleGrid}>
      <div className={s.scheduleHead}>{heading}</div>
      <div className={s.scheduleDevice} aria-hidden="true">
        <div className={s.deviceFrame}>
          {days.map((d, i) => (
            <img key={d.day} src={d.photo} alt="" width={1500} height={1000} loading="lazy" data-active={i === active} />
          ))}
          <div className={s.deviceDay}>{days[active].day}</div>
          <div className={s.deviceDots}>
            {days.map((d, i) => (
              <span key={d.day} data-active={i === active} />
            ))}
          </div>
        </div>
      </div>
      <ol className={s.scheduleList}>
        {days.map((d, i) => (
          <li
            key={d.day}
            data-i={i}
            data-active={i === active}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <span className={s.dayLabel}>{d.label}</span>
            <h3>{d.day}</h3>
            <ul className={s.dayItems}>
              {d.items.map((it) => (
                <li key={it.title} style={{ "--c": it.color } as CSSProperties}>
                  <b>{it.title}</b>
                  <span>{[it.time, it.place].filter(Boolean).join(" · ")}</span>
                  <i>{it.track}</i>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* No backend yet: the form only blocks the default submit. */
export function EmailForm({ cta }: { cta: string }) {
  return (
    <form className={s.emailForm} onSubmit={(e) => e.preventDefault()}>
      <label>
        <span className={s.srOnly}>First name</span>
        <input type="text" name="firstName" placeholder="First name" autoComplete="given-name" required />
      </label>
      <label>
        <span className={s.srOnly}>Email</span>
        <input type="email" name="email" placeholder="Email" autoComplete="email" required />
      </label>
      <button type="submit" className={`${s.pill} ${s.pillLight}`}>
        {cta}
      </button>
    </form>
  );
}
