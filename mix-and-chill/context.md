# MIX & CHILL – Arbeitskontext

Stand: 17.12.2026. Branch: `feature/magical-redesign`.

## Bisherige Arbeit

- React/Vite-Anwendung mit Cocktail-Namenssuche, Rezeptdialog, Favoriten in LocalStorage, zehn Anlasskategorien und alkoholfreier Auswahl. API: TheCocktailDB; Loading-, Empty-, Error-States und Schutz gegen verspätete Antworten vorhanden.
- Magical-Luxury-Homepage mit Professor-Hintergrund, Header, zugänglichem Suchdialog und vier ornamentalen Goldtafeln umgesetzt. Obere Tafeln verwenden ab 1200 px `perspective(900px) rotateY(±14deg)`, Ursprung `50% 50%`.
- Die Gesamtkomposition wurde manuell akzeptiert; die zuletzt ergänzte echte 3D-Perspektive wartet noch auf manuelle visuelle Freigabe. Automatisierte Tests belegen keine visuelle Übereinstimmung.
- Homepage-Checkpoint: `061a680` (`Checkpoint magical homepage redesign`), sieben Redesign-Dateien einschließlich Designsystem, Referenz und Homepage-Hintergrund. Keine Quiz-Bilder oder `.claude`-Junctions enthalten. Kein Push.
- Letzte Verifikation vor dem Checkpoint: 69/69 Tests, Lint, Build und Git Diff Check erfolgreich.

## Aktuelle Dateistruktur (relevanter Auszug)

```text
mix-and-chill/
  AGENTS.md
  context.md
  README.md
  package.json / package-lock.json
  vite.config.js / index.html
  .agents/skills/             # 11 Projektskills
  .claude/                   # Junctions: nicht verändern
  design/
    DESIGN_SYSTEM.md
    IMAGE_CREDITS.md
    references/
      homepage-reference.png
      magical-homepage-reference.png
  public/images/magic/
    magic-background.png
    quiz-background.png
    potion-gold.png
    potion-green.png
    potion-red.png
    potion-purple.png
  src/
    main.jsx / index.css
    App.jsx / App.css / App.test.jsx
    HomeSections.jsx
    occasions.js
    api/cocktailDb.js
    test/setup.js / test/setup.test.jsx
    assets/
```

## Quiz-Bildprüfung

Alle fünf Dateien vorhanden und visuell geöffnet. Originale bleiben unverändert.

- Quiz-Hintergrund: 1672 × 941 px, RGB, vollständig deckend.
- Alle Flaschen: 1024 × 1536 px, echter Alphakanal mit vollständig transparenten Hintergrundpixeln; maximale Deckkraft 254/255, also auch im Motiv minimale Resttransparenz.
- Motivgrößen bei Alpha ≥ 128: Gold 744 × 1438, Grün 725 × 1393, Rot 658 × 1264, Violett 731 × 1448 px. Rot erscheint bei gleicher Bildgröße deutlich kleiner.
- Für optisch gleiche Flaschenhöhe CSS-Größenausgleich und gemeinsame Bodenlinie vorsehen; keine Originalbearbeitung. Transparenzkanten und Resttransparenz später im tatsächlichen Quiz-Hintergrund prüfen.

## Nächster Schritt: Freigabe des kompakten Quiz-/TDD-Plans

Noch keine Quiz-Tests oder Produktionsimplementierung begonnen. `context.md` ist separat vom Homepage-Checkpoint uncommitted.

### Geplante Umsetzung

