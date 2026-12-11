import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { langLocale, site, type Lang } from '../config'
import { de } from './de'
import { en, type Dict } from './en'
import { es } from './es'
import { fr } from './fr'
import { ru } from './ru'
import { zh } from './zh'

const dicts: Record<Lang, Dict> = { en, de, fr, es, ru, zh }
const STORAGE_KEY = 'readycheck.lang'

function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && (site.languages as readonly string[]).includes(v)
}

// ?lang=de in the address wins, then the visitor's earlier choice, then the browser's languages in their order.
// English when none of them is offered.
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    /* storage blocked */
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const short = l.slice(0, 2).toLowerCase()
    if (isLang(short)) return short
  }
  return 'en'
}

type Ctx = {
  lang: Lang
  t: Dict
  setLang: (l: Lang) => void
  fmt: (s: string, vars: Record<string, string | number>) => string
  date: (iso: string) => string
}
const I18n = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* storage blocked */
    }
    const url = new URL(window.location.href)
    url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
  }, [])

  const t = dicts[lang]

  useEffect(() => {
    document.documentElement.lang = langLocale[lang]
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const value = useMemo<Ctx>(
    () => ({
      lang,
      t,
      setLang,
      fmt: (s, vars) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`)),
      date: (iso) =>
        new Date(iso.length === 10 ? iso + 'T12:00:00Z' : iso).toLocaleDateString(langLocale[lang], {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
    }),
    [lang, t, setLang],
  )

  return <I18n.Provider value={value}>{children}</I18n.Provider>
}

export function useI18n() {
  const ctx = useContext(I18n)
  if (!ctx) throw new Error('useI18n outside I18nProvider')
  return ctx
}
