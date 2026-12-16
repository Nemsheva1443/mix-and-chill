---
name: css-design-system-review
description: >-
  Überprüft CSS-Layouts und Designsysteme auf visuelle Konsistenz,
  Proportionen, Abstände, responsive Darstellung und technische Qualität.
  Verwenden bei UI-Reviews, Layout-Problemen, neuen Komponenten
  und visuellen Regressionen.
---

# CSS Engineering & Design System Review

## Ziel

Prüfe die visuelle und technische Qualität einer
Frontend-Oberfläche systematisch.

Orientiere dich an professionellen Designprinzipien,
ohne die individuelle Designidentität des Projekts
zu verändern.

Bevorzuge hochwertige, konsistente, responsive
und wartbare CSS-Lösungen.

## 1. Referenzstandards

Nutze folgende Quellen als Orientierung:

- Google Material Design 3: https://m3.material.io/
- IBM Carbon Design System: https://carbondesignsystem.com/
- MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/CSS
- WCAG: https://www.w3.org/WAI/standards-guidelines/wcag/

Übertrage geeignete Prinzipien auf das Projekt.
Kopiere keine vollständigen Designsysteme.
Installiere keine UI-Bibliotheken ohne Freigabe.

Behaupte nicht, dass eine Richtlinie geprüft wurde,
wenn die Quelle nicht zugänglich war.

Allgemeine Standards sind keine Erlaubnis, eine freigegebene visuelle
Entscheidung zu verändern. Bei einem Konflikt gelten die Prioritäten und
Rückfragepflicht aus `AGENTS.md`.

## 2. Projektanalyse

- Lies zuerst die AGENTS.md, sofern vorhanden.
- Analysiere vorhandene CSS-Dateien und Komponenten.
- Identifiziere das bestehende Designsystem.
- Prüfe vorhandene Design Tokens.
- Ermittle, ob eine visuelle Referenz ausdrücklich freigegeben wurde.
- Berücksichtige die freigegebene Referenz und das Designsystem.
- Untersuche die tatsächliche Umsetzung im Browser im Rahmen der
  verbindlichen Visual QA aus `AGENTS.md`.

Triff keine unbelegten Annahmen über die Darstellung.

### Review mit freigegebener Referenz

Behandle die freigegebene Referenz als verbindlichen Vergleichsmaßstab.
Prüfe die tatsächliche CSS-Umsetzung gegen Referenz und Designsystem.
Bewerte nicht nach persönlichen Designpräferenzen und entwickle keine
alternative Gestaltung. Schlage keine eigenständigen Änderungen an
freigegebenen visuellen Eigenschaften vor. Wenn eine Vorgabe mit CSS,
Responsive-Anforderungen, Funktion oder Accessibility kollidiert, beschreibe
den Konflikt und frage vor einer Änderung nach.

### Review ohne freigegebene Referenz

Bewerte allgemeine CSS-, Responsive- und Designsystemqualität und schlage
sinnvolle Verbesserungen vor. Grundlegende Gestaltungsentscheidungen sind
an `frontend-design` zu übergeben und müssen vor der Implementierung
freigegeben werden. Wenn der Freigabestatus einer vorhandenen Referenz unklar
ist, kläre ihn vor der Bewertung.

## 3. Design Tokens

Prüfe die konsistente Verwendung von:

- Farben
- Schriftgrößen
- Schriftstärken
- Zeilenhöhen
- Abständen
- Border Radius
- Schatten
- Container-Breiten
- Animationen

Bevorzuge zentrale CSS Custom Properties.
Vermeide unnötig wiederholte und widersprüchliche Werte.
Vergleiche bei freigegebener Referenz die verwendeten Werte mit den
verbindlichen Tokens aus `design/DESIGN_SYSTEM.md`. CSS-Optimierungen dürfen
keine freigegebenen visuellen Eigenschaften verändern.

## 4. Spacing System

Orientiere dich an einer konsistenten Abstandsstruktur.

Beispiel:

- 4px: kleine Details
- 8px: eng zusammengehörige Elemente
- 16px: reguläre Innenabstände
- 24px: größere Komponentenabstände
- 32px: Abschnittsabstände
- 48px und 64px: größere Layoutbereiche

Berücksichtige bestehende Design Tokens.
Verwende Abstände entsprechend ihrer visuellen Funktion.

Prüfe insbesondere:

- margin
- padding
- gap
- Horizontale Ausrichtung
- Vertikalen Rhythmus
- Abstand zwischen Navigation und Hauptinhalt
- Abstände zwischen Überschriften und Inhalten
- Abstände zwischen Karten und Layoutbereichen

Vermeide unbegründete Leerräume.
Nutze Whitespace bewusst zur visuellen Gliederung.

Bei freigegebener Referenz erfasse die relevanten Abstände und Leerflächen
als messbare Soll-/Ist-Werte in CSS-Pixeln.

## 5. Layout Engineering

