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

## 2. Projektanalyse

- Lies zuerst die AGENTS.md, sofern vorhanden.
- Analysiere vorhandene CSS-Dateien und Komponenten.
- Identifiziere das bestehende Designsystem.
- Prüfe vorhandene Design Tokens.
- Berücksichtige den freigegebenen Designentwurf.
- Untersuche das tatsächliche Layout im Browser,
  sofern ein Browser verfügbar ist.

Triff keine unbelegten Annahmen über die Darstellung.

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

## 7. Responsive Design

Prüfe mindestens folgende Viewport-Breiten:

- 320px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Prüfe zusätzlich kritische Zwischenbreiten.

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

Prüfe das Verhalten bei Browser-Zoom separat.

Inhalte dürfen bei 200 Prozent Zoom nicht
verloren gehen oder unbedienbar werden.

Berücksichtige die WCAG-Anforderungen an Reflow.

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

## 12. Visual QA und Zusammenarbeit

Nutze visual-qa für reproduzierbare Browser-Prüfungen.

Vergleiche die implementierte Oberfläche
mit dem freigegebenen Designentwurf.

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
und schlage minimale Änderungen vor.

Nutze web-design-guidelines für weiterführende
Usability- und Accessibility-Prüfungen.

Kennzeichne Prüfungen, die nicht durchgeführt
werden konnten, ausdrücklich als ungeprüft.

## Ausgabeformat

1. Kurzbewertung
2. Kritische Layout-Probleme
3. Wichtige CSS-Verbesserungen
4. Optionale Designverbesserungen
5. Betroffene Dateien und CSS-Selektoren
6. Technische Ursachen und konkrete Lösungsvorschläge
7. Responsive-Prüfergebnisse
8. Accessibility-Hinweise
9. Minimaler Änderungsplan
10. Offene oder nicht durchgeführte Prüfungen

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
