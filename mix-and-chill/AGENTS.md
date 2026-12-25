# AGENTS.md

# MIX & CHILL – Frontend Engineering Guidelines

## 1. Projektübersicht

Projektname: MIX & CHILL
Untertitel: Drinks für jeden Anlass

MIX & CHILL ist eine moderne, responsive Webanwendung
zur Entdeckung von Getränken, Rezepten und zur Partyplanung.

Das Projekt ist eine reine Frontend-Anwendung.

## 2. Technologiestack

- React
- Vite
- JavaScript
- JSX
- HTML5
- CSS3
- Fetch API
- TheCocktailDB API
- LocalStorage
- Vitest und React Testing Library nach Freigabe
- Git

Verwende bevorzugt vorhandene Technologien.

## 3. Projektgrenzen

Das Projekt wird ausschließlich als Frontend entwickelt.

Nicht vorgesehen sind:

- Eigenes Backend
- Eigene Datenbank
- Server-Infrastruktur
- Benutzerregistrierung
- Authentifizierung
- Autorisierung
- Kostenpflichtige Dienste ohne Freigabe

Erweitere den Technologiestack nicht eigenständig.
Installiere keine zusätzlichen Abhängigkeiten ohne Freigabe.

## 4. Engineering-Prinzipien

- Keep it simple (KISS).
- Don't repeat yourself (DRY), wenn Wiederverwendung sinnvoll ist.
- You aren't gonna need it (YAGNI).
- Separation of Concerns.
- Single Responsibility Principle.
- Bevorzuge verständlichen und wartbaren Code.
- Vermeide Overengineering und vorzeitige Optimierungen.
- Implementiere nur freigegebene Anforderungen.
- Berücksichtige das aktuelle Lernniveau des Projektteams.

## 5. Verfügbare Skills

Das Projekt verwendet ausschließlich OpenAI Codex. Codex-Projektskills
befinden sich ausschließlich unter:

.agents/skills/

Verwende die zur Aufgabe passenden Skills.
Lies deren SKILL.md, bevor du den jeweiligen Workflow ausführst.
Aktiviere nicht automatisch alle Skills für jede Aufgabe.

`.agents/skills/` ist der einzige Skill-Speicherort dieses Projekts.
`.claude/skills/` wird nicht verwendet; Claude-Skills werden weder
synchronisiert noch neu erstellt. Erstelle keine `CLAUDE.md`.

### Externe Herkunft (lokal installierte Codex-Skills)

„Externe Herkunft“ beschreibt die Herkunft der Skills, nicht ihren
Speicherort. Diese Skills liegen lokal unter `.agents/skills/` und werden
von Codex als Projektskills geladen.

| Skill                          | Verantwortung                            |
| ------------------------------ | ---------------------------------------- |
| frontend-design                | Individuelles und hochwertiges UI-Design |
| vercel-react-best-practices    | React-Qualität und Performance           |
| web-design-guidelines          | Usability und Accessibility              |
| systematic-debugging           | Systematische Fehleranalyse              |
| verification-before-completion | Nachweis erfolgreicher Prüfungen         |

### Eigene Projektskills (lokale Codex-Skills)

| Skill                    | Verantwortung                          |
| ------------------------ | -------------------------------------- |
| plan-erstellung          | Strukturierte Umsetzungsplanung        |
| css-design-system-review | Technische CSS- und Layout-Qualität    |
| ux-interaction-design    | Nutzerführung und Interaktionskonzepte |
| visual-qa                | Visuelle Qualitätskontrolle im Browser |
| frontend-api-integration | Externe APIs und Datenverarbeitung     |
| tdd-react                | Testgetriebene React-Entwicklung       |

## 6. Agentischer Entwicklungsworkflow

### Phase 1 – Analyse

- Analysiere die Anforderungen.
- Prüfe den aktuellen Projektzustand.
- Prüfe vorhandene Komponenten und Funktionen.
- Identifiziere relevante Skills.
- Melde Unklarheiten und technische Einschränkungen.

### Phase 2 – Planung

Verwende plan-erstellung.

