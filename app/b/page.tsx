import type { CSSProperties } from "react";
import SvcLogo from "@/app/_shared/SvcLogo";
import {
  about, brand, footer, impact, lineup, links, nav, newsletter, nextSteps, partners, photos, schedule, tracks, venue, watch,
} from "@/lib/content";
import { Button } from "./Button";
import { Fx } from "./Fx";
import { Signup } from "./Signup";
import { Tracks } from "./Tracks";
import s from "./e.module.css";

type Tile = { src: string; l: number; t: number; w: number; ar: number; d: number; z?: number; m?: [number, number, number]; zoom?: boolean };

// l/t in % of the hero, w in vw, ar = height / width, d = depth. m = [left %, top %, width vw] on mobile.
const heroTiles: Tile[] = [
  { src: "/photos/film-1.jpg", l: 36, t: 4, w: 11.5, ar: 0.9, d: 1, m: [27, 12, 27] },
  { src: "/photos/impact-crowd.jpg", l: 29, t: 16, w: 9.2, ar: 0.72, d: 1.6, z: 2, m: [48, 18, 24] },
  { src: "/photos/film-4.jpg", l: 62.5, t: 11, w: 7.6, ar: 1.12, d: 0.7 },
  { src: "/photos/service-2.jpg", l: 90, t: 5, w: 6, ar: 0.72, d: 0.5, m: [84, 24, 16] },
  { src: "/photos/music-3.jpg", l: -1.5, t: 21, w: 8, ar: 1.2, d: 1.2, m: [8, 9, 19] },
  { src: "/photos/service-1.jpg", l: 7.5, t: 48, w: 5.2, ar: 0.82, d: 0.4 },
  { src: photos.hero, l: 80, t: 28, w: 13, ar: 1.1, d: 1.4, zoom: true },
  { src: "/photos/marketplace-3.jpg", l: 97, t: 61, w: 5, ar: 0.9, d: 0.6 },
  { src: "/photos/sunday-2.jpg", l: 16, t: 70, w: 10.5, ar: 0.9, d: 1.3, m: [-3, 70, 28] },
  { src: "/photos/next-pray.jpg", l: 29, t: 67, w: 6, ar: 0.86, d: 0.5, m: [34, 66, 12] },
  { src: "/photos/sunday-1.jpg", l: 70, t: 76, w: 15, ar: 0.72, d: 1.5 },
  { src: "/photos/music-1.jpg", l: 47.5, t: 74, w: 6, ar: 1, d: 0.8 },
];
// On small screens the stage photo takes the large lower-right position.
const heroMobile: Record<string, [number, number, number]> = { [photos.hero]: [52, 71, 40] };

const aboutPhotos = [
  { src: "/photos/sunday-3.jpg", alt: "Crowd with raised hands at Sunday SVC", ar: "1 / 1" },
  { src: "/photos/next-give.jpg", alt: "Audience seated outdoors at SVC@SXSW", ar: "1 / 1.15" },
  { src: "/photos/mission-night.jpg", alt: "People praying together at SVC@SXSW", ar: "1 / 1" },
];

const speakerRatios = ["1 / 1.25", "1 / 1.12", "1 / 1.2", "1 / 1.15"];

const trackColor: Record<string, string> = Object.fromEntries(tracks.map((t) => [t.name, t.color]));

function columns<T>(items: T[], n: number): T[][] {
  const out: T[][] = Array.from({ length: n }, () => []);
  items.forEach((it, i) => out[i % n].push(it));
  return out;
}

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w>
          {w}{" "}
        </span>
      ))}
    </>
  );
}

