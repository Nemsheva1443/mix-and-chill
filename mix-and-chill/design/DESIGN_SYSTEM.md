# MIX & CHILL — Design System 2.0

## Status und Geltungsbereich

Dieses Dokument beschreibt die neue Designrichtung **Magical Luxury Cocktail Bar — Dark Academia**. Die neue Homepage-Referenz ist verbindlich; dieses Dokument allein ist keine Implementierungsfreigabe.

- `AGENTS.md` und die bestehende Frontend-only-Architektur bleiben maßgeblich.
- Die neue Referenz ersetzt die frühere Homepage-Referenz als aktive visuelle Grundlage. Die alte Datei bleibt erhalten und ist als abgelöst zu betrachten.
- Die Oberfläche und Texte bleiben deutsch.
- Die vollständige Referenzgrafik ist nur Vergleichsmaßstab, keine UI und kein Hintergrund. Nur das separate freigegebene Hintergrundbild wird als Bildmotiv verwendet.
- Texte, Navigation, Karten, Icons und Interaktionen werden als echte HTML-, React-, CSS- und SVG-Elemente umgesetzt.
- Bestehende Funktionen, Geschäftsregeln, API-Integration und Tests bleiben erhalten. Nicht implementierte Funktionen dürfen keine Interaktion vortäuschen.

**Vorschläge zur Freigabe:** Die Referenz belegt die Desktop-Komposition, aber nicht exakte CSS-Maße, Schriftzuordnung, Interaktionsziele, Breakpoints oder Tablet-/Mobil-Layouts. Die entsprechenden Werte und Zuordnungen in diesem Dokument sind Vorschläge beziehungsweise Startwerte, keine aus dem Bild verifizierten Anforderungen. Auch die Gestaltung der nicht dargestellten Bereiche unterhalb des Hero ist nur ein Vorschlag. Barrierefreiheit, bestehendes Verhalten und die ausdrücklich freigegebene Referenz bleiben davon unberührt.

## 1. Referenzen und Gestaltungsrichtung

- Homepage-Referenz: [`references/magical-homepage-reference.png`](./references/magical-homepage-reference.png), 1672 × 941 px.
- Hintergrundbild: [`../public/images/magic/magic-background.png`](../public/images/magic/magic-background.png), 1672 × 941 px.
- Direkter Referenzvergleich: 1672 × 941 CSS-Pixel bei 100 % Browser-Zoom.

Die Referenz zeigt eine dunkle, kerzenbeleuchtete Cocktailbar mit zentraler Professor-Figur und grünem Drink. Kopfbereich, zentraler Titel und vier goldgerahmte Tafeln liegen als UI darüber. Die Gestaltung folgt der Referenz; es gibt keine freie Neuinterpretation.

Das Hintergrundbild darf nicht ersetzt, verzerrt, eingefärbt, zusätzlich abgedunkelt oder mit einem weiteren Verlauf/Overlay versehen werden. Professor-Figur, Gesicht und Drink müssen sichtbar bleiben und dürfen nicht von Karten oder Text überdeckt werden. Auf kleineren Viewports darf der Bildausschnitt angepasst werden, ohne den zentralen Fokus zu verlieren. Das Bild ist dekorativ und enthält keine funktionalen UI-Elemente.

## 2. Design Tokens

Farbwerte stammen teilweise aus Punktproben der Referenz. Größen sind konkrete CSS-Startwerte, keine behaupteten exakten Bildmessungen. Die Referenz enthält fotografische Beleuchtung und variable Goldtöne; Tokens gelten für UI-Flächen, nicht als Filter auf das Hintergrundbild.

