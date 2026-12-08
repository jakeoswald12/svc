import {
  brand, links, nav, about, impact, tracks, lineup, schedule, venue, watch, nextSteps, partners, newsletter, photos, footer,
} from "@/lib/content";
import SvcLogo from "@/app/_shared/SvcLogo";
import Fx from "./Fx";
import Header from "./Header";
import Tracks from "./Tracks";
import Signup from "./Signup";
import s from "./c.module.css";

const strip = [
  { src: "/photos/music-2.jpg", size: 1 },
  { src: "/photos/service-1.jpg", size: 0.62 },
  { src: "/photos/marketplace-1.jpg", size: 0.82 },
  { src: "/photos/film-2.jpg", size: 0.56 },
  { src: "/photos/sunday-3.jpg", size: 0.94 },
  { src: "/photos/service-3.jpg", size: 0.68 },
  { src: "/photos/sunday-2.jpg", size: 0.86 },
  { src: "/photos/marketplace-3.jpg", size: 0.6 },
  { src: "/photos/music-4.jpg", size: 0.78 },
];

const trackColor: Record<string, string> = Object.fromEntries(tracks.map((t) => [t.name, t.color]));
const videos = watch.videos.slice(0, 6);
// Logos that are not white artwork are forced to white on the blue surface.
const darkLogos = new Set(["RMG Music"]);
const closing = about.close.split(". ").slice(1).join(". ");
const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

