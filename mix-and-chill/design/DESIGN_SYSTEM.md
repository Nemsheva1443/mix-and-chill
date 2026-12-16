# MIX & CHILL — Designsystem

## Status und Geltungsbereich

Diese Spezifikation beschreibt die freigegebene visuelle Richtung **Dark Luxury Editorial** für MIX & CHILL. Sie gilt als Referenz für die spätere Gestaltung und Implementierung, ist aber keine Implementierungsfreigabe.

- Die Projektvorgaben in `AGENTS.md` bleiben maßgeblich.
- Die Startseite und die Komponenten werden auf Deutsch gestaltet.
- Getränkedaten und Getränkefotografien kommen in der späteren Implementierung aus der TheCocktailDB API.
- Die Anwendung bleibt frontend-only; dieses Dokument setzt weder Hosting noch Backend, neue UI-Bibliotheken oder neue Funktionen voraus.
- MVP-Funktionen und spätere Funktionen sind in der Navigation klar zu unterscheiden. Noch nicht verfügbare Funktionen dürfen nicht als aktive Aktionen erscheinen.

## 1. Referenzprüfung und Abweichungen

Die verbindliche Referenz [`references/homepage-reference.png`](./references/homepage-reference.png) wurde tatsächlich geöffnet und visuell analysiert. Sie ist 1536 × 1024 px groß.

### Beobachtete Referenzmerkmale

- Dunkle, nahezu durchgängige Petrol-/Emerald-Grundfläche. Eine Pixelstichprobe im Header ergab `#011614`.
- Warme elfenbeinfarbene Serifentitel, helle Sans-Serif für Navigation und Begleittexte sowie Champagne-Gold für Aktionsakzente. Eine Stichprobe des Suchbuttons ergab `#D7AC69`.
- Schlanker Kopfbereich mit Wortmarke links und Navigation rechts.
- Breiter, asymmetrischer Hero: Text und Suche links, prominentes Cocktailmotiv rechts.
- Bildbasierte Anlasskarten in einer horizontalen Reihe, mit dunklem Verlauf und Text am unteren Bildrand.
- Inspirationsabschnitt mit mehreren Drinkkarten links und einer hervorgehobenen alkoholfreien Promotion rechts.
- Zurückhaltende Konturen, moderate Rundungen und geringe Verwendung von Schatten.

### Korrekturen gegenüber Bildinhalten und vorherigen Vorschlägen

- Die frühere helle Modern-Editorial-Palette ist durch die freigegebene dunkle Richtung ersetzt. Wärme entsteht über Elfenbein, Gold und die fotografische Bildsprache.
- „Hochzeit“ und „Urlaub“ werden nicht übernommen. Die zehn erlaubten Anlass-Kategorien sind: **Geburtstag, Sommerparty, Halloween, Weihnachten, Silvester, Kindergeburtstag, Gartenparty, Cocktailabend, Romantischer Abend und Brunch**.
- Beispielgetränke oder Alkoholstatus im Referenzbild sind keine Datenquelle. Namen, Rezepte und Status müssen in der Anwendung aus der API stammen.
- Texte wie „Beliebte Drinks“ werden nicht verwendet, solange die zugrunde liegende Funktion nicht freigegeben und verfügbar ist.
- „Alkoholfrei“ ist eine Datenangabe, keine Sicherheits- oder Allergenbescheinigung. Für Kindergeburtstage gelten zusätzlich die Projektregeln zum Ausschluss unbekannter oder widersprüchlicher Datensätze.
- „Hausbar“ und „Party-Mixer“ sind im Bild sichtbar, bleiben aber bis zur Freigabe und Implementierung ihrer Roadmap-Phase nicht aktive Navigationselemente.

## 2. Gestaltungsprinzipien

