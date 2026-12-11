import { I18nProvider, useI18n } from './i18n'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Changelog, Discord, Download, Faq, Features, Footer, Highlights } from './components/Sections'

function Page() {
  const { t } = useI18n()
  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Highlights />
        <Features />
        <Changelog />
        <Download />
        <Faq />
        <Discord />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <Page />
    </I18nProvider>
  )
}
