---
name: plan-erstellung
description: Erstellt strukturierte, risikoarme und testbare
  Umsetzungspläne für komplexe Frontend-Aufgaben.
  Verwenden bei neuen Features, API-Integrationen,
  Architekturentscheidungen und Änderungen über mehrere Dateien.
---

# Frontend Engineering – Umsetzungsplanung

## Ziel

Erstelle einen verständlichen, realistischen und überprüfbaren
Umsetzungsplan vor Beginn der Implementierung.

Bevorzuge einfache, wartbare und skalierbare Lösungen.
Vermeide unnötige Komplexität und Overengineering.

## 1. Projektanalyse

- Lies zuerst die AGENTS.md.
- Analysiere die bestehende Projektstruktur.
- Prüfe Technologien, Abhängigkeiten und Konventionen.
- Identifiziere vorhandene wiederverwendbare Komponenten.
- Berücksichtige bestehende Funktionen und Tests.
- Prüfe den aktuellen Git-Status, ohne Änderungen vorzunehmen.

Triff keine unbelegten Annahmen über das Projekt.

## 2. Anforderungen verstehen

- Definiere das Ziel aus Benutzersicht.
- Beschreibe das erwartete Verhalten.
- Unterscheide Muss- und Kann-Anforderungen.
- Definiere den Umfang der ersten Version (MVP).
- Identifiziere Anforderungen, die nicht zum aktuellen Scope gehören.
- Kläre relevante offene Fragen.

## 3. Architektur und Datenfluss

Plane bei Bedarf:

- Komponentenstruktur und Verantwortlichkeiten
- State Management
- Props und Datenfluss
- Custom Hooks
- API-Integration
- Datenverarbeitung und Validierung
- Routing
- Lokale Datenspeicherung
- Wiederverwendbarkeit

Nutze bestehende Lösungen, bevor neue Abstraktionen entstehen.

## 4. API und Fehlerbehandlung

Berücksichtige bei externen Schnittstellen:

- API-Vertrag und verfügbare Endpunkte
- Datenstruktur und Datenqualität
- API-Limits und Abhängigkeiten
- Loading States
- Error States
- Empty States
- Fehlende oder ungültige Daten
- Netzwerkfehler und konkurrierende Requests
- Sicherheit und Umgang mit sensiblen Daten

Erfinde keine API-Funktionen oder Endpunkte.
Markiere nicht verifizierte Informationen ausdrücklich.

## 5. UI, UX und Accessibility

Berücksichtige:

- Benutzerfreundlichkeit
- Visuelle Hierarchie
- Responsive Design
- Mobile First
- Semantisches HTML
- Tastaturnavigation
- Barrierefreiheit
- Konsistente Design Tokens
- Einheitliche Abstände und Layouts

Respektiere das vorhandene Designsystem.

## 6. Performance und Wartbarkeit

- Vermeide unnötige Re-Renders.
- Vermeide redundanten State.
- Plane einen effizienten Umgang mit API-Anfragen.
- Berücksichtige Bildoptimierung.
- Vermeide unnötige Abhängigkeiten.
- Bevorzuge verständliche und kleine Komponenten.

Optimiere nur dort, wo ein nachvollziehbarer Nutzen besteht.

## 7. Testgetriebene Entwicklung (TDD)

Definiere vor der Implementierung:

- Erwartetes Verhalten
- Messbare Akzeptanzkriterien
- Hauptfälle
- Fehlerfälle
- Randfälle
- Mögliche Regressionen

Formuliere Testideen aus Benutzersicht.

Plane die Umsetzung in kleinen Schritten nach:

Red → Green → Refactor

Überlasse die konkrete Testerstellung dem TDD-Workflow.

## 8. Umsetzungsstrategie

- Teile die Aufgabe in kleine, unabhängige Schritte.
- Definiere Abhängigkeiten zwischen den Schritten.
- Priorisiere die wichtigsten Funktionen.
- Nenne pro Schritt die betroffenen Dateien.
- Definiere pro Schritt ein überprüfbares Ergebnis.
- Berücksichtige Risiken und mögliche Regressionen.
- Plane Bugfixes und Refactoring getrennt.

## Ausgabeformat

1. Ziel und erwartetes Verhalten
2. Ist-Zustand
3. Anforderungen und Scope
4. Architektur und Datenfluss
5. Betroffene Dateien und Komponenten
6. Umsetzungsplan
7. Akzeptanzkriterien
8. Teststrategie
9. Risiken und Abhängigkeiten
10. Offene Fragen
11. Definition of Done

## Grenzen

- Schreibe keinen Produktivcode.
- Verändere keine Projektdateien.
- Installiere keine Bibliotheken.
- Verändere keine bestehenden Skills.
- Führe keine destruktiven Befehle aus.
- Erfinde keine Anforderungen.
- Beginne die Implementierung erst nach Freigabe.
- Passe die Detailtiefe an die Komplexität der Aufgabe an.
