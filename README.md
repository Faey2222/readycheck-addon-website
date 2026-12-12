# readycheck.org

Website des WoW-Forever-Addons **Readycheck** (bisher „Forever QoL Panel“).
React + TypeScript mit Vite, statisch gebaut und für GitHub Pages unter `readycheck.org` vorbereitet.
> **Vor dem Veröffentlichen lesen:** [Impressum und Datenschutz](#links-und-impressum).

## Lokal ansehen

Voraussetzung: Node.js 20.19+ (getestet mit 24).

```powershell
npm install
npm run dev        # Dev-Server mit Live-Reload: http://localhost:5173
npm run build      # fertige Seite nach dist/
npm run preview    # gebaute Seite ansehen: http://localhost:4173
```

Sprachen: Englisch, Deutsch, Französisch, Spanisch, Russisch, Chinesisch (wie das Addon). `?lang=de` (bzw. `en`, `fr`,
`es`, `ru`, `zh`) an der Adresse erzwingt eine Sprache; sonst gilt die letzte Wahl im Menü, dann die Browsersprache,
und ohne Treffer Englisch.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/config.ts` | **Zentrale Einstellungen:** Links (CurseForge, GitHub), Impressum, Headline-Schrift, „In Arbeit“-Version zeigen |
| `src/i18n/en.ts` | Alle Texte auf Englisch; legt zugleich die Form für alle anderen Sprachen fest |
| `src/i18n/de.ts`, `fr.ts`, `es.ts`, `ru.ts`, `zh.ts` | Dieselben Texte in den anderen Sprachen |
| `src/content/changelog.ts` | Neuerungen je Version, in allen sechs Sprachen |
| `src/content/screenshots.ts` | Screenshot-Plätze und ihr Seitenverhältnis |
| `src/assets/screenshots/` | Die Screenshots (WebP), erzeugt von `scripts/prepare-screenshots.py` |
| `src/assets/ingame/` | Oberer Bildschirmrand mit der echten Info-Panel für das Startbild |
| `src/assets/brand/` | Logo und Häkchen (SVG) |
| `src/assets/fonts/` | Headline-Schrift als WOFF2 (Latein und Kyrillisch; Chinesisch nutzt die Systemschrift) |
| `src/components/` | Seitenbausteine (Header, Hero, Abschnitte, Screenshot/Lightbox) |
| `src/styles/main.css` | Gestaltung und Animationen |
| `scripts/fetch-release.mjs` | holt beim Build die neueste Addon-Version von GitHub |
| `scripts/prepare-screenshots.py` | macht aus Bens Spiel-Screenshots die Bilder der Seite (siehe SCREENSHOTS.md) |
| `public/` | wird unverändert ausgeliefert: `CNAME`, Favicon, Social-Media-Bild |
| `.github/workflows/deploy.yml` | Build und Veröffentlichung auf GitHub Pages |

## Inhalte pflegen

- **Texte ändern:** in `src/i18n/<sprache>.ts`. Alle Sprachdateien haben die Form von `en.ts`; fehlt in einer
  Datei etwas, bricht `npm run build` mit einer Meldung ab. Fachbegriffe stammen aus `Locale.lua` des Addons.
- **Neue Version:** Die Versionsnummer, das Datum und der ZIP-Link kommen beim Build automatisch aus dem neuesten
  GitHub-Release von `Faey2222/Forever-QoL-Panel`. Für die Neuerungen oben in `src/content/changelog.ts` einen
  Eintrag mit 2–7 Punkten ergänzen (Englisch ist Pflicht; fehlt eine andere Sprache, zeigt die Seite dort Englisch). Eine Version, die noch nicht erschienen ist, bekommt
  `upcoming: true` und erscheint als „In Arbeit“ (ausschaltbar mit `showUpcoming` in `src/config.ts`).
- **FAQ:** in den Sprachdateien unter `faq.items`.
- **Funktionen:** in den Sprachdateien unter `features.items` (große Abschnitte mit Bildern) und
  `features.more.items` (Kacheln). `isNew: true` setzt das türkise „Neu“-Abzeichen, `soon: true` das Abzeichen
  „Kommt mit x.y.z“ mit der Version aus dem `upcoming`-Eintrag im Changelog. Erscheint die Version, `soon` durch
  `isNew` ersetzen und beim Changelog-Eintrag `upcoming` entfernen.
- **Jede Addon-Änderung landet auf der Seite** (Wunsch von Ben): Changelog-Eintrag, betroffene Funktionstexte in
  allen sechs Sprachen und fehlende Screenshots in `SCREENSHOTS.md` vermerken.
- **Weitere Sprache:** `src/i18n/<code>.ts` nach dem Muster von `en.ts` anlegen, in `src/i18n/index.tsx` bei
  `dicts` eintragen und in `src/config.ts` unter `languages`, `langNames` und `langLocale` ergänzen.

## Screenshots tauschen

Bild als `src/assets/screenshots/<id>.webp` (oder `.png`/`.jpg`) speichern – fertig. Die Seite nimmt es beim
nächsten Build; fehlt ein Bild, zeigt sie einen markierten Platzhalter. Welche IDs es gibt, woher die Bilder
stammen und wie man sie neu erzeugt, steht in [SCREENSHOTS.md](SCREENSHOTS.md). Passt der Inhalt nicht zur Beschreibung, den Alt-Text in den Sprachdateien unter
`shots.alt` anpassen.

## Links und Impressum

In `src/config.ts`:

- `links.darkmoonArcade` – CurseForge-Seite von Darkmoon Arcade für den Hinweis „Von den Machern von Darkmoon
  Arcade“ unter der Überschrift der Einleitung. Das Logo (`src/assets/brand/darkmoon-arcade.webp`) ist aus `art/darkmoon_logo.png` des
  Darkmoon-Repos verkleinert, also dasselbe handgemachte Logo wie auf CurseForge.
- Einen Discord-Bereich gibt es vorerst nicht (Ben, 12.12.2026: zu wenige Nutzer für einen eigenen Server). Er
  wurde mit Commit „Discord von der Seite genommen“ entfernt und lässt sich von dort zurückholen.
- `legal.imprint` / `legal.privacy` – **noch leer.** Für eine Website aus Deutschland ist ein Impressum in aller Regel
  Pflicht, sobald sie nicht rein privat ist; eine Datenschutzerklärung ebenfalls. Die Seite selbst setzt keine
  Cookies, nutzt kein Tracking und lädt keine Schriften oder Skripte von fremden Servern; GitHub Pages protokolliert
  aber IP-Adressen. Link (eigene Seite oder externe URL) eintragen, dann erscheint er im Footer.

## Schrift

Überschriften und Logo nutzen **Ysabeau Office Black** von Christian Thalmann (The Ysabeau Project Authors),
lizenziert unter der **SIL Open Font License 1.1**. Die Lizenz erlaubt Webfont-Einbettung und Logo-Nutzung, auch
kommerziell. Der Lizenztext liegt unter `src/assets/fonts/OFL-Ysabeau.txt`. Ausgeliefert werden nur die Teile für
lateinische Schrift (`latin` und `latin-ext`, je etwa 15 kB).

Ohne Webfont: in `src/config.ts` `headlineFont: 'fallback'` setzen, dann nimmt die Seite eine fette Systemschrift.

### Warum nicht die alte Logo-Schrift? (geprüft am 11.12.2026)

Das erste Logo nutzte **„NCAA UTSA Roadrunners“** von Fonts2u. Sie ist für die Website und das Logo nicht nutzbar.

**Befund:**

| Quelle | Angabe |
|---|---|
| OTF, `name`-Tabelle | kein Copyright, kein Urheber, kein Hersteller. Lizenzfeld: *„This font is made with the home edition of FontCreator. You may not use this font for commercial purposes.“*, Version 1.00 vom 16.03.2015 |
| OTF, `OS/2.fsType` | `2` = **„Restricted License embedding“**: Die Schrift darf ohne Erlaubnis des Rechteinhabers nicht eingebettet werden |
| [Fonts2u-Seite](https://fonts2u.com/ncaa-utsa-roadrunners.font) | Lizenz **„Personal use“**, Einbettung *„Embedding restricted (not allowed!)“*, kein Designer genannt |
| Fonts2u-readme im Download | Ein freier Download erlaubt nicht automatisch Web-, App- oder Logo-Nutzung |
| [High-Logic Font License](https://www.high-logic.com/font-license-agreement) | Mit der Home Edition erstellte Schriften: keine kommerzielle Nutzung; dafür muss der Designer sie neu erzeugen |
| [High-Logic-Forum, 24.11.2022](https://forum.high-logic.com/t/commercial-restriction-on-home-version/6912) | Seitdem erlauben alle FontCreator-Editionen kommerzielle Schriften. Das betrifft nur die Werkzeug-Klausel, nicht die Rechte am Inhalt; Werke anderer dürfen nur nach deren Lizenz verwendet werden |
| [Markeneintrag „UTSA ROADRUNNERS“](https://trademark.justia.com/779/09/utsa-roadrunners-77909397.html) | Marke der University of Texas System |

**Bewertung:**

- *Nicht kommerziell* hilft nur gegen die FontCreator-Klausel. Die eigentlichen Hürden bleiben: Die Lizenz ist nur
  „Personal use“, eine öffentliche Website ist keine persönliche Nutzung, und `fsType` verbietet die Einbettung.
  Eine Webfont per `@font-face` ist eine Einbettung, und die Seite liefert die Datei an jeden Besucher aus.
- Es gibt keinen Rechteinhaber, den man um Erlaubnis fragen könnte.
- Die Schrift bildet die Sportschrift der UTSA Roadrunners nach, und der Name enthält „NCAA“ und „UTSA
  Roadrunners“. Den Namen zeigt die Seite nirgends. Die Buchstabenformen gehören aber vermutlich zur Identität einer
  Universität und nicht dem Uploader.

**Ergebnis:** Website und Logo wurden am 11.12.2026 auf Ysabeau Office Black umgestellt. Die Roadrunners-Datei ist
aus dem Projekt entfernt.

Das ist eine Recherche, keine Rechtsberatung.

## Veröffentlichen auf GitHub Pages

Das Repository ist `Faey2222/readycheck-addon-website` (angelegt am 12.12.2026, als `origin` eingetragen).

1. **Pushen:**
   ```powershell
   git remote add origin https://github.com/Faey2222/readycheck-addon-website.git
   git push -u origin main
   ```
2. Auf GitHub: **Settings → Pages → Build and deployment → Source: „GitHub Actions“.** Der Workflow
   `.github/workflows/deploy.yml` baut und veröffentlicht dann bei jedem Push auf `main`, auf Knopfdruck
   (Actions → Deploy → Run workflow) und täglich einmal, damit eine neue Addon-Version ohne Commit auf der Seite
   erscheint.
3. **Domain:** `public/CNAME` enthält bereits `readycheck.org`. Unter Settings → Pages → Custom domain
   `readycheck.org` eintragen. Beim Domain-Anbieter:
   - `A`-Einträge für `readycheck.org` auf `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optional `AAAA` auf `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` für `www` auf `faey2222.github.io`
   - Nach der DNS-Prüfung „Enforce HTTPS“ einschalten. Empfohlen: die Domain unter GitHub → Settings → Pages
     → „Verified domains“ verifizieren.
4. **Ohne eigene Domain** (unter `faey2222.github.io/readycheck-addon-website/`): `public/CNAME` löschen und im Workflow beim Build
   `BASE_PATH: /readycheck-addon-website/` als Umgebungsvariable setzen. Mit `readycheck.org` ist das nicht nötig.

## Barrierefreiheit

Skip-Link, semantische Abschnitte mit Überschriften, sichtbarer Fokus, Tastaturbedienung (Menü mit Escape,
FAQ als `<details>`, Lightbox als `<dialog>`), Alt-Texte für alle Bilder, Kontraste nach WCAG 2.1 AA.
Alle Animationen (Scroll-Einblendungen, Glut-Partikel, Hero-Effekte) entfallen bei
„Bewegung reduzieren“ (`prefers-reduced-motion`). Das echte Info-Panel im Startbild schwenkt langsam, wenn das
Fenster schmaler ist als es; mit „Bewegung reduzieren“ steht es still, mittig ausgerichtet.

## Rechtliches

Keine Blizzard-Logos und keine Rohgrafiken aus den Spieldateien. Die Bilder sind Bens eigene Screenshots aus dem
Spiel und zeigen das Addon in Aktion (übliche Praxis für Addon-Seiten). „WoW: Forever“ wird nur beschreibend genannt; der
Markenhinweis steht im Footer.