```css
:root {
  --color-page: #020704;
  --color-card: #04120B;
  --color-emerald: #0B2B1D;
  --color-gold-text: #EBCA93;
  --color-gold-light: #E9C185;
  --color-gold-border: #936232;
  --color-text: #F4E8D0;

  --font-display: "Newsreader", Georgia, serif;
  --font-body: "DM Sans", sans-serif;

  --header-height: 64px;
  --header-padding: 40px;
  --logo-size: 28px;
  --nav-font-size: 20px;
  --nav-gap: 36px;
  --header-icon-size: 24px;
  --header-icon-gap: 24px;

  --hero-title-size: 80px;
  --hero-title-weight: 600;
  --hero-title-spacing: 3px;
  --hero-subtitle-size: 30px;
  --hero-ornament-size: 48px;

  --magic-card-width: 470px;
  --magic-card-height: 200px;
  --magic-card-padding: 28px;
  --magic-card-gap: 20px;
  --magic-card-radius: 6px;

  --card-title-size: 32px;
  --card-text-size: 20px;
  --card-icon-size: 80px;
  --card-arrow-size: 28px;
  --card-icon-text-gap: 24px;
  --card-title-text-gap: 8px;
  --card-text-arrow-gap: 12px;

  --border-outer: 2px;
  --border-inner: 1px;
  --border-inset: 6px;
  --corner-ornament-size: 28px;

  --transition-duration: 250ms;
  --transition-easing: ease;
  --focus-outline-width: 2px;
  --focus-outline-offset: 4px;

  --mobile-padding: 16px;
  --mobile-card-title: 26px;
  --mobile-card-text: 18px;
  --mobile-card-icon: 56px;
  --mobile-card-min-height: 160px;
}
```

### 2.1 Farbe und Kontrast

- `--color-page` ist die Grundfläche außerhalb des Fotohintergrunds; `--color-card` bildet die dunklen Kartentafeln.
- `--color-gold-text`, `--color-gold-light` und `--color-gold-border` übernehmen die warmen Goldtöne der Referenz.
- Status wird immer durch Text oder ein beschriftetes Symbol vermittelt, nicht nur durch Farbe.
- Kontrast ist später auf tatsächlichen Bild- und UI-Flächen zu prüfen. Falls Text auf dem Hintergrund nicht ausreichend kontrastiert, nicht eigenständig einen Overlay hinzufügen: Abweichung dokumentieren und vor einer Änderung nachfragen.
- Die Tokens belegen keine vollständige WCAG-Konformität.

### 2.2 Typografie

- **Newsreader:** Wortmarke, Hero-Titel, Navigation, Kartenüberschriften und dekorative Beschreibungen.
- **DM Sans:** Formulare, Controls, längere Rezepttexte und technische Statusmeldungen.
- Die lokal vorhandenen Schriften und Lizenzdateien wiederverwenden; keine neue Font-Abhängigkeit hinzufügen.
- Die konkrete Schriftfamilie ist aus dem Rasterbild nicht sicher ablesbar. Newsreader und DM Sans sind die festgelegte Projektwahl.
- Lange Texte und Getränkenamen umbrechen; nichts wird abgeschnitten.

### 2.3 Rahmen, Fokus und Bewegung

- Karten-Grundradius: `6 px`; äußere Linie `2 px`, innere Linie `1 px`, Abstand `6 px`.
- Eckenornamente: etwa `28 × 28 px`, Umsetzung mit CSS oder SVG.
- Hover: dezenter Schimmer `0 0 24px rgba(233, 193, 133, 0.18)` sowie gezielte Änderung von `box-shadow` und `border-color`; kein Layoutsprung und keine starke Skalierung.
- Tastaturfokus: `2 px solid #E9C185`, Offset `4 px`, auf Karten und Goldflächen klar sichtbar.
- Keine automatischen Partikel-, Rauch- oder Kerzenanimationen. Nicht notwendige Bewegung bei `prefers-reduced-motion` reduzieren oder entfernen. Kein `transition: all`.

## 3. Hero und Titel

Das Hintergrundbild bildet die visuelle Bühne des Hero-Bereichs:

```css
background-image: url("/images/magic/magic-background.png");
background-size: cover;
background-position: center center;
background-repeat: no-repeat;
min-height: 100svh;
```

- Der Header gehört zur Hero-Komposition.
- Am Referenzviewport muss das vollständige Bild sichtbar sein.
- Bildmotiv nicht überdecken; Gesicht und grüner Drink bleiben frei.
- Haupttitel **MIX & CHILL**: Newsreader, `80 px`, Gewicht `600`, Zeilenhöhe `1.05`, Laufweite `3 px`, Goldtext, zentriert; ungefähre Startposition `y = 85 px`.
- Untertitel **Der magische Cocktail-Guide**: Newsreader, `30 px`, Gewicht `400`, Zeilenhöhe `1.2`, Goldtext; Abstand zum Titel `8 px`.
- Ein dekoratives magisches SVG-Ornament ist etwa `48 × 48 px` groß und in `#E9C185` gehalten.

