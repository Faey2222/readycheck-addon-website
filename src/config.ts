// Central settings of the site. Links and switches live here, texts in src/i18n and src/content.

export const site = {
  name: 'Readycheck',
  /** Shown as the addon's full name, e.g. in the page title. */
  fullName: 'Readycheck – Quality of Life for WoW: Forever',
  /** Name the addon had before; users still find it under it on CurseForge. */
  formerName: 'Forever QoL Panel',
  domain: 'readycheck.org',

  links: {
    curseforge: 'https://www.curseforge.com/projects/1801421',
    github: 'https://github.com/Faey2222/Forever-QoL-Panel',
    githubReleases: 'https://github.com/Faey2222/Forever-QoL-Panel/releases',
    githubIssues: 'https://github.com/Faey2222/Forever-QoL-Panel/issues',
    // TODO(Ben): Discord-Einladungslink eintragen, z. B. 'https://discord.gg/abc123'.
    // Solange hier null steht, zeigt die Seite den Discord-Bereich als „bald verfügbar“ an.
    discord: null as string | null,
  },

  // TODO(Ben): Impressum und Datenschutz. Für eine Seite aus Deutschland ist ein Impressum meist Pflicht.
  // Einen Link eintragen (eigene Seite oder externe URL), dann erscheint er im Footer.
  legal: {
    imprint: null as string | null,
    privacy: null as string | null,
  },

  /**
   * Headline font.
   * 'ysabeau'  – Ysabeau Office Black, the logo's font (SIL Open Font License).
   * 'fallback' – a heavy sans from the system, no font file needed.
   */
  headlineFont: 'ysabeau' as 'ysabeau' | 'fallback',

  /** Show the version in progress (src/content/changelog.ts, `upcoming: true`) in "What's new". */
  showUpcoming: true,

  /**
   * Languages the site offers, the same six as the addon, in this order in the switcher.
   * English is the default; a visitor whose browser asks for one of the others gets that one.
   */
  languages: ['en', 'de', 'fr', 'es', 'ru', 'zh'] as const,
}

export type Lang = (typeof site.languages)[number]

/** Name of each language in itself, for the switcher. */
export const langNames: Record<Lang, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  ru: 'Русский',
  zh: '简体中文',
}

/** Locale for dates and numbers, and the value of <html lang>. */
export const langLocale: Record<Lang, string> = {
  en: 'en-GB',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  ru: 'ru-RU',
  zh: 'zh-CN',
}