1. **Ein prägnanter Moment:** Der Hero mit Getränkefotografie und Markenbotschaft ist der visuelle Schwerpunkt; übrige Bereiche bleiben ruhig.
2. **Editoriale Hierarchie:** Serifenschrift prägt Marke und große Überschriften. Navigation, Filter, Rezepttexte und Bedienelemente verwenden eine gut lesbare Sans-Serif.
3. **Asymmetrie mit Zweck:** Hero und Inspirationsbereich nutzen ungleiche Spalten, ohne Informationsreihenfolge oder Bedienbarkeit zu beeinträchtigen.
4. **Dunkle Flächen, warme Akzente:** Gold ist für Aktionen und wenige ausgewählte Hervorhebungen reserviert. Es ersetzt keine Kontrast- oder Statusinformation.
5. **Funktion vor Dekoration:** Die Suche ist die wichtigste Aktion der Startseite. Jede visuelle Linie, Fläche oder Animation muss Orientierung oder Rückmeldung unterstützen.
6. **Konsistenz ohne Kartenraster-Monotonie:** Karten teilen Bildbehandlung, Abstände und Statusmuster, dürfen aber je nach Informationsgewicht unterschiedlich groß sein.
7. **Fakten statt Bildtext-Erfindungen:** API-Inhalte werden nicht durch erfundene Rezept- oder Anlassbehauptungen ergänzt.

## 3. Design Tokens

### 3.1 Farbe

| Token | HEX | Semantische Rolle |
|---|---:|---|
| `canvas` | `#011614` | Hauptseitenhintergrund; aus der Referenz abgeleitet |
| `surface` | `#07221D` | Eingaben, Panels und dunkle Inhaltsflächen |
| `surface-raised` | `#0D2B24` | hervorgehobene Karten und geöffnete Panels |
| `text-primary` | `#F4EDDD` | Haupttext und Überschriften |
| `text-secondary` | `#C9C7BD` | erläuternder Text und Metadaten |
| `accent-gold` | `#D7AC69` | primäre Aktion, Links und ausgewählte Akzente |
| `accent-gold-hover` | `#E5C389` | stärkerer Hover- und Active-Akzent |
| `border-subtle` | `#294239` | dekorative Trennlinien und Kartenumrisse |
| `border-strong` | `#62786C` | sichtbare Umrandung von Formfeldern und Controls |
| `status-success-bg` | `#173A2D` | Fläche für bestätigte alkoholfreie Statusangabe |
| `status-success-text` | `#D5E8D5` | Text der alkoholfreien Statusangabe |
| `status-error-bg` | `#4A2420` | Fehlerfläche |
| `status-error-text` | `#FFD0C8` | Fehlertext |

**Farbregeln**

- `accent-gold` ist kein dekorativer Ersatz für Text, Label oder Fokuszustand.
- `border-subtle` darf nicht allein die Grenze eines wichtigen Controls kenntlich machen.
- Status wird immer durch Text oder ein beschriftetes Symbol vermittelt, nicht nur durch Farbe.
- Text auf Bildern braucht einen ausreichend dunklen, stabilen Scrim oder eine separate Fläche. Der Kontrast über API-Fotos ist pro Motiv im Browser zu prüfen.

### 3.2 Typografie

Die Schriftfamilie ist im Rasterbild nicht sicher identifizierbar. Als umsetzbare Kandidaten werden vorgeschlagen:

- **Newsreader:** Wortmarke, Hero und redaktionelle Abschnittsüberschriften.
- **DM Sans:** Navigation, Formulare, Buttons, Zutaten, Anweisungen und längere Texte.

Vor Einbindung sind Lizenz und Bereitstellungsform zu prüfen. Dieses Dokument setzt keine Font-Abhängigkeit voraus.

| Textstil | Desktop | Mobil | Gewicht | Line Height |
|---|---:|---:|---:|---:|
| Wortmarke | 30 px | 24 px | 500 | 1,0 |
| Display/Hero | 58 px | 40 px | 400–500 | 1,03–1,10 |
| H1 | 44 px | 34 px | 400–500 | 1,12 |
| H2 | 32 px | 27 px | 400–500 | 1,18 |
| H3/Getränkename | 21 px | 19 px | 500 | 1,25 |
| Fließtext groß | 17 px | 17 px | 400 | 1,5 |
| Fließtext | 16 px | 16 px | 400 | 1,5 |
| Navigation/Button | 16 px | 15 px | 500–600 | 1,3 |
| Metadaten | 13 px | 13 px | 500 | 1,4 |

