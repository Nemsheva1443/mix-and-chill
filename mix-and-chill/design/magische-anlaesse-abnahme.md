# Magische Anlässe – manuelle Browserabnahme

[Browserübersicht aller zehn Anlässe](magische-anlaesse-browseransichten.png)

Die Regalansicht ist von der App-Startseite über „Magische Anlässe“ erreichbar. Die Übersicht zeigt die zehn belegten Regale aus Chromium. Sie enthält 70 Positionen für 55 eindeutige Cocktail-IDs.

## Freisteller

29 Konturen aus dem Piloten wurden einzeln in den gerenderten Anlassreihen visuell gesichtet. Die Originalfotos dienen als Quelle für diese Masken und die folgenden 18 neuen Konturen. Die Darstellung verwendet eine gemeinsame Standlinie pro Regalebene mit Kontaktschatten unter den Gefäßen.

| Anlass | Neu erstellte Konturen mit Cocktail-ID |
| --- | --- |
| Geburtstag | Tequila Sunrise (13621), Amaretto Sour (13731), Sex on the Beach (12754), Aperol Spritz (178325) |
| Halloween | Vampiro (17217), Zombie (17241), Black Russian (11102), Holloween Punch (12954), Dark and Stormy (17211) |
| Weihnachten | Egg Nog #4 (12910), Hot Toddy (178345), Snowball (14195), Irish Coffee (13971), Mulled Wine (12988) |
| Silvester | Champagne Cocktail (11227), French 75 (17197), Kir Royale (13837), Dry Martini (11005) |

Aperol Spritz verwendet in Geburtstag und Silvester dieselbe Kontur. Acht transparente WebP-Dateien werden direkt aus dem bestehenden Bestand von „Magie ohne Promille“ geladen. Das sind Afterglow, Alice Cocktail, Bora Bora, Orangeade, Limeade, Aloha Fruit Punch, Spiced Peach Punch und Strawberry Lemonade.

## Geänderte Dateien

| Datei | Inhalt |
| --- | --- |
| [App.jsx](../src/App.jsx) | Anlassansicht, bestehende App-Handler und lokaler Katalog als Fallback für die Anzeige bei einem API-Fehler |
| [HomeSections.jsx](../src/HomeSections.jsx) | Optionaler Projektdialog im vorhandenen SiteHeader |
| [OccasionShelf.jsx](../src/OccasionShelf.jsx) | Anlasswahl, Regal, Gläser, Statusmeldungen und Bedienung |
| [OccasionShelf.css](../src/OccasionShelf.css) | Architektur, Navigation, Standlinien, Bronzetafeln, Fokus und responsive Ebenen |
| [occasionGlassAssets.js](../src/occasionGlassAssets.js) | Zentrale Zuordnung der 55 Freisteller nach Cocktail-ID |
| [Regal](../public/images/occasions/magische-anlaesse-regal.png), [Ablage](../public/images/occasions/magische-anlaesse-ablage.png), [Regalebene](../public/images/occasions/magische-anlaesse-regalebene.png) | Zwei unveränderte Pilotmotive und ein Ausschnitt der Ablage für wiederholte Ebenen |

## Ergebnisse

| Prüfung | Beobachtung |
| --- | --- |
| Zehn Anlässe | Jeder Anlass über die Browseroberfläche ausgewählt. Jeweils sieben freigestellte Getränke gerendert. Reihenfolge sowie Standlinie, Glasumrisse, Hintergründe und Kontaktschatten in den sichtbaren Reihen geprüft. |
| Desktop-Referenz | Bei 1199 CSS-Pixeln verwendet die Integration die Regalausschnitte des Piloten. Die obere Regalfläche misst rund 826 px und das untere Fach rund 486 px bei voller Referenzbreite. Scrollleisten können die tatsächliche Inhaltsbreite reduzieren. |
| Responsive | 320, 390, 550, 760, 768, 1024, 1100, 1199, 1440 und 1920 CSS-Pixel geprüft. Eine Spalte bei 320, zwei bei 390 und 550, drei bei 760, vier bei 768 und 1024 sowie sieben ab Desktop-Breite. Keine horizontale Überbreite der Seite beobachtet. Mehrere Ebenen bei 320, 390 und 768 visuell gesichtet. |
| Navigation und Fokus | Info- und Favoritendialog geöffnet. Mobiles Menü und Projektdialog über emulierte Touch-Eingabe bedient. Sichtbaren Tastaturfokus und die Rückgabe des Fokus beim Schließen des Rezeptdialogs beobachtet. |
| Favoriten und Zurück | Mimosa im Regal hinzugefügt, im App-Favoritendialog gesehen und anschließend aus dem Bestand entfernt. „Zurück“ führte zur Anlassauswahl. „Auswahl zurücksetzen“ leerte das Fach und setzte den Fokus zurück. Ohne Auswahl führte „Zurück“ zur Startseite. |
| Daten und Fehler | Ein schneller Wechsel von Kindergeburtstag zu Sommerparty zeigte die zuletzt gewählte Auswahl. Der Live-Abruf schlug fehl. Alle Anlassreihen blieben über den vorhandenen lokalen Katalog sichtbar. Kindergeburtstag zeigte sieben als alkoholfrei klassifizierte Katalogeinträge. Der Rezeptdialog zeigte im Fehlerfall die vorhandene Wiederholungsfunktion und ließ sich per Escape schließen. |
| Ausgeschlossene Ansichten | Einstieg in Magie ohne Promille, Kammer der Zutaten und Stimmungsquiz im Browser kontrolliert. |
| Arbeitsbaum | Git-Diff geprüft. Die Änderungen an vorhandenen Anwendungsdateien beschränken sich auf App und den optionalen Header-Einstieg. Bereits vorhandene Änderungen blieben erhalten. |

## Offen

- Erfolgreicher Live-Rezeptabruf und Anzeige der API-Rezeptdaten einschließlich deutscher Lokalisierung. Der TheCocktailDB-Endpunkt war aus dem Prüf-Browser nicht erreichbar. Zum Öffnen und Wiederholen des Abrufs kommt weiterhin der bestehende Rezeptdialog zum Einsatz.
- Tatsächlicher Browser-Zoom bei 200 Prozent. Die responsive Prüfung erfolgte über Browser-Viewports. Eine Viewport-Simulation ersetzt die Zoomprüfung nicht.

Keine automatisierten Tests, Testdateiänderungen, Commits oder Pushes.
