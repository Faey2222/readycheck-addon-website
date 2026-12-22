import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { site } from '../config'
import { useI18n } from '../i18n'
import release from '../generated/release.json'
import { changelog, inLang } from '../content/changelog'
import { shotRatio, type ShotId } from '../content/screenshots'
// Raster copy of the SVG (rendered at 3x): Safari draws the SVG's filters at low resolution, so the SVG looks pixelated on iPhones.
import logo from '../assets/brand/readycheck-raster.webp'
import checkmark from '../assets/brand/checkmark-raster.webp'
import { Gem, Icon, Reveal, SectionHead } from './ui'
import { Shot } from './Shot'

export function Intro() {
  const { t } = useI18n()
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <Reveal className="intro__head">
          <h2 id="intro-title">{t.intro.title}</h2>
        </Reveal>
        <Reveal delay={100} className="intro__body">
          <p>{t.intro.text}</p>
          <ul className="facts">
            {t.intro.facts.map((f) => (
              <li key={f}>
                <Gem />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/** Two shots: side by side at equal height when the second is portrait, else the second overlaps the first. */
function FeatureMedia({ shots }: { shots: ShotId[] }) {
  // no screenshot yet: the article is laid out as text only (feature--solo)
  if (shots.length === 0) return null
  if (shots.length === 1) {
    return (
      <Reveal delay={120} className="feature__media">
        <Shot id={shots[0]} />
      </Reveal>
    )
  }
  const [a, b] = shots
  if (shotRatio[b] < 1) {
    // columns in proportion to the images' aspect ratios give both the same height
    const style = { gridTemplateColumns: `${shotRatio[a]}fr ${shotRatio[b]}fr` } as CSSProperties
    return (
      <Reveal delay={120} className="feature__media feature__media--duo" style={style}>
        <Shot id={a} />
        <Shot id={b} />
      </Reveal>
    )
  }
  return (
    <Reveal delay={120} className={`feature__media feature__media--stack ${shotRatio[b] <= 1.05 ? 'is-square' : ''}`}>
      <Shot id={a} />
      <Shot id={b} className="shot--secondary" />
    </Reveal>
  )
}

/** Version in progress, if the page shows it; features marked `soon` arrive with it. */
const upcomingVersion = site.showUpcoming ? changelog.find((e) => e.upcoming)?.version : undefined

/** "New" for features of recent versions, "Coming in x.y.z" for those of the version in progress. */
function NewBadge({ isNew, soon }: { isNew: boolean; soon: boolean }) {
  const { t, fmt } = useI18n()
  if (soon && upcomingVersion) {
    return (
      <span className="badge badge--new">
        <Gem />
        {fmt(t.features.soonBadge, { version: upcomingVersion })}
      </span>
    )
  }
  if (!isNew && !soon) return null
  return (
    <span className="badge badge--new">
      <Gem />
      {t.features.newBadge}
    </span>
  )
}

/** Sticky bar of chips under the header while the features scroll by: one per feature and one for the cards; the one in view is marked. */
function FeatureNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // the last section whose top has passed a line a third down the screen
      const line = window.innerHeight * 0.35
      let current = items[0]?.id
      for (const it of items) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top <= line) current = it.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  // keep the marked chip in view when the bar scrolls sideways (narrow screens)
  useEffect(() => {
    const list = listRef.current
    const chip = list?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return
    const left = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2
    list.scrollTo({ left, behavior: 'smooth' })
  }, [active])

  return (
    <nav className="fnav" aria-label={label}>
      <ul className="fnav__list" ref={listRef}>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={it.id === active ? 'true' : undefined}>
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Features() {
  const { t } = useI18n()
  const navItems = useMemo(
    () => [
      ...t.features.items.map((f) => ({ id: `feature-${f.id}`, label: f.kicker })),
      { id: 'features-more', label: t.features.navMore },
    ],
    [t],
  )
  return (
    <section id="features" className="section features" aria-labelledby="features-title">
      <div className="container">
        <SectionHead id="features-title" title={t.features.title} lead={t.features.lead} note={t.features.shotsNote} />
        <FeatureNav items={navItems} label={t.features.navLabel} />

        <div className="feature-list">
          {t.features.items.map((f, i) => (
            <article
              key={f.id}
              id={`feature-${f.id}`}
              className={`feature ${i % 2 ? 'feature--flip' : ''} ${f.shots.length ? '' : 'feature--solo'}`}
              aria-labelledby={`feature-${f.id}-title`}
            >
              <Reveal className="feature__copy">
                <p className="kicker">
                  {f.kicker}
                  <NewBadge isNew={'isNew' in f && !!f.isNew} soon={'soon' in f && !!f.soon} />
                </p>
                <h3 id={`feature-${f.id}-title`}>{f.title}</h3>
                <p className="feature__text">{f.text}</p>
                <ul className="bullets">
                  {/* a bullet may be { text, beta: true } to carry the beta badge */}
                  {(f.bullets as (string | { text: string; beta?: boolean })[]).map((b) =>
                    typeof b === 'string' ? (
                      <li key={b}>{b}</li>
                    ) : (
                      <li key={b.text}>
                        <span className="badge badge--beta">{t.features.betaBadge}</span> {b.text}
                      </li>
                    ),
                  )}
                </ul>
              </Reveal>
              <FeatureMedia shots={f.shots as ShotId[]} />
            </article>
          ))}
        </div>

        <Reveal className="more-head" id="features-more">
          <h3>{t.features.more.title}</h3>
        </Reveal>
        <ul className="more-grid">
          {t.features.more.items.map((m, i) => (
            <Reveal as="li" key={m.title} delay={(i % 3) * 90} className="more-card">
              {m.shot && <Shot id={m.shot as ShotId} />}
              <h4>
                {m.title}
                <NewBadge isNew={'isNew' in m && !!m.isNew} soon={'soon' in m && !!m.soon} />
              </h4>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Changelog() {
  const { t, lang, date } = useI18n()
  const [all, setAll] = useState(false)
  const entries = changelog.filter((e) => site.showUpcoming || !e.upcoming)
  const firstCount = entries.filter((e) => e.upcoming).length + 4
  const shown = all ? entries : entries.slice(0, firstCount)

  return (
    <section id="changelog" className="section changelog" aria-labelledby="changelog-title">
      <div className="container container--narrow">
        <SectionHead id="changelog-title" title={t.changelog.title} lead={t.changelog.lead} />
        <ol className="timeline" id="changelog-list">
          {shown.map((e, i) => (
            <Reveal as="li" key={e.version} delay={Math.min(i, 4) * 60} className={`timeline__item ${e.upcoming ? 'is-upcoming' : ''}`}>
              <div className="timeline__side">
                <span className="timeline__version">{e.version}</span>
                {e.upcoming ? (
                  <span className="badge badge--new">
                    <Gem />
                    {t.changelog.upcoming}
                  </span>
                ) : (
                  <>
                    <time dateTime={e.date}>{date(e.date)}</time>
                    {e.version === release.version && <span className="badge badge--latest">{t.changelog.latest}</span>}
                  </>
                )}
              </div>
              <div className="timeline__body">
                <h3>{inLang(e.title, lang)}</h3>
                <ul className="timeline__list">
                  {inLang(e.items, lang).map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="changelog__actions">
          {entries.length > firstCount && (
            <button type="button" className="btn btn--ghost" aria-expanded={all} aria-controls="changelog-list" onClick={() => setAll((a) => !a)}>
              <Icon name="chevron" className={all ? 'icon--flip' : ''} />
              {all ? t.changelog.showLess : t.changelog.showOlder}
            </button>
          )}
          <a className="link-arrow" href={site.links.githubReleases} target="_blank" rel="noopener">
            {t.changelog.allNotes}
            <Icon name="external" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function Download() {
  const { t, fmt, date } = useI18n()
  const sizeMb = release.zipSize ? (release.zipSize / 1024 / 1024).toFixed(1) : null
  return (
    <section id="download" className="section download" aria-labelledby="download-title">
      <div className="container">
        <div className="download__top">
          <SectionHead id="download-title" title={t.download.title} lead={t.download.lead} />
          <Reveal className="download__version">
            <img src={checkmark} alt="" width="52" height="47" />
            <div>
              <span className="download__version-label">{t.download.current}</span>
              <strong>{release.version}</strong>
              <span className="download__version-date">{date(release.publishedAt)}</span>
            </div>
          </Reveal>
        </div>

        <div className="download__cards">
          <Reveal className="panel-card dl-card dl-card--primary">
            <span className="badge badge--gold">{t.download.curseforge.badge}</span>
            <h3>{t.download.curseforge.title}</h3>
            <p>{t.download.curseforge.text}</p>
            <a className="btn btn--gold btn--lg" href={site.links.curseforge} target="_blank" rel="noopener">
              <Icon name="download" />
              {t.download.curseforge.cta}
            </a>
          </Reveal>
          <Reveal delay={100} className="panel-card dl-card">
            <h3>{t.download.github.title}</h3>
            <p>{t.download.github.text}</p>
            <div className="dl-card__actions">
              <a className="btn btn--ghost btn--lg" href={release.zipUrl ?? release.url} rel="noopener">
                <Icon name="download" />
                {t.download.github.cta}
                {sizeMb && <span className="btn__note">{fmt(t.download.github.size, { size: sizeMb })}</span>}
              </a>
              <a className="link-arrow" href={site.links.githubReleases} target="_blank" rel="noopener">
                {t.download.github.ctaAll}
                <Icon name="external" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="download__help">
          <Reveal className="install">
            <h3>{t.download.install.title}</h3>
            <ol className="steps">
              {t.download.install.steps.map((s, i) => (
                <li key={i}>
                  <span className="steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={100} className="commands">
            <h3>{t.download.commands.title}</h3>
            <dl>
              {t.download.commands.items.map((c) => (
                <div key={c.cmd}>
                  <dt>
                    <code>{c.cmd}</code>
                  </dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const { t } = useI18n()
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container container--narrow">
        <SectionHead id="faq-title" title={t.faq.title} />
        <div className="faq__list">
          {t.faq.items.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 5) * 50}>
              <details className="faq__item">
                <summary>
                  <span>{f.q}</span>
                  <Icon name="chevron" />
                </summary>
                <div className="faq__answer">
                  <p>{f.a}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useI18n()
  const links = [
    { href: site.links.curseforge, label: 'CurseForge' },
    { href: site.links.github, label: 'GitHub' },
  ]
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img src={logo} alt="Readycheck" width="170" height="40" />
          <p>{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.footer.links} className="site-footer__nav">
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener">
                  {l.label}
                </a>
              </li>
            ))}
            {site.legal.imprint && (
              <li>
                <a href={site.legal.imprint}>{t.footer.imprint}</a>
              </li>
            )}
            {site.legal.privacy && (
              <li>
                <a href={site.legal.privacy}>{t.footer.privacy}</a>
              </li>
            )}
          </ul>
        </nav>
        <a href="#top" className="site-footer__top">
          <Icon name="arrowUp" />
          {t.footer.top}
        </a>
      </div>
      <div className="container site-footer__fine">
        <p>
          <strong>{t.footer.credits}:</strong> {t.footer.creditsText}
        </p>
        <p>{t.footer.disclaimer}</p>
        <p>
          © {new Date().getFullYear()} {site.name} · {site.domain}
        </p>
      </div>
    </footer>
  )
}