- Definiere Ziel und erwartetes Verhalten.
- Bestimme Scope und betroffene Dateien.
- Plane Architektur und Datenfluss.
- Definiere Akzeptanzkriterien.
- Identifiziere Risiken und Testfälle.

Warte auf Freigabe des Umsetzungsplans.

### Phase 3 – Design und UX

Verwende bei UI-Aufgaben:

- frontend-design
- ux-interaction-design

Beachte die verbindliche Designgrundlage in Abschnitt 8 und die CSS- und
Responsive-Regeln in Abschnitt 9.

Wenn bereits eine visuelle Referenz freigegeben wurde, entwickle kein neues
Designkonzept und keine alternativen Layouts. Ermittle nur noch offene
Entscheidungen und frage bei Konflikten vor der Implementierung nach.

Wenn keine visuelle Referenz freigegeben wurde, entwickle ein Design- und
Interaktionskonzept. Warte bei grundlegenden Designentscheidungen auf
Freigabe.

Berücksichtige Mobile, Tablet und Desktop gemäß Abschnitt 9.

### Phase 4 – Testplanung

Verwende tdd-react.

- Definiere beobachtbares Nutzerverhalten.
- Plane Hauptfälle, Fehlerfälle und Randfälle.
- Beschreibe Ausgangslage, Aktion und Erwartung.
- Warte auf Freigabe des Testplans.

### Phase 5 – Implementierung

- Entwickle in kleinen, überprüfbaren Schritten.
- Verwende Red → Green → Refactor.
- Implementiere nur freigegebene Funktionen.
- Verwende frontend-api-integration bei API-Aufgaben.
- Berücksichtige vercel-react-best-practices.
- Vermeide Änderungen an unbeteiligten Dateien.

### Phase 6 – Qualitätskontrolle

Verwende bei UI-Änderungen:

- css-design-system-review
- web-design-guidelines
- visual-qa

Führe nach jeder relevanten UI-Änderung die verbindliche Visual QA aus
Abschnitt 9 durch und dokumentiere deren Ergebnis.

### Phase 7 – Debugging und Refactoring

Verwende systematic-debugging bei Fehlern.

- Beschreibe Ist- und Soll-Zustand.
- Reproduziere den Fehler.
- Analysiere die Ursache.
- Erstelle einen minimalen Fix-Plan.
- Implementiere nach Freigabe.
- Prüfe das Ergebnis.

Trenne Bugfixes und Refactoring.
Prüfe den Git-Diff auf unbeabsichtigte Änderungen.

### Phase 8 – Abschluss

Verwende verification-before-completion.

Führe vorhandene und relevante Prüfungen aus:

- Tests
- Lint
- Build
- Funktionale Browser-Prüfungen, sofern erforderlich
- Visuelle Browser-Prüfungen gemäß Abschnitt 9
- Git-Diff

Funktionale und visuelle Ergebnisse sind getrennt nachzuweisen. Melde nur
tatsächlich durchgeführte Prüfungen und nachgewiesene Ergebnisse. Nicht
durchgeführte Prüfungen müssen ausdrücklich als offen dokumentiert werden.

## 7. React-Architektur

- Verwende funktionale Komponenten.
- Verwende React Hooks regelkonform.
- Trenne Darstellung, Datenzugriff und Anwendungslogik.
- Vermeide redundanten State.
- Verwende stabile Keys.
- Bevorzuge kleine, verständliche Komponenten.
- Verwende Custom Hooks bei erkennbarem Nutzen.
- Behandle asynchrone Datenflüsse kontrolliert.
- Vermeide unnötige Re-Renders.
- Verwende keine zusätzlichen State-Management-Bibliotheken
  ohne nachvollziehbaren Bedarf und Freigabe.

## 8. UI- und UX-Qualität

### Verbindliche Designgrundlage und Prioritäten

Eine ausdrücklich freigegebene visuelle Referenz ist die verbindliche
Grundlage jeder UI-Implementierung. Sie ist keine Inspiration und kein
unverbindlicher Designvorschlag. Die freigegebene Komposition ist
möglichst originalgetreu umzusetzen.

Für visuelle und fachliche Gestaltungsentscheidungen gilt folgende
Priorität:

