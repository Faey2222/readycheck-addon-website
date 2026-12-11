import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useI18n } from '../i18n'
import { shotRatio, shotSrc, type ShotId } from '../content/screenshots'
import { Icon } from './ui'

/**
 * One screenshot in a frame. Click to enlarge. Without an image file it shows a marked placeholder
 * that names the expected file.
 */
export function Shot({ id, className = '' }: { id: ShotId; className?: string }) {
  const { t } = useI18n()
  const src = shotSrc(id)
  const alt = t.shots.alt[id]
  const [open, setOpen] = useState(false)
  const style = { '--ratio': shotRatio[id] } as CSSProperties

  if (!src) {
    return (
      <figure className={`shot shot--placeholder ${className}`} style={style} data-shot={id}>
        <div className="shot__placeholder" role="img" aria-label={`${t.shots.placeholder}: ${alt}`}>
          <Icon name="image" />
          <strong>{t.shots.placeholder}</strong>
          <code>src/assets/screenshots/{id}.webp</code>
        </div>
      </figure>
    )
  }

  return (
    <figure className={`shot ${className}`} style={style} data-shot={id}>
      <button type="button" className="shot__btn" onClick={() => setOpen(true)} aria-label={`${t.shots.zoom}: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        <span className="shot__zoom" aria-hidden="true">
          <Icon name="zoom" />
        </span>
      </button>
      {open && <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
    </figure>
  )
}

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    d.showModal()
    const onCancel = () => onClose()
    d.addEventListener('close', onCancel)
    return () => d.removeEventListener('close', onCancel)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={alt}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      <img src={src} alt="" />
      <p className="lightbox__caption">{alt}</p>
      <button type="button" className="lightbox__close" onClick={() => ref.current?.close()}>
        <Icon name="close" />
        <span className="visually-hidden">{t.shots.close}</span>
      </button>
    </dialog>
  )
}
