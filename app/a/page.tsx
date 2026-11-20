import SvcLogo from "@/app/_shared/SvcLogo";
import {
  about, brand, footer, impact, lineup, links, nav, newsletter, nextSteps, partners, photos, schedule, tracks, venue, watch,
} from "@/lib/content";
import { CountUp, Effects, EmailForm, Nav, Tracks } from "./client";
import s from "./page.module.css";

const words = brand.tagline.split(". ");
const taglineA = `${words.slice(0, -1).join(". ")}.`;
const taglineB = words[words.length - 1];

const strip = [
  "/photos/sunday-4.jpg", "/photos/music-3.jpg", "/photos/marketplace-2.jpg", "/photos/schedule-header.jpg",
  "/photos/film-4.jpg", "/photos/sunday-2.jpg", "/photos/music-2.jpg", "/photos/service-2.jpg",
  "/photos/marketplace-4.jpg", "/photos/film-3.jpg", "/photos/mission-night.jpg", "/photos/sunday-3.jpg",
];

const polaroids = [
  "/photos/next-pray.jpg", "/photos/marketplace-3.jpg", "/photos/sunday-3.jpg",
  "/photos/next-partner.jpg", "/photos/service-1.jpg", "/photos/next-give.jpg",
];

const featured = [0, 1, 2, 3, 11].map((i) => watch.videos[i]);
const trackColor = (name: string) => tracks.find((t) => t.name === name)?.color;
const wideLogos = new Set(["GAMS", "Serve Source"]);
const blackLogos = new Set(["RMG Music"]);
const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function torn(seed: number, flip = false) {
  let x = seed;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280), x / 233280);
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const y = 10 + rnd() * 9 + Math.sin(i / 7) * 4 + (rnd() > 0.9 ? rnd() * 8 : 0);
    pts.push(`${(i / 120) * 1440},${(flip ? 40 - y : y).toFixed(1)}`);
  }
  return flip ? `M0,0 L${pts.join(" L")} L1440,0 Z` : `M0,40 L${pts.join(" L")} L1440,40 Z`;
}

const Play = () => (
  <span className={s.playIcon} aria-hidden="true">
    <svg viewBox="0 0 24 24" width="24" height="24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
  </span>
);