**Font Weights und Letter Spacing**

- Serif-Display: `400`; ausgewählte Navigation oder kleine Wortmarke `500`.
- Sans-Serif: `400` Fließtext, `500` Navigation und Controls, `600` primäre Aktion.
- Display: `-0.025em`; H1/H2: `-0.015em`; Fließtext und Navigation: `0`.
- Der einzelne Hero-Kicker darf als wiederkehrender Markenausdruck gesperrt und in Versalien erscheinen; nicht jede Abschnittsüberschrift erhält ein solches Label.
- Die goldene Kursivsetzung umfasst in der Referenz die ganze Phrase „Dein Moment.“; keine einzelne isolierte Wortmarkierung.
- Zahlenvergleiche und Mengen können tabellarische Ziffern verwenden.

### 3.3 Abstände, Formen und Effekte

**Spacing-Skala:** `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 px`.

- `4–12 px`: Icon-/Textabstand und dichte Controls.
- `16–24 px`: Karteninnenraum und Gruppenabstand.
- `32–40 px`: Abstand zwischen zusammengehörigen Inhaltsabschnitten.
- `48–64 px`: größere Abschnittstrennung.
- `80 px`: nur für bewusst große Seitenrhythmik.

**Radien**

- Suchfeld: `16 px`
- Buttons: `12 px`
- Anlass- und Drinkkarten: `10 px`
- Runde Favoritenaktion/Chips: `999 px`

**Borders**

- Dekorative Linie: `1 px solid #294239`.
- Formfeld/Control: `1 px solid #62786C`.
- Zustand wird nicht durch eine schwache Linie allein dargestellt.

**Shadows**

- Standardkarten: kein permanenter Schatten.
- Interaktive Erhöhung: `0 8px 24px rgba(0, 0, 0, 0.22)`.
- Aufklappendes Panel: `0 16px 40px rgba(0, 0, 0, 0.32)`.

### 3.4 Container, Grid und Breakpoints

- Maximaler Seitencontainer: `1430 px`, zentriert.
- Lesebreite längerer Rezepttexte: maximal `720 px`.
- Außenabstände: `16 px` mobil, `24 px` Tablet, `32–54 px` Desktop.
- Desktop: 12 Spalten mit `24 px` Gutter.
- Tablet: 8 Spalten mit `20 px` Gutter.
- Mobil: 4 Spalten mit `12 px` Gutter.
- Hero: asymmetrisch ungefähr 5/7 Spalten.
- Inspirationsbereich: ungefähr 8/4 Spalten; auf schmaleren Flächen untereinander.

Vorgeschlagene Inhalts-Breakpoints: `360`, `600`, `768`, `1024`, `1280` und `1600 px`. Sie sind Startwerte, keine Gerätekategorien; Zwischenwerte werden nach realem Platzbedarf behandelt.

### 3.5 Bildverhältnisse

- Anlasskarten: ungefähr `5:3`, wie in der Referenz.
- Drinkkarten: `1:1`.
- API-Bilder in Karten möglichst vollständig zeigen; API-Thumbnail nicht ohne Prüfung aggressiv beschneiden.
- Hero: prominente Bildfläche rechts. Bei quadratischen API-Bildern eine quadratische Darstellung oder `contain`/gezielte Bildposition verwenden; ein breiter Crop ist nur zulässig, wenn das Getränkmotiv sichtbar bleibt.
- Bilddimensionen und `aspect-ratio` reservieren Layoutplatz. Above-the-fold-Hero-Bild priorisieren, Bilder unterhalb des ersten Abschnitts lazy laden.
- Bildtexte beschreiben das Getränk nur soweit durch das Bild und den Datensatz gedeckt; ist das Bild neben dem Namen redundant, darf es dekorativ sein (`alt=""`).

