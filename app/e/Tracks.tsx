"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { sunday, tracks } from "@/lib/content";
import type { TrackEvent } from "@/lib/content";
import s from "./e.module.css";

type Item = {
  slug: string; name: string; color: string; where: string; body: string;
  events: TrackEvent[]; stats: { value: string; label: string }[];
  card: string; stage: string; ratio: string;
};

const RATIO: Record<string, string> = {
  music: "1 / 1.25",
  service: "1 / 1.1",
  marketplace: "1 / 1.02",
  film: "1 / 1.12",
  sunday: "1 / 1.2",
};
// Which of a track's photos fills the large frame beside the list.
const STAGE: Record<string, number> = { music: 1, service: 2, marketplace: 1, film: 2, sunday: 3 };

const items: Item[] = [
  ...tracks.map((t) => ({
    slug: t.slug, name: t.name, color: t.color, where: t.where, body: t.body, events: t.events, stats: t.stats,
    card: t.photos[0], stage: t.photos[STAGE[t.slug] ?? 1], ratio: RATIO[t.slug] ?? "1 / 1.1",
  })),
  {
    slug: "sunday", name: sunday.name, color: "#1a1915", where: `${sunday.when} · ${sunday.where}`, body: sunday.body,
    events: sunday.events, stats: [], card: sunday.photos[0], stage: sunday.photos[STAGE.sunday], ratio: RATIO.sunday,
  },
];

function Card({ t, order, active, setActive }: { t: Item; order: number; active: boolean; setActive: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      id={`track-${t.slug}`}
      className={`${s.card} ${s.trackCard}`}
      data-active={active ? "1" : undefined}
      onMouseEnter={() => setActive(t.slug)}
      onFocus={() => setActive(t.slug)}
      style={{ "--o": order } as CSSProperties}
      data-reveal
    >
      <div className={s.tile} style={{ "--ar": t.ratio } as CSSProperties}>
        <img src={t.card} alt={`${t.name} at SVC@SXSW`} width={900} height={600} loading="lazy" />
        <div className={s.tileMore} data-open={open ? "1" : undefined} id={`events-${t.slug}`} aria-hidden={!open}>
          <ul className={s.events}>
            {t.events.map((e) => (
              <li key={e.title}>
                <span className={s.mono}>{e.when}</span>
                <span>{e.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          className={s.plus}
          data-open={open ? "1" : undefined}
          aria-expanded={open}
          aria-controls={`events-${t.slug}`}
          aria-label={open ? `Hide ${t.name} events` : `Show ${t.name} events`}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
            <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
        </button>
      </div>
      <h3 className={`${s.h4} ${s.trackName}`}>
        <span className={s.dot} style={{ background: t.color }} aria-hidden="true" />
        {t.name}
      </h3>
      <p className={`${s.mono} ${s.gray}`}>{t.where}</p>
      <p className={s.trackBody}>{t.body}</p>
      {t.stats.length > 0 && (
        <p className={`${s.mono} ${s.cardMeta}`}>
          {t.stats.map((st) => (
            <span key={st.label}>
              <b>{st.value}</b> {st.label}
            </span>
          ))}
        </p>
      )}
    </article>
  );
}

export function Tracks() {
  const [active, setActive] = useState(items[0].slug);
  const cols = [
    [items[0], items[2], items[4]],
    [items[1], items[3]],
  ];
  return (
    <div className={s.locGrid}>
      <div className={s.stageWrap}>
        <div className={s.stage} aria-hidden="true">
          {items.map((t) => (
            <img key={t.slug} src={t.stage} alt="" width={1500} height={1000} loading="lazy" data-active={active === t.slug ? "1" : undefined} />
          ))}
          <span className={`${s.mono} ${s.stageChip}`}>
            <span className={s.dot} style={{ background: items.find((t) => t.slug === active)?.color }} />
            {items.find((t) => t.slug === active)?.name}
          </span>
        </div>
        <ol className={s.locList}>
          {items.map((t, i) => (
            <li key={t.slug}>
              <a
                href={`#track-${t.slug}`}
                data-active={active === t.slug ? "1" : undefined}
                onMouseEnter={() => setActive(t.slug)}
                onFocus={() => setActive(t.slug)}
              >
                <span className={s.mono}>0{i + 1}</span>
                <span className={s.h4}>{t.name}</span>
                <span className={`${s.mono} ${s.gray}`}>{t.where}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className={s.locCards}>
        {cols.map((col, i) => (
          <div key={i} className={s.locCol}>
            {col.map((t) => (
              <Card key={t.slug} t={t} order={items.indexOf(t)} active={active === t.slug} setActive={setActive} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
