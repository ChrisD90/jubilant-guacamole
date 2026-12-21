# Website für Veranstaltungsvideotechnik

Grundgerüst mit Next.js App Router, TypeScript und Tailwind CSS. Deutsche, responsive Startseite mit Leistungen, Zusammenarbeit und vorbereitetem Kontaktbereich. Firmenname und Texte sind Entwürfe; keine Referenzen oder Kundenaussagen erfunden.

## Entwicklung

Node.js 24 und npm verwenden. Im Repository:

```sh
npm ci
npm run dev
```

Bei eingeschränktem Home-Verzeichnis `npm_config_cache=/workspace/.npm-cache` vor npm-Befehle setzen.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Struktur

- `src/content/site.ts`: Name und Texte im Kopfbereich
- `src/content/faehigkeiten.json`: Kacheln unter „01 / Fähigkeiten“
- `src/content/arbeitsfelder.json`: Kacheln unter „02 / Arbeitsfelder“
- `src/components/ui/`: wiederverwendbare UI-Bausteine
- `src/app/page.tsx`: Startseite
- `src/app/globals.css`: Farben, Typografie, responsive Gestaltung
- `src/app/layout.tsx`: Sprache und Metadaten

## Uiverse.io

Uiverse-Elemente können einzeln als React-/Tailwind-Komponenten nach `src/components/ui/` übernommen werden. Es ist kein Uiverse-Paket erforderlich. Vor Übernahme Lizenz und Attribution des gewählten Elements prüfen und in der Komponente dokumentieren. Elemente auf Tastaturbedienung, Fokus, mobile Darstellung und reduzierte Bewegung prüfen. Aktuell wird kein fremder Uiverse-Code verwendet.

## Nächste Inhalte

Firmenname/Logo, Kontaktdaten, konkrete Leistungen, freigegebene Projektbilder und Referenzen ergänzen. Anschließend Impressum, Datenschutz und finale Metadaten erstellen. Suchmaschinenindexierung ist im Entwurf deaktiviert und muss vor Veröffentlichung bewusst aktiviert werden. Kein Kontaktformular oder Backend eingerichtet; dafür später Versanddienst und Datenschutzanforderungen festlegen.

Cloud-Aufgaben verwenden den bestehenden Checkout; kein zusätzliches Git-Worktree nötig.

## Kacheln (Fähigkeiten und Arbeitsfelder)

Jede Kachel ist ein Eintrag in der JSON-Datei; Reihenfolge in der Datei = Reihenfolge auf der Seite. Eintrag hinzufügen, ändern oder löschen genügt.

`src/content/faehigkeiten.json`:

```json
[
  { "titel": "Planung, Konzeption & Beratung", "text": "Welche Technik braucht Ihre Idee? …" }
]
```

`src/content/arbeitsfelder.json` – zusätzlich `tags` (Liste, darf leer sein):

```json
[
  { "titel": "Sport-Events", "text": "Live-Zuspielung, Sponsoren-Animationen …", "tags": ["LED-Banden", "Zuspielung"] }
]
```

Fehlt `titel` oder `text` oder ist die Datei fehlerhaft, bricht `npm run build` mit einer Meldung ab, die Datei und Eintrag nennt.

## Bilder im Hero-Karussell

Bilder für das Karussell oben rechts nach `public/hero/` legen – es gelten dieselben Regeln wie bei den Impressionen (Formate, Sortierung per Dateiname, Titel aus dem Dateinamen, neu bauen nach Änderungen). Optionale Texte pro Datei in `src/content/hero.ts` (`heroTexts`). Querformat mit dem Motiv in der Bildmitte verwenden, da das Bild je nach Bildschirm beschnitten wird. Solange der Ordner leer ist, erscheinen die vier grafischen Platzhalter aus `public/hero-platzhalter/` (mit Aufschrift „PLATZHALTER“).

Das Karussell wechselt alle 6 Sekunden mit Überblendung, pausiert bei Maus/Fokus und über den Pause-Button und bleibt bei „Bewegung reduzieren“ stehen. Bedienung zusätzlich über Punkte und Pfeiltasten.

