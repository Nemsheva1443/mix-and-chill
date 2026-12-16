---
name: frontend-api-integration
description: >-
  Plant und implementiert robuste REST-API-Integrationen in React-Anwendungen
  ohne eigenes Backend. Verwenden bei Datenabruf, Suche, Filtern, externen
  Schnittstellen, Datenvalidierung und Fehlern im asynchronen Datenfluss.
---

# Frontend API Integration

## Ziel

Integriere externe APIs zuverlässig, wartbar und testbar in eine reine
Frontend-Anwendung. Verwende bevorzugt Fetch API und vorhandene React-Mittel.

## 1. API-Vertrag prüfen

- Lies die AGENTS.md, sofern vorhanden, und prüfe die Projektstruktur.
- Prüfe die offizielle API-Dokumentation, Endpunkte, Parameter und Antwortformate.
- Prüfe Authentifizierung, CORS, Nutzungslimits und Nutzungsbedingungen.
- Unterscheide Entwicklungszugang und erlaubte öffentliche Nutzung.
- Verifiziere relevante Beispielantworten, sofern Zugriff möglich ist.
- Erfinde keine Endpunkte, Filter oder Datenfelder. Markiere Unsicherheiten.
- Wenn ein Dienst geheime Schlüssel oder einen Server verlangt, melde den
  Konflikt mit dem Frontend-only-Scope vor der Implementierung.

## 2. Architektur und Datenmodell

- Trenne HTTP-Zugriff, Datenaufbereitung und Darstellung.
- Zentralisiere Basis-URL und wiederverwendbare Request-Logik.
- Verwende kleine Funktionen und Custom Hooks nur bei erkennbarem Nutzen.
- Normalisiere externe Daten in ein konsistentes internes Format.
- Validiere benötigte Felder und Datentypen; behandle null, fehlende Felder
  und ungültige Antworten ausdrücklich.
- Verwende stabile IDs und unterscheide API-Daten von lokalen Ergänzungen.
- Leite berechenbare Werte aus vorhandenen Daten ab, statt State zu duplizieren.

## 3. Asynchroner Datenfluss

- Prüfe response.ok und behandle HTTP-Fehler, Netzwerkfehler und ungültiges JSON.
- Nutze URLSearchParams oder geeignete URL-Kodierung für Nutzereingaben.
- Verhindere, dass veraltete Antworten neuere Suchergebnisse überschreiben.
- Brich überholte Requests bei Bedarf mit AbortController ab und behandle
  Abbrüche getrennt von tatsächlichen Fehlern.
- Vermeide doppelte Requests und unnötige Effect-Ausführungen.
- Nutze Debouncing, Caching oder begrenzte Wiederholungen nur bei Bedarf.
- Respektiere API-Limits und Retry-After, sofern vorhanden; keine Endlosschleifen.

## 4. UI-Zustände und Datenqualität

- Unterscheide Initial-, Loading-, Success-, Empty- und Error-State.
- Zeige verständliche Fehlermeldungen und sinnvolle Wiederholungsmöglichkeiten.
- Behandle fehlende Bilder und unvollständige Inhalte mit passenden Fallbacks.
- Zeige bei fehlenden Ergebnissen keine erfundenen Daten.
- Unterscheide lokale Filterung von serverseitiger Suche und deren Grenzen.
- Kennzeichne unvollständige oder unbekannte Daten, statt sie umzudeuten.

## 5. Sicherheit und lokale Speicherung

- Behandle externe Inhalte als nicht vertrauenswürdig; rendere Text sicher.
- Speichere keine geheimen API-Schlüssel im Frontend oder in localStorage.
- Beachte, dass Vite-Client-Umgebungsvariablen öffentlich einsehbar sind.
- Nutze localStorage nur für geeignete nicht sensible Daten, etwa Favoriten.
- Behandle ungültiges gespeichertes JSON und Speicherfehler kontrolliert.
- Umgehe keine CORS-Regeln, Zugangsbeschränkungen oder API-Nutzungslimits.

## 6. Teststrategie und Verifikation

- Plane mit plan-erstellung und übergib Testfälle an tdd-react.
- Definiere Erfolgsfälle, leere Ergebnisse, HTTP- und Netzwerkfehler,
  unvollständige Daten und konkurrierende Requests.
- Verwende für automatisierte Tests kontrollierte API-Antworten statt Live-APIs.
- Prüfe die reale Schnittstelle separat, sofern verfügbar und erlaubt.
- Führe vorhandene relevante Tests, Lint und Build aus, soweit anwendbar.
- Dokumentiere tatsächliche Ergebnisse und nicht durchgeführte Prüfungen.

## Ausgabeformat

1. API-Vertrag und verifizierte Einschränkungen
2. Datenmodell und Datenfluss
3. Betroffene Dateien und Umsetzungsschritte
4. Fehlerbehandlung und UI-Zustände
5. Testfälle und Prüfergebnisse
6. Risiken, Annahmen und offene Fragen

## Grenzen

- Beginne Änderungen erst nach Freigabe des Plans.
- Erstelle kein eigenes Backend, keine Datenbank und keine Server-Infrastruktur.
- Installiere keine weiteren Bibliotheken ohne Freigabe.
- Verändere keine unbeteiligten Funktionen oder das freigegebene Design.
- Erfinde keine API-Daten oder Prüfergebnisse.
- Melde blockierende API-Einschränkungen, statt sie zu umgehen.