function Fill({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`${s.fill} ${className ?? ""}`} data-fill>
      {words.map((w, i) => (
        <span key={i} style={{ "--w": (i / words.length).toFixed(3) } as React.CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className={s.root} data-c-root id="top">
      <Fx />
      <Header />
      <main>
        <section className={s.hero} data-tone="dark" data-hero>
          <div className={s.heroMedia}>
            <img src={photos.hero} alt="" width={1500} height={1000} fetchPriority="high" />
          </div>
          <a className={s.heroCard} href={links.schedule} target="_blank" rel="noreferrer">
            <span className={s.heroCardTop}>{brand.edition}</span>
            <span className={s.heroCardCity}>{brand.dates}</span>
            <span className={s.heroCardFoot}>
              <span>{brand.venue}<br />{brand.admission}</span>
              <span className={s.arrowCircle}><Arrow /></span>
            </span>
          </a>
          <p className={s.heroCaption}>{brand.note}</p>
          <div className={s.heroText}>
            <h1 className={s.heroTitle}>{brand.tagline}</h1>
            <p className={s.heroMeta}>
              <span>{brand.dates}</span>
              <span>{brand.venue}</span>
              <span>{brand.admission}</span>
            </p>
          </div>
        </section>

        <section id="about" className={s.intro} data-tone="blue">
          <div className={s.split}>
            <h2 className={s.h2} data-reveal>About</h2>
            <div className={s.splitBody}>
              <Fill text={about.lead} className={s.statement} />
              <p className={s.lede}>{about.body}</p>
              <a className={`${s.pill} ${s.pillCream}`} href={links.schedule} target="_blank" rel="noreferrer">See the schedule</a>
            </div>
          </div>
          <div id="impact" className={s.impact}>
            <h2 className={s.h2} data-reveal>{impact.heading}</h2>
            <dl className={s.stats}>
              {impact.stats.map((st, i) => (
                <div key={st.label} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                  <dt>{st.label}</dt>
                  <dd>{st.value}</dd>
                </div>
              ))}
            </dl>
            <p className={s.past}>{impact.past}</p>
          </div>
        </section>

        <section id="tracks" className={`${s.over} ${s.tracks}`} data-tone="light">
          <h2 className={s.giant} data-reveal>Tracks</h2>
          <Tracks />
        </section>

        <div className={s.strip} data-tone="light" data-p>
          <div className={s.stripTrack}>
            {strip.map((p) => (
              <img key={p.src} src={p.src} alt="" width={1500} height={1000} loading="lazy" style={{ "--size": p.size } as React.CSSProperties} />
            ))}
          </div>
        </div>

        <section id="lineup" className={s.section} data-tone="light">
          <div className={s.head}>
            <h2 className={s.h2} data-reveal>{lineup.heading}</h2>
            <a className={s.pill} href={links.lineup} target="_blank" rel="noreferrer">See the lineup</a>
          </div>
          <ul className={s.speakers}>
            {lineup.speakers.map((sp, i) => (
              <li key={sp.name} data-reveal style={{ "--d": `${i * 50}ms` } as React.CSSProperties}>
                {sp.photo ? (
                  <img src={sp.photo} alt={sp.name} width={420} height={525} loading="lazy" />
                ) : (
                  <div className={s.speakerTile} aria-hidden="true"><span>{sp.name}</span></div>
                )}
                <h3>{sp.name}</h3>
                <p>{sp.role}</p>
              </li>
            ))}
          </ul>
          <p className={s.more}><span className={s.chip}>{lineup.more}</span></p>
        </section>

        <section id="schedule" className={s.section} data-tone="light">
          <div className={s.head}>
            <h2 className={s.h2} data-reveal>{schedule.heading}</h2>
            <a className={s.pill} href={links.schedule} target="_blank" rel="noreferrer">See the schedule</a>
          </div>
          <div className={s.days}>
            {schedule.days.map((d, i) => (
              <article key={d.day} className={s.day} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span className={s.cardNum}>{d.label}</span>
                <h3>{d.day}</h3>
                <ul>
                  {d.items.map((it) => (
                    <li key={it.title}>
                      <span className={s.dayTrack} style={{ "--tc": trackColor[it.track] ?? "var(--black)" } as React.CSSProperties}>{it.track}</span>
                      <h4>{it.title}</h4>
                      <p>{[it.time, it.place].filter(Boolean).join(" · ")}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={s.note}>{schedule.note}</p>
        </section>

        <section id="venue" className={s.section} data-tone="light">
          <div className={s.head}>
            <h2 className={s.h2} data-reveal>{venue.heading}</h2>
          </div>
          <figure className={s.venueMedia} data-reveal>
            <img src={venue.photo} alt={venue.name} width={1600} height={640} loading="lazy" />
            <figcaption>{venue.photoCredit}</figcaption>
          </figure>
          <div className={s.venueGrid}>
            <div className={s.venueName} data-reveal>
              <h3>{venue.name}</h3>
              <p>{venue.address}</p>
            </div>
            <ul className={s.places}>
              {venue.places.map((p) => (
                <li key={p.name} data-reveal>
                  <h3>{p.name}</h3>
                  <p>{p.use}</p>
                </li>
              ))}
            </ul>
          </div>
          <ol className={s.points}>
            {venue.points.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                <span>{i + 1}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="watch" className={s.watch} data-tone="dark" data-enter>
          <div className={s.watchFrame}>
            <div className={s.head}>
              <h2 className={s.h2}>{watch.heading}</h2>
              <a className={`${s.pill} ${s.pillCream}`} href={watch.cta.href} target="_blank" rel="noreferrer">{watch.cta.label}</a>
            </div>
            <ul className={s.videos}>
              {videos.map((v) => (
                <li key={v.id}>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">
                    <span className={s.thumb}>
                      <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
                      <span className={s.playCircle} aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                      </span>
                    </span>
                    <span className={s.videoTag}>{v.tag}</span>
                    <h3>{v.title}</h3>
                  </a>
                </li>
              ))}
            </ul>
            <p className={s.watchNote}>{watch.note}</p>
          </div>
        </section>

        <section id="next-steps" className={`${s.over} ${s.next}`} data-tone="light">
          <div className={s.head}>
            <h2 className={s.h2} data-reveal>{nextSteps.heading}</h2>
          </div>
          <div className={s.cards}>
            {nextSteps.items.map((item, i) => (
              <article key={item.title} className={s.card} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <span className={s.cardNum}>0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <a className={s.chipLink} href={item.href} {...external(item.href)}>{item.cta}</a>
                <img src={item.photo} alt="" width={1500} height={1000} loading="lazy" />
              </article>
            ))}
          </div>
          <p className={s.note}>{nextSteps.givingNote}</p>
        </section>

        <section id="partners" className={s.closing} data-tone="blue">
          <div className={s.closingHead}>
            <h2 className={s.giant} data-reveal>Partners</h2>
            <a className={`${s.pill} ${s.pillCream}`} href={links.partner}>Partner</a>
          </div>
          <ul className={s.logos}>
            {partners.map((p) => (
              <li key={p.name} data-reveal>
                <img src={p.logo} alt={p.name} width={160} height={60} loading="lazy" data-white={darkLogos.has(p.name) ? "" : undefined} />
              </li>
            ))}
          </ul>
          <div id="updates" className={s.split}>
            <h2 className={s.h2} data-reveal>{newsletter.heading}</h2>
            <div className={s.splitBody}>
              <p className={s.statement}>{newsletter.body}</p>
              <Signup />
            </div>
          </div>
          <figure className={s.closingMedia} data-enter>
            <img src={photos.crowd[0]} alt="" width={1500} height={1000} loading="lazy" />
            <figcaption>{closing}</figcaption>
          </figure>
        </section>
      </main>

      <footer className={s.footer} data-tone="blue">
        <div className={s.footTop}>
          <div className={s.footLegal}>
            <p>{footer.legal}</p>
            <p>{footer.credit}</p>
          </div>
          <div className={s.footCols}>
            <div>
              <h3>{brand.fullName}</h3>
              <ul>
                {nav.map((n) => (
                  <li key={n.href}><a href={n.href}>{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Links</h3>
              <ul>
                {footer.links.map((it) => (
                  <li key={it.label}><a href={it.href} {...external(it.href)}>{it.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Social</h3>
              <ul>
                {footer.social.map((it) => (
                  <li key={it.label}><a href={it.href} target="_blank" rel="noreferrer">{it.label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className={s.footBottom}>
          <a href="#top" className={s.footMark} aria-label={brand.fullName}>
            <SvcLogo height="1em" variant="mono" />
          </a>
          <a className={s.footCta} href={links.give} target="_blank" rel="noreferrer">
            Give <Arrow />
          </a>
        </div>
        <div className={s.stripes} aria-hidden="true">
          <span />
          <span />
        </div>
      </footer>
    </div>
  );
}