### 3.6 Bewegung und Fokus

- Kurze Interaktionsbewegung: `140–180 ms ease-out`.
- Nur konkrete Properties animieren (`color`, `background-color`, `border-color`, `transform`, `opacity`); nie `transition: all`.
- Animationen sind direktes Feedback auf Benutzeraktionen, nicht dauernde Dekoration.
- `prefers-reduced-motion` reduziert oder entfernt nicht notwendige Bewegung.
- Fokusindikator: `2 px solid #F4EDDD` mit `3 px` Offset. Fokus muss auf Goldbuttons, dunklen Flächen, Kartenaktionen und Menüs sichtbar bleiben.

## 4. Komponenten

### Header und Navigation

- Dunkler Header mit dezentem unteren Border; Referenzhöhe ungefähr `62 px`, für Implementierung `64–68 px` als flexibler Richtwert.
- Wortmarke links; Navigation rechts beziehungsweise mittig/rechts.
- MVP-Links: **Entdecken**, **Anlässe**, **Favoriten**.
- **Hausbar** und **Party-Mixer** sind im Referenzlayout als spätere Erweiterung berücksichtigt und werden erst nach deren Freigabe und Verfügbarkeit aktiviert.
- Aktive Route erhält zusätzlich zur Farbe eine Unterstreichung oder Gewichtung.
- Mobile: kompaktes Menü mit zugänglichem Namen und sichtbarem Fokus; keine abgeschnittenen Links.

### Hero Section

- Breiter dunkler Petrolbereich mit asymmetrischer Text-/Bildkomposition.
- Desktop: Markenbotschaft und Suche links, Getränkefoto rechts.
- Hero folgt dem Inhalt; Desktop-Richtwert um `380 px`, keine starre Höhe.
- Foto nicht als unkontrollierbares Hintergrundbild unter den Text legen. Der dunkle Verlauf darf nur dann Text tragen, wenn der Kontrast am realen Bild überprüft wurde.
- Mobile: Text und Suche zuerst, Foto anschließend als eigene Fläche.

### Suchformular

- Sichtbares Label, z. B. „Getränk suchen“; Platzhalter ersetzt kein Label.
- Dunkle Eingabefläche mit `border-strong`, Suchsymbol und Goldbutton.
- Desktop-Richtwert: `50–56 px` Höhe; Button im Feldverbund.
- Auf 320 px darf der Button unter dem Feld über die volle Breite wechseln.
- Platzhalter endet mit `…` und zeigt konkrete Getränkenamen, z. B. „Mojito oder Martini …“. Alkoholstatus wie „alkoholfrei“ ist ein Filter, kein Beispiel für einen Getränkenamen.
- Suche funktioniert per Enter und Button; Statusänderungen sind assistiv wahrnehmbar.

### Buttons

- Primär: `accent-gold`, dunkler Text, mindestens `48 px` Höhe.
- Sekundär: dunkle Fläche, Goldkontur und Goldtext.
- Textaktion: Goldtext mit zusätzlichem Hover- und Fokusfeedback.
- Touchziel mindestens `44 × 44 px`.
- Zustände: Standard, Hover, Active, Focus, Disabled und Loading.

### Anlass-Karten

- Bildkarten im Verhältnis `5:3`; dezente Border und stabiler dunkler Verlauf hinter dem unteren Label.
- Icon und Kategoriename sind lesbar und eindeutig.
- Alle zehn erlaubten Anlässe werden auf der vollständigen Anlassseite angeboten: Geburtstag, Sommerparty, Halloween, Weihnachten, Silvester, Kindergeburtstag, Gartenparty, Cocktailabend, Romantischer Abend und Brunch.
- Die Startseite darf eine Vorschau zeigen; „Alle Anlässe ansehen“ führt zu den übrigen. Keine zusätzlichen Kategorien wie „Hochzeit“ oder „Urlaub“.
- Bevorzugte Bildquelle für Getränke bleibt die TheCocktailDB API. Kategoriezuordnung wird lokal verwaltet; das Bild allein belegt keine Anlass-Eignung.
- Ganze Karte ist als Link bedienbar und besitzt einen sichtbaren Fokus.

