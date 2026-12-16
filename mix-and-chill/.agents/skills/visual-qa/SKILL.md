---
name: visual-qa
description: >-
  Prüft die tatsächlich gerenderte Frontend-Oberfläche anhand freigegebener
  visueller Referenzen, Designsystemen und Akzeptanzkriterien. Verwenden nach
  UI-Implementierungen, Layout-Änderungen und Bugfixes sowie zur Kontrolle
  visueller Regressionen und responsiver Ansichten.
---

# Visual Quality Assurance

## Ziel und Zuständigkeit

Prüfe die tatsächlich gerenderte Oberfläche reproduzierbar im Browser.
Trenne Functional QA, Visual QA, Responsive QA und Accessibility QA und
dokumentiere für jede Prüfung Umfang und Ergebnis separat.

Bei einer freigegebenen visuellen Referenz ist diese der verbindliche
Vergleichsmaßstab. Dieser Skill führt Browser- und Screenshot-Prüfungen
durch und dokumentiert Befunde; er genehmigt kein Redesign und verändert
keine Projektdateien. Übergib CSS-/Layoutbefunde zur spezialisierten
Prüfung an `css-design-system-review`, offene Gestaltungsentscheidungen an
`frontend-design` und die übergreifende Root-Cause-Analyse funktionaler,
visueller oder sonstiger technischer Fehler an `systematic-debugging`.
Dieser Skill verantwortet die tatsächlichen Browser- und
Screenshotnachweise; `systematic-debugging` untersucht anhand dieser
Evidenz die Ursache. Beachte durchgehend `AGENTS.md`, insbesondere §§9 und
16.

## 1. Vorbereitung

- Lies `AGENTS.md` und kläre den Prüfumfang.
- Ermittle, ob eine visuelle Referenz ausdrücklich freigegeben ist. Ist der
  Freigabestatus oder Geltungsbereich unklar, frage vor der Bewertung nach.
- Identifiziere betroffene Route, Komponenten, UI-Zustände und relevante
  Datenzustände.
- Bei freigegebener Referenz: öffne das vollständige Referenzbild, stelle
  seine nativen Pixelabmessungen fest und verwende diese als
  Referenzviewport in CSS-Pixeln.
- Ohne freigegebene Referenz: verwende `design/DESIGN_SYSTEM.md`, Design
  Tokens, Akzeptanzkriterien und technische Responsive-Anforderungen als
  Soll-Grundlage.
- Stelle, soweit möglich, vergleichbare Inhalte und UI-Zustände her.
  Dokumentiere dynamische Daten, die sich nicht stabilisieren lassen.
- Halte Route, Browser, CSS-Viewport, tatsächlichen Browser-Zoom, UI-Zustand
  und relevante Daten für jeden Screenshot fest.
- Verwende vorhandene Browser-Werkzeuge. Installiere keine Prüfwerkzeuge
  ohne Freigabe.

Wenn keine Browserprüfung möglich ist, nutze bereitgestellte Screenshots nur
mit ausdrücklich eingeschränkter Aussagekraft. Ohne tatsächliche
Browserprüfung darf Visual QA nicht als bestanden gemeldet werden. Erfinde
keine Screenshots, Messwerte oder Browser-Ergebnisse.

## 2. Visual QA mit freigegebener Referenz

Behandle die Referenz als verbindlichen visuellen Vergleichsmaßstab, nicht
als Inspiration. Bewerte nicht nur den allgemeinen Gesamteindruck,
bewerte nicht anhand persönlicher Präferenzen und schlage keine
eigenständigen Designänderungen vor.

Führe für die Referenzansicht diesen Ablauf durch:

1. Öffne die freigegebene Referenz und notiere ihre nativen Abmessungen.
2. Stelle den Browser auf dieselben CSS-Viewport-Abmessungen ein.
3. Stelle dieselbe Route, denselben UI-Zustand und möglichst vergleichbare
   Inhalte her.
4. Erstelle einen Browser-Screenshot und notiere Browser, CSS-Viewport und
   Zoom.
5. Vergleiche Referenz und Screenshot direkt, einschließlich relevanter
   Positionen, Abmessungen und Proportionen.
