import { useState } from 'react'
import { site } from '../config'
import { useI18n } from '../i18n'
import release from '../generated/release.json'
import { changelog } from '../content/changelog'
import { shotSpecs, type ShotId } from '../content/screenshots'
import logo from '../assets/brand/Readycheck.svg'
import checkmark from '../assets/brand/Checkmark.svg'
import { Icon, Ornament, Reveal, SectionHead } from './ui'
import { Shot } from './Shot'

export function Highlights() {
  const { t } = useI18n()
  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="container">
        <Reveal className="intro__text">
          <h2 id="intro-title">{t.intro.title}</h2>
          <p>{t.intro.text}</p>
        </Reveal>
        <ul className="stats">
          {t.highlights.map((h, i) => (
            <Reveal as="li" key={h.label} delay={i * 90} className="stat">
              <span className="stat__value">{h.value}</span>
              <span className="stat__label">{h.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Features() {
  const { t } = useI18n()
  return (
    <section id="features" className="section features" aria-labelledby="features-title">
      <div className="container">
        <SectionHead id="features-title" title={t.features.title} lead={t.features.lead} />

        <div className="feature-list">
          {t.features.items.map((f, i) => {
            const shots = f.shots as ShotId[]
            const pair = shots.length > 1 && shots.every((s) => shotSpecs[s].ratio < 1)
            return (
              <article key={f.id} id={`feature-${f.id}`} className={`feature ${i % 2 ? 'feature--flip' : ''}`} aria-labelledby={`feature-${f.id}-title`}>
                <Reveal className="feature__copy">
                  <p className="kicker">
                    {f.kicker}
                    {'isNew' in f && f.isNew && (
                      <span className="badge badge--new">
                        <span className="badge__gem" aria-hidden="true" />
                        {t.features.newBadge}
                      </span>
                    )}
                  </p>
                  <h3 id={`feature-${f.id}-title`}>{f.title}</h3>
                  <p className="feature__text">{f.text}</p>
                  <ul className="checklist">
                    {f.bullets.map((b) => (
                      <li key={b}>
                        <Icon name="check" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={120} className={`feature__media ${pair ? 'feature__media--pair' : ''}`}>
                  {shots.map((s, k) => (
                    <Shot key={s} id={s} className={!pair && k > 0 ? 'shot--secondary' : ''} />
                  ))}
                </Reveal>
              </article>
            )
          })}
        </div>

        <Reveal className="more-head">
          <h3>{t.features.more.title}</h3>
          <Ornament />
        </Reveal>
        <ul className="more-grid">
          {t.features.more.items.map((m, i) => (
            <Reveal as="li" key={m.title} delay={(i % 3) * 90} className="card more-card">
              <Shot id={m.shot as ShotId} />
              <h4>{m.title}</h4>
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
              <span className="timeline__node" aria-hidden="true" />
              <div className="timeline__card card">
                <header className="timeline__head">
                  <h3>
                    <span className="timeline__version">{e.version}</span> <span className="timeline__title">{e.title[lang]}</span>
                  </h3>
                  <p className="timeline__meta">
                    {e.upcoming ? (
                      <span className="badge badge--new">
                        <span className="badge__gem" aria-hidden="true" />
                        {t.changelog.upcoming}
                      </span>
                    ) : (
                      <>
                        {e.version === release.version && <span className="badge badge--version">{t.changelog.latest}</span>}
                        <time dateTime={e.date}>{date(e.date)}</time>
                      </>
                    )}
                  </p>
                </header>
                <ul className="timeline__list">
                  {e.items[lang].map((it) => (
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
        <SectionHead id="download-title" title={t.download.title} lead={t.download.lead} />

        <Reveal className="download__version">
          <img src={checkmark} alt="" width="44" height="40" />
          <div>
            <span className="download__version-label">{t.download.current}</span>
            <strong>{release.version}</strong>
            <span className="download__version-date">{date(release.publishedAt)}</span>
          </div>
        </Reveal>

        <div className="download__cards">
          <Reveal className="card dl-card dl-card--primary">
            <span className="badge badge--gold">{t.download.curseforge.badge}</span>
            <h3>{t.download.curseforge.title}</h3>
            <p>{t.download.curseforge.text}</p>
            <a className="btn btn--gold btn--lg" href={site.links.curseforge} target="_blank" rel="noopener">
              <Icon name="download" />
              {t.download.curseforge.cta}
            </a>
          </Reveal>
          <Reveal delay={100} className="card dl-card">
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
          <Reveal className="card install">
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
          <Reveal delay={100} className="card commands">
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

export function Discord() {
  const { t } = useI18n()
  const href = site.links.discord
  return (
    <section id="discord" className="section discord" aria-labelledby="discord-title">
      <div className="container">
        <Reveal className="discord__card">
          <div className="discord__art" aria-hidden="true">
            <img src={checkmark} alt="" />
          </div>
          <div className="discord__copy">
            <h2 id="discord-title">{t.discord.title}</h2>
            <p>{t.discord.text}</p>
            {href ? (
              <a className="btn btn--blue btn--lg" href={href} target="_blank" rel="noopener">
                <Icon name="chat" />
                {t.discord.cta}
              </a>
            ) : (
              // Placeholder until site.links.discord is set in src/config.ts
              <p className="discord__soon" data-placeholder="discord">
                <Icon name="chat" />
                {t.discord.soon}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useI18n()
  const links = [
    { href: site.links.curseforge, label: 'CurseForge' },
    { href: site.links.github, label: 'GitHub' },
    ...(site.links.discord ? [{ href: site.links.discord, label: 'Discord' }] : []),
  ]
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img src={logo} alt="Readycheck" width="180" height="36" />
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

