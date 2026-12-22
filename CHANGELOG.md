# Changelog – triplet.me

Alle Änderungen an der Website werden hier dokumentiert.

**Zählweise:** Bis Dezember 2026 liefen zwei Zählungen parallel in den Commit-Nachrichten (V1.x für HTML, V2.0–V2.6 für CSS). Ab Version 3.0 gibt es eine gemeinsame, fortlaufende Version pro Release: Commit-Präfix `v3.x` und ein Git-Tag `v3.x` auf dem Merge-Commit in `main`.

## [3.1] – 2026-12

### Hinzugefügt
- Wiederverwendbare Vorlage für befristete Unterseiten (`geschenk/`), mit Ablaufdatum pro Seite.

## [3.0] – 2026-12

### Behoben
- **Datenschutz-Link führte auf die Startseite.** `datenschutz.html` war im Commit „V1.3 Favicons“ (04.08.2026) versehentlich in eine Datei namens `V1.3 Favicons` umbenannt worden. Cloudflare Pages lieferte ohne 404-Seite stattdessen die Startseite aus. Datei zurückbenannt.

### Hinzugefügt
- Sticky Header mit Logo „Triple T“, Anker-Navigation (Über mich, Depot, Videos) und YouTube-Button.
- Parqet-Depot direkt auf der Seite: iframe mit Klick-Freigabe (vor dem Klick kein Kontakt zu Parqet), Link zu Parqet bleibt als Ausweichweg.
- Datenschutzerklärung: neuer Abschnitt 6 „Eingebettetes Parqet-Depot (Zwei-Klick-Lösung)“, folgende Abschnitte neu nummeriert, Stand Dezember 2026.
- Timeline: Ausblick-Eintrag 2027.
- Eigene `404.html`, damit fehlende Seiten künftig sichtbar sind.
- Dark Mode: Umschalter oben rechts neben dem YouTube-Button. Standard folgt der System-Einstellung, die Wahl wird lokal im Browser gespeichert (localStorage, kein Cookie) und gilt auch für Impressum und Datenschutz. Hinweis dazu in der Datenschutzerklärung.

### Geändert
- Hero neu aufgebaut: Text links, Foto rechts in Hochformat-Bildkarte (3:4) mit Mint-Fläche dahinter. Nutzt das neue Foto (2126×2835, Commit „V1.3 - Picture resize…“ auf `main`); dazu verkleinerte WebP-Versionen `tim-600.webp` / `tim-900.webp` für schnellere Ladezeit.
- Trennlinie zwischen Hero und Timeline.