1. Eigenständige bildschirmfüllende Quiz-Ansicht mit bestehendem Header; Wechsel Home/Quiz über React-State. Header-Ziele führen bei Bedarf zur passenden Homepage-Sektion zurück. Bestehende Dialoge weiterverwenden.
2. Kapitel I Stimmung (Feierlaune, Abenteuerlustig, Romantisch, Entspannt), II Geschmack (Süß & fruchtig, Frisch & spritzig, Sauer, Herb & würzig), III Essenz (Mit Alkohol, Ohne Alkohol, Überrasch mich). Farben und Wortlaut gemäß Nutzerauftrag. Pro Kapitel eine Auswahl; Weiter/Beschwören erst nach Auswahl, Zurück erhält Antworten, Zurück aus Kapitel I führt nach Hause.
3. Flaschen als semantische Auswahlbuttons mit HTML-Etiketten, sichtbarem Fokus und ausgewähltem Zustand; dezentes Leuchten/Anheben, reduzierte Bewegung berücksichtigen. Keine Karten, Bücher, Edelsteine oder neuen Bibliotheken. Responsive Layout mit Scrollmöglichkeit bei knapper Höhe.
4. Lokale kuratierte Zuordnung von Cocktail-IDs zu Stimmung/Geschmack. IDs und tatsächliche API-Daten vor Verwendung verifizieren; bisher wurde noch keine Quiz-Zuordnung verifiziert. Begründungen als lokale redaktionelle Zuordnung kennzeichnen, keine erfundenen API-Eigenschaften.
5. Über bestehende Detail-API ein passendes Ergebnis mit echtem Bild und Namen laden. Ohne Alkohol akzeptiert ausschließlich exakt `Non alcoholic`; mit Alkohol exakt `Alcoholic`; Überraschung kann beide geprüften Gruppen verwenden. Ungültige/fehlende Daten oder kein passender Kandidat ergeben einen erklärten Fehler-/Leerzustand, keinen ungeprüften Ersatz.
6. Rezept entdecken öffnet bestehenden Rezeptdialog; Erneut verzaubern setzt Antworten/Ergebnis zurück. Requests bei Neustart/Verlassen abbrechen beziehungsweise veraltete Antworten ignorieren.

Voraussichtliche Dateien: `App.jsx`, `HomeSections.jsx`, `App.css`, neue `CocktailQuiz.jsx` und `quizCatalog.js`; Tests in `App.test.jsx` und ggf. `quizCatalog.test.js`. Vorhandene API-Infrastruktur wiederverwenden.

### TDD – kontrollierte Mocks, keine Live-API in Tests

- Q01: Homepage-Auslöser öffnet Kapitel I; Header bleibt nutzbar.
- Q02: Genau eine Auswahl pro Kapitel; fehlende Auswahl sperrt Weiter/Beschwören.
- Q03: Vor/Zurück zeigt die richtigen Kapitel und erhält Antworten; Rückkehr nach Hause funktioniert.
- Q04: Vollständige Antworten erzeugen ein kuratiertes Ergebnis mit API-Name, Bild und passender lokaler Begründung.
- Q05: Alkoholfilter einschließlich unbekanntem Status, `Optional alcohol` und widersprüchlichen API-Daten; ohne Alkohol niemals ungeprüfte Ergebnisse.
- Q06: Loading, Netzwerkfehler, leere/ungültige Antwort und fehlendes Bild verständlich behandeln; erneuter Versuch möglich.
- Q07: Rezeptdialog öffnet und stellt Fokus nach Schließen wieder her.
- Q08: Neustart löscht Antworten/Ergebnis; verspätete Antworten und Doppelklicks erzeugen kein veraltetes Ergebnis.
- Q09: Tastaturauswahl per Tab/Enter/Leertaste, zugängliche Namen/Auswahlzustände und Fokus nach Kapitelwechsel.
- MAG02 gezielt auf interaktiven Quizstart umstellen; MAG11 um erreichbaren Quiz-Auslöser erweitern, weiterhin inaktive Zutatenkammer/Projektinfo überspringen. Übrige relevante Regressionen vollständig erhalten.

Nach Freigabe zunächst nur Red-Tests implementieren und aussagekräftige Fehler nachweisen. Green erst nach entsprechender Freigabe. Abschließend Tests, Lint, Build, Diff-Check und separate Visual QA; keine exklusive Browsersteuerung ohne Zustimmung.