1. Aktuelle ausdrückliche Benutzeranweisungen
2. Freigegebene visuelle Referenz
3. `design/DESIGN_SYSTEM.md`
4. Diese `AGENTS.md`
5. Projektspezifische Skills
6. Allgemeine Design- und Engineering-Prinzipien

Diese Priorität hebt keine technischen, funktionalen, sicherheits- oder
datenschutzrelevanten Projektvorgaben auf. Solche Vorgaben bleiben
verbindlich. Bei einem Konflikt zwischen Benutzeranforderungen, visueller
Referenz, Designsystem oder technischen, funktionalen beziehungsweise
sicherheitsrelevanten Vorgaben muss der Agent vor der Implementierung
nachfragen. Es darf keine Konfliktlösung oder Designänderung eigenständig
angenommen werden.

`design/DESIGN_SYSTEM.md` definiert die verbindlichen technischen
Gestaltungsregeln. Allgemeine Design-Skills dürfen keine eigenständigen
Änderungen an bereits freigegebenen Designentscheidungen begründen.
Kreative Designprinzipien gelten nur für Bereiche, für die keine konkrete
visuelle Entscheidung freigegeben wurde.

Ohne ausdrückliche Freigabe dürfen insbesondere folgende Eigenschaften
nicht eigenständig verändert werden:

- Layout und Seitenstruktur
- Größenverhältnisse und Proportionen
- Visuelle Hierarchie
- Abstände und Informationsdichte
- Typografie und Farbpalette
- Bildkomposition
- Reihenfolge der Sektionen
- Freigegebene Navigation, Texte und sichtbare Sektionen

Funktionale Änderungen müssen die freigegebene visuelle Gestaltung
bewahren. Eine technisch notwendige oder fachlich erforderliche sichtbare
Änderung ist vor der Implementierung zu beschreiben und freigeben zu lassen.
API-basierte Inhalte und funktional erforderliche UI-Zustände richten sich
nach den freigegebenen Anforderungen und tatsächlichen Daten. Sie dürfen
keine eigenständige Änderung an Layout, Hierarchie oder Bildkomposition
begründen.

### Allgemeine Qualitätsziele für nicht festgelegte Details

Für Bereiche ohne konkrete visuelle Vorgabe soll die Anwendung modern,
hochwertig, übersichtlich, intuitiv, responsiv, barrierearm, visuell
konsistent und professionell gestaltet sein. Vermeide dort austauschbare
Standard-Layouts.

Berücksichtige bei offenen Gestaltungsentscheidungen:

- Visuelle Hierarchie und Informationsarchitektur
- Klare Navigation und verständliche Benutzeraktionen
- Konsistente Typografie und hochwertige Getränkefotografien
- Sinnvolle Microinteractions
- Verständliche UI-Zustände

## 9. CSS und Designsystem

Orientiere dich an geeigneten Prinzipien aus:

- Google Material Design 3
- IBM Carbon Design System
- MDN Web Docs
- WCAG 2.2 AA

Verwende diese als Orientierung,
nicht als verpflichtende UI-Bibliotheken.

Bevorzuge:

- CSS Custom Properties
- Design Tokens
- CSS Grid
- Flexbox
- Mobile First
- Flexible Container
- Konsistente Abstände
- Flexible Typografie
- Inhaltsabhängige Breakpoints

Vermeide:

- Unbegründete Leerräume
- Starre Layouts
- Unharmonische Kartenproportionen
- Unnötige feste Höhen
- Horizontales Scrollen
- Überlappende Elemente
- Verzerrte Bilder
- Unnötige CSS-Überschreibungen

Setze eine freigegebene visuelle Referenz und die verbindlichen Regeln aus
`design/DESIGN_SYSTEM.md` um. Verändere keine dort festgelegte Gestaltung
aufgrund persönlicher Präferenzen oder allgemeiner Designempfehlungen.

Bei einer UI-Änderung müssen:

1. Browser-Screenshots der betroffenen Ansicht erstellt werden.
2. Dieselben Viewports wie in der Referenz verwendet werden.
3. Referenz und Implementierung visuell verglichen werden.
4. Abweichungen identifiziert und korrigiert werden.
5. Responsive Ansichten separat überprüft werden.

