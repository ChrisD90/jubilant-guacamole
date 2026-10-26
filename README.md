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

- `src/content/site.ts`: zentrale Unternehmensinhalte
- `src/components/ui/`: wiederverwendbare UI-Bausteine
- `src/app/page.tsx`: Startseite
- `src/app/globals.css`: Farben, Typografie, responsive Gestaltung
- `src/app/layout.tsx`: Sprache und Metadaten

## Uiverse.io

Uiverse-Elemente können einzeln als React-/Tailwind-Komponenten nach `src/components/ui/` übernommen werden. Es ist kein Uiverse-Paket erforderlich. Vor Übernahme Lizenz und Attribution des gewählten Elements prüfen und in der Komponente dokumentieren. Elemente auf Tastaturbedienung, Fokus, mobile Darstellung und reduzierte Bewegung prüfen. Aktuell wird kein fremder Uiverse-Code verwendet.

## Nächste Inhalte

Firmenname/Logo, Kontaktdaten, konkrete Leistungen, freigegebene Projektbilder und Referenzen ergänzen. Anschließend Impressum, Datenschutz und finale Metadaten erstellen. Suchmaschinenindexierung ist im Entwurf deaktiviert und muss vor Veröffentlichung bewusst aktiviert werden. Kein Kontaktformular oder Backend eingerichtet; dafür später Versanddienst und Datenschutzanforderungen festlegen.

Cloud-Aufgaben verwenden den bestehenden Checkout; kein zusätzliches Git-Worktree nötig.

## Gemeinsame Kacheln

`FlipCard` in `src/components/ui/flip-card.tsx` wird für Fähigkeiten und Arbeitsfelder verwendet. `.tile-grid` definiert das responsive Raster, `.tile` ist die gemeinsame CSS-Standardklasse. Über `--tile-height` und `--tile-padding` lassen sich Größe und Innenabstand anpassen. Optional können `tags` auf der Rückseite ergänzt werden.

Geschlossen: 170 px am Desktop, 128 px auf kleinen Displays. Mobil stehen zwei Kacheln nebeneinander; geöffnete Kacheln nutzen die volle Rasterbreite und wachsen mit ihrem Text. Bedienung per Hover, Antippen oder Enter/Leertaste; Escape schließt. Reduzierte Bewegung wird berücksichtigt.
