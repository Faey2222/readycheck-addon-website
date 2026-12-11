import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { site } from '../config'
import { useI18n } from '../i18n'
import release from '../generated/release.json'
import checkmarkSvg from '../assets/brand/Checkmark.svg?raw'
import panelStrip from '../assets/ingame/panel-strip.webp'
import scene from '../assets/ingame/scene.webp'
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

/**
 * Drifting embers in gold, a few in blue. They rise out of the game scene at the bottom and fade out
 * towards the top and again near the bottom edge, so the hero has no hard border.
 * Stops when off screen, absent with reduced motion.
 */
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
    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; blue: boolean; ph: number }
    let ps: P[] = []

    const spawn = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.7,
      vy: 0.15 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.15,
      a: 0.25 + Math.random() * 0.6,
      blue: Math.random() < 0.15,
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
        const fadeTop = Math.min(1, p.y / (h * 0.35))
        const fadeBottom = Math.min(1, (h - p.y) / (h * 0.2))
        ctx.globalAlpha = Math.max(0, p.a * flicker * fadeTop * fadeBottom)
        ctx.fillStyle = p.blue ? '#4fb7ff' : '#f7c04a'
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
    <section
      ref={ref}
      id="top"
      className="hero"
      aria-labelledby="hero-title"
      style={{ '--px': 0, '--py': 0, '--scene': `url(${scene})` } as CSSProperties}
    >
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__glow hero__glow--gold" />
        <span className="hero__glow hero__glow--blue" />
        <span className="hero__grid" />
        <span className="hero__scene" />
      </div>
      <Embers />

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="hero__eyebrow hero__in" style={{ '--i': 0 } as CSSProperties}>
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__in" style={{ '--i': 1 } as CSSProperties}>
              {t.hero.titleA}
            </span>{' '}
            <span className="hero__in hero__title-gold" style={{ '--i': 2 } as CSSProperties}>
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
              <strong>{fmt(t.hero.version, { version: release.version })}</strong>
              <span className="hero__meta-dim">{fmt(t.hero.released, { date: date(release.publishedAt) })}</span>
            </li>
            <li>{t.hero.free}</li>
            <li>{t.hero.languages}</li>
            <li className="hero__meta-dim">{fmt(t.hero.formerly, { name: site.formerName })}</li>
          </ul>
        </div>

        <div className="hero__emblem" aria-hidden="true">
          <span className="emblem__halo" />
          <span className="emblem__ring-glow" />
          <div className="emblem" dangerouslySetInnerHTML={{ __html: checkmarkSvg }} />
        </div>
      </div>

      {/* The real info panel, as it sits at the top of the game screen. Pans slowly when wider than the window. */}
      <figure className="hero__strip hero__in" style={{ '--i': 6 } as CSSProperties}>
        <div className="strip__viewport">
          <img src={panelStrip} alt={t.hero.stripAlt} width="1600" height="62" className="strip__img" />
        </div>
        <figcaption className="strip__caption">
          <span className="strip__dot" aria-hidden="true" />
          {t.hero.strip}
        </figcaption>
      </figure>
    </section>
  )
}
