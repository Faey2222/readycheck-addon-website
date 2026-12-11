import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { site } from '../config'
import { useI18n } from '../i18n'
import release from '../generated/release.json'
import checkmarkSvg from '../assets/brand/Checkmark.svg?raw'
import { Icon } from './ui'

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/** Drifting embers in gold and blue behind the hero. Stops when off screen, absent with reduced motion. */
function Embers() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || reduced) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w = 0
    let h = 0
    let raf = 0
    let running = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; hue: 'g' | 'b'; ph: number }
    let ps: P[] = []

    const spawn = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.15 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.15,
      a: 0.25 + Math.random() * 0.6,
      hue: Math.random() < 0.72 ? 'g' : 'b',
      ph: Math.random() * Math.PI * 2,
    })

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(90, (w * h) / 16000))
      ps = Array.from({ length: n }, () => spawn(true))
    }

    const tick = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.y -= p.vy
        p.x += p.vx + Math.sin(time / 1400 + p.ph) * 0.12
        if (p.y < -10) Object.assign(p, spawn(false))
        const flicker = 0.65 + 0.35 * Math.sin(time / 380 + p.ph)
        const fade = Math.min(1, p.y / (h * 0.35))
        ctx.globalAlpha = p.a * flicker * fade
        ctx.fillStyle = p.hue === 'g' ? '#f7c04a' : '#4fb7ff'
        ctx.shadowColor = ctx.fillStyle
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (running) raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    const io = new IntersectionObserver(([e]) => {
      const vis = e.isIntersecting
      if (vis && !running) {
        running = true
        raf = requestAnimationFrame(tick)
      } else if (!vis) {
        running = false
        cancelAnimationFrame(raf)
      }
    })
    io.observe(canvas)
    raf = requestAnimationFrame(tick)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={ref} className="hero__embers" aria-hidden="true" />
}

/** Counts a number up once, e.g. the gold in the panel mock. */
function useCountUp(target: number, ms = 1800, delay = 600) {
  const reduced = useReducedMotion()
  const [v, setV] = useState(reduced ? target : 0)
  useEffect(() => {
    if (reduced) {
      setV(target)
      return
    }
    let raf = 0
    const start = performance.now() + delay
    const step = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - start) / ms))
      setV(Math.round(target * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, ms, delay, reduced])
  return v
}

function Coin({ kind }: { kind: 'g' | 's' | 'c' }) {
  return <span className={`coin coin--${kind}`} aria-hidden="true" />
}

/** A rebuilt, simplified info panel – decoration in the hero, not a screenshot. */
function PanelMock() {
  const { t, lang } = useI18n()
  const copper = useCountUp(12843512)
  const g = Math.floor(copper / 10000)
  const s = Math.floor((copper % 10000) / 100)
  const c = copper % 100
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])
  const time = now.toLocaleTimeString(lang === 'de' ? 'de-DE' : 'en-GB', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="panel-mock" role="img" aria-label={t.mock.label}>
      <div className="panel-mock__bar">
        <span className="pm-item">
          <Coin kind="g" />
          <b>{g.toLocaleString(lang)}</b>
          <Coin kind="s" />
          <b>{s}</b>
          <Coin kind="c" />
          <b>{c}</b>
        </span>
        <span className="pm-sep" />
        <span className="pm-item">
          <span className="pm-ico pm-ico--bag" />
          {t.mock.bags} <b>14/80</b>
        </span>
        <span className="pm-sep" />
        <span className="pm-item pm-hide-sm">
          <span className="pm-ico pm-ico--shield" />
          {t.mock.durability} <b className="pm-good">92 %</b>
        </span>
        <span className="pm-sep pm-hide-sm" />
        <span className="pm-item pm-hide-md">
          <span className="pm-ico pm-ico--pin" />
          {t.mock.zone} <b>41.6, 65.3</b>
        </span>
        <span className="pm-sep pm-hide-md" />
        <span className="pm-item pm-radar pm-hide-sm">
          <span className="pm-radar__dot" />
          <b className="pm-bad">{t.mock.radar}</b>
        </span>
        <span className="pm-sep pm-hide-sm" />
        <span className="pm-item pm-ready">
          <span className="pm-ready__check">✓</span>
          <b>{t.mock.warnings}</b>
        </span>
        <span className="pm-sep" />
        <span className="pm-item">
          <b>{time}</b>
        </span>
      </div>
      <div className="panel-mock__xp">
        <span className="xp__fill" />
        <span className="xp__quests" />
        <span className="xp__rested" />
        <span className="xp__ticks" />
        <span className="xp__text">
          {t.mock.level} · {t.mock.xp} 62 % · <span className="xp__q">{t.mock.quests}</span>
        </span>
      </div>
    </div>
  )
}

export function Hero() {
  const { t, fmt, date } = useI18n()
  const ref = useRef<HTMLElement>(null)

  // Gentle pointer parallax for the emblem; CSS turns it off with reduced motion.
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title" style={{ '--px': 0, '--py': 0 } as CSSProperties}>
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__glow hero__glow--gold" />
        <span className="hero__glow hero__glow--blue" />
        <span className="hero__grid" />
      </div>
      <Embers />

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow hero__in" style={{ '--i': 0 } as CSSProperties}>
            <span className="eyebrow__gem" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__in" style={{ '--i': 1 } as CSSProperties}>
              {t.hero.titleA}
            </span>{' '}
            <span className="hero__in text-gold" style={{ '--i': 2 } as CSSProperties}>
              {t.hero.titleB}
            </span>
          </h1>
          <p className="hero__lead hero__in" style={{ '--i': 3 } as CSSProperties}>
            {t.hero.lead}
          </p>
          <div className="hero__ctas hero__in" style={{ '--i': 4 } as CSSProperties}>
            <a className="btn btn--gold btn--lg" href={site.links.curseforge} target="_blank" rel="noopener">
              <Icon name="download" />
              {t.hero.ctaDownload}
            </a>
            <a className="btn btn--ghost btn--lg" href={release.url ?? site.links.githubReleases} target="_blank" rel="noopener">
              <Icon name="code" />
              {t.hero.ctaGithub}
            </a>
            {site.links.discord && (
              <a className="btn btn--blue btn--lg" href={site.links.discord} target="_blank" rel="noopener">
                <Icon name="chat" />
                {t.hero.ctaDiscord}
              </a>
            )}
          </div>
          <ul className="hero__meta hero__in" style={{ '--i': 5 } as CSSProperties}>
            <li>
              <span className="badge badge--version">{fmt(t.hero.version, { version: release.version })}</span>
              <span className="hero__meta-dim">{fmt(t.hero.released, { date: date(release.publishedAt) })}</span>
            </li>
            <li>
              <Icon name="check" /> {t.hero.free}
            </li>
            <li>
              <Icon name="check" /> {t.hero.languages}
            </li>
            <li className="hero__meta-dim">{fmt(t.hero.formerly, { name: site.formerName })}</li>
          </ul>
        </div>

        <div className="hero__emblem" aria-hidden="true">
          <span className="emblem__halo" />
          <span className="emblem__ring-glow" />
          <div className="emblem" dangerouslySetInnerHTML={{ __html: checkmarkSvg }} />
        </div>
      </div>

      <div className="container hero__panel hero__in" style={{ '--i': 6 } as CSSProperties}>
        <PanelMock />
      </div>
    </section>
  )
}
