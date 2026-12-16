---
name: visual-qa
description: >-
  Prüft die tatsächlich gerenderte Frontend-Oberfläche anhand des freigegebenen
  Designs. Verwenden nach UI-Implementierungen, Layout-Änderungen und Bugfixes
  sowie zur Kontrolle visueller Regressionen auf verschiedenen Bildschirmgrößen.
---

# Visual Quality Assurance

## Ziel

Überprüfe die sichtbare Oberfläche anhand reproduzierbarer Browser-Prüfungen.
Trenne beobachtete Abweichungen von vermuteten technischen Ursachen.

## 1. Vorbereitung

- Lies die AGENTS.md, sofern vorhanden, und kläre den Prüfumfang.
- Nutze den freigegebenen Designentwurf oder die vereinbarten Akzeptanzkriterien als Referenz.
- Ermittle die betroffenen Seiten, Komponenten und UI-Zustände.
- Prüfe den tatsächlichen Entwicklungsstand mit vorhandenen Browser-Werkzeugen.
- Wenn kein Browser verfügbar ist, nutze bereitgestellte Screenshots und kennzeichne die eingeschränkte Aussagekraft.
- Erfinde keine Browser-Ergebnisse.

## 2. Browser-Prüfung

- Prüfe mindestens bei 390, 768, 1024 und 1440 CSS-Pixeln Breite.
- Ergänze 320 und 1920 bei Bedarf.
- Prüfe kritische Zwischenbreiten und Browser-Zoom separat.
- Halte Route, Viewport, Zoom, Browser und relevante Datenzustände fest, soweit bekannt.
- Vergleiche Screenshots unter möglichst gleichen Bedingungen.
- Prüfe Navigation, Karten, Texte, Buttons und Bilder.
- Prüfe Überlappungen, abgeschnittene Inhalte, ungewollte Leerflächen, horizontales Scrollen und Layout-Verschiebungen.
- Prüfe visuelle Hierarchie, Ausrichtung, Proportionen und Abstände gegenüber der Referenz.
- Prüfe Hover, Focus, Active, Disabled, Loading, Error und Empty States, sofern relevant.
- Prüfe lange Texte, dynamische API-Inhalte und fehlende Bilder.

## 3. Befunde dokumentieren

Erfasse für jeden Befund:

- Priorität: kritisch, wichtig oder optional.
- Seite, Komponente und Viewport.
- Reproduktionsschritte.
- Ist-Zustand.
- Erwarteter Soll-Zustand.
- Screenshot oder konkrete beobachtete Abweichung.
- Vermutete Ursache, ausdrücklich als Hypothese kennzeichnen.

Übergib CSS-Ursachen zur Analyse an css-design-system-review.
Übergib funktionale Fehler an systematic-debugging.

## 4. Regressionen prüfen

- Wiederhole nach einem freigegebenen Fix dieselben Prüfschritte.
- Vergleiche Vorher und Nachher unter gleichen Bedingungen.
- Prüfe angrenzende Komponenten auf unbeabsichtigte Änderungen.
- Melde nur tatsächlich beobachtete Verbesserungen.

## Ausgabeformat

1. Prüfumfang und Referenz
2. Geprüfte Seiten, Viewports und Zustände
3. Kritische, wichtige und optionale Befunde
4. Screenshots oder konkrete Beobachtungen
5. Empfohlene nächste Schritte
6. Regressionsergebnisse (falls erneut geprüft)
7. Nicht durchgeführte Prüfungen und Einschränkungen

## Grenzen

- Ändere im Review keine Projektdateien.
- Installiere keine Browser- oder Testwerkzeuge ohne Freigabe.
- Verändere weder Designkonzept noch Geschäftslogik.
- Erfinde keine Screenshots, Messwerte oder bestandenen Prüfungen.
- Behaupte keine vollständige Browser-Kompatibilität oder Barrierefreiheit aufgrund einzelner Screenshots.
