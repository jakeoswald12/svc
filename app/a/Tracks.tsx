"use client";

import { useState } from "react";
import { sunday, tracks } from "@/lib/content";
import s from "./c.module.css";

const items = [
  ...tracks.map((t) => ({ slug: t.slug, name: t.name, color: t.color, where: t.where, body: t.body, events: t.events, stats: t.stats, photo: t.photos[0] })),
  { slug: "sunday", name: sunday.name, color: "var(--black)", where: sunday.when, body: sunday.body, events: sunday.events, stats: [sunday.stat], photo: sunday.photos[0] },
];

export default function Tracks() {
  const [active, setActive] = useState(0);
  return (
    <div className={s.trackGrid}>
      <div className={s.trackList} role="tablist" aria-label="Tracks" data-reveal>
        {items.map((t, i) => (
          <button
            key={t.slug}
            type="button"
            role="tab"
            id={`c-track-${t.slug}`}
            aria-selected={active === i}
            aria-controls={`c-track-panel-${t.slug}`}
            className={s.trackTab}
            style={{ "--tc": t.color } as React.CSSProperties}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className={s.trackName}>{t.name}</span>
            <span className={s.trackWhere}>{t.where}</span>
          </button>
        ))}
      </div>
      <div className={s.trackPanels} data-reveal>
        {items.map((t, i) => (
          <div
            key={t.slug}
            role="tabpanel"
            id={`c-track-panel-${t.slug}`}
            aria-labelledby={`c-track-${t.slug}`}
            className={s.trackPanel}
            data-active={active === i ? "" : undefined}
            style={{ "--tc": t.color } as React.CSSProperties}
          >
            <img src={t.photo} alt="" width={1500} height={1000} loading="lazy" />
            <div className={s.trackText}>
              <p className={s.panelWhere}>{t.where}</p>
              <p className={s.trackBody}>{t.body}</p>
              <ul className={s.events}>
                {t.events.map((e) => (
                  <li key={e.title}>
                    <span>{e.when}</span>
                    <div>
                      <h3>{e.title}</h3>
                      {e.detail && <p>{e.detail}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <dl className={s.trackStats}>
                {t.stats.map((st) => (
                  <div key={st.label}>
                    <dd>{st.value}</dd>
                    <dt>{st.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