Prüfe:

- CSS Grid
- Flexbox
- Container-Struktur
- Box Model
- width und max-width
- min-width und min-height
- Grid-Spalten und Grid-Zeilen
- align-items und justify-content
- flex-wrap
- Overflow
- Positionierung
- Stacking Context und z-index

Bevorzuge flexible und inhaltsabhängige Layouts.

Vermeide:

- Unnötige feste Höhen
- Starre Breiten
- Willkürliche negative Margins
- Unnötiges absolute Positioning
- Übermäßigen Einsatz von !important
- Das Verbergen von Layoutfehlern durch overflow: hidden

Behebe die Ursache eines Layoutproblems,
nicht nur das sichtbare Symptom.

Bei freigegebener Referenz vergleiche tatsächliche Elementpositionen,
Breiten und Höhen, Containergrößen, Hero-Proportionen, Grid- oder
Flex-Aufteilungen und Abschnittsabstände mit dem Referenzbild und dem
Designsystem. Erfasse für wichtige Elemente insbesondere deren Position
(`x`/`y`), Breite und Höhe im jeweiligen Viewport.

## 6. Cards und visuelle Proportionen

Prüfe insbesondere:

- Gemeinsame Ausrichtungslinien
- Konsistente Innenabstände
- Harmonische Kartenproportionen
- Einheitliche Bildformate
- Sinnvolle Kartenhöhen
- Positionierung von Überschriften und Buttons
- Unterschiedliche Inhaltslängen
- Balance zwischen Inhalt und Freiraum
- Visuelles Gewicht benachbarter Komponenten

Erzwinge keine identischen Höhen, wenn dadurch
unnötige Leerflächen oder abgeschnittene Inhalte entstehen.

Vermeide überdimensionierte Container mit wenig Inhalt.

Bei freigegebener Referenz prüfe Kartenbreite, Kartenhöhe, Bildverhältnis,
Innenabstände und das Verhältnis der Karten zum umgebenden Layout gegen die
Referenz. Schlage keine alternative Kartenkomposition vor.

## 7. Responsive Design

Prüfe alle in `AGENTS.md`, `design/DESIGN_SYSTEM.md` und der Aufgabe
vereinbarten Viewports sowie kritische Zwischenbreiten. Zusätzlich sind
mindestens folgende Viewport-Breiten abzudecken; diese Mindestliste ersetzt
keine weiteren Projektvorgaben:

- 320px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Berücksichtige:

- Mobile First
- Flexible Grid-Layouts
- Inhaltsabhängige Breakpoints
- Responsive Typografie
- Navigation
- Bildgrößen
- Lange Texte
- Touch-Bedienung
- Horizontalen Overflow

Prüfe den tatsächlichen Browser-Zoom ausdrücklich bei 200 Prozent und
dokumentiere Viewport und Ergebnis. CSS-`zoom`, `transform: scale()` oder
eine verkleinerte Darstellung gelten nicht als Browser-Zoom-Prüfung.

Prüfe bei allen vereinbarten Viewports und bei 200 Prozent Zoom:

- Horizontales Overflow
- Überlappungen
- Abgeschnittene Inhalte
- Unbeabsichtigte Änderungen der visuellen Hierarchie
- Reflow und Bedienbarkeit

Vermeide Layouts, die nur bei einer bestimmten
Bildschirmgröße korrekt funktionieren.

## 8. Typografie und visuelle Hierarchie

Prüfe:

- Klare Überschriftenhierarchie
- Lesbare Schriftgrößen
- Passende Zeilenhöhen
- Sinnvolle Textbreiten
- Konsistente Schriftstärken
- Ausreichende Farbkontraste
- Erkennbare primäre und sekundäre Aktionen

Vermeide unnötig viele Schriftgrößen,
Schriftarten und dekorative Elemente.

Nutze Typografie zur Strukturierung von Informationen.

## 9. Bilder und Medien

Prüfe:

- aspect-ratio
- object-fit
- Responsive Bildgrößen
- Konsistente Bildausschnitte
- Fehlende oder fehlerhafte Bilder
- Layout Shift während des Ladens
- Lazy Loading für geeignete Bilder
- Alternative Bildtexte

Verhindere verzerrte Bilder und springende Layouts.

Berücksichtige unterschiedliche Bildformate
und dynamisch geladene API-Inhalte.

Bei freigegebener Referenz vergleiche Bildseitenverhältnisse und
Bildkomposition mit der Vorgabe. Dynamische Bildinhalte rechtfertigen keine
eigenständige Änderung an den festgelegten Bildflächen oder am Layout.

## 10. UI-Zustände und Accessibility

Berücksichtige:

- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Empty State
- Success State

Prüfe sichtbare Fokusindikatoren,
Tastaturbedienbarkeit und Farbkontraste.

Beachte prefers-reduced-motion.

