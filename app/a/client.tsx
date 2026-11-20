"use client";

import { useEffect, useRef, useState } from "react";
import SvcLogo from "@/app/_shared/SvcLogo";
import { links, nav, newsletter, sunday, tracks } from "@/lib/content";
import s from "./page.module.css";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll reveals and smooth scrolling. Content stays visible when JS does not run. */
export function Effects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-a-root]");
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && !reducedMotion()) {
      root.setAttribute("data-js", "");
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.setAttribute("data-in", "");
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );
      items.forEach((el) => io!.observe(el));
    }

    let destroy: (() => void) | undefined;
    if (!reducedMotion()) {
      import("lenis").then(({ default: Lenis }) => {
        const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.12 });
        destroy = () => lenis.destroy();
      });
    }
    return () => {
      io?.disconnect();
      destroy?.();
      root.removeAttribute("data-js");
    };
  }, []);
  return null;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${s.nav} ${scrolled || open ? s.navSolid : ""}`}>
      <div className={s.navInner}>
        <a href="#top" className={s.navLogo} aria-label="SVC@SXSW, back to top" onClick={() => setOpen(false)}>
          <SvcLogo height={26} className={s.logo} />
        </a>
        <nav className={s.navLinks} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={s.navLink}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className={s.navButtons}>
          <a href="#schedule" className={`${s.btn} ${s.btnOutline} ${s.btnSm} ${s.navSecond}`}>
            <span>See the schedule</span>
          </a>
          <a href={links.give} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btnSm}`}>
            <span>Give</span>
          </a>
          <button
            type="button"
            className={s.burger}
            aria-expanded={open}
            aria-controls="a-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span data-open={open || undefined} />
          </button>
        </div>
      </div>
      <div id="a-menu" className={s.menu} data-open={open || undefined} hidden={!open}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <div className={s.menuButtons}>
          <a href={links.give} target="_blank" rel="noopener noreferrer" className={s.btn}>
            <span>Give</span>
          </a>
          <a href="#schedule" className={`${s.btn} ${s.btnOutline}`} onClick={() => setOpen(false)}>
            <span>See the schedule</span>
          </a>
          <a href={links.partner} className={`${s.btn} ${s.btnOutline}`}>
            <span>Partner</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([\d,]+)(.*)$/);
  const target = m ? parseInt(m[1].replace(/,/g, ""), 10) : 0;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || reducedMotion() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  if (!m) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{n.toLocaleString("en-US")}</span>
      {suffix && <span aria-hidden="true" className={s.statSuffix}>{suffix}</span>}
    </span>
  );
}

const TRACK_POS: Record<string, string> = { music: "50% 50%", service: "40% 50%", marketplace: "50% 50%", film: "45% 50%", sunday: "60% 50%" };

const trackTabs = [
  ...tracks.map((t) => ({ slug: t.slug, name: t.name, color: t.color, where: t.where, verse: t.verse, verseRef: t.verseRef, body: t.body, events: t.events, stats: t.stats, photos: t.photos })),
  { slug: "sunday", name: sunday.name, color: "", where: sunday.when, verse: sunday.verse, verseRef: sunday.verseRef, body: sunday.body, events: sunday.events, stats: [sunday.stat], photos: sunday.photos },
];

/* Track cards work as tabs; the selected track's events show in the panel below. */
export function Tracks() {
  const [active, setActive] = useState(trackTabs[0].slug);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = trackTabs.find((x) => x.slug === active) ?? trackTabs[0];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + trackTabs.length) % trackTabs.length;
    setActive(trackTabs[n].slug);
    refs.current[n]?.focus();
  };

  return (
    <>
      <ul className={s.trackGrid} role="tablist" aria-label="Tracks">
        {trackTabs.map((l, i) => (
          <li key={l.slug} role="presentation" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
            <button
              type="button"
              role="tab"
              id={`tab-${l.slug}`}
              aria-selected={active === l.slug}
              aria-controls="track-panel"
              tabIndex={active === l.slug ? 0 : -1}
              ref={(el) => { refs.current[i] = el; }}
              className={`${s.card} ${s.trackCard}`}
              onClick={() => setActive(l.slug)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <img src={l.slug === "sunday" ? l.photos[3] : l.photos[0]} alt="" width={1500} height={1000} loading="lazy" className={s.cardImg} style={{ objectPosition: TRACK_POS[l.slug] }} />
              <span className={s.cardShade} aria-hidden="true" />
              {l.slug === "sunday" && <span className={s.soon}>Palm Sunday</span>}
              <span className={s.cardBody}>
                <span className={s.tag}>
                  <i className={s.dot} style={l.color ? { ["--c" as string]: l.color } : undefined} aria-hidden="true" />
                  {l.slug === "sunday" ? "All tracks" : "Track"}
                </span>
                <span className={s.cardTitle}>{l.name}</span>
                <span className={s.cardText}>{l.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className={s.trackPanel} id="track-panel" role="tabpanel" aria-labelledby={`tab-${t.slug}`} tabIndex={0} data-reveal>
        <div className={s.trackIntro}>
          <p className={s.tag}>{t.where}</p>
          <h3>{t.name}</h3>
          <p>{t.body}</p>
          <dl className={s.miniStats}>
            {t.stats.map((st) => (
              <div key={st.label}>
                <dd>{st.value}</dd>
                <dt>{st.label}</dt>
              </div>
            ))}
          </dl>
          <blockquote className={s.verse}>
            <p>{t.verse}</p>
            <p className={s.tag}>{t.verseRef}</p>
          </blockquote>
          <div className={`${s.card} ${s.trackPhoto}`}>
            <img key={t.slug} src={t.photos[1]} alt="" width={1500} height={1000} loading="lazy" className={s.cardImg} />
          </div>
        </div>
        <div>
          <ol className={`${s.formatList} ${s.eventList}`}>
            {t.events.map((e) => (
              <li key={e.title}>
                <span className={s.tag}>{e.when}</span>
                <div>
                  <h3>{e.title}</h3>
                  {e.detail && <p>{e.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

export function EmailForm() {
  return (
    <form className={s.form} onSubmit={(e) => e.preventDefault()} aria-label={newsletter.heading}>
      <label className={s.field}>
        <span>First name</span>
        <input type="text" name="firstName" autoComplete="given-name" required />
      </label>
      <label className={s.field}>
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <button type="submit" className={s.btn}><span>{newsletter.cta}</span></button>
    </form>
  );
}