### Cocktail-Karten

- Drinkbild annähernd quadratisch, darunter Name und Alkoholstatus.
- Inspirationsbereich kann vier Karten links und ein breiteres Feature rechts aufnehmen, entsprechend der Referenz.
- Namen umbrechen bei Bedarf; Kartenhöhe wächst mit Inhalt.
- Favoritenbutton sitzt in einer abgesetzten, kontrastreichen Fläche.
- Bild, Name und Alkoholstatus müssen echte API-Daten repräsentieren; Bildbeispiele aus der Referenz sind keine Datenquelle.

### Filter und Chips

- Dunkle Flächen mit klar lesbarem Text und gut sichtbarer Control-Grenze.
- Aktive Filter sind einzeln entfernbar; „Filter zurücksetzen“ ist bei aktiven Filtern auffindbar.
- Auf Mobilgeräten in einem zugänglichen Panel gruppieren; angewandte Filter danach sichtbar halten.
- Filterzustand soll, sofern Routing dies unterstützt, in der URL teilbar und wiederherstellbar sein.

### Favoriten

- Herzbutton mindestens `44 × 44 px`, mit zugänglichem Namen für Hinzufügen/Entfernen.
- Status ist nicht allein durch Farbe erkennbar.
- Auf Fotos mit dunkler Hintergrundfläche platzieren, nicht frei über unruhigen Bilddetails.

### Rezept-Detailansicht

- Dunkler Grund, prominentes Getränkefoto neben Name und Status auf Desktop.
- Zutaten und Zubereitung als klar getrennte Inhaltsbereiche; auf Mobilgeräten einspaltig und in logischer Lesereihenfolge.
- Rezepttext auf `720 px` begrenzen; Zutaten/Mengen bleiben direkt zugeordnet.
- Fehlende Mengen werden nicht ergänzt. Unbekannter Alkoholstatus wird nicht als alkoholfrei ausgezeichnet.

### Alkoholfreie Getränke

- Textlabel „Alkoholfrei“ beziehungsweise freigegebene, datensatzgetreue Formulierung.
- Heller Text auf `status-success-bg`; optionales Blatticon ist ergänzend.
- Kindergeburtstagsansichten zeigen nur Datensätze mit eindeutig bestätigtem Status und geprüften, widerspruchsfreien Zutaten.
- Kein Designlabel darf eine nicht geprüfte Sicherheits- oder Allergenbehauptung nahelegen.

### Zufälliges Getränk

- Eigenständige, klar beschriftete Entdeckungsaktion im dunklen Editorial-System.
- Nach Auswahl ein einzelner API-Datensatz mit Weg zur Rezeptdetailansicht.
- Loading- und Error-Zustände bleiben eindeutig; eine fehlgeschlagene Anfrage wird nicht als Treffer dargestellt.

### Loading-, Empty- und Error-States

- Loading-Skeletons reservieren Bild- und Textplatz; keine aggressive oder dauerhafte Bewegung.
- Empty State erklärt, was fehlt, und bietet eine passende nächste Aktion.
- Error State nennt eine verständliche Folgeaktion, z. B. „Erneut versuchen“.
- Statusmeldungen sind semantisch und assistiv wahrnehmbar, nicht bloß farblich codiert.

### Footer

Der Footer ist im Referenzbild nicht sichtbar; dies ist eine systemkonforme Ergänzung, kein beobachtetes Merkmal.

- Dunkle Fläche mit dezenter Trennlinie.
- Kompakte Navigation und TheCocktailDB-Attribution für Daten und Bilder.
- Auf Mobilgeräten gruppiert und ohne enge, abgeschnittene Linklisten.