## Impressionen

Fotos einfach nach `public/impressionen/` legen (jpg, png, webp, avif, gif, svg). Sie erscheinen automatisch im Karussell, sortiert nach Dateiname – Reihenfolge also per Präfix steuern, z. B. `01-buehne.jpg`, `02-regie.jpg`. Der Titel wird aus dem Dateinamen gebildet (`01-hauptversammlung-2025.jpg` → „Hauptversammlung 2025“).

Optional lassen sich Titel, Bildunterschrift und Alternativtext pro Datei in `src/content/impressions.ts` (`impressionTexts`) festlegen – für Barrierefreiheit empfohlen. Solange der Ordner leer ist, werden die grafischen Platzhalter aus `public/impressionen-platzhalter/` mit Hinweis angezeigt.

Wichtig: Der Ordner wird beim Build gelesen. Nach dem Hinzufügen oder Entfernen von Fotos `npm run build` ausführen und den Server neu starten (gehört ohnehin zu jedem Deployment). Fotos vorher auf Webgröße bringen (ca. 2400 px Breite reichen); Next.js liefert sie automatisch in passenden Größen und Formaten aus.

Bedienung: Wischen/Scrollen, Vor-/Zurück-Buttons, direkte Bildauswahl sowie Pfeiltasten, Home und End im fokussierten Bildbereich. Kein automatischer Bildwechsel.

## Kontaktformular

Das Formular öffnet sich als Popup (`src/components/contact-dialog.tsx`) über jeden Link oder Button mit dem Attribut `data-contact-open` – derzeit „Ihr Projekt besprechen“ im Hero und „Anfrage stellen“ im Kontaktbereich. Direktlink: `/#anfrage`. Es verschickt Anfragen per SMTP an ein frei einstellbares Postfach (Server Action in `src/app/actions/contact.ts`, Formular in `src/components/contact-form.tsx`). Antworten gehen per „Antworten“ direkt an die anfragende Person (Reply-To). Der Datenschutz-Link im Formular öffnet einen neuen Tab, damit Eingaben erhalten bleiben. Das Captcha rechnet im Hintergrund, sobald in ein Feld getippt wird (oder per Klick auf das Captcha-Kästchen); „Anfrage senden“ bleibt gesperrt, bis Name, gültige E-Mail, Nachricht (mind. 10 Zeichen), Datenschutz-Einwilligung und Captcha erfüllt sind; darunter steht, was noch fehlt. Die Regeln liegen in `src/lib/contact-rules.ts` und gelten im Browser wie auf dem Server.

Konfiguration über Umgebungsvariablen, Vorlage in `.env.example`:

- `CONTACT_TO` – Empfänger-Postfach (mehrere mit Komma)
- `CONTACT_FROM` – Absender, Adresse der eigenen Domain
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` – Zugang des Mail-Anbieters
- `ALTCHA_HMAC_SECRET` – geheimer Schlüssel für das Captcha (`openssl rand -hex 32`)

Lokal `.env.example` nach `.env.local` kopieren. Ohne SMTP-Konfiguration wird im Entwicklungsmodus die Nachricht nur im Server-Log ausgegeben; in Produktion erscheint eine Fehlermeldung.

Schutz: Captcha (ALTCHA, selbst gehostet unter `/api/altcha`: Proof-of-Work im Browser, keine Drittanbieter, keine Cookies, keine Bildrätsel; jede Lösung gilt nur einmal), Pflichtfeld-Prüfung auf dem Server, Einwilligungs-Checkbox mit Link zur Datenschutzerklärung, verstecktes Honeypot-Feld gegen Bots, Begrenzung auf 5 Anfragen pro IP in 10 Minuten (im Speicher, gilt pro Serverprozess).

Die Website braucht dafür einen Node.js-Server (`npm run build` + `npm start`, z. B. hinter nginx mit HTTPS); ein reiner Static Export reicht nicht.
