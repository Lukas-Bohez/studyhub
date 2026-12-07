# StudyHub — Requirements en demonstratie

[Live demo](https://lukas-bohez.github.io/studyhub/) · [Openbare Figma-snapshot](../design/StudyHub.fig) · [Portfolio-case](portfolio.md)

Open [`src/presentatie/requirements.css`](../src/presentatie/requirements.css) tijdens de demonstratie. De opmerkingen noemen het scherm, de testactie en waarom die techniek past. De regels draaien in de website. Elk blok bevat één gekozen voorbeeld. Andere effecten staan in [`motion.css`](../src/styles/motion.css) of bij de betrokken component.

## Waar alles staat

| Onderdeel | Waar je het ziet | Keuze en bewijs |
| --- | --- | --- |
| 1. Doelgroep en designchecklist | Figma **Cover & doelgroep**, **Typography** en **Desktop → Overzicht** | De cover introduceert Noor en de drie vragen waarop ze snel een antwoord nodig heeft. Op Overzicht krijgen lessen, deadlines en punten voorrang. De interface heeft een neutrale grijsbasis, blauwe accenten, Inter-tekststijlen, een 4px-ruimtebasis en één stijl voor SVG-iconen. |
| 2. Figma-variabelen | **Variables → Base / Primitives** en **Semantic / Theme** | Primitives leveren kleurwaarden. Semantische aliassen bepalen hun functie. Wissel op een frame via **Apply variable mode → Semantic / Theme** tussen Light en Dark. Er zijn ook variabelen voor typografie, ruimte, radius en randen. |
| 3. Figma-structuur | **Componenten**, **Typography** en **Focusstaten** | Open bijvoorbeeld Nav Item of Button. Toon een variant, een instance met aanpasbare eigenschappen en een lokale tekststijl. De laagnamen beschrijven de functie van de inhoud. |
| 4. Auto Layout | **Desktop** en **Mobiel** | Selecteer op Overzicht een frame, een kaart en een rij. Toon Fill/Hug, padding en gap. Bekijk hoe de kaarten in de mobiele versie onder elkaar passen. |
| 5. Afwerking en verplichte inhoud | [Overzicht](https://lukas-bohez.github.io/studyhub/#/) en Figma **Focusstaten** | Overzicht heeft actieve navigatie, een zoekveld, verschillende soorten kaarten en een eigen SVG-grafiek. Kaarten gebruiken tekst of iconen naast kleur voor status. Focusstaten toont 17 bedieningselementen in beide thema’s. |
| 6. Toegankelijkheid | Zoekbalk, [Nieuwe opdracht](https://lukas-bohez.github.io/studyhub/#/opdrachten/nieuw), [Studieplanning](https://lukas-bohez.github.io/studyhub/#/planning) | De skiplink is de eerste Tab-stop. Toon focus, formulierfouten en leesbare grafiekwaarden. Test 200% tekstvergroting. Gebruik in beide thema’s WCAG AA als contrastgrens. |
| 7. CSS-variabelen en thema | [`tokens.css`](../src/styles/tokens.css) en [Instellingen](https://lukas-bohez.github.io/studyhub/#/instellingen) | Kleurprimitives en semantische variabelen spiegelen Figma. `light-dark()` volgt het actieve kleurenschema. **Systeem** volgt de systeemvoorkeur. De maanknop biedt een handmatige keuze. |
| 8. React, responsiviteit en grid | [`requirements.css`](../src/presentatie/requirements.css) en [`data.js`](../src/data.js) | CSS Grid verdeelt zijbalk, inhoud en kaarten. Op mobiel verschijnen een tabbalk en compacte kaarten. Fictieve gegevens staan in een apart bestand. De app deelt componenten voor panelen, formulieren en links. |
| 9. Twee micro-interacties | De maan of zon bovenaan en **Week/Semester** bij [Resultaten](https://lukas-bohez.github.io/studyhub/#/resultaten) | Light/Dark bevestigt de nieuwe stand met een opverend icoon en een cirkelovergang van het thema. Week/Semester verandert de SVG-staven in 560 ms en werkt de beschrijving bij. |
| 10. Twee CSS-features | [`requirements.css`](../src/presentatie/requirements.css) | Een container query zet in **Vandaag** het lessoortlabel bij een kaartbreedte onder `18rem` op een eigen rij. `:has()` past de taakrij aan bij een aangevinkte checkbox. |

De overige projectonderdelen staan op de volgende plaatsen.

- **Inspiratie.** De openbare Figma-pagina vermeldt de ontwerpen van Sofie Buur en Shifat Jahid en de bijbehorende ontwerpkeuzes. De [portfolio-case](portfolio.md#inspiratie) linkt naar de oorspronkelijke publicaties.
- **SVG.** De scoregrafiek heeft een beschrijving. In Studieplanning staan bij de tweede eigen SVG-grafiek de leesbare dagen en uren. Zie [`ScoreChart.jsx`](../src/components/charts/ScoreChart/ScoreChart.jsx) en [`PlanningPage.jsx`](../src/pages/sub-dashboards/Planning/PlanningPage.jsx).
- **Prototype.** Open de pagina **Desktop** of **Mobiel** in Figma Present. Wissel van thema, verander Week/Semester in Resultaten en vink een weekdoel af in Studieplanning.
- De [favicon](../public/favicon.svg) past de kleur aan op basis van `prefers-color-scheme`.
- De [README](../README.md) bevat de startcommando’s en beschrijft de werkende formulieren, validatie, zoekinteractie en responsiviteit in React.

## Motion live tonen

Begin op [Overzicht](https://lukas-bohez.github.io/studyhub/#/). Ga met de muis op **Ongelezen berichten** staan en wijs het opveren van het icoon aan. Kies daarna **Advanced Full Stack Development** in **Deadlines → Vak**. Wijs aan hoe de kaart met de lijst meeschuift en de teller verandert naar **1 van 4 deadlines**. Deze twee handelingen laten je de CSS-keyframes van de boop en de snapshots van de View Transition afzonderlijk tonen.

| Handeling | Verwacht resultaat | Broncode |
| --- | --- | --- |
| Typ `wireframe` bij [Overzicht](https://lukas-bohez.github.io/studyhub/#/). Ga met Tab naar een resultaat, gebruik Esc om terug te keren of druk Enter voor de resultatenpagina. | De opdracht en het bericht komen in een zoekpaneel in beeld. De rijen verschijnen in 320 ms. Enter start de native paginaovergang. | [`QuickSearch.css`](../src/components/navigation/QuickSearch/QuickSearch.css) en [`motion.css`](../src/styles/motion.css) |
| Klik op de maan of zon. | Het nieuwe thema ontvouwt in 760 ms vanuit de knop met `cubic-bezier(0.35, 0, 0.2, 1)`. Het icoon draait en veert kort op in 510 ms. | [`requirements.css`](../src/presentatie/requirements.css) voor de boop en [`motion.css`](../src/styles/motion.css) voor de cirkel |
| Maak de zoekbalk leeg en open onder Mijn vakken een vakkaart. | Kaart en detailpaneel delen `view-transition-name: course-card`. De kaart groeit uit tot het detail in 650 ms met `cubic-bezier(0.2, 0.8, 0.2, 1)`. | [`CourseCard.jsx`](../src/components/dashboard/CourseCard/CourseCard.jsx), [`requirements.css`](../src/presentatie/requirements.css) en [`router.js`](../src/router.js) |
| Ga met de muis op **Ongelezen berichten** staan of geef de tegel focus met Tab. | De tegel licht op. Het icoon veert in 510 ms omhoog en terug. Open de tegel om meteen het filter **Ongelezen** te zien. De vier samenvattingskaarten op Opdrachten hebben hetzelfde hover-effect. | [`StatTile.css`](../src/components/dashboard/StatTile/StatTile.css), animatie `card-boop` |
| Kies **Advanced Full Stack Development** bij **Deadlines → Vak** op Overzicht. | De oude resultaten schuiven omhoog en vervagen. De gefilterde lijst komt van onderen in beeld. De filter blijft op zijn plaats en het aantal verandert mee. Dat is een **View Transition** tussen twee lijsttoestanden. | [`DeadlinesCard.jsx`](../src/components/dashboard/DeadlinesCard/DeadlinesCard.jsx), [`motion.css`](../src/styles/motion.css), groep `deadline-results` |
| Zet in [Instellingen](https://lukas-bohez.github.io/studyhub/#/instellingen) **Animaties verminderen** aan en herhaal de handelingen. | De inhoud en status veranderen direct. De systeemvoorkeur voor minder beweging wordt ook gevolgd. | [`router.js`](../src/router.js) en [`tokens.css`](../src/styles/tokens.css) |

Agenda (Week/Dag en dagkeuze), Vakken (jaar en sortering) en Berichten (map, filter en bericht) gebruiken dezelfde aanpak voor de inhoud die verandert. Browser-terug en -vooruit laten het nieuwe scherm met CSS verschijnen.

Zet in [Instellingen](https://lukas-bohez.github.io/studyhub/#/instellingen) **Animaties vertragen** aan om de uitgewerkte effecten tijdens je demonstratie 65% langer te laten duren. Instellingen toont wanneer je systeem om minder beweging vraagt.

Open in Chromium **DevTools → More tools → Animations** en kies 10% of 25%. Wijs bij de tegel `card-boop` aan en bij de deadlinefilter `deadline-results-out` en `deadline-results-in`. Toon bij de vakkaart de groep `course-card` en bij de themawissel `theme-reveal`. De duur bepaalt hoeveel tijd een overgang krijgt. De easing bepaalt hoe het tempo tijdens die duur verandert.
