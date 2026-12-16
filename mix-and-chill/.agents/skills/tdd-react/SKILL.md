---
name: tdd-react
description: >-
  Steuert die testgetriebene Entwicklung von React-Frontend-Funktionen nach
  Red, Green und Refactor. Verwenden bei neuen Funktionen, Änderungen am
  beobachtbaren Verhalten und reproduzierbaren Fehlern, die durch Tests
  abgesichert werden sollen.
---

# Testgetriebene React-Entwicklung

## Ziel

Sichere das erwartete Nutzerverhalten durch reproduzierbare Tests ab.
Schreibe Tests vor dem Produktivcode und entwickle in kleinen Schritten.

## 1. Vorbereitung und Testplan

- Lies die AGENTS.md, sofern vorhanden, und den freigegebenen Umsetzungsplan.
- Prüfe vorhandene Tests, Testwerkzeuge und Projektkonventionen.
- Formuliere das erwartete Verhalten als Ausgangslage, Aktion und Erwartung.
- Definiere relevante Hauptfälle, Fehlerfälle, Randfälle und Regressionen.
- Priorisiere die wichtigsten Fälle und benenne betroffene Dateien.
- Lege einen Testplan vor. Warte auf Freigabe, bevor du Tests oder Produktivcode änderst.
- Nutze bevorzugt vorhandenes Vitest und React Testing Library. Fehlen notwendige Werkzeuge, beantrage deren Installation separat.

## 2. Red – fehlschlagenden Test schreiben

- Schreibe zunächst einen kleinen Test für das nächste vereinbarte Verhalten.
- Teste beobachtbare Ergebnisse statt interner Implementierungsdetails.
- Führe den Test aus und dokumentiere die tatsächliche Fehlermeldung.
- Prüfe, ob er wegen des fehlenden oder fehlerhaften Verhaltens scheitert, nicht wegen eines defekten Testaufbaus.
- Ist der Test bereits grün, prüfe, ob das Verhalten schon existiert oder der Test zu schwach ist. Erzeuge keinen künstlichen Fehler.
- Beginne den Produktivcode erst nach einem aussagekräftigen Red-Ergebnis.

## 3. Green – minimale Implementierung

- Implementiere nur das Verhalten, das für den aktuellen Test erforderlich ist.
- Vermeide zusätzliche Features, neue Abhängigkeiten und unnötige Abstraktionen.
- Führe den Test erneut aus und prüfe relevante bestehende Tests.
- Analysiere bei Fehlern Soll- und Ist-Ergebnis. Nutze bei Bedarf systematic-debugging.
- Schwäche keine Assertions ab, nur damit ein Test erfolgreich wird.

## 4. Refactor – Struktur verbessern

- Beginne erst nach erfolgreichen relevanten Tests.
- Verbessere bei Bedarf Lesbarkeit, Benennung oder Wiederverwendbarkeit in kleinen Schritten.
- Bewahre das beobachtbare Verhalten. Trenne Refactoring von Bugfixes.
- Führe nach Änderungen die relevanten Tests erneut aus und prüfe den Diff.
- Wiederhole Red, Green und Refactor für den nächsten Testfall.

## 5. React- und API-Tests

- Nutze für UI-Tests bevorzugt zugängliche Rollen, Namen und realistische Nutzeraktionen.
- Teste bei Bedarf Suche, Filter, Formulare, Favoriten und UI-Zustände.
- Simuliere API-Erfolg, leere Ergebnisse, Netzwerkfehler und unvollständige Daten mit kontrollierten Testdaten.
- Prüfe bei Bedarf konkurrierende Requests und verspätete Antworten.
- Isoliere localStorage und Mocks zwischen Tests.
- Vermeide Live-API-Abhängigkeiten, willkürliche Wartezeiten und fragile Selektoren in automatisierten Tests.
- Nutze visual-qa für visuelle Browser-Prüfungen; verwechsle diese nicht mit automatisierten Verhaltenstests.

## 6. Abschluss und Nachweis

- Führe die relevante Testsuite sowie vorhandene Lint- und Build-Befehle aus.
- Dokumentiere ausgeführte Befehle, Ergebnisse, Fehler und nicht durchgeführte Prüfungen.
- Falls automatisierte Tests nicht möglich sind, beschreibe nach Absprache reproduzierbare manuelle Prüfschritte mit Ausgangslage, Aktion und Erwartung. Kennzeichne sie als manuell und nicht als automatisierten TDD-Nachweis.
- Nutze verification-before-completion vor einer Erfolgsmeldung.

## Ausgabeformat

Vor Freigabe:

1. Erwartetes Verhalten und Akzeptanzkriterien
2. Priorisierte Testfälle mit Ausgangslage, Aktion und Erwartung
3. Betroffene Dateien, Testwerkzeuge und offene Fragen

Nach Freigabe pro Zyklus:

1. Red: Test, Befehl und beobachteter Fehler
2. Green: minimale Änderung und tatsächliches Testergebnis
3. Refactor: Änderung und erneutes Testergebnis, falls erforderlich

Zum Abschluss:

1. Test-, Lint- und Build-Ergebnisse
2. Verbleibende Risiken und nicht durchgeführte Prüfungen

## Grenzen

- Schreibe keinen Produktivcode vor dem zugehörigen Test.
- Ändere vereinbarte Anforderungen oder Tests nicht ohne begründete Freigabe.
- Überspringe keine fehlgeschlagenen Tests, um Erfolg zu melden.
- Installiere keine Bibliotheken ohne Freigabe.
- Erstelle kein eigenes Backend und keine Datenbank.
- Erfinde keine Testausgaben oder bestandenen Prüfungen.
- Verändere keine unbeteiligten Dateien oder das freigegebene Design.