Der Vergleich darf sich nicht auf den allgemeinen Gesamteindruck
beschränken. Erfasse für die wichtigsten Komponenten ihre Abmessungen,
Positionen, Abstände und Proportionen in CSS-Pixeln. Dokumentiere relevante
Abweichungen mit Referenzwert, Ist-Wert und Differenz, zum Beispiel:
`Hero-Höhe: Referenz 380 px, Ist 420 px, Abweichung +40 px`.

Bei einer einzelnen statischen Referenz ist deren native Größe der
verbindliche Vergleichsviewport. Responsive Prüfungen erfolgen zusätzlich
bei 320, 390, 768, 1024, 1440 und 1920 CSS-Pixeln sowie an kritischen
Zwischenbreiten. Zusätzliche Viewports, die in
`design/DESIGN_SYSTEM.md` ausdrücklich als QA-Ziele festgelegt wurden,
sind ebenfalls zu prüfen.

Prüfe den tatsächlichen Browser-Zoom ausdrücklich bei 200 Prozent und
dokumentiere das Ergebnis. CSS-`zoom`, `transform: scale()` oder eine
verkleinerte Darstellung gelten nicht als Browser-Zoom-Prüfung.
Wenn eine Browser- oder Screenshotprüfung nicht möglich ist, dokumentiere
sie ausdrücklich als nicht durchgeführt.

## 10. Accessibility

Berücksichtige:

- Semantisches HTML
- Tastaturnavigation
- Sichtbare Fokusindikatoren
- Verständliche Labels
- Alternative Bildtexte
- Ausreichende Farbkontraste
- Mobile Touch-Bedienung
- Logische Überschriftenhierarchie
- prefers-reduced-motion

Behaupte keine vollständige WCAG-Konformität
ohne entsprechende Nachweise.

## 11. API-Integration

Verwende frontend-api-integration.

- Prüfe die offizielle API-Dokumentation.
- Verifiziere Endpunkte und Datenstrukturen.
- Prüfe CORS, Nutzungslimits und Nutzungsbedingungen.
- Behandle Netzwerk- und HTTP-Fehler.
- Validiere externe Daten.
- Verhindere veraltete Suchergebnisse.
- Trenne API-Daten von lokalen Ergänzungen.
- Erfinde keine API-Funktionen oder Daten.
- Speichere keine geheimen API-Schlüssel im Frontend.
- Unterscheide Entwicklungszugang und öffentliche Nutzung.

Berücksichtige:

- Initial State
- Loading State
- Success State
- Empty State
- Error State

## 12. Projektspezifische Geschäftsregeln

Die Benutzeroberfläche verwendet deutsche Texte.

Bei der Kategorie Kindergeburtstag dürfen ausschließlich
eindeutig alkoholfreie Getränke angezeigt werden.

Getränke mit unbekanntem Alkoholstatus dürfen dort
nicht erscheinen.

Lokale Anlass-Kategorien müssen klar von externen
API-Kategorien unterschieden werden.

Erfinde keine Zutaten, Rezepte oder Alkoholangaben.

Favoriten und geeignete lokale Einstellungen können
in LocalStorage gespeichert werden.

## 13. Testing

Verwende tdd-react.

- Schreibe Tests vor dem zugehörigen Produktivcode.
- Teste beobachtbares Nutzerverhalten.
- Berücksichtige Hauptfälle, Fehlerfälle und Randfälle.
- Verwende kontrollierte API-Testdaten.
- Vermeide Live-API-Abhängigkeiten in automatisierten Tests.
- Schwäche keine Tests ab, um Erfolg zu erzwingen.
- Führe relevante Tests nach Änderungen erneut aus.

Visuelle Browser-Prüfungen sind von automatisierten Funktionstests getrennt
zu bewerten und bei UI-Änderungen verpflichtend. Tests, Lint und Build
belegen keine visuelle Übereinstimmung. Für die Visual QA gelten die
Anforderungen in Abschnitt 9.

## 14. Git und Sicherheit

