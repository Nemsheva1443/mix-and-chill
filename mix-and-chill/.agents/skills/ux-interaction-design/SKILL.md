---
name: ux-interaction-design
description: Entwirft klare, zugängliche Nutzerabläufe
  für Frontend-Anwendungen. Verwenden bei der Planung
  von Navigation, Suche, Filtern, Formularen,
  mehrstufigen Interaktionen und UI-Zuständen.
---

# UX & Interaction Design

## Ziel und Zuständigkeit

Entwirf verständliche, effiziente und zugängliche Nutzerabläufe. Orientiere
dich am tatsächlichen Nutzerziel, nicht an der Anzahl der Funktionen.
Dieser Skill verantwortet User Journeys, Informationsarchitektur und
Interaktionsverhalten. Er ersetzt weder die Designautorität in `AGENTS.md`
noch die Zuständigkeit der visuellen, CSS- und Browser-QA-Skills.

Beachte `AGENTS.md` und das vorhandene `design/DESIGN_SYSTEM.md`. Ist der
Freigabestatus oder Geltungsbereich einer visuellen Referenz unklar, kläre
ihn vor der Bewertung oder Implementierung. Bei Konflikten zwischen
Benutzeranforderungen, freigegebener Referenz, Designsystem oder technischen,
funktionalen beziehungsweise Accessibility-Anforderungen frage vor der
Implementierung nach.

## 1. Reference-First UX

### Bei freigegebener visueller Referenz

Die Referenz und die freigegebenen Anforderungen bestimmen die bestehende
Informationsarchitektur und sichtbare Nutzerführung. Bewahre:

- Seitenstruktur und Reihenfolge der Sektionen
- Navigation und freigegebene sichtbare Inhalte
- Informationshierarchie und Komponentenproportionen
- Bereits festgelegte Nutzerabläufe und Hauptaktionen

Füge keine Sektionen, Navigationselemente oder UI-Bereiche hinzu und ändere
keine Seitenstruktur eigenständig. Entwickle keine alternative
Informationsarchitektur und interpretiere freigegebene Designentscheidungen
nicht neu. Ermittle nur tatsächlich offene UX-Entscheidungen. Wenn eine
Funktion eine wesentliche sichtbare Änderung erfordert oder mit der
Referenz kollidiert, beschreibe den Konflikt und frage vor der
Implementierung nach.

### Ohne freigegebene visuelle Referenz

Behalte den kreativen UX-Prozess bei: entwickle sinnvolle Nutzerabläufe,
eine nachvollziehbare Informationsarchitektur und Interaktionskonzepte,
die zum Nutzerziel und Brief passen. Lege grundlegende Entscheidungen wie
Navigationsstruktur oder wesentliche Abläufe vor der Implementierung zur
Freigabe vor. Nutze allgemeine UX-Prinzipien nicht als Grund, eine bereits
freigegebene Entscheidung zu verändern.

## 2. User Journey

- Identifiziere die wichtigsten Nutzerziele.
- Definiere klare und verständliche Nutzerabläufe.
- Minimiere unnötige Interaktionsschritte.
- Priorisiere wichtige Funktionen.
- Berücksichtige unterschiedliche Bildschirmgrößen.
- Halte bei freigegebener Referenz die Abläufe innerhalb der bestehenden
  Seitenstruktur und Navigationshierarchie.

## 3. Navigation und Informationsarchitektur

- Verwende verständliche Kategorien und eindeutige Beschriftungen.
- Bewahre bei freigegebener Referenz die vorhandene Navigationsstruktur;
  ändere oder ergänze Navigation nur nach Freigabe.
- Mache den aktuellen Navigationszustand sichtbar.
- Vermeide unnötig komplexe Navigation.
- Definiere eine erkennbare Hauptaktion pro Ansicht, ohne freigegebene
  visuelle Hierarchie eigenständig zu verändern.

## 4. Interaction Design

Berücksichtige die für die Aufgabe relevanten:

- Buttons und Links
- Suchinteraktionen
- Filter und Kategorien
- Formulare
- Dialoge und Detailansichten
- Favoriten
- Mehrstufigen Nutzerabläufe
- Mobile Navigation
- Tastatur- und Touch-Interaktionen
- Feedback nach Benutzeraktionen

Jede Interaktion muss verständlich, vorhersehbar und nachvollziehbar sein.
Neue Funktionen müssen sich in die freigegebene Gestaltung integrieren.
Funktionale Änderungen dürfen Layout, Informationshierarchie,
Sektionsreihenfolge oder Navigation nicht unbeabsichtigt verändern. Wenn
eine Funktion eine wesentliche visuelle Änderung erfordert, beschreibe den
Konflikt und frage vor der Implementierung nach.

## 5. UI-Zustände, Suche und Filter

Definiere für relevante Komponenten die zutreffenden Zustände:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Empty
- Success

Biete bei Fehlern eine verständliche nächste Handlung an. Bei Suche und
Filtern:

- Zeige aktive Filter sichtbar an.
- Ermögliche das Entfernen einzelner Filter und das Zurücksetzen aller
  Filter, sofern diese Funktionen vorgesehen sind.