**Abweichung im bereitgestellten Entwurf:** Die Referenz zeigt das Ornament zwischen Haupttitel und Untertitel. Der eingefügte Entwurf beschreibt es unterhalb des Untertitels. Die Referenz hat gemäß `AGENTS.md` Vorrang; die genaue Reihenfolge bleibt als Konflikt dokumentiert und darf nicht eigenständig entgegen der Referenz umgesetzt werden.

## 4. Header und Navigation

| Eigenschaft | Desktop-Startwert |
|---|---:|
| Höhe | 64 px |
| Horizontaler Innenabstand | 40 px |
| Wortmarke | Newsreader, 28 px, Gewicht 600 |
| Navigation | Newsreader, 20 px, Gewicht 400 |
| Navigationsabstand | 36 px |
| Such-/Favoriten-Icon | 24 × 24 px |
| Icon-Abstand | 24 px |
| Interaktive Zielfläche | mindestens 44 × 44 px |

- Transparenter Header mit einer dezenten Antikgold-Trennlinie.
- Referenzlabels: **Home**, **Rezepte**, **Favoriten**, **Über das Projekt**.
- **Home** führt zum Seitenanfang; **Rezepte** zur bestehenden Cocktail-Inspiration; **Favoriten** öffnet den bestehenden Favoriten-Dialog.
- Das Such-Icon öffnet die bestehende Namenssuche; Such- und API-Logik bleiben unverändert.
- **Über das Projekt** erst aktiv verlinken, wenn ein echtes Ziel vorhanden ist. Keine leeren oder irreführenden Links.
- Mobile Navigation bleibt zugänglich, tastaturbedienbar und mit sichtbarem Fokus.

## 5. Desktop-Komposition der vier Karten

Zielwerte bei 1672 × 941 CSS-Pixeln:

| Eigenschaft | Startwert |
|---|---:|
| Seitenabstände | ungefähr 40 px |
| Erste Kartenreihe | `y ≈ 210 px` |
| Zweite Kartenreihe | `y ≈ 430 px` |
| Kartenbreite | maximal 470 px |
| Kartenhöhe | mindestens ungefähr 200 px |
| Vertikaler Kartenabstand | ungefähr 20 px |
| Karteninnenabstand | ungefähr 28 px |

| Position | Karte |
|---|---|
| Links oben | Verzaubere mich! |
| Links unten | Die Kammer der Zutaten |
| Rechts oben | Magische Anlässe |
| Rechts unten | Magie ohne Promille |

Die Professor-Figur bleibt zwischen den Kartenspalten sichtbar. Grid oder Flexbox verwenden, keine starre absolute Positionierung der interaktiven Karten. Die Maßangaben sind CSS-Startwerte und keine exakten Referenzmessungen; bei Abweichungen ist der Screenshot maßgeblich.

**Abweichung im bereitgestellten Entwurf:** Die seitlichen Kartenabstände von ungefähr `40 px` sind nicht als Messwerte aus dem Screenshot belegt; die Referenz wirkt seitlich asymmetrisch. Der Wert bleibt ein Startwert und muss beim nativen Referenzvergleich kalibriert werden.

## 6. Karten, Rahmen und Inhalte

```css
box-sizing: border-box;
width: 100%;
max-width: 470px;
min-height: 200px;
padding: 28px;
background-color: #04120B;
border: 2px solid #936232;
border-radius: 6px;
```

