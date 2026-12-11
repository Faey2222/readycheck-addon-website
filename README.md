# readycheck.org

Website des WoW-Forever-Addons **Readycheck** (bisher „Forever QoL Panel“).
React + TypeScript mit Vite, statisch gebaut und für GitHub Pages unter `readycheck.org` vorbereitet.

> **Vor dem Veröffentlichen lesen:** [Schriftlizenz](#schriftlizenz-vor-dem-veröffentlichen-klären),
> [Discord-Link](#links-discord-impressum) und [Impressum/Datenschutz](#links-discord-impressum).

## Lokal ansehen

Voraussetzung: Node.js 20.19+ (getestet mit 24).

```powershell
npm install
npm run dev        # Dev-Server mit Live-Reload: http://localhost:5173
npm run build      # fertige Seite nach dist/
npm run preview    # gebaute Seite ansehen: http://localhost:4173
```

`?lang=en` bzw. `?lang=de` an der Adresse erzwingt eine Sprache; sonst gilt die letzte Wahl oder die Browsersprache.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `src/config.ts` | **Zentrale Einstellungen:** Links (CurseForge, GitHub, Discord), Impressum, Headline-Schrift, „In Arbeit“-Version zeigen |
| `src/i18n/de.ts`, `src/i18n/en.ts` | Alle Texte der Seite (Hero, Funktionen, Download, FAQ, Footer, Bildbeschreibungen) |
| `src/content/changelog.ts` | Neuerungen je Version (DE + EN) |
| `src/content/screenshots.ts` | Screenshot-Plätze, ihr Seitenverhältnis und was darauf zu sehen sein soll |
| `src/assets/screenshots/` | Hier kommen die echten Screenshots hin |
| `src/assets/brand/` | Logo und Häkchen (SVG) |
| `src/assets/fonts/` | Headline-Schrift als WOFF2 |
| `src/components/` | Seitenbausteine (Header, Hero, Abschnitte, Screenshot/Lightbox) |
| `src/styles/main.css` | Gestaltung und Animationen |
| `scripts/fetch-release.mjs` | holt beim Build die neueste Addon-Version von GitHub |
| `public/` | wird unverändert ausgeliefert: `CNAME`, Favicon, Social-Media-Bild |
| `.github/workflows/deploy.yml` | Build und Veröffentlichung auf GitHub Pages |

## Inhalte pflegen

- **Texte ändern:** in `src/i18n/de.ts` und `src/i18n/en.ts`. Beide Dateien haben dieselbe Form; fehlt in `en.ts`
  etwas, bricht `npm run build` mit einer Meldung ab.
- **Neue Version:** Die Versionsnummer, das Datum und der ZIP-Link kommen beim Build automatisch aus dem neuesten
  GitHub-Release von `Faey2222/Forever-QoL-Panel`. Für die Neuerungen oben in `src/content/changelog.ts` einen
  Eintrag mit 2–5 Punkten ergänzen (Deutsch und Englisch). Eine Version, die noch nicht erschienen ist, bekommt
  `upcoming: true` und erscheint als „In Arbeit“ (ausschaltbar mit `showUpcoming` in `src/config.ts`).
- **FAQ:** in den Sprachdateien unter `faq.items`.
- **Funktionen:** in den Sprachdateien unter `features.items` (große Abschnitte mit Bildern) und
  `features.more.items` (Kacheln). `isNew: true` setzt das türkise „Neu“-Abzeichen.
- **Weitere Sprache (z. B. FR):** `src/i18n/fr.ts` nach dem Muster von `en.ts` anlegen, in `src/i18n/index.tsx` bei
  `dicts` eintragen, in `src/config.ts` unter `languages` ergänzen und im Header (`langNames`) den Namen eintragen.
  Die Neuerungen in `changelog.ts` brauchen dann ebenfalls einen Text in der Sprache.

## Screenshots tauschen

Bild als `src/assets/screenshots/<id>.webp` (oder `.png`/`.jpg`) speichern – fertig. Die Seite nimmt es beim
nächsten Build statt des Platzhalters. Welche IDs es gibt und was jeweils zu sehen sein soll, steht in
[SCREENSHOTS.md](SCREENSHOTS.md). Passt der Inhalt nicht zur Beschreibung, den Alt-Text in den Sprachdateien unter
`shots.alt` anpassen.

## Links, Discord, Impressum

In `src/config.ts`:

- `links.discord` – **noch leer.** Solange `null`, zeigt die Seite „Discord-Server folgt in Kürze“ und blendet die
  Discord-Buttons aus. Einladungslink eintragen, z. B. `'https://discord.gg/abc123'` (am besten ohne Ablaufdatum).
- `legal.imprint` / `legal.privacy` – **noch leer.** Für eine Website aus Deutschland ist ein Impressum in aller Regel
  Pflicht, sobald sie nicht rein privat ist; eine Datenschutzerklärung ebenfalls. Die Seite selbst setzt keine
  Cookies, nutzt kein Tracking und lädt keine Schriften oder Skripte von fremden Servern; GitHub Pages protokolliert
  aber IP-Adressen. Link (eigene Seite oder externe URL) eintragen, dann erscheint er im Footer.

## Schriftlizenz: vor dem Veröffentlichen klären

Die Headline-Schrift ist **„NCAA UTSA Roadrunners“** – dieselbe wie im Logo, von Fonts2u.

- Die Schriftdatei selbst enthält den Hinweis: *„This font is made with the home edition of FontCreator. You may not
  use this font for commercial purposes.“*
- Das readme von Fonts2u warnt, dass ein freier Download nicht automatisch Web-, App- oder Logo-Nutzung erlaubt.
- Es ist eine Nachbildung der Teamschrift der UTSA Roadrunners (NCAA); Rechte an Schrift und Namen liegen
  vermutlich nicht beim Uploader.

Eine Webseite, die die Schrift als WOFF2 ausliefert, **verbreitet die Schriftdatei**. Das ist ohne klare Lizenz
riskant – auch für das Logo selbst. Optionen:

1. Lizenz beim Urheber klären bzw. eine lizenzierte Schrift im gleichen Stil kaufen.
2. **Ausweichschrift ist vorbereitet:** in `src/config.ts` `headlineFont: 'fallback'` setzen. Dann nutzt die Seite
   eine schwere Serifenschrift des Systems (Bookman Old Style, sonst Georgia) und die WOFF2-Datei wird nicht mehr
   geladen. Um sie auch nicht mehr auszuliefern, zusätzlich `src/styles/fonts.css` leeren und
   `src/assets/fonts/roadrunners.woff2` löschen.
3. Eine freie Schrift (SIL Open Font License) mit ähnlicher Wirkung einbinden, z. B. *Fraunces* (in fetten
   Schnitten) oder *Young Serif* – als `@fontsource`-Paket oder WOFF2-Datei in `src/assets/fonts/`, dann in
   `src/styles/fonts.css` als `Readycheck Display` eintragen. (Noch nicht heruntergeladen – braucht dein OK.)

Das Logo (`Readycheck.svg`) ist eine Vektorgrafik; die Schrift steckt dort als Pfade, nicht als Datei. Ob das Logo
mit dieser Schrift genutzt werden darf, hängt aber an derselben Lizenzfrage.

## Veröffentlichen auf GitHub Pages

Noch nichts davon ist passiert – alles erst nach deiner Abnahme.

1. **Repository anlegen**, z. B. `Faey2222/readycheck-website`, und pushen:
   ```powershell
   git remote add origin https://github.com/Faey2222/readycheck-website.git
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
4. **Ohne eigene Domain** (unter `faey2222.github.io/<repo>/`): `public/CNAME` löschen und im Workflow beim Build
   `BASE_PATH: /<repo>/` als Umgebungsvariable setzen.

## Barrierefreiheit

Skip-Link, semantische Abschnitte mit Überschriften, sichtbarer Fokus, Tastaturbedienung (Menü mit Escape,
FAQ als `<details>`, Lightbox als `<dialog>`), Alt-Texte für alle Bilder, Kontraste nach WCAG 2.1 AA.
Alle Animationen (Scroll-Einblendungen, Glut-Partikel, Hero-Effekte) entfallen bei
„Bewegung reduzieren“ (`prefers-reduced-motion`). Die nachgebaute Info-Leiste im Hero ist reine Deko und für
Screenreader als ein Bild mit Beschreibung ausgezeichnet.

## Rechtliches

Keine Blizzard-Logos oder -Grafiken. Die Vorschaubilder unter `src/assets/previews/` stammen aus dem Addon
(`preview-together-*.tga`) und zeigen dessen Fenster im Spiel. „WoW: Forever“ wird nur beschreibend genannt; der
Markenhinweis steht im Footer.
