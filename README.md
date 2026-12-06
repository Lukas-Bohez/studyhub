# StudyHub

StudyHub helpt studenten met een afwijkend studietraject zien welke lessen en deadlines aandacht vragen, hoe hun vakken lopen en wat er nieuw of dringend is.

[Live demo](https://lukas-bohez.github.io/studyhub/) · [GitHub](https://github.com/Lukas-Bohez/studyhub) · [MIT-licentie](LICENSE)

[Portfolio-case met screenshots](docs/portfolio.md) · [Requirements en demo-stappen](docs/requirements.md)

## Opstarten

Gebruik Node.js 24 LTS.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

`npm run build:pages` bouwt de versie voor een statische host zoals GitHub Pages. De demo gebruikt fictieve gegevens uit `src/data.js` en bewaart de scoredrempel op het eigen toestel.

## Broncode

- [`src/components`](src/components) groepeert herbruikbare componenten per functie. De JSX en de eigen stylesheet staan samen in de map met de naam van de component.
- [`src/pages`](src/pages) bevat `main-dashboard`, `sub-dashboards`, `details`, `forms`, `account` en `support`. Elke pagina heeft een map met haar JSX en eventuele eigen opmaak.
- [`src/presentatie/requirements.css`](src/presentatie/requirements.css) bevat de werkende CSS voor de verdediging. Bovenaan staan de Future CSS-features met de acties waarmee je ze toont. Daaronder staan de View Transitions, micro-interacties, toegankelijkheid en Grid.
- [`src/styles`](src/styles) bevat gedeelde stijlen voor tokens, links, bediening en lijsten.

## Figma

Importeer [StudyHub.fig](design/StudyHub.fig) in Figma. Open Cover & doelgroep voor de drie vragen. Start Present op Desktop of Mobiel. Componenten en Focusstaten tonen de varianten en toetsenbordfocus. De openbare inspiratiepagina bevat de bronverwijzingen.

## Twee micro-interacties

1. **Light/Dark.** Klik op de maan of zon. Het icoon veert op in 510 ms en het kleurenschema ontvouwt in 760 ms.
2. **Week/Semester.** Op Resultaten veranderen de waarden, de toegankelijke beschrijving en de hoogte van de SVG-staven in 560 ms.

Een weekdoel afvinken op Studieplanning is een extra voorbeeld. Het vinkje, de ring en het aantal afgeronde doelen veranderen mee.

## Twee nieuwe CSS-features

1. **Container queries.** Maak alleen **Vandaag** smaller. Bij minder dan `18rem` krijgt het label van de lessoort een eigen rij. Dezelfde stylesheet toont hoe het hoofddashboard van één naar twee of drie kolommen gaat. [Werkende CSS](src/presentatie/requirements.css)
2. **`:has()`.** Vink een weekdoel aan en inspecteer de reactie van de hele taakrij. Tab daarna naar het zoekveld om ook de focusring rond het kader te tonen. [Werkende CSS](src/presentatie/requirements.css)

## Beweging en View Transition

- **Zoeken.** Typ `wireframe` in de zoekbalk. Het snelle zoekpaneel en de nieuwe rijen verschijnen in 320 ms. Met Tab ga je naar een resultaat, met Esc terug naar de invoer en met Enter naar de volledige resultaten via een native paginaovergang.
- **Thema.** Klik op de maan of zon. De browser toont de nieuwe weergave in een cirkel die in 760 ms vanuit de knop groeit met `cubic-bezier(0.35, 0, 0.2, 1)`. Het icoon draait, veert 13% op en landt in 510 ms.
- **Vakdetail.** Open vanaf Overzicht een vak. Kaart en detailpaneel delen `view-transition-name: course-card`. In 650 ms wordt zichtbaar hoe de kaart uitgroeit tot het detail.
- **Deadlinefilter.** Kies bij **Deadlines → Vak** voor **Advanced Full Stack Development**. De oude lijst verdwijnt omhoog en de nieuwe schuift in 650 ms binnen. Ook de filters op **Opdrachten** gebruiken deze overgang. De native groep heet `deadline-results`.
- **Boop.** Hover over **Ongelezen berichten** of focus de tegel met Tab. Het icoon springt op, draait een beetje en landt in 510 ms. Open de tegel om direct de ongelezen berichten te tonen.
- **Opdrachten.** De vier samenvattingskaarten geven hoverfeedback. De rijen lichten op bij hover of toetsenbordfocus op de opdrachtlink.

De ease-out-token `cubic-bezier(0.2, 0.8, 0.2, 1)` geeft de beweging een snelle start en zachte landing. Kies **Instellingen → Animaties vertragen** om de bovenstaande animaties tijdens een demo 65% langer te laten duren. Open in Chromium DevTools **More tools → Animations** en kies 10% of 25% om `card-boop`, `deadline-results-in`, `theme-reveal` en `course-card` te inspecteren. Bij **Animaties verminderen** of een systeemvoorkeur voor minder beweging wisselen inhoud en toestand direct. Instellingen toont wanneer je systeem om minder beweging vraagt.

## Ontwerp en toegankelijkheid

- De React-demo voegt werkende formulieren, validatie, lokale interacties en foutmeldingen toe aan de Figma-prototypestaten. De agenda toont één week met dagweergave op kleine schermen.
- Op mobiel klapt de zijbalk om naar een tabbalk, en staan de prioriteitskaarten onder elkaar. Het grid past zich aan de beschikbare ruimte aan.
- Base tokens en semantische tokens staan in `src/styles/tokens.css`. Systeem volgt het OS. De themaschakelaar en instellingen bieden ook een handmatige keuze.
- Gebruik Tab en Shift+Tab om zichtbare focus te controleren. De tekst schaalt via `rem`. De puntengrafiek heeft een SVG-beschrijving. Bij de studietijdgrafiek staan de dag en het aantal uren als leesbare lijst naast de SVG-staven.
- In **Instellingen → Weergave en meldingen** reageert de hele rij op tikken. De stand is zichtbaar aan de positie van het knopje en het cirkel- of vinkteken. Tab en Spatie werken via een native schakelaar.