- Doppelte Goldrahmen mit innerer Linie und ornamentalen Ecken gemäß Referenz.
- Keine gewöhnlichen Dashboard-Karten, Emojis oder externen Icon-Abhängigkeiten.
- Icon links (`80 × 80 px`), Text rechts, Text linksbündig; Icon/Text-Abstand `24 px`.
- Titel: Newsreader, `32 px`, Gewicht `500`, Zeilenhöhe `1.15`, Goldtext.
- Beschreibung: Newsreader, `20 px`, Gewicht `400`, Zeilenhöhe `1.4`, `--color-text`.
- Titel/Beschreibung-Abstand `8 px`; Pfeil `28 px`, Goldlicht.
- SVG-Illustrationen für Zauberstab/Sterne, Trankflasche, Kerzen und Blatt; dekorative SVGs für Screenreader ausblenden.

| Karte | Beschreibung |
|---|---|
| **Verzaubere mich!** | Finde den perfekten Drink für deine Stimmung. |
| **Die Kammer der Zutaten** | Welche Zutaten hast du gerade zur Hand? |
| **Magische Anlässe** | Der passende Cocktail für jeden Moment. |
| **Magie ohne Promille** | Alkoholfreie Drinks – aber ebenso zauberhaft. |

**Abweichung im bereitgestellten Entwurf:** Die Referenz setzt den Pfeil am rechten Kartenrand. Der eingefügte Entwurf platziert ihn unter der Beschreibung. Bis zu einer ausdrücklichen Klärung gilt die Referenzdarstellung.

## 7. Interaktionen und Funktionsgrenzen

### Bereits implementiert — unverändert erhalten

- Cocktail-Namenssuche und TheCocktailDB-Integration.
- Rezeptdetails anhand der Cocktail-ID im vorhandenen Recipe Modal.
- Favoriten mit LocalStorage.
- Zehn lokale Anlasskategorien, verifizierte Cocktail-Zuordnungen und ausgewählte Ergebnisse.
- Alkoholfreie Auswahl.
- Loading-, Error- und Empty-States.
- AbortController, Request-Identität und Race-Condition-Schutz.
- Für Kindergeburtstage ausschließlich tatsächlicher API-Status `Non alcoholic`; unbekannte Werte werden ausgeschlossen.

**Magische Anlässe** wird mit der bestehenden Anlassauswahl verbunden. **Magie ohne Promille** wird mit der bestehenden alkoholfreien Auswahl verbunden. Keine Änderung der Geschäftslogik allein aus Designgründen.

### Spätere Funktionen — noch nicht implementiert

- **Verzaubere mich!**: persönlicher Bartender mit Empfehlungen anhand Stimmung und weiterer Kriterien.
- **Die Kammer der Zutaten**: Cocktails anhand vorhandener Zutaten finden.

Diese Funktionen benötigen jeweils eine eigene Spezifikation, einen freigegebenen Testplan und einen TDD-Workflow. Bis zur Implementierung dürfen sie keine Suche oder Empfehlung vortäuschen; ein verfügbarer/nicht verfügbarer Zustand muss zugänglich und eindeutig sein. Keine dieser Funktionen wird in der Designphase implementiert.

## 8. Responsive Verhalten

Die Referenz zeigt nur Desktop. Die folgenden Tablet- und Smartphone-Layouts samt Breakpoints sind **Vorschläge zur Freigabe**; sie müssen vor der Umsetzung bestätigt und später in echten Browseransichten geprüft werden.

### Desktop ab 1200 px

- Zwei seitliche Kartenspalten und zentrale Professor-Figur.
- Karten flexibel bis maximal 470 px.
- Bei Platzmangel frühzeitig zum Tablet-Layout wechseln.
- Keine Karte über Gesicht oder Drink.

### Tablet von 768 bis 1199 px

- Zentrale Bildkomposition und Titel oben.
- Vier Karten darunter im 2×2-Grid.
- Kartenhöhe flexibel; Navigation darf in ein zugängliches Menü wechseln.
- Kein horizontales Scrollen.

### Smartphone unter 768 px

- Professor-Figur und Titel oben, vier Karten darunter untereinander.
- Seitenabstand `16 px`; Kartenbreite `100 %`, Mindesthöhe `160 px`, Innenabstand `20 px`, Kartenabstand `16 px`.
- Haupttitel `clamp(36px, 8vw, 56px)`, Untertitel `clamp(18px, 4vw, 24px)`.
- Kartentitel `26 px`, Text `18 px`, Icon `56 × 56 px`.
- Zugängliches mobiles Menü, vollständige Texte, keine horizontale Scrollbar und keine Überdeckung wichtiger Bildinhalte.

