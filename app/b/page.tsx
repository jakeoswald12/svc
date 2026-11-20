import SvcLogo from "@/app/_shared/SvcLogo";
import { about, brand, footer, impact, lineup, links, nav, newsletter, nextSteps, partners, photos, schedule, sunday, tracks, venue, watch } from "@/lib/content";
import Carousel from "./Carousel";
import Header from "./Header";
import Newsletter from "./Newsletter";
import Reveal from "./Reveal";
import styles from "./page.module.css";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const trackColor: Record<string, string> = Object.fromEntries(tracks.map((t) => [t.name, t.color]));

// One card per track, plus Sunday SVC, in the order the weekend runs.
const trackCards = [
  ...tracks.map((t) => ({ slug: t.slug, name: t.name, color: t.color, lines: [t.where], body: t.body, events: t.events })),
  { slug: "sunday", name: sunday.name, color: "var(--ink)", lines: [sunday.when, sunday.where], body: sunday.body, events: sunday.events },
];
const trackPhoto: Record<string, { src: string; alt: string; pos: string }> = {
  music: { src: "/photos/music-1.jpg", alt: "Band on stage under blue lights", pos: "58% 50%" },
  service: { src: "/photos/service-1.jpg", alt: "Volunteer talking with guests at a table", pos: "20% 50%" },
  marketplace: { src: "/photos/marketplace-2.jpg", alt: "Panel of five speakers on stage", pos: "52% 50%" },
  film: { src: "/photos/film-4.jpg", alt: "Host with a microphone in front of a camera", pos: "78% 50%" },
  sunday: { src: "/photos/sunday-4.jpg", alt: "Sunday SVC stage at dusk", pos: "58% 50%" },
};

const rowOne = [
  { src: "/photos/sunday-2.jpg", alt: "Crowd smiling at an outdoor gathering" },
  { src: "/photos/music-2.jpg", alt: "Band on stage under pink and purple lights" },
  { src: "/photos/mission-night.jpg", alt: "Three people praying together" },
  { src: "/photos/schedule-header.jpg", alt: "Outdoor crowd with the Austin skyline behind" },
  { src: "/photos/film-1.jpg", alt: "Night of Stories on stage" },
  { src: "/photos/service-4.jpg", alt: "Two people talking in a crowd" },
  { src: "/photos/marketplace-4.jpg", alt: "Seated audience outdoors" },
  { src: "/photos/music-3.jpg", alt: "Fans at the stage barrier" },
];
const rowTwo = [
  { src: "/photos/marketplace-3.jpg", alt: "Group of attendees laughing" },
  { src: "/photos/sunday-1.jpg", alt: "Speaker on the Sunday SVC stage" },
  { src: "/photos/service-3.jpg", alt: "Two people praying outdoors" },
  { src: "/photos/marketplace-1.jpg", alt: "Panel conversation on stage" },
  { src: "/photos/music-4.jpg", alt: "Crowd filling the venue at night" },
  { src: "/photos/film-3.jpg", alt: "Writers Round on stage" },
  { src: "/photos/sunday-3.jpg", alt: "People worshipping with hands raised" },
  { src: "/photos/service-2.jpg", alt: "Street team outside a venue" },
];

const stepPhoto: Record<string, { alt: string; pos: string }> = {
  Pray: { alt: "People praying in a crowd", pos: "30% 50%" },
  Partner: { alt: "Outdoor stage and crowd", pos: "62% 50%" },
  Give: { alt: "Crowd at an outdoor gathering", pos: "50% 50%" },
};

const videos = watch.videos.slice(0, 8);

const logoSize: Record<string, [number, number]> = {
  Radical: [63, 62], "Gospel Music Association": [62, 62], "RMG Music": [1410, 712], MultiTracks: [218, 32], C12: [200, 193], CAFF: [420, 311],
  "Convoy of Hope": [63, 62], "House of Proclamation": [70, 70], FaithTech: [40, 56], "Resource Global": [1500, 488], Palau: [199, 56],
  "Venture Forge": [156, 62], "Serve Source": [600, 72], "Austin Blessings Co-op": [120, 120], ADRN: [198, 120], GAMS: [360, 54], RVVL: [176, 120],
  "Dream Together 2030": [221, 120],
};
// Dark artwork that needs flipping to sit on the dark tiles.
const logoInvert = new Set(["RMG Music"]);