6. Dokumentiere konkrete Abweichungen gemäß Abschnitt 5.
7. Nach freigegebenen Korrekturen wiederhole dieselben Prüfschritte und
   erstelle neue Screenshots unter gleichen Bedingungen.

Prüfe insbesondere Layout und Seitenstruktur, visuelle Hierarchie,
Komponentenpositionen und Bounding Boxes, Breiten und Höhen,
Containergrößen, Hero- und Kartenproportionen, Spacing und Whitespace,
Typografie, Bildausschnitte, Grid-Aufteilung und Abschnittsreihenfolge.

Dynamische API-Inhalte und API-Bilder müssen nicht pixelidentisch mit der
Referenz sein. Ihre Bildflächen, Proportionen, Positionen, Bildbehandlung
und die freigegebene Komposition müssen jedoch erhalten bleiben. Prüfe
Lade-, Fehler- und Leerezustände, sofern sie Teil des Prüfumfangs sind.

Verwende die in `AGENTS.md` und `design/DESIGN_SYSTEM.md` festgelegten
Messwerte und Toleranzen, sofern sie ausdrücklich definiert sind. Erfinde
keine Toleranzgrenzen. Ist für eine relevante Abweichung keine Toleranz oder
Abnahmeregel festgelegt, dokumentiere den Messwert und kennzeichne die
Abnahmeentscheidung als offen, statt eigenständig eine Grenze festzulegen.
Bei Konflikten zwischen Referenz, Designsystem und anderen Anforderungen
frage vor einer Änderung nach.

## 3. Visual QA ohne freigegebene Referenz

Wenn keine visuelle Referenz freigegeben wurde, bewerte die tatsächliche
Darstellung anhand von:

- `design/DESIGN_SYSTEM.md`
- verbindlichen Design Tokens
- Akzeptanzkriterien
- Responsive- und technischen Anforderungen

Dokumentiere die konkrete Quelle des jeweiligen Soll-Werts. Grundlegende
Designänderungen oder Entscheidungen, die nicht aus diesen Vorgaben
abgeleitet werden können, benötigen eine Freigabe; übergib sie an
`frontend-design`. Behaupte in diesem Modus keinen Referenzbildvergleich.

## 4. Responsive Visual QA

Prüfe alle verbindlichen Viewports aus `AGENTS.md` und den
Projektvorgaben. Für MIX & CHILL umfasst dies mindestens:

- 320 CSS px
- 390 CSS px
- 768 CSS px
- 1024 CSS px
- 1440 CSS px
- 1920 CSS px
- Native Abmessungen der freigegebenen Referenz als CSS-Viewport
- Kritische Zwischenbreiten

Prüfe außerdem den tatsächlichen Browser-Zoom bei 200 Prozent. Dokumentiere
die verwendete Ausgangsansicht, den CSS-Viewport und den Zoom. CSS-`zoom`,
`transform: scale()` oder eine verkleinerte Darstellung sind kein Ersatz
für die tatsächliche Browser-Zoom-Prüfung.

Prüfe in den vereinbarten Responsive-Ansichten und beim 200-Prozent-Zoom:

- Horizontales Overflow
- Überlappungen
- Abgeschnittene oder verdeckte Inhalte
- Reflow und Bedienbarkeit
- Unbeabsichtigte Änderungen der visuellen Hierarchie
- Sichtbare Navigation, Inhalte und Bedienelemente

Vergleiche bei freigegebener Referenz die Responsive-Umsetzung mit den
Projektvorgaben, ohne die Informationshierarchie oder den visuellen
Charakter eigenständig zu verändern. Dokumentiere ungeprüfte Viewports
ausdrücklich als offen.

## 5. Abweichungen dokumentieren

Dokumentiere jeden relevanten Befund mit Priorität, Seite oder Komponente,
Viewport und UI-Zustand. Trenne beobachtete Tatsachen von Ursachen:
Technische Ursachen sind als Hypothese zu kennzeichnen, solange sie nicht
verifiziert wurden.

Bei freigegebener visueller Referenz dokumentiere:

