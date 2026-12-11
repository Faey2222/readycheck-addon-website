import { useEffect, useState } from 'react'
import { site, type Lang } from '../config'
import { useI18n } from '../i18n'
import logo from '../assets/brand/Readycheck.svg'
import { Icon } from './ui'

const langNames: Record<Lang, string> = { de: 'Deutsch', en: 'English' }

export function Header() {
  const { t, lang, setLang } = useI18n()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = [
    { href: '#features', label: t.nav.features },
    { href: '#changelog', label: t.nav.changelog },
    { href: '#download', label: t.nav.download },
    { href: '#faq', label: t.nav.faq },
    { href: '#discord', label: t.nav.discord },
  ]

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="site-header__inner container">
        <a href="#top" className="site-header__brand" aria-label={t.nav.home}>
          <img src={logo} alt="" width="160" height="32" />
        </a>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          <span className="visually-hidden">{open ? t.nav.menuClose : t.nav.menuOpen}</span>
        </button>

        <nav id="site-nav" className="site-nav" aria-label={t.nav.label}>
          <ul className="site-nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="lang-switch" role="group" aria-label={t.nav.language}>
            {site.languages.map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                aria-pressed={l === lang}
                aria-label={langNames[l]}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <a className="btn btn--gold btn--sm" href="#download" onClick={() => setOpen(false)}>
            <Icon name="download" />
            {t.nav.download}
          </a>
        </nav>
      </div>
    </header>
  )
}