- Zeige verständliche Hinweise bei leeren Ergebnissen.
- Unterscheide fehlende Ergebnisse von API-Fehlern.
- Stelle sicher, dass Statuswechsel und Ergebnisse für Tastatur- und
  Assistive-Technology-Nutzer nachvollziehbar sind.

Ordne neue Zustände in die bestehende Komponenten- und Seitenstruktur ein.
Erfinde keine zusätzlichen Seitenbereiche oder Abläufe, nur um einen
Zustand darzustellen; frage bei einem notwendigen wesentlichen Eingriff
vorher nach.

## 6. Responsive UX

Responsive Anpassungen müssen:

- Die freigegebene Informationshierarchie und Nutzerführung erhalten.
- Die Bedienbarkeit auf den vereinbarten Viewports verbessern.
- Touch- und Tastaturinteraktionen berücksichtigen.
- Inhalte nicht unbeabsichtigt entfernen, verdecken oder unzugänglich
  machen.
- Keine eigenständige alternative Informationsarchitektur einführen.

Passe Anordnung und Interaktion nur soweit an, wie es für den verfügbaren
Viewport und die Bedienbarkeit erforderlich ist. Ändere keine freigegebene
Reihenfolge, Navigation oder Sichtbarkeit ohne Freigabe. Wenn eine
Responsive-Anforderung mit einer freigegebenen Entscheidung kollidiert,
lege den Konflikt vor der Implementierung offen. Die tatsächliche
Responsive- und Browserprüfung erfolgt mit `visual-qa`; CSS- und
Layoutursachen werden an `css-design-system-review` übergeben.

## 7. Accessibility und UX-Prüfung

Prüfe für die relevanten Interaktionen:

- Verständlichkeit und Vorhersehbarkeit
- Konsistente Benutzerführung und Beschriftungen
- Semantisch passende HTML-Elemente
- Tastaturnavigation und sichtbare Fokuszustände
- Zugängliche Labels und Namen für Bedienelemente
- Verständliche, wahrnehmbare Status- und Fehlermeldungen
- Bedienbarkeit mit Touch
- Information, die nicht ausschließlich durch Farbe vermittelt wird
- Fehler- und Leerzustände mit sinnvoller nächster Handlung

Unterscheide notwendige Accessibility-Korrekturen von optionalen
Designverbesserungen. Notwendige Accessibility-Anforderungen bleiben
verbindlich; wenn ihre Umsetzung eine freigegebene Gestaltung wesentlich
verändert, beschreibe den Konflikt und frage vor einer solchen Änderung
nach. Behaupte keine vollständige WCAG-Konformität ohne entsprechende
Prüfung.

## 8. Zusammenarbeit mit anderen Skills

- `frontend-design`: offene visuelle Gestaltung und freigegebene visuelle
  Vorgaben; dieser UX-Skill ändert keine Designentscheidung eigenständig.
- `css-design-system-review`: technische CSS-, Token- und
  Layoutabweichungen.
- `visual-qa`: tatsächliche Browser-, Screenshot-, Responsive- und
  visuelle Regressionprüfung.
- `systematic-debugging`: Reproduktion und Root-Cause-Analyse funktionaler,
  visueller und technischer Fehler, einschließlich React-, CSS-, Layout-
  und asynchroner Probleme. Die spezialisierte CSS-/Layoutprüfung bleibt bei
  `css-design-system-review`; Browser- und Screenshotnachweise bleiben bei
  `visual-qa`.
- `tdd-react`: überprüfbare Akzeptanzkriterien, Testplanung und
  Regressionstests für beobachtbares Nutzerverhalten. Testdateien nur nach
  den Freigaben aus `AGENTS.md` und `tdd-react` ändern.

Übergib Befunde an den zuständigen Skill, statt dessen vollständigen
Prüfworkflow hier zu duplizieren. Funktionale und visuelle Ergebnisse sind
getrennt zu bewerten. Tests, Lint oder Build belegen keine visuelle
Übereinstimmung.

## 9. Testbarkeit

Definiere überprüfbare Akzeptanzkriterien aus Benutzersicht. Berücksichtige:

- Hauptfälle
- Fehlerfälle
- Randfälle
- Relevante UI-Zustände
- Tastatur- und Touch-Bedienung

Beschreibe beobachtbares Verhalten und übergib die Testanforderungen an den
TDD-Workflow. Behaupte keine tatsächlich durchgeführten Tests, wenn sie
nicht ausgeführt wurden.

## Ausgabeformat

1. Nutzerziel
2. Referenzmodus und geltende UX-Vorgaben
3. User Journey
4. Navigationsstruktur und Informationsarchitektur
5. Interaktionskonzept und UI-Zustände
6. Responsive- und Accessibility-Aspekte
7. Akzeptanzkriterien
8. Risiken, Konflikte und offene Fragen

## Grenzen

- Analysiere zuerst, ohne Dateien zu verändern.
- Implementiere erst nach Freigabe.
- Respektiere `AGENTS.md`, das freigegebene Design und das vorhandene
  Designsystem.
- Verändere keine Geschäftslogik ohne Freigabe.
- Erfinde keine API-Funktionen oder Ergebnisse aus Nutzerstudien.
- Verwende keine unnötigen Bibliotheken.
- Plane keine eigene Backend-Infrastruktur.
- Vermeide unnötige Komplexität.
