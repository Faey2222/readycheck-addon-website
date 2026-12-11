import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

/** Fades and lifts its content in when it scrolls into view. Without motion (prefers-reduced-motion) CSS shows it at once. */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}: { as?: ElementType; delay?: number; className?: string; children: ReactNode } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Small diamond ornament between a section title and its line, in the spirit of the addon's "new" marker. */
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <span className="ornament__line" />
      <svg viewBox="0 0 20 20" className="ornament__gem">
        <path d="M10 1 19 10 10 19 1 10Z" />
        <path d="M10 5.5 14.5 10 10 14.5 5.5 10Z" className="ornament__core" />
      </svg>
      <span className="ornament__line" />
    </span>
  )
}

export function SectionHead({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <Reveal className="section-head">
      <h2 id={id}>{title}</h2>
      <Ornament />
      {lead && <p className="section-head__lead">{lead}</p>}
    </Reveal>
  )
}

type IconName = 'download' | 'code' | 'chat' | 'menu' | 'close' | 'chevron' | 'external' | 'check' | 'zoom' | 'arrowUp' | 'image'

const paths: Record<IconName, ReactNode> = {
  download: <path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" />,
  code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
  chat: (
    <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 6h.01M12 11h.01M15 11h.01" />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  external: <path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  check: <path d="m5 12 5 5 9-10" />,
  zoom: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4M11 8v6M8 11h6" />,
  arrowUp: <path d="M12 19V5m0 0-6 6m6-6 6 6" />,
  image: <path d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9h.01" />,
}

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`icon ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