function Play() {
  return (
    <span className={s.play} aria-hidden="true">
      <svg viewBox="0 0 12 14" width="12" height="14"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
    </span>
  );
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export default function Page() {
  const speakerCols = columns(lineup.speakers, 4);
  const [featured, ...restVideos] = watch.videos;
  const videoCols = columns(restVideos.slice(0, 8), 4);
  const [t1, t2, t3, t4] = brand.tagline.split(". ");

  return (
    <div className={s.root} id="top">
      <Fx />

      <header className={s.bar}>
        <a href="#top" className={s.barBrand} aria-label={`${brand.fullName}, back to top`}>
          <SvcLogo variant="color" height="1.3em" />
        </a>
        <nav className={s.barNav} aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={`${s.mono} ${s.barLink}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <Button href={links.give} label="Give" variant="lime" className={s.btnSquare} />
      </header>

      <main>
        <section className={s.hero} data-hero>
          <div className={s.heroTiles} aria-hidden="true">
            {heroTiles.map((t, i) => {
              const m = t.m ?? heroMobile[t.src];
              return (
                <div
                  key={t.src}
                  className={`${s.heroTile} ${m ? "" : s.heroTileDesk}`}
                  style={{
                    "--l": `${t.l}%`, "--t": `${t.t}%`, "--w": `${t.w}vw`, "--d": t.d, "--i": i, "--ar": `1 / ${t.ar}`,
                    ...(m ? { "--ml": `${m[0]}%`, "--mt": `${m[1]}%`, "--mw": `${m[2]}vw` } : {}),
                    zIndex: t.z,
                  } as CSSProperties}
                >
                  <div className={s.heroTileIn}>
                    <img src={t.src} alt="" width={600} height={400} className={t.zoom ? s.heroZoom : undefined} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className={s.heroCenter}>
            <h1 className={s.heroTitle}>
              <span>{t1}. {t2}.</span> <span>{t3}. {t4}</span>
            </h1>
            <p className={`${s.mono} ${s.heroMeta}`}>
              <span>{brand.dates}</span>
              <span>{brand.venue}</span>
            </p>
            <p className={`${s.mono} ${s.heroTag}`}><span className={s.tag}>{brand.admission}</span></p>
          </div>
          <p className={`${s.mono} ${s.heroSide}`}>{brand.note}</p>
          <a href="#about" className={s.heroScroll}>
            <span className={s.mono}>Scroll</span>
            <span className={s.heroScrollBtn} aria-hidden="true">
              <svg viewBox="0 0 18 10" width="18" height="10"><path d="M1 1l8 8 8-8" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            </span>
          </a>
        </section>

        <section className={s.about} id="about">
          <div className={s.aboutMain}>
            <h2 className={`${s.mono} ${s.label}`}>About</h2>
            <p className={s.aboutText} data-fill>
              <Words text={about.lead} />
            </p>
            <div className={s.aboutMore}>
              <p>{about.body}</p>
              <p>{about.close}</p>
            </div>
          </div>
          <div className={s.aboutCards}>
            {aboutPhotos.map((c) => (
              <div key={c.src} className={s.card} data-reveal>
                <div className={s.tile} style={{ aspectRatio: c.ar }}>
                  <img src={c.src} alt={c.alt} width={900} height={600} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={s.panel} id="tracks">
          <h2 className={s.panelTitle} data-reveal>Tracks</h2>
          <Tracks />
        </section>

        <section className={s.lime} id="impact">
          <div className={s.limeIn}>
            <h2 className={s.h1}>{impact.heading}</h2>
            <div className={s.limeBody}>
              <ol className={s.statList}>
                {impact.stats.map((st, i) => (
                  <li key={st.label} data-reveal>
                    <span className={s.mono}>0{i + 1}</span>
                    <h3 className={s.h3}>{st.value}</h3>
                    <p>{st.label}</p>
                  </li>
                ))}
              </ol>
              <p className={s.limeNote}>{impact.past}</p>
            </div>
          </div>
        </section>

        <section className={s.panel} id="lineup">
          <h2 className={s.panelTitle} data-reveal>{lineup.heading}</h2>
          <div className={`${s.masonry} ${s.lineup}`}>
            {speakerCols.map((col, ci) => (
              <div key={ci} className={s.masonryCol} data-parallax>
                {col.map((sp, i) => (
                  <article key={sp.name} className={s.card} data-reveal>
                    {sp.photo ? (
                      <div className={s.tile} style={{ aspectRatio: speakerRatios[(ci + i * 2) % speakerRatios.length] }}>
                        <img src={sp.photo} alt={sp.name} width={420} height={525} loading="lazy" style={{ objectPosition: "50% 20%" }} />
                      </div>
                    ) : (
                      <div className={`${s.tile} ${s.tileLime} ${s.typeTile}`}>
                        <span className={s.h2}>{sp.name}</span>
                      </div>
                    )}
                    <h3 className={s.h4}>{sp.name}</h3>
                    <p className={`${s.mono} ${s.gray}`}>{sp.role}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
          <div className={s.panelFoot} data-reveal>
            <p className={s.mono}>{lineup.more}</p>
            <Button href={links.lineup} label="See the lineup" variant="black" />
          </div>
        </section>

        <section className={s.section} id="schedule">
          <div className={s.sectionHead}>
            <h2 className={s.h1} data-reveal>{schedule.heading}</h2>
            <p className={s.sectionNote}>{schedule.note}</p>
          </div>
          <div className={s.days}>
            {schedule.days.map((d) => (
              <div key={d.day} className={s.day} data-reveal>
                <div className={s.dayHead}>
                  <h3 className={s.h2}>{d.day}</h3>
                  <p className={`${s.mono} ${s.gray}`}>{d.label}</p>
                </div>
                <ul className={s.dayRows}>
                  {d.items.map((it) => (
                    <li key={it.title}>
                      <span className={`${s.mono} ${s.rowTrack}`}>
                        <span className={s.dot} style={{ background: trackColor[it.track] ?? "var(--black)" }} aria-hidden="true" />
                        {it.track}
                      </span>
                      <span className={s.rowTitle}>{it.title}</span>
                      <span className={`${s.mono} ${s.rowTime}`}>{it.time ?? ""}</span>
                      <span className={`${s.mono} ${s.gray} ${s.rowPlace}`}>{it.place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className={s.sectionFoot}>
            <Button href={links.schedule} label="See the schedule" variant="black" />
          </div>
        </section>

        <section className={s.section} id="venue">
          <h2 className={s.h1} data-reveal>{venue.heading}</h2>
          <div className={s.venueTop}>
            <p className={s.venueName}>{venue.name}</p>
            <p className={`${s.mono} ${s.venueAddr}`}>{venue.address}</p>
          </div>
          <figure className={s.venuePhoto} data-reveal>
            <div className={s.tile}>
              <img src={venue.photo} alt={`${venue.name} campus`} width={1600} height={640} loading="lazy" />
            </div>
            <figcaption className={`${s.mono} ${s.gray}`}>{venue.photoCredit}</figcaption>
          </figure>
          <ol className={s.points}>
            {venue.points.map((p, i) => (
              <li key={p.title} data-reveal>
                <span className={s.mono}>0{i + 1}</span>
                <h3 className={s.h4}>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
          <ul className={s.places}>
            {venue.places.map((p, i) => (
              <li key={p.name}>
                <span className={s.mono}>0{i + 1}</span>
                <span className={s.h4}>{p.name}</span>
                <span className={`${s.mono} ${s.gray}`}>{p.use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.panel} id="watch">
          <h2 className={s.panelTitle} data-reveal>{watch.heading}</h2>
          <a href={yt(featured.id)} target="_blank" rel="noreferrer" className={s.feature} data-reveal>
            <span className={s.featureImg}>
              <img src={`https://i.ytimg.com/vi/${featured.id}/maxresdefault.jpg`} alt="" width={1280} height={720} loading="lazy" />
            </span>
            <span className={s.featureBar}>
              <Play />
              <span className={s.featureText}>
                <span className={s.h4}>{featured.title}</span>
                <span className={`${s.mono} ${s.gray}`}>{featured.tag}</span>
              </span>
            </span>
          </a>
          <div className={`${s.masonry} ${s.videos}`}>
            {videoCols.map((col, ci) => (
              <div key={ci} className={s.masonryCol} data-parallax>
                {col.map((v) => (
                  <a key={v.id} href={yt(v.id)} target="_blank" rel="noreferrer" className={`${s.card} ${s.video}`} data-reveal>
                    <span className={`${s.tile} ${s.videoTile}`}>
                      <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
                      <Play />
                    </span>
                    <span className={s.h4}>{v.title}</span>
                    <span className={`${s.mono} ${s.gray}`}>{v.tag}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className={s.panelFoot} data-reveal>
            <p className={s.mono}>{watch.note}</p>
            <Button href={watch.cta.href} label={watch.cta.label} variant="black" />
          </div>
        </section>

        <section className={s.section} id="next-steps">
          <h2 className={s.h1} data-reveal>{nextSteps.heading}</h2>
          <div className={s.steps}>
            {nextSteps.items.map((a, i) => (
              <article key={a.title} className={s.step} data-reveal style={{ "--i": i } as CSSProperties}>
                <div className={s.stepImg}>
                  <img src={a.photo} alt="" width={900} height={600} loading="lazy" />
                </div>
                <div className={s.stepBody}>
                  <span className={s.mono}>0{i + 1}</span>
                  <h3 className={s.h2}>{a.title}</h3>
                  <p>{a.body}</p>
                  <Button href={a.href} label={a.cta} variant={a.title === "Give" ? "lime" : "black"} />
                </div>
              </article>
            ))}
          </div>
          <p className={s.givingNote}>{nextSteps.givingNote}</p>
        </section>

        <section className={s.limeAlt} id="updates">
          <div className={s.updates}>
            <h2 className={s.h3}>{newsletter.heading}</h2>
            <p>{newsletter.body}</p>
            <Signup />
          </div>
        </section>

        <section className={s.section} id="partners">
          <h2 className={s.h1} data-reveal>Partners</h2>
          <ul className={s.partners}>
            {partners.map((p) => (
              <li key={p.name} className={s.partner} data-reveal>
                <img src={p.logo} alt={p.name} width={320} height={140} loading="lazy" />
              </li>
            ))}
            <li className={`${s.partner} ${s.partnerCta}`} data-reveal>
              <Button href={links.partner} label="Partner" variant="lime" />
            </li>
          </ul>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <div className={s.footerCol}>
            <h2 className={`${s.mono} ${s.gray}`}>Links</h2>
            <ul>
              {footer.links.map((it) => (
                <li key={it.label}>
                  <a href={it.href} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{it.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.footerCol}>
            <h2 className={`${s.mono} ${s.gray}`}>Social</h2>
            <ul>
              {footer.social.map((it) => (
                <li key={it.label}><a href={it.href} target="_blank" rel="noreferrer">{it.label}</a></li>
              ))}
            </ul>
          </div>
          <div className={s.footerCol}>
            <h2 className={`${s.mono} ${s.gray}`}>Sections</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.href}><a href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div className={s.footerCta}>
            <Button href={links.give} label="Give" variant="lime" />
          </div>
        </div>
        <div className={s.footerMark}>
          <SvcLogo variant="color" height="1em" />
        </div>
        <div className={s.footerBottom}>
          <p className={s.mono}>{footer.legal}</p>
          <p className={s.mono}>{footer.credit}</p>
        </div>
      </footer>
    </div>
  );
}