- Referenzwert (Soll; Quelle: freigegebene visuelle Referenz)
- Implementierungswert (Ist)
- Differenz in CSS-Pixeln
- Betroffenen Bereich; CSS-Selektor, sofern bekannt
- Technische Ursache oder ausdrücklich gekennzeichnete Hypothese
- Priorität: kritisch, wichtig oder optional

Ohne freigegebene visuelle Referenz dokumentiere:

- Erwarteten Wert (Quelle: Design Tokens, Spezifikation oder technische
  Anforderungen; Quelle ausdrücklich benennen)
- Tatsächlichen Implementierungswert
- Festgestellte Abweichung
- Technische Ursache oder ausdrücklich gekennzeichnete Hypothese
- Priorität: kritisch, wichtig oder optional

Nutze CSS-Pixel für messbare Abmessungen und Positionen. Wenn eine Messung
nicht zuverlässig möglich ist, kennzeichne sie als Schätzung oder offen;
erfinde keine Messwerte.

## 6. Functional, Visual, Responsive und Accessibility QA

Führe die Prüfarten getrennt auf und leite kein Ergebnis aus einer anderen
Prüfung ab:

- **Functional QA:** beobachtbares Verhalten und funktionale
  Akzeptanzkriterien.
- **Visual QA:** Vergleich mit der freigegebenen Referenz oder den
  zutreffenden Soll-Vorgaben.
- **Responsive QA:** vereinbarte Viewports, Zwischenbreiten und tatsächlicher
  Browser-Zoom bei 200 Prozent.
- **Accessibility QA:** tatsächlich ausgeführte Prüfungen, zum Beispiel
  Tastaturbedienung, sichtbarer Fokus und relevante semantische Zustände.

Ein erfolgreicher Funktionstest, Lint oder Build ist kein Nachweis visueller
Qualität. Einzelne Screenshots belegen keine vollständige
Barrierefreiheit. Nicht durchgeführte oder nicht mögliche Prüfungen sind
ausdrücklich als offen zu dokumentieren.

## 7. Regression und Abschluss-Gate

Nach einer freigegebenen Korrektur wiederhole dieselben Prüfungen und
vergleiche Vorher und Nachher unter gleichen Bedingungen. Prüfe angrenzende
Komponenten auf unbeabsichtigte visuelle Regressionen. Melde nur tatsächlich
beobachtete Verbesserungen.

Eine UI-Aufgabe darf nur dann als visuell bestanden gemeldet werden, wenn:

- Bei freigegebener Referenz der direkte Referenzvergleich durchgeführt
  wurde; ohne Referenz die anwendbaren Soll-Vorgaben überprüft wurden.
- Relevante Abweichungen korrigiert und erneut geprüft wurden.
- Responsive Prüfungen für alle verbindlichen Viewports durchgeführt und
  bestanden wurden.
- Der tatsächliche Browser-Zoom bei 200 Prozent geprüft wurde.
- Umfang, Ergebnisse, Abweichungen und offene Prüfungen dokumentiert wurden.

Wenn Browserprüfung, notwendige Screenshots oder eine verbindliche Prüfung
nicht verfügbar sind, darf Visual QA nicht als bestanden gemeldet werden.
Verweise für das verbindliche UI-Abschluss-Gate auf `AGENTS.md` §§9 und 16.

## Ausgabeformat

1. Prüfumfang, Referenzmodus und Soll-Quellen
2. Geprüfte Seiten, Browser, Viewports, Zoomstufen und UI-Zustände
3. Functional QA-Ergebnis
4. Visual QA-Ergebnis und konkrete Messabweichungen
5. Responsive QA-Ergebnis
6. Accessibility QA-Ergebnis
7. Regressionsergebnisse (falls erneut geprüft)
8. Offene, nicht durchgeführte Prüfungen und Einschränkungen

## Grenzen

- Ändere im Review keine Projektdateien.
- Installiere keine Browser- oder Testwerkzeuge ohne Freigabe.
- Verändere weder freigegebenes Design noch Geschäftslogik.
- Erfinde keine Screenshots, Messwerte oder bestandenen Prüfungen.
- Behaupte keine vollständige Browser-Kompatibilität oder Barrierefreiheit
  aufgrund einzelner Screenshots.