## 9. Nachfolgende Bereiche und Dokumentationsgrenze

Die bestehenden Inhaltsbereiche bleiben unterhalb des Hero-Bereichs erhalten. Vorschlag für deren gestalterische Basis: Seitenfläche `#020704`, Karten `#04120B`, Überschriften `#EBCA93`, Text `#F4E8D0` und Rahmen `#936232`; Newsreader für dekorative Überschriften, DM Sans für Formulare, Controls und längere Rezepttexte.

Die neue Referenz zeigt diese Bereiche nicht. Ihre konkrete Gestaltung oder größere Layoutänderungen sind nicht daraus ableitbar und benötigen eine gesonderte Freigabe. Bestehende Such-, Anlass-, Inspirations-, alkoholfreie, Rezept- und Favoritenbereiche bleiben funktional erhalten.

## 10. Accessibility und Motion

- Semantische Links und Buttons; keine klickbaren `div`-/`span`-Elemente und keine verschachtelten Interaktionen.
- Icon-only-Controls mit zugänglichem Namen; dekorative SVGs und Hintergrundbild nicht doppelt ankündigen.
- Sichtbarer Tastaturfokus, mindestens `44 × 44 px` große Interaktionsziele und Statusinformationen, die nicht nur über Farbe vermittelt werden.
- Dynamische Meldungen bleiben assistiv wahrnehmbar; Überschriftenhierarchie und Skip-Link erhalten.
- `prefers-reduced-motion` respektieren; keine automatischen Partikel-, Rauch- oder Kerzenanimationen.
- Kontrast, Tastaturbedienung, Touch und Screenreader-Verhalten später tatsächlich prüfen; keine vollständige WCAG-Konformität ohne entsprechende Nachweise behaupten.

## 11. Visual QA und Qualitätsanforderungen

Nach einer Implementierungsfreigabe getrennt prüfen:

- 1672 × 941 CSS px bei 100 % Zoom und direkter Vergleich mit der Referenz.
- 320, 390, 768, 1024, 1440 und 1920 CSS px sowie kritische Zwischenbreiten.
- Tatsächlichen Browser-Zoom bei 200 %, nicht CSS-Zoom oder `transform: scale()`.
- Sichtbarkeit und Ausschnitt des Hintergrundbildes, Titel, Header, Kartenpositionen/-maße, Rahmen, Ornamente, Typografie, Farben und Abstände.
- Kontrast, Fokus, Tastatur, Touch, Reduced Motion, API-Zustände und fehlende Bilder.
- Überlappungen, horizontales Scrollen, abgeschnittene Inhalte und Reflow.

Browser-Screenshots und Messungen müssen die Referenz- und Istwerte in CSS-Pixeln gegenüberstellen. Tests, Lint und Build belegen keine visuelle Übereinstimmung. Ungeprüfte Aspekte ausdrücklich als offen dokumentieren. Maßgeblich sind `AGENTS.md` sowie `visual-qa`, `css-design-system-review`, `web-design-guidelines` und `verification-before-completion`.

## 12. Freigabegrenze

- Dieses Dokument aktualisiert die Designgrundlage; es implementiert weder UI noch Geschäftslogik.
- Die visuelle Referenz ist freigegeben. Die Implementierung, neue Funktionen und deren Tests benötigen dennoch separate Freigaben.
- Keine Änderungen an API, Anlasszuordnungen, Alkoholstatusregeln, bestehenden Tests oder Skills aus diesem Dokument ableiten.
- Keine neuen Abhängigkeiten oder Backend-Infrastruktur.
- Bei Konflikten zwischen Referenz, technischer Zugänglichkeit oder Funktion nicht eigenständig entscheiden; Konflikt dokumentieren und vor der Umsetzung nachfragen.

<details>
<summary>Archiv — Design System 1.0 (abgelöst, nicht maßgeblich für die neue Homepage)</summary>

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

Diese Fassung wurde durch Design System 2.0 abgelöst und bleibt ausschließlich zur historischen Nachvollziehbarkeit erhalten.

</details>
