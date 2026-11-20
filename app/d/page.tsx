import type { CSSProperties } from "react";
import { SvcMark } from "@/app/_shared/SvcLogo";
import {
  about,
  brand,
  footer,
  impact,
  lineup,
  links,
  newsletter,
  nextSteps,
  partners,
  photos,
  schedule,
  sunday,
  tracks,
  venue,
  watch,
} from "@/lib/content";
import { Carousel, EmailForm, RevealInit, ScheduleSticky } from "./Client";
import { Jank } from "./Jank";
import { Nav } from "./Nav";
import s from "./d.module.css";

const themeBySlug: Record<string, string> = {
  music: s.themeMusic,
  service: s.themeService,
  marketplace: s.themeMarketplace,
  film: s.themeFilm,
};

// Square poster crops.
const posterStyle: Record<string, CSSProperties> = {
  music: { objectPosition: "50% 50%" },
  service: { objectPosition: "30% 50%" },
  marketplace: { objectPosition: "38% 50%" },
  film: { objectPosition: "42% 50%" },
};

const trackColor: Record<string, string> = Object.fromEntries(tracks.map((t) => [t.name, t.color]));
const dayPhotos = ["/photos/service-2.jpg", "/photos/film-3.jpg", "/photos/service-1.jpg", "/photos/sunday-1.jpg"];
const chipPhotos = ["/photos/film-4.jpg", "/photos/music-2.jpg", "/photos/sunday-3.jpg"];

const days = schedule.days.map((d, i) => ({
  ...d,
  photo: dayPhotos[i],
  items: d.items.map((it) => ({ ...it, color: trackColor[it.track] ?? brand.colors.yellow })),
}));
const eventDays = schedule.days.slice(1);

const fanPhotos = [
  "/photos/sunday-4.jpg",
  "/photos/sunday-2.jpg",
  "/photos/music-1.jpg",
  "/photos/service-4.jpg",
  "/photos/film-2.jpg",
  "/photos/impact-crowd.jpg",
  "/photos/marketplace-2.jpg",
  "/photos/music-3.jpg",
  "/photos/schedule-header.jpg",
  "/photos/film-4.jpg",
  "/photos/next-give.jpg",
  "/photos/service-3.jpg",
  "/photos/music-2.jpg",
  "/photos/marketplace-3.jpg",
  "/photos/sunday-3.jpg",
  "/photos/mission-night.jpg",
];

const ringPhotos = [...photos.people, ...photos.stage, ...photos.crowd, ...photos.panels];

const rings = [
  { r: 285, n: 14, size: 46, dur: 80 },
  { r: 440, n: 16, size: 78, dur: 120 },
  { r: 640, n: 20, size: 124, dur: 170 },
];

// Feature the Writers Round (a photographic thumbnail), then six more.
const featured = watch.videos[1];
const moreVideos = watch.videos.filter((v) => v !== featured).slice(0, 6);
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

const Calendar = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const Pin = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.500 15.400 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="10.500" r="2.300" fill="currentColor" /></svg>
);
const Ticket = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7.500h16v3a1.800 1.800 0 0 0 0 3.600v3H4v-3a1.800 1.800 0 0 0 0-3.600z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M14 8v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1.5 3" /></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6.500 18.500 12 13 17.500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Play = ({ size = 26 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d="M7 4.500v15l13-7.500z" fill="currentColor" /></svg>
);