## 5. Responsive Verhalten

| Viewport | Vorgeschlagenes Verhalten |
|---:|---|
| **320 px** | 16-px-Ränder, kompakter Header, einspaltiger Hero. Karten ein- oder zweispaltig nur, wenn Namen und Aktionen ausreichend Platz haben. |
| **390 px** | Suche über Inhaltsbreite; Anlass- und Drinkkarten höchstens zweispaltig, lange Labels dürfen umbrechen. |
| **768 px** | Tablet-Komposition mit meist zwei Karten-Spalten; Filterpanel kompakt; Promotionsfläche unter der Getränkeliste. |
| **1024 px** | Drei Drinkkarten-Spalten möglich; Filter oder Detailbereiche nur nebeneinander, wenn Lesebreite erhalten bleibt. |
| **1440 px** | Referenzähnliche Gestaltung; sechs Anlasskarten als Vorschau möglich; Inspirationsbereich ungefähr 8/4 Spalten; Container maximal 1430 px. |
| **1920 px** | Container bleibt zentriert und maximal 1430 px breit; nur Außenraum wächst. |

Zwischenbreiten werden inhaltsabhängig behandelt: Spalten reduzieren, bevor Texte, Navigation oder Controls gequetscht werden. Horizontales Seitenscrolling ist nicht vorgesehen.

**200 % Browser-Zoom:** Layout muss in den schmaleren effektiven Viewport reflowen. Es gibt keine gesperrte Mehrspaltenansicht, keine `user-scalable=no`-Beschränkung und keine Überdeckung fokussierter Inhalte durch sticky Elemente.

## 6. Qualitätssicherung

### Bereits überprüfte Designentscheidungen

Die Kontrastwerte der gewählten Tokenpaare wurden rechnerisch geprüft:

| Vordergrund auf Hintergrund | Verhältnis | Einsatz |
|---|---:|---|
| `#F4EDDD` auf `#011614` | 15,99:1 | Haupttext |
| `#C9C7BD` auf `#011614` | 11,00:1 | sekundärer Text |
| `#D7AC69` auf `#011614` | 8,87:1 | Goldakzent und Textlink |
| `#F4EDDD` auf `#07221D` | 14,34:1 | Text auf Surface |
| `#D7AC69` auf `#07221D` | 7,96:1 | Goldakzent auf Surface |
| `#151A16` auf `#D7AC69` | 8,39:1 | Buttontext auf Goldbutton |
| `#62786C` auf `#011614` | 3,93:1 | sichtbare Control-Grenze |
| `#D5E8D5` auf `#173A2D` | 9,72:1 | bestätigter Success-Status |
| `#FFD0C8` auf `#4A2420` | 9,66:1 | Error-Status |

Geprüft wurde die Spezifikation gegen passende Prinzipien aus:

- [Material Design 3 — Color](https://m3.material.io/styles/color/overview): semantische Farbrollen und nachvollziehbare Zustände, ohne das System zu kopieren.
- [IBM Carbon — Accessibility](https://carbondesignsystem.com/building-blocks/foundations/accessibility/overview): gleiche Bedienqualität, sichtbare Informationen und nicht farbabhängige Statusvermittlung.
- [MDN — Color contrast](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast): Mindestkontrast und Prüfung konkreter Vorder-/Hintergrundpaare.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): Kontrast, Tastaturbedienung, Fokus und Reflow.

Normale Texte zielen auf mindestens `4.5:1`, große Schrift und relevante grafische Komponenten auf mindestens `3:1`. `border-subtle` ist rein dekorativ; er ersetzt keine wahrnehmbare Control-Grenze. Das ist eine Tokenprüfung, keine vollständige WCAG-Konformitätsaussage.

### Designschwächen und notwendige Korrekturen

1. **Statisches Referenzbild:** Es zeigt nur 1536 × 1024 px. Die responsiven Aussagen dieser Spezifikation sind Entwurf, keine aus dem Bild verifizierten Eigenschaften.
2. **Hero-Bild und API-Auflösung:** TheCocktailDB-Bilder können quadratisch und größenbegrenzt sein. Den breiten Referenzcrop nicht pauschal erzwingen; Motiv vollständig erhalten oder Crop pro Bild prüfen.
3. **Text über Fotografie:** Helligkeit und Details variieren. Text braucht einen stabilen Scrim oder eine separate Fläche; Kontrast ist pro gerendertem Bild zu prüfen.
4. **Nicht freigegebene Beispielkategorien:** „Hochzeit“ und „Urlaub“ aus der Grafik durch ausschließlich die zehn vereinbarten Anlässe ersetzen.
5. **Nicht verifizierte Popularität:** „Beliebte Drinks“ vermeiden, falls die verfügbare API-Stufe diese Funktion nicht anbietet. Neutrale Überschrift wie „Cocktail-Inspiration“ verwenden.
6. **Spätere Navigation:** Hausbar und Party-Mixer im Layout berücksichtigen, aber erst nach Umsetzung aktivieren.
7. **Kicker in Versalien:** In der Referenz sichtbar, deshalb als einzelner Markenakzent erlaubt; nicht als wiederholtes Label für alle Abschnitte verwenden.

### Erst nach Implementierung im Browser prüfbar

- Responsive Layout bei 320, 390, 768, 1024, 1440 und 1920 px sowie kritischen Zwischenbreiten.
- 200-%-Zoom, Reflow, horizontales Scrollen und abgeschnittene Inhalte.
- Tatsächliche Zeilenumbrüche, Fontmetriken und Kartenproportionen.
- Kontrast auf echten API-Fotos und Verlässlichkeit des dunklen Scrims.
- Fokus-, Hover-, Active-, Disabled-, Loading-, Empty- und Error-Zustände.
- Tastatur-, Touch- und Screenreader-Bedienbarkeit.
- Bildfallbacks, Ladeverhalten, Bildschärfe und Layoutverschiebungen.

Die spätere Visual QA soll dieselben Routen und Zustände bei 320, 390, 768, 1024, 1440 und 1920 px prüfen und Abweichungen mit Viewport, Zustand und konkreter Beobachtung dokumentieren.

## 7. Implementierungsleitlinien

- Design Tokens zentral über CSS Custom Properties abbilden; keine parallelen Farb- oder Spacingwerte pro Komponente ohne begründete Ausnahme.
- Responsive Layouts mit Grid/Flexbox und inhaltsabhängigen Breakpoints umsetzen; keine festen Höhen für textreiche Bereiche.
- Kartenbilder mit expliziten Abmessungen oder `aspect-ratio` gegen Layout Shift reservieren.
- Formulare semantisch und mit sichtbarem Label gestalten; Actions sind Buttons, Navigation sind Links.
- Icon-only Controls erhalten zugängliche Namen; dekorative Icons bleiben für Assistive Technology verborgen.
- Dynamische Meldungen sind wahrnehmbar, etwa über eine geeignete Live-Region.
- Keine neue Designsystem-Bibliothek, Routing- oder State-Abhängigkeit aus dieser Spezifikation ableiten.
- Tests, Browserprüfung und Codeimplementierung liegen außerhalb dieses Dokuments und erfordern die jeweiligen Freigaben.

## 8. Prüfergebnis und Freigabegrenze

Die Spezifikation ist konsistent mit der **freigegebenen Dark Luxury Editorial-Richtung** und der tatsächlich geöffneten Desktopreferenz. Kontrastkandidaten, semantische Rollen und Desktop-Komposition sind geprüft. Responsive Verhalten, echte API-Bildmotive und Interaktionszustände bleiben bis zur Implementierung ausdrücklich ungeprüft.

Diese Datei ist eine Designreferenz, keine Freigabe zur Implementierung. Phase 4 — TDD- und Werkzeugfreigabe — beginnt erst nach separater Freigabe.
