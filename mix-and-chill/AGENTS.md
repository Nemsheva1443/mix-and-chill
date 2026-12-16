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

Die projektspezifischen Skills befinden sich unter:

.agents/skills/

Verwende die zur Aufgabe passenden Skills.
Lies deren SKILL.md, bevor du den jeweiligen Workflow ausführst.
Aktiviere nicht automatisch alle Skills für jede Aufgabe.

### Externe Skills

| Skill                          | Verantwortung                            |
| ------------------------------ | ---------------------------------------- |
| frontend-design                | Individuelles und hochwertiges UI-Design |
| vercel-react-best-practices    | React-Qualität und Performance           |
| web-design-guidelines          | Usability und Accessibility              |
| systematic-debugging           | Systematische Fehleranalyse              |
| verification-before-completion | Nachweis erfolgreicher Prüfungen         |

### Eigene Skills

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

Erstelle ein konsistentes Design- und Interaktionskonzept.
Berücksichtige Mobile, Tablet und Desktop.

Warte bei grundlegenden Designentscheidungen auf Freigabe.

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

Prüfe die tatsächliche Darstellung im Browser,
sofern geeignete Werkzeuge verfügbar sind.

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
- Browser-Prüfungen
- Git-Diff

Melde nur tatsächlich durchgeführte Prüfungen
und nachgewiesene Ergebnisse.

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

Entwickle eine eigenständige visuelle Identität.

Die Anwendung soll folgende Eigenschaften besitzen:

- Modern
- Hochwertig
- Übersichtlich
- Intuitiv
- Responsiv
- Barrierearm
- Visuell konsistent
- Professionell

Vermeide austauschbare Standard-Layouts.

Berücksichtige:

- Visuelle Hierarchie
- Informationsarchitektur
- Klare Navigation
- Konsistente Typografie
- Verständliche Benutzeraktionen
- Hochwertige Getränkefotografien
- Sinnvolle Microinteractions
- Verständliche UI-Zustände

Respektiere das freigegebene Designkonzept.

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

Prüfe Layout und Browser-Zoom separat.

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

Visuelle Browser-Prüfungen ergänzen automatisierte Tests.

## 14. Git und Sicherheit

- Prüfe den Git-Status vor Änderungen.
- Respektiere vorhandene Benutzeränderungen.
- Überschreibe keine fremden Änderungen.
- Führe keine destruktiven Git-Befehle aus.
- Lösche keine Dateien ohne Freigabe.
- Erstelle keine Commits ohne Freigabe.
- Veröffentliche keinen Code ohne Freigabe.
- Verändere keine Skills ohne Freigabe.
- Verändere die AGENTS.md nicht eigenständig.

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
- Betroffene UI-Bereiche visuell geprüft wurden.
- Keine bekannten kritischen Fehler offen sind.
- Der Git-Diff auf unbeabsichtigte Änderungen geprüft wurde.
- Ergebnisse und verbleibende Einschränkungen dokumentiert sind.

Falls erforderliche Prüfungen nicht möglich sind,
melde die Aufgabe nicht als vollständig verifiziert.
