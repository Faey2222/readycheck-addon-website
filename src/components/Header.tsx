import { useEffect, useRef, useState } from 'react'
import { langNames, site } from '../config'
import { useI18n } from '../i18n'
// Raster copy of the SVG (rendered at 3x): Safari draws the SVG's filters at low resolution, so the SVG looks pixelated on iPhones.
import logo from '../assets/brand/readycheck-raster.webp'
import { Icon } from './ui'

/** Language menu: a button with the current language, a list of all six in their own names. */
function LangMenu() {
  const { t, lang, setLang } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current?.querySelector<HTMLButtonElement>('.lang__btn')?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={`lang ${open ? 'is-open' : ''}`} ref={ref}>
      <button
        type="button"
        className="lang__btn"
        aria-expanded={open}
        aria-controls="lang-list"
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="globe" />
        <span className="visually-hidden">{t.nav.language}: </span>
        <span lang={lang}>{langNames[lang]}</span>
        <Icon name="chevron" className="lang__chev" />
      </button>
      <ul id="lang-list" className="lang__list" hidden={!open}>
        {site.languages.map((l) => (
          <li key={l}>
            <button
              type="button"
              lang={l}
              aria-current={l === lang ? 'true' : undefined}
              onClick={() => {
                setLang(l)
                setOpen(false)
              }}
            >
              {langNames[l]}
              {l === lang && <Icon name="check" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Header() {
  const { t } = useI18n()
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
    { href: '#faq', label: t.nav.faq },
  ]

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="site-header__inner container">
        <a href="#top" className="site-header__brand" aria-label={t.nav.home}>
          <img src={logo} alt="" width="212" height="50" />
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
          <LangMenu />
          <a className="btn btn--gold btn--sm" href="#download" onClick={() => setOpen(false)}>
            <Icon name="download" />
            {t.nav.download}
          </a>
        </nav>
      </div>
    </header>
  )
}