export default function Page() {
  return (
    <div className={s.root} data-a-root id="top">
      <Effects />
      <a href="#main" className={s.skip}>Skip to main content</a>
      <Nav />

      <main id="main">
        {/* Hero */}
        <section className={s.hero}>
          <img src={photos.hero} alt="Outdoor stage at dusk with a crowd in front" width={1500} height={1000} className={s.heroMedia} fetchPriority="high" />
          <span className={s.heroShade} aria-hidden="true" />
          <div className={`${s.container} ${s.heroInner}`}>
            <div>
              <p className={`${s.tag} ${s.heroTag}`}>{brand.edition}</p>
              <h1 className={s.h1}>
                {taglineA} <span className={s.gold}>{taglineB}</span>
              </h1>
            </div>
            <div className={s.heroSide}>
              <p>{brand.note}</p>
              <a href="#schedule" className={`${s.btn} ${s.btnLg}`}><span>See the schedule</span></a>
            </div>
          </div>
          <ul className={`${s.container} ${s.heroDates}`}>
            <li><strong>Dates</strong><span>{brand.dates}</span></li>
            <li><strong>Venue</strong><span>{brand.venue}</span></li>
            <li><strong>Admission</strong><span>{brand.admission}</span></li>
          </ul>
          <svg className={s.torn} viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d={torn(7)} /></svg>
        </section>

        {/* About */}
        <section className={s.section} id="about">
          <div className={`${s.container} ${s.split}`}>
            <div>
              <h2 className={s.h2} data-reveal>About</h2>
              <p className={s.aboutLead} data-reveal>{about.lead}</p>
              <div className={s.aboutBody} data-reveal>
                <p>{about.body}</p>
                <p>{about.close}</p>
              </div>
            </div>
            <div className={s.splitMedia}>
              <div className={s.card} data-reveal>
                <img src="/photos/impact-crowd.jpg" alt="People in the crowd with hands raised" width={1500} height={1000} loading="lazy" className={s.cardImg} style={{ objectPosition: "55% 50%" }} />
              </div>
              <div className={s.card} data-reveal style={{ ["--d" as string]: "120ms" }}>
                <img src="/photos/music-3.jpg" alt="People at the front of the crowd at a night show" width={1500} height={1000} loading="lazy" className={s.cardImg} style={{ objectPosition: "50% 50%" }} />
              </div>
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className={`${s.section} ${s.impact}`} id="impact">
          <div className={s.container}>
            <h2 className={`${s.h2} ${s.center}`} data-reveal>{impact.heading}</h2>
            <dl className={s.stats}>
              {impact.stats.map((st, i) => (
                <div key={st.label} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <dd><CountUp value={st.value} /></dd>
                  <dt>{st.label}</dt>
                </div>
              ))}
            </dl>
            <p className={s.past} data-reveal>{impact.past}</p>
          </div>
        </section>

        {/* Tracks */}
        <section className={s.section} id="tracks">
          <div className={s.container}>
            <h2 className={`${s.h2} ${s.center}`} data-reveal>Tracks</h2>
            <Tracks />
          </div>
        </section>

        {/* Lineup */}
        <section className={s.section} id="lineup">
          <div className={s.container}>
            <h2 className={s.h2} data-reveal>2027 <span className={s.gold}>lineup</span></h2>
            <ul className={s.speakers}>
              {lineup.speakers.map((sp, i) => (
                <li key={sp.name} className={s.speaker} data-reveal style={{ ["--d" as string]: `${(i % 4) * 60}ms` }}>
                  {sp.photo ? (
                    <img src={sp.photo} alt="" width={420} height={525} loading="lazy" />
                  ) : (
                    <span className={s.speakerInitial} aria-hidden="true">{sp.name[0]}</span>
                  )}
                  <div className={s.speakerBody}>
                    <h3>{sp.name}</h3>
                    <p>{sp.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={`${s.tag} ${s.more}`} data-reveal>{lineup.more}</p>
          </div>
        </section>

        {/* Schedule */}
        <section className={s.section} id="schedule">
          <div className={s.container}>
            <h2 className={`${s.h2} ${s.center}`} data-reveal>{schedule.heading}</h2>
            <ol className={s.days}>
              {schedule.days.map((d, i) => (
                <li key={d.day} className={s.day} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <p className={s.tag}>{d.label}</p>
                  <h3>{d.day}</h3>
                  <ul>
                    {d.items.map((it) => (
                      <li key={it.title}>
                        <p className={s.dayMeta}>
                          <i className={s.dot} style={trackColor(it.track) ? { ["--c" as string]: trackColor(it.track) } : undefined} aria-hidden="true" />
                          {it.track}
                          {it.time && <em>{it.time}</em>}
                        </p>
                        <h4>{it.title}</h4>
                        <p>{it.place}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <div className={s.below} data-reveal>
              <p>{schedule.note}</p>
              <a href={links.schedule} {...ext(links.schedule)} className={`${s.btn} ${s.btnOutline}`}><span>See the schedule</span></a>
            </div>
          </div>
        </section>

        {/* Venue */}
        <section className={s.section} id="venue">
          <div className={`${s.container} ${s.split}`}>
            <div>
              <h2 className={s.h2} data-reveal>{venue.heading}</h2>
              <h3 className={s.venueName} data-reveal>{venue.name}</h3>
              <p className={`${s.tag} ${s.venueAddress}`} data-reveal>{venue.address}</p>
              <ul className={`${s.formatList} ${s.venueList}`}>
                {venue.points.map((pt, i) => (
                  <li key={pt.title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                    <div>
                      <h3>{pt.title}</h3>
                      <p>{pt.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <figure className={s.venuePhoto} data-reveal>
                <div className={s.card}>
                  <img src={venue.photo} alt="Huston-Tillotson University campus" width={1600} height={640} loading="lazy" className={s.cardImg} />
                </div>
                <figcaption>{venue.photoCredit}</figcaption>
              </figure>
              <ul className={s.rows} data-reveal>
                {venue.places.map((pl) => (
                  <li key={pl.name}>
                    <strong>{pl.name}</strong>
                    <span>{pl.use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Watch */}
        <section className={s.section} id="watch">
          <div className={s.container}>
            <h2 className={`${s.h2} ${s.center}`} data-reveal>{watch.heading}</h2>
            <ul className={s.videos}>
              {featured.map((v, i) => (
                <li key={v.id} className={i === 0 ? s.vidLeadItem : undefined} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className={`${s.vid} ${i === 0 ? s.vidLead : ""}`} aria-label={`Watch ${v.title} on YouTube (opens in a new tab)`}>
                    <span className={s.thumb}>
                      <img src={`https://i.ytimg.com/vi/${v.id}/${i === 0 ? "maxresdefault" : "hqdefault"}.jpg`} alt="" width={i === 0 ? 1280 : 480} height={i === 0 ? 720 : 360} loading="lazy" />
                      <Play />
                    </span>
                    <span className={s.vidText}>
                      <span className={s.tag}>{v.tag}</span>
                      <span className={s.vidTitle}>{v.title}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className={s.below} data-reveal>
              <p>{watch.note}</p>
              <a href={watch.cta.href} {...ext(watch.cta.href)} className={`${s.btn} ${s.btnOutline}`}><span>{watch.cta.label}</span></a>
            </div>
          </div>
          <div className={s.strip} aria-hidden="true">
            <div className={s.stripTrack}>
              {[...strip, ...strip].map((p, i) => (
                <img key={i} src={p} alt="" width={1500} height={1000} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
        </section>

        {/* Next steps */}
        <section className={s.vision} id="next-steps">
          <svg className={s.tornTop} viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d={torn(23, true)} /></svg>
          <div className={s.polaroids} aria-hidden="true">
            {polaroids.map((p, i) => (
              <span key={p} className={s.polaroid} data-i={i}>
                <img src={p} alt="" width={1500} height={1000} loading="lazy" />
              </span>
            ))}
          </div>
          <div className={`${s.container} ${s.visionInner}`}>
            <h2 className={s.h2} data-reveal>{nextSteps.heading}</h2>
            <ul className={s.steps} data-reveal>
              {nextSteps.items.map((it) => (
                <li key={it.title}>
                  <h3>{it.title}</h3>
                  <div>
                    <p>{it.body}</p>
                    <p className={s.tag}>{it.ref}</p>
                  </div>
                  <a href={it.href} {...ext(it.href)} className={`${s.btn} ${it.title === "Give" ? "" : s.btnOutline}`}><span>{it.cta}</span></a>
                </li>
              ))}
            </ul>
            <p className={s.visionBody} data-reveal>{nextSteps.givingNote}</p>
          </div>
          <svg className={s.torn} viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d={torn(41)} /></svg>
        </section>

        {/* Partners */}
        <section className={s.section} id="partners">
          <div className={s.container}>
            <h2 className={`${s.h2} ${s.center}`} data-reveal>Partners</h2>
            <ul className={s.partners} data-reveal>
              {partners.map((p) => (
                <li key={p.name}>
                  <img src={p.logo} alt={p.name} width={200} height={80} loading="lazy" data-wide={wideLogos.has(p.name) || undefined} data-white={blackLogos.has(p.name) || undefined} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Email updates */}
        <section className={s.sectionTight} id="updates">
          <div className={s.container}>
            <div className={s.cta} data-reveal>
              <SvcLogo height={40} className={s.logo} />
              <h2 className={s.h3}>{newsletter.heading}</h2>
              <p>{newsletter.body}</p>
              <EmailForm />
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.container} ${s.footerInner}`}>
          <div className={s.footerBrand}>
            <a href="#top" aria-label="Back to top"><SvcLogo height={34} className={s.logo} /></a>
            <p>{footer.legal}</p>
            <p>{footer.credit}</p>
          </div>
          <nav className={s.footerCols} aria-label="Footer">
            <div>
              <h2>Sections</h2>
              <ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
            </div>
            <div>
              <h2>Links</h2>
              <ul>{footer.links.map((l) => <li key={l.label}><a href={l.href} {...ext(l.href)}>{l.label}</a></li>)}</ul>
            </div>
            <div>
              <h2>Social</h2>
              <ul>{footer.social.map((l) => <li key={l.label}><a href={l.href} {...ext(l.href)}>{l.label}</a></li>)}</ul>
            </div>
          </nav>
        </div>
      </footer>
    </div>
  );
}