Orientiere dich an WCAG 2.2 AA.
Behaupte keine vollständige WCAG-Konformität
ohne entsprechende Prüfung.

## 11. CSS-Architektur

Prüfe:

- Klare und verständliche Klassenstruktur
- Wiederverwendbarkeit
- Spezifität
- CSS-Kaskade
- Doppelte Regeln
- Widersprüchliche Deklarationen
- Unnötige Überschreibungen
- Trennung globaler und komponentenspezifischer Styles

Bevorzuge einfache und wartbare CSS-Lösungen.
Vermeide unnötige Abstraktionen.

Nutze vorhandene Design Tokens und Komponenten,
bevor neue Varianten eingeführt werden.

Prüfe außerdem:

- Redundante CSS-Regeln und unnötige `!important`-Deklarationen
- Unbeabsichtigte globale Überschreibungen
- CSS-Spezifität und Kaskadenkonflikte
- Konsistenz und Wiederverwendung von Breakpoints
- CSS Custom Properties und unerwartete Token-Abweichungen

CSS-Optimierungen müssen wartbar sein und dürfen bei freigegebener Referenz
keine freigegebenen Farben, Maße, Proportionen, Abstände oder Hierarchien
verändern.

## 12. Visual QA und Zusammenarbeit

Nutze visual-qa für reproduzierbare Browser-Prüfungen.

Bei freigegebener Referenz vergleiche die tatsächlich gerenderte Oberfläche
mit der Referenz und dem Designsystem. Folge dazu `AGENTS.md` und
`frontend-design`; dieser Skill prüft die CSS-Umsetzung und schlägt kein
eigenständiges Redesign vor.

Berücksichtige:

- Desktop-Ansicht
- Tablet-Ansicht
- Mobile-Ansicht
- Browser-Zoom
- Dynamische API-Inhalte
- Lange und kurze Texte
- Fehlende Bilder
- Loading und Error States

Analysiere dokumentierte visuelle Abweichungen
anhand konkreter CSS-Selektoren und Eigenschaften.

Identifiziere die technische Ursache
und schlage minimale, vorgabenkonforme Änderungen vor. Bei freigegebener
Referenz müssen diese die festgelegte Gestaltung erhalten. Ohne freigegebene
Referenz dürfen sinnvolle Verbesserungen vorgeschlagen werden; grundlegende
Designentscheidungen sind zur Freigabe vorzulegen.

Dokumentiere jede relevante Abweichung mit Viewport und UI-Zustand.
Kennzeichne ausdrücklich die Quelle des jeweiligen Soll-Werts und
unterscheide nach Referenzmodus:

Bei freigegebener visueller Referenz:

- Referenzwert (Soll; Quelle: freigegebene visuelle Referenz)
- Implementierungswert (Ist)
- Differenz in CSS-Pixeln
- Betroffener CSS-Selektor
- Technische Ursache
- Priorität

Ohne freigegebene visuelle Referenz:

- Erwarteter Wert (Quelle: Design Tokens, Spezifikation oder technische
  Anforderungen)
- Tatsächlicher Implementierungswert
- Festgestellte Abweichung
- Technische Ursache
- Priorität

Nutze web-design-guidelines für weiterführende
Usability- und Accessibility-Prüfungen.

Kennzeichne Prüfungen, die nicht durchgeführt
werden konnten, ausdrücklich als ungeprüft. Verweise für den visuellen
Abschluss auf die verbindlichen Anforderungen in `AGENTS.md` und `visual-qa`.

## Ausgabeformat

1. Kurzbewertung
2. Referenzmodus und Prüfumfang
3. Kritische und wichtige messbare Abweichungen
4. Betroffene Dateien und CSS-Selektoren
5. Technische Ursachen und minimale, vorgabenkonforme Lösungsvorschläge
6. CSS-Engineering- und Tokenbefunde
7. Responsive-Prüfergebnisse einschließlich 200-%-Browser-Zoom
8. Accessibility-Hinweise
9. Offene oder nicht durchgeführte Prüfungen

Ohne freigegebene Referenz können sinnvolle CSS- und Designsystem-
Verbesserungen zusätzlich aufgeführt werden. Mit freigegebener Referenz
werden keine alternativen Gestaltungsvorschläge ausgegeben; Konflikte
erscheinen als offene Rückfragen.

## Grenzen

- Analysiere zuerst, ohne Dateien zu verändern.
- Implementiere Änderungen erst nach Freigabe.
- Verändere keine Geschäftslogik.
- Verändere keine API-Logik.
- Erstelle kein eigenes Backend.
- Respektiere das freigegebene Design.
- Installiere keine zusätzlichen Bibliotheken.
- Vermeide vollständige CSS-Neuimplementierungen.
- Trenne Bugfixes und Refactoring.
- Prüfe nach Änderungen erneut das Layout.
- Melde nur tatsächlich durchgeführte Prüfungen.
- Erfinde keine Screenshots oder Messergebnisse.
