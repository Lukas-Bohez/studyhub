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

## Figma

Importeer [StudyHub.fig](design/StudyHub.fig) in Figma. Open Cover & doelgroep voor de drie vragen. Start Present op Desktop of Mobiel. Componenten en Focusstaten tonen de varianten en toetsenbordfocus. De openbare inspiratiepagina bevat de bronverwijzingen.

## Twee micro-interacties

1. **Week of semester kiezen.** Op Overzicht en Resultaten groeit of krimpt de SVG-grafiek in `ScoreChart.jsx` en `ScoreChart.css` met een transform van 560 ms. De waarden en de toegankelijke beschrijving veranderen mee.
2. **Een weekdoel afvinken.** Op Studieplanning tekent het vinkje zich in 340 ms via `stroke-dashoffset` in `GoalsCard.css`. De ring en het aantal afgeronde doelen veranderen mee. Tab en Spatie geven dezelfde uitkomst.

## Twee nieuwe CSS-features

1. **Container queries.** `Panel.css` maakt van Vandaag een querycontainer en `Lists.css` laat het label van de lessoort bij minder dan `18rem` naar een eigen rij springen. Maak alleen die kaart smaller om het verschil te zien. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)
2. **`:has()`.** `GoalsCard.css` stijlt de taakrij wanneer haar checkbox is aangevinkt. `Topbar.css` laat ook de rand van de zoekbalk reageren op de toetsenbordfocus binnenin. Vink een weekdoel af en inspecteer de actieve CSS-regel. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has)

## Beweging en View Transition

- **Zoeken.** Typ `wireframe` in de zoekbalk. Het snelle zoekpaneel en de nieuwe rijen verschijnen in 320 ms. Met Tab ga je naar een resultaat, met Esc terug naar de invoer en met Enter naar de volledige resultaten via een native paginaovergang.
- **Thema.** Klik op de maan of zon. De browser toont de nieuwe weergave in een cirkel die in 760 ms vanuit de knop groeit met `cubic-bezier(0.35, 0, 0.2, 1)`. Het icoon draait, veert 13% op en landt in 510 ms.
- **Vakdetail.** Open vanaf Overzicht een vak. Kaart en detailpaneel delen `view-transition-name: course-card`. In 650 ms wordt zichtbaar hoe de kaart uitgroeit tot het detail.
- **Deadlinefilter.** Kies bij **Deadlines → Vak** voor **Advanced Full Stack Development**. De oude lijst verdwijnt omhoog en de nieuwe schuift in 650 ms binnen. Ook de filters op **Opdrachten** gebruiken deze overgang. De native groep heet `deadline-results`.
- **Boop.** Hover over **Ongelezen berichten** of focus de tegel met Tab. Het icoon springt op, draait een beetje en landt in 510 ms. Open de tegel om direct de ongelezen berichten te tonen.

De ease-out-token `cubic-bezier(0.2, 0.8, 0.2, 1)` geeft de beweging een snelle start en zachte landing. Kies **Instellingen → Animaties vertragen** om de bovenstaande animaties tijdens een demo 65% langer te laten duren. Open in Chromium DevTools **More tools → Animations** en kies 10% of 25% om `card-boop`, `deadline-results-in`, `theme-reveal` en `course-card` te inspecteren. Bij **Animaties verminderen** of een systeemvoorkeur voor minder beweging wisselen inhoud en toestand direct. Instellingen toont wanneer je systeem om minder beweging vraagt.

## Ontwerp en toegankelijkheid

- De React-demo voegt werkende formulieren, validatie, lokale interacties en foutmeldingen toe aan de Figma-prototypestaten. De agenda toont één week met dagweergave op kleine schermen.
- Op mobiel klapt de zijbalk om naar een tabbalk, en staan de prioriteitskaarten onder elkaar. Het grid past zich aan de beschikbare ruimte aan.
- Base tokens en semantische tokens staan in `src/styles/tokens.css`. Systeem volgt het OS. De themaschakelaar en instellingen bieden ook een handmatige keuze.
- Gebruik Tab en Shift+Tab om zichtbare focus te controleren. De tekst schaalt via `rem`. De puntengrafiek heeft een SVG-beschrijving. Bij de studietijdgrafiek staan de dag en het aantal uren als leesbare lijst naast de SVG-staven.