- Prüfe den Git-Status vor Änderungen.
- Respektiere vorhandene Benutzeränderungen.
- Überschreibe keine fremden Änderungen.
- Führe keine destruktiven Git-Befehle aus.
- Lösche keine Dateien ohne Freigabe.
- Erstelle keine Commits ohne Freigabe.
- Führe Git Pushes und sonstige Veröffentlichungen nur nach Freigabe aus.
- Verwende `verification-before-completion` vor Git Commit, Git Push,
  Pull Request, Aufgabenabschluss und Wechsel zur nächsten
  Entwicklungsphase. Die Verifikation ersetzt keine erforderliche
  Freigabe.
- Verändere keine Skills ohne Freigabe.
- Ändere die AGENTS.md nur nach ausdrücklicher Benutzerfreigabe.

Halte Änderungen klein und nachvollziehbar.

## 15. Kommunikation

- Kommuniziere standardmäßig auf Deutsch.
- Erkläre technische Entscheidungen verständlich.
- Begründe wichtige Architekturentscheidungen.
- Unterscheide Fakten, Annahmen und Empfehlungen.
- Melde Fehler, Risiken und Einschränkungen.
- Erfinde keine Test- oder Browser-Ergebnisse.
- Warte an den definierten Freigabepunkten.

## 16. Definition of Done

Eine Aufgabe gilt als abgeschlossen, wenn:

- Die freigegebenen Anforderungen erfüllt sind.
- Die Akzeptanzkriterien überprüft wurden.
- Relevante Tests erfolgreich ausgeführt wurden.
- Vorhandene Lint- und Build-Prüfungen erfolgreich sind.
- Keine bekannten kritischen Fehler offen sind.
- Der Git-Diff auf unbeabsichtigte Änderungen geprüft wurde.
- Ergebnisse und verbleibende Einschränkungen dokumentiert sind.

Bei UI-Aufgaben müssen funktionale und visuelle Qualität zusätzlich getrennt
nachgewiesen werden:

### Funktionale Abnahme

- Relevante Funktionstests sind erfolgreich.
- Die vereinbarten funktionalen Akzeptanzkriterien sind überprüft.
- Lint und Build sind erfolgreich, sofern entsprechende Projektbefehle
  vorhanden sind.

### Visuelle Abnahme

- Die freigegebene Designreferenz und `design/DESIGN_SYSTEM.md` wurden
  eingehalten.
- Die Visual QA gemäß Abschnitt 9 wurde erfolgreich abgeschlossen.
- Responsive Ansichten wurden separat überprüft.
- Der tatsächliche Browser-Zoom bei 200 Prozent wurde geprüft.
- Nicht durchgeführte Prüfungen und verbleibende Abweichungen sind
  ausdrücklich als offen dokumentiert.

Ein erfolgreicher Test, Lint oder Build beweist nicht, dass das Design
korrekt umgesetzt wurde. Falls eine erforderliche funktionale oder visuelle
Prüfung nicht möglich ist oder fehlschlägt, darf die Aufgabe nicht als
vollständig abgeschlossen gemeldet werden.

## Ressourcenschonendes Arbeiten

- Arbeite zielgerichtet und tokensparend.
- Durchsuche oder lies die Verzeichnisse `node_modules/`, `dist/`, `build/` und `.git/` nicht.
- Lies `package.json` und Lock-Dateien nur, wenn dies für die konkrete Aufgabe erforderlich ist.
- Lies und bearbeite ausschließlich Dateien, die ausdrücklich genannt wurden oder unmittelbar mit der aktuellen Aufgabe zusammenhängen.
- Vermeide vollständige Projektanalysen und wiederholtes Einlesen bereits bekannter Dateien.
- Führe bei kleinen Textänderungen oder rein visuellen CSS-Anpassungen nicht automatisch `npm run build`, `npm test` oder vollständige Test-Suites aus.
- Führe bei funktionalen Änderungen gezielte, relevante Tests durch. Beachte dabei die bestehenden TDD-Regeln.
- Verwende nur die für die aktuelle Aufgabe relevanten Skills.
- Vermeide unnötiges Refactoring und Änderungen außerhalb des Aufgabenbereichs.
- Halte Rückfragen, Pläne und Abschlussberichte kurz und präzise.
- Führe umfassende Prüfungen nur bei Bedarf oder auf ausdrückliche Anweisung durch.