export default function Page() {
  return (
    <>
      <a href="#tracks" className={styles.skip}>Skip to content</a>
      <Header />
      <main id="top">
        <section className={styles.hero} aria-label={brand.edition}>
          <img className={styles.heroMedia} src={photos.hero} alt="Outdoor stage at dusk with a crowd in front" width={1500} height={1000} fetchPriority="high" />
          <div className={styles.heroInner}>
            <h1 className={styles.heroTitle}>{brand.tagline}</h1>
            <p className={styles.heroMeta}>
              {brand.dates}
              <br />
              {brand.venue}
              <br />
              {brand.admission}
            </p>
            <a href="#schedule" className={`${styles.btn} ${styles.btnLight}`}>See the schedule</a>
          </div>
        </section>

        <Reveal as="section" className={styles.intro}>
          <div id="about" className={styles.anchor} />
          <p className={styles.introText}>{about.lead}</p>
          <p className={styles.introBody}>
            {about.body} {about.close}
          </p>
          <div className={styles.actions}>
            <a href="#schedule" className={`${styles.btn} ${styles.btnPrimary}`}>See the schedule</a>
            <a href={links.give} {...external} className={`${styles.btn} ${styles.btnSecondary}`}>Give</a>
          </div>
        </Reveal>

        <section id="tracks" className={styles.section}>
          <Reveal>
            <h2 className={styles.title}>Tracks</h2>
          </Reveal>
          <Reveal>
            <Carousel label="Tracks" trackClassName={styles.locTrack} className={styles.locCarousel}>
              {trackCards.map((t) => (
                <li key={t.slug} className={styles.loc}>
                  <div className={styles.locMedia}>
                    <img src={trackPhoto[t.slug].src} alt={trackPhoto[t.slug].alt} width={1500} height={1000} loading="lazy" style={{ objectPosition: trackPhoto[t.slug].pos }} />
                  </div>
                  <h3 className={styles.locCity}>
                    <span className={styles.dot} style={{ background: t.color }} aria-hidden="true" />
                    {t.name}
                  </h3>
                  <p className={styles.locState}>
                    {t.lines.map((l, i) => (
                      <span key={l}>
                        {i > 0 && <br />}
                        {l}
                      </span>
                    ))}
                  </p>
                  <p className={styles.locMeta}>{t.body}</p>
                  <ul className={styles.locEvents}>
                    {t.events.map((e) => (
                      <li key={e.title}>{e.title}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </Carousel>
          </Reveal>
        </section>

        <section className={styles.gallery} aria-label="Photos">
          <Reveal>
            <Carousel label="Event photos, row one" trackClassName={styles.galleryTrack}>
              {rowOne.map((p) => (
                <li key={p.src} className={styles.galleryTile}>
                  <img src={p.src} alt={p.alt} width={1500} height={1000} loading="lazy" />
                </li>
              ))}
            </Carousel>
            <Carousel label="Event photos, row two" trackClassName={styles.galleryTrack} offset={0.5}>
              {rowTwo.map((p) => (
                <li key={p.src} className={styles.galleryTile}>
                  <img src={p.src} alt={p.alt} width={1500} height={1000} loading="lazy" />
                </li>
              ))}
            </Carousel>
          </Reveal>
        </section>

        <section id="impact" className={styles.features}>
          <Reveal className={styles.feature}>
            <div className={styles.featureText}>
              <h2 className={styles.featureTitle}>{impact.heading}</h2>
              <dl className={styles.stats}>
                {impact.stats.map((s) => (
                  <div key={s.label} className={styles.stat}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className={styles.featureBody}>{impact.past}</p>
            </div>
            <div className={styles.featureMedia}>
              <img src="/photos/impact-crowd.jpg" alt="Crowd with hands raised" width={1500} height={1000} loading="lazy" style={{ objectPosition: "48% 50%" }} />
            </div>
          </Reveal>
        </section>

        <section id="lineup" className={styles.section}>
          <Reveal>
            <h2 className={styles.title}>{lineup.heading}</h2>
          </Reveal>
          <Reveal>
            <Carousel label={lineup.heading} trackClassName={styles.speakerTrack} className={styles.speakerCarousel}>
              {lineup.speakers.map((s) => (
                <li key={s.name} className={styles.speaker}>
                  <div className={`${styles.speakerMedia} ${s.photo ? "" : styles.toneSage}`}>
                    {s.photo ? (
                      <img src={s.photo} alt={s.name} width={420} height={525} loading="lazy" />
                    ) : (
                      <span className={styles.speakerInitial} aria-hidden="true">{s.name}</span>
                    )}
                  </div>
                  <h3 className={styles.speakerName}>{s.name}</h3>
                  <p className={styles.speakerOrg}>{s.role}</p>
                </li>
              ))}
            </Carousel>
            <p className={styles.note}>{lineup.more}</p>
          </Reveal>
        </section>

        <section id="schedule" className={styles.section}>
          <Reveal>
            <h2 className={styles.title}>{schedule.heading}</h2>
          </Reveal>
          <Reveal>
            <ol className={styles.days}>
              {schedule.days.map((d) => (
                <li key={d.day} className={styles.day}>
                  <h3 className={styles.dayTitle}>{d.day}</h3>
                  <p className={styles.dayLabel}>{d.label}</p>
                  <ul className={styles.formatList}>
                    {d.items.map((it) => (
                      <li key={it.title} className={styles.formatItem}>
                        <p className={styles.itemTrack}>
                          <span className={styles.dot} style={{ background: trackColor[it.track] ?? "var(--ink)" }} aria-hidden="true" />
                          {it.track}
                        </p>
                        <h4 className={styles.formatTitle}>{it.title}</h4>
                        <p className={styles.formatBody}>{[it.time, it.place].filter(Boolean).join(" · ")}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className={styles.note}>{schedule.note}</p>
            <div className={styles.actions}>
              <a href={links.schedule} {...external} className={`${styles.btn} ${styles.btnPrimary}`}>See the schedule</a>
            </div>
          </Reveal>
        </section>

        <section id="venue" className={styles.band} aria-labelledby="b-venue">
          <div className={styles.bandInner}>
            <Reveal className={styles.bandFigure}>
              <div className={styles.bandMedia}>
                <img src={venue.photo} alt="Huston-Tillotson University campus on the hill" width={1600} height={640} loading="lazy" style={{ objectPosition: "29% 50%" }} />
              </div>
              <p className={styles.credit}>{venue.photoCredit}</p>
            </Reveal>
            <Reveal className={styles.bandText}>
              <h2 id="b-venue" className={`${styles.title} ${styles.titleLeft}`}>{venue.heading}</h2>
              <p className={styles.venueName}>{venue.name}</p>
              <p className={styles.venueAddress}>{venue.address}</p>
              <ul className={styles.formatList}>
                {venue.points.map((p) => (
                  <li key={p.title} className={styles.formatItem}>
                    <h3 className={styles.formatTitle}>{p.title}</h3>
                    <p className={styles.formatBody}>{p.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal>
            <ul className={styles.places}>
              {venue.places.map((p) => (
                <li key={p.name} className={styles.place}>
                  <h3 className={styles.placeName}>{p.name}</h3>
                  <p className={styles.placeUse}>{p.use}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="watch" className={styles.section}>
          <Reveal>
            <h2 className={styles.title}>{watch.heading}</h2>
          </Reveal>
          <Reveal>
            <Carousel label={watch.heading} trackClassName={styles.watchTrack} className={styles.watchCarousel}>
              {videos.map((v) => (
                <li key={v.id} className={styles.video}>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} {...external} className={styles.videoLink}>
                    <span className={styles.videoMedia}>
                      <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
                      <span className={styles.play} aria-hidden="true">
                        <svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 1v10l9-5z" fill="currentColor" /></svg>
                      </span>
                    </span>
                    <span className={styles.videoTitle}>{v.title}</span>
                    <span className={styles.videoTag}>{v.tag}</span>
                  </a>
                </li>
              ))}
            </Carousel>
            <p className={styles.note}>{watch.note}</p>
            <div className={styles.actions}>
              <a href={watch.cta.href} {...external} className={`${styles.btn} ${styles.btnPrimary}`}>{watch.cta.label}</a>
            </div>
          </Reveal>
        </section>

        <section id="next-steps" className={styles.section}>
          <Reveal>
            <h2 className={styles.title}>{nextSteps.heading}</h2>
          </Reveal>
          <ul className={styles.strategy}>
            {nextSteps.items.map((s) => (
              <Reveal as="li" key={s.title} className={styles.strategyItem}>
                <div className={styles.strategyMedia}>
                  <img src={s.photo} alt={stepPhoto[s.title].alt} width={1500} height={1000} loading="lazy" style={{ objectPosition: stepPhoto[s.title].pos }} />
                </div>
                <h3 className={styles.itemTitle}>{s.title}</h3>
                <p className={styles.itemBody}>{s.body}</p>
                <a href={s.href} {...(s.href.startsWith("http") ? external : {})} className={`${styles.btn} ${styles.btnPrimary}`}>{s.cta}</a>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className={styles.note}>{nextSteps.givingNote}</p>
          </Reveal>
        </section>

        <section id="partners" className={styles.section}>
          <Reveal>
            <h2 className={styles.title}>Partners</h2>
          </Reveal>
          <Reveal>
            <ul className={styles.partners}>
              {partners.map((p) => (
                <li key={p.name} className={styles.partner}>
                  <img src={p.logo} alt={p.name} width={logoSize[p.name]?.[0] ?? 200} height={logoSize[p.name]?.[1] ?? 80} loading="lazy" className={logoInvert.has(p.name) ? styles.partnerInvert : undefined} />
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="updates" className={styles.vision}>
          <Reveal className={styles.visionInner}>
            <h2 className={styles.title}>{newsletter.heading}</h2>
            <p className={styles.visionBody}>{newsletter.body}</p>
            <Newsletter />
          </Reveal>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <nav className={styles.footerCol} aria-label="On this page">
            <h2 className={styles.footerHead}>On this page</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className={styles.footerCol} aria-label="Links">
            <h2 className={styles.footerHead}>Links</h2>
            <ul>
              {footer.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...(l.href.startsWith("http") ? external : {})}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className={styles.footerCol} aria-label="Social">
            <h2 className={styles.footerHead}>Social</h2>
            <ul>
              {footer.social.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...external}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.footerCta}>
            <a href={links.give} {...external} className={`${styles.btn} ${styles.btnPrimary}`}>Give</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <SvcLogo variant="mono" height={40} />
          <p className={styles.legal}>
            {footer.legal}
            <br />
            {footer.credit}
          </p>
        </div>
      </footer>
    </>
  );
}