export default function Page() {
  let ringIndex = 0;
  return (
    <div className={s.root} id="top">
      <RevealInit />
      <Nav />

      <main>
        {/* Hero */}
        <section className={s.hero}>
          <div className={s.heroInner}>
            <div className={s.heroCopy}>
              <p className={s.heroEdition}>{brand.edition}</p>
              <h1 className={s.heroTitle}>
                <Jank text={brand.tagline} seed={3} />
              </h1>
              <dl className={s.heroFacts}>
                <div>
                  <dt>
                    <Calendar />
                    <span className={s.srOnly}>Dates</span>
                  </dt>
                  <dd>{brand.dates}</dd>
                </div>
                <div>
                  <dt>
                    <Pin />
                    <span className={s.srOnly}>Venue</span>
                  </dt>
                  <dd>{brand.venue}</dd>
                </div>
                <div>
                  <dt>
                    <Ticket />
                    <span className={s.srOnly}>Admission</span>
                  </dt>
                  <dd>{brand.admission}</dd>
                </div>
              </dl>
              <div className={s.heroCtas}>
                <a className={`${s.btn} ${s.btnWhite}`} href="#schedule">
                  See the schedule
                </a>
                <a className={`${s.btn} ${s.btnGhost}`} href={links.give}>
                  Give
                </a>
              </div>
            </div>
            <div className={s.heroMedia}>
              <div className={s.heroCard}>
                <img className={s.heroPhoto} src={photos.hero} alt="Outdoor stage at dusk with a crowd at SVC@SXSW" width={1500} height={1000} />
              </div>
              <ul className={s.heroChips}>
                {eventDays.map((d, i) => (
                  <li key={d.day} style={{ "--i": i } as CSSProperties}>
                    <span className={s.chipThumb}>
                      <img src={chipPhotos[i]} alt="" width={56} height={56} />
                    </span>
                    <a href="#schedule" className={s.chipBubble}>
                      <b>{d.day}</b>
                      <span>{d.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* About */}
        <section className={s.about} id="about">
          <div className={s.aboutInner}>
            <h2 className={s.h2}>
              <Jank text={about.heading} seed={4} />
            </h2>
            <div className={s.aboutCopy} data-reveal>
              <p className={s.aboutLead}>{about.lead}</p>
              <p>{about.body}</p>
              <p>{about.close}</p>
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className={s.stats} id="impact">
          <h2 className={s.h2Center}>
            <Jank text={impact.heading} seed={6} />
          </h2>
          <dl className={s.statsRow}>
            {impact.stats.map((st) => (
              <div key={st.label} data-reveal>
                <dd>{st.value}</dd>
                <dt>{st.label}</dt>
              </div>
            ))}
          </dl>
          <p className={s.statsNote}>{impact.past}</p>
        </section>

        {/* Tracks */}
        <section className={s.tracks} id="tracks">
          <h2 className={s.h2Center}>
            <Jank text="Tracks" seed={5} />
          </h2>
          <div className={s.invites}>
            {tracks.map((t) => (
              <article key={t.slug} className={`${s.invite} ${s.inviteFull} ${themeBySlug[t.slug]}`} data-reveal>
                <header className={s.inviteHead}>
                  <h3>
                    <Jank text={t.name} seed={t.name.length} />
                  </h3>
                  <p>{t.where}</p>
                </header>
                <div className={s.poster}>
                  <img src={t.photos[0]} alt={`${t.name} track at SVC@SXSW`} width={1500} height={1000} loading="lazy" style={posterStyle[t.slug]} />
                </div>
                <div className={s.inviteGlass}>
                  <p className={s.inviteBody}>{t.body}</p>
                  <ul className={s.inviteEvents}>
                    {t.events.map((e) => (
                      <li key={e.title}>
                        <b>{e.title}</b>
                        <span>{e.when}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
            <article className={`${s.invite} ${s.inviteWide} ${s.themeSunday}`} data-reveal>
              <header className={s.inviteHead}>
                <h3>
                  <Jank text={sunday.name} seed={8} />
                </h3>
                <p>{sunday.when}</p>
              </header>
              <div className={s.poster}>
                <img src={sunday.photos[0]} alt="Sunday SVC stage at SXSW" width={1500} height={1000} loading="lazy" />
              </div>
              <div className={s.inviteGlass}>
                <p className={s.inviteBody}>{sunday.body}</p>
                <dl>
                  <div>
                    <dt>
                      <Pin />
                      <span className={s.srOnly}>Where</span>
                    </dt>
                    <dd>{sunday.where}</dd>
                  </div>
                </dl>
                <ul className={`${s.inviteEvents} ${s.inviteEventsWide}`}>
                  {sunday.events.map((e) => (
                    <li key={e.title}>
                      <span>{e.when}</span>
                      <b>{e.title}</b>
                      {e.detail && <em>{e.detail}</em>}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        {/* Schedule */}
        <section className={s.schedule} id="schedule">
          <ScheduleSticky
            heading={
              <>
                <h2 className={s.h2}>
                  <Jank text={schedule.heading} seed={7} />
                </h2>
                <p className={s.scheduleNote}>{schedule.note}</p>
                <a className={`${s.pill} ${s.pillLight}`} href={links.schedule}>
                  Full schedule
                  <Arrow />
                </a>
              </>
            }
            days={days}
          />
        </section>

        {/* Lineup */}
        <section className={s.lineup} id="lineup">
          <h2 className={s.h2Center}>
            <Jank text={lineup.heading} seed={13} />
          </h2>
          <Carousel label={lineup.heading}>
            {lineup.speakers.map((sp) =>
              sp.photo ? (
                <article key={sp.name} className={s.speakerCard}>
                  <div className={s.speakerPhoto}>
                    <img src={sp.photo} alt={sp.name} width={420} height={525} loading="lazy" />
                  </div>
                  <h3>{sp.name}</h3>
                  <p>{sp.role}</p>
                </article>
              ) : (
                <article key={sp.name} className={`${s.speakerCard} ${s.speakerType}`}>
                  <div className={s.speakerPhoto}>
                    <span>
                      <Jank text={sp.name} seed={12} />
                    </span>
                  </div>
                  <h3>{sp.name}</h3>
                  <p>{sp.role}</p>
                </article>
              )
            )}
          </Carousel>
          <p className={s.lineupMore}>{lineup.more}</p>
        </section>

        {/* Venue */}
        <section className={s.venue} id="venue">
          <h2 className={s.h2Center}>
            <Jank text={venue.heading} seed={11} />
          </h2>
          <p className={s.venueName}>{venue.name}</p>
          <p className={s.venueAddress}>{venue.address}</p>
          <figure className={s.venueFigure} data-reveal>
            <div className={s.venueFrame}>
              <img src={venue.photo} alt="Huston-Tillotson University campus" width={1600} height={640} loading="lazy" />
            </div>
            <figcaption>{venue.photoCredit}</figcaption>
          </figure>
          <ol className={s.formatList}>
            {venue.points.map((p) => (
              <li key={p.title} data-reveal>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
          <ul className={s.places}>
            {venue.places.map((p) => (
              <li key={p.name} data-reveal>
                <b>{p.name}</b>
                <span>{p.use}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Watch */}
        <section className={s.watch} id="watch">
          <h2 className={s.h2Center}>
            <Jank text={watch.heading} seed={15} />
          </h2>
          <p className={s.watchNote}>{watch.note}</p>
          <a className={s.watchFeature} href={yt(featured.id)} target="_blank" rel="noopener noreferrer" data-reveal>
            <span className={s.watchFrame}>
              <img src={`https://i.ytimg.com/vi/${featured.id}/maxresdefault.jpg`} alt="" width={1280} height={720} loading="lazy" />
              <span className={s.playPill}>
                <Play />
                <span>Watch</span>
              </span>
            </span>
            <span className={s.watchCaption}>
              <b>{featured.title}</b>
              <span>{featured.tag}</span>
            </span>
            <span className={s.srOnly}>Opens YouTube in a new tab</span>
          </a>
          <ul className={s.watchGrid}>
            {moreVideos.map((v) => (
              <li key={v.id} data-reveal>
                <a className={s.watchCard} href={yt(v.id)} target="_blank" rel="noopener noreferrer">
                  <span className={s.watchThumb}>
                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
                    <span className={s.playDot}>
                      <Play size={18} />
                    </span>
                  </span>
                  <b>{v.title}</b>
                  <span>{v.tag}</span>
                  <span className={s.srOnly}>Opens YouTube in a new tab</span>
                </a>
              </li>
            ))}
          </ul>
          <div className={s.centerCta}>
            <a className={`${s.pill} ${s.pillDark}`} href={watch.cta.href} target="_blank" rel="noopener noreferrer">
              {watch.cta.label}
              <Arrow />
            </a>
          </div>
        </section>

        {/* Photos */}
        <section className={s.photos} id="photos">
          <h2 className={s.h2}>
            <Jank text="Photos" seed={17} />
          </h2>
          <div className={s.fan} style={{ "--n": fanPhotos.length } as CSSProperties}>
            <div className={s.fanTrack}>
              {[...fanPhotos, ...fanPhotos].map((p, i) => (
                <div key={i} className={s.fanCard} style={{ "--i": i, zIndex: fanPhotos.length * 2 - i } as CSSProperties} aria-hidden={i >= fanPhotos.length}>
                  <img src={p} alt="" width={1500} height={1000} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Next steps */}
        <section className={s.steps} id="next-steps">
          <h2 className={s.h2}>
            <Jank text={nextSteps.heading} seed={9} />
          </h2>
          <div className={s.stepGrid}>
            {nextSteps.items.map((n, i) => (
              <article key={n.title} className={s.stepCard} data-reveal>
                <div className={s.stepPhoto}>
                  <img src={n.photo} alt="" width={1500} height={1000} loading="lazy" />
                </div>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
                <a className={`${s.pill} ${i === 2 ? s.pillDark : s.pillOutline}`} href={n.href}>
                  {n.cta}
                  <Arrow />
                </a>
              </article>
            ))}
          </div>
          <p className={s.stepsNote}>{nextSteps.givingNote}</p>
        </section>

        {/* Partners */}
        <section className={s.partners} id="partners">
          <h2 className={s.h2Center}>
            <Jank text="Partners" seed={19} />
          </h2>
          <ul className={s.partnerGrid}>
            {partners.map((p) => (
              <li key={p.name} data-reveal>
                <span className={s.partnerLogo}>
                  <img src={p.logo} alt="" width={240} height={96} loading="lazy" data-dark={p.logo.includes("rmg-logo") || undefined} />
                </span>
                <span className={s.partnerName}>{p.name}</span>
              </li>
            ))}
          </ul>
          <div className={s.centerCta}>
            <a className={`${s.pill} ${s.pillDark}`} href={links.partner}>
              Partner
            </a>
          </div>
        </section>

        {/* Email updates */}
        <section className={s.email} id="email">
          <div className={s.emailCard} data-reveal>
            <h2 className={s.emailTitle}>
              <Jank text={newsletter.heading} seed={21} />
            </h2>
            <p className={s.emailBody}>{newsletter.body}</p>
            <EmailForm cta={newsletter.cta} />
          </div>
        </section>

        {/* Give */}
        <section className={s.orbit} aria-label="Give">
          <div className={s.orbitMask} aria-hidden="true">
            <div className={s.orbitStage}>
              {rings.map((ring, ri) => (
                <div key={ri} className={s.ring} style={{ "--dur": `${ring.dur}s` } as CSSProperties}>
                  {Array.from({ length: ring.n }).map((_, i) => {
                    const src = ringPhotos[ringIndex++ % ringPhotos.length];
                    const style = {
                      "--a": `${(360 / ring.n) * i}deg`,
                      "--r": `${ring.r}px`,
                      "--t": `${((i * 37 + ri * 11) % 28) - 14}deg`,
                      width: ring.size,
                      height: ring.size,
                    } as CSSProperties;
                    return (
                      <span key={i} style={style}>
                        <span>
                          <img src={src} alt="" width={ring.size} height={ring.size} loading="lazy" />
                        </span>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className={s.orbitCenter}>
            <a className={s.bigPill} href={links.give}>
              <Jank text="Give" seed={25} />
            </a>
            <p>
              {brand.dates}
              <br />
              {brand.venue}
            </p>
          </div>
        </section>
      </main>

      <footer className={s.footerWrap}>
        <div className={s.footer}>
          <div className={s.footerCols}>
            <nav aria-label="Links">
              <h2>Links</h2>
              <ul>
                {footer.links.map((it) => (
                  <li key={it.label}>
                    <a href={it.href}>{it.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Social">
              <h2>Social</h2>
              <ul>
                {footer.social.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} target="_blank" rel="noopener noreferrer">
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className={s.footerLegal}>
              <p>{brand.note}</p>
              <p>{footer.legal}</p>
              <p>{footer.credit}</p>
            </div>
          </div>
          <div className={s.footerMark} role="img" aria-label={brand.fullName}>
            <SvcMark variant="color" size="0.92em" />
            <span aria-hidden="true">{brand.fullName}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
