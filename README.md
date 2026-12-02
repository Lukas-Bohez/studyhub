# StudyHub

StudyHub helpt studenten met een afwijkend studietraject zien wat er vandaag op de agenda staat, welke deadlines aandacht vragen en hoe ze ervoor staan in hun vakken. Het is een Nederlandstalige demo met fictieve gegevens, gebouwd met React, React Router en Vite.

De broncode en het openbare StudyHub-ontwerp vallen onder de [MIT-licentie](LICENSE).

## Figma-ontwerp

Importeer [StudyHub.fig](design/StudyHub.fig) in Figma. De eerste pagina beschrijft de doelgroep, de drie vragen waarop Overzicht antwoord geeft en de belangrijkste prototypehandelingen. Op de pagina’s Desktop en Mobiel start je Present op het Overzicht. De variabelen, lokale tekststijlen en componenten blijven bewerkbaar. De inspiratiepagina bevat de bronverwijzingen.

## Opstarten

```bash
npm ci
npm run dev      # ontwikkelserver op http://localhost:5173
npm run build    # productiebouw in dist/
npm run build:pages   # statische hosting, inclusief GitHub Pages
npm run lint     # oxlint
```

Gebruik Node.js 24 LTS. Met `npm run preview` controleer je de productiebuild lokaal.

## Schermen

React Router koppelt de paden in `src/router.js` aan schermen in `src/pages/`. Een onbekend pad opent het scherm ‘Pagina niet gevonden’. Bij de standaardbuild serveert je host `index.html` ook voor de schermpaden. De Pages-build gebruikt URLs zoals `/#/resultaten`, zodat links en herladen werken op een statische host.

| Scherm         | URL                                                   | Wat kan je er doen                                                                                                    |
| -------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Overzicht      | `/`                                                   | tegels, vakken, vandaag, deadlines, punten, berichten, examens, weekdoelen (alles is een link naar het juiste scherm) |
| Vakken / vak   | `/vakken`, `/vakken/afsd`                             | filteren, sorteren; vakdetail met docent, lesmoment, onderwerpen en opdrachten                                        |
| Agenda         | `/agenda`, `/agenda/nieuw`                            | week of dag; nieuwe afspraak toevoegen (komt in het rooster en op Vandaag)                                            |
| Opdrachten     | `/opdrachten`, `/opdrachten/nieuw`, `/opdrachten/:id` | zoeken, filteren; opdracht toevoegen, stappen afvinken, status wijzigen, notities, verwijderen met bevestiging        |
| Resultaten     | `/resultaten`                                         | grafiek en tabel per vak wisselen samen tussen week en semester, studiepuntenring                                     |
| Berichten      | `/berichten`, `/berichten/nieuw`                      | ontvangen en verzonden, lezen, beantwoorden, doorsturen, ongelezen markeren, nieuw bericht                            |
| Studieplanning | `/planning`                                           | weekdoelen toevoegen, afvinken en verwijderen, pomodoro-timer, studietijd per dag                                     |
| Examens        | `/examens`                                            | per examen uitklappen (`<details>`) en de voorbereiding afvinken                                                      |
| Meldingen      | `/meldingen`                                          | alle meldingen, lezen, alles als gelezen markeren                                                                     |
| Profiel        | `/profiel`                                            | gegevens bewerken (naam, e-mail, traject), taalkeuze                                                                  |
| Zoeken         | `/zoeken?q=...`                                       | zoeken in vakken, opdrachten, berichten en examens tegelijk                                                           |
| Help           | `/help`                                               | sneltoetsen (`/` voor zoeken, `?` voor help), uitleg bij de labels                                                    |
| Instellingen   | `/instellingen`                                       | thema, weergave, verminderde beweging, meldingen, sneltoetsen en uitloggen                                            |
| Uitgelogd      | `/uitgelogd`                                          | demo van het aanmeldformulier. Gebruik verzonnen gegevens                                                             |
| Niet gevonden  | elke onbekende URL                                    | uitleg en een link terug                                                                                              |

Formulieren en instellingen werken lokaal binnen de sessie. Het scoredrempelpercentage blijft na herladen beschikbaar via `localStorage`. De app verstuurt geen formuliergegevens.

## Formulieren

Alle formulieren gebruiken dezelfde bouwstenen uit `src/components/Fields.jsx`: `TextField`, `TextAreaField`, `SelectField`, `RadioGroup` en `CheckField`. Elk veld heeft een zichtbaar label, een hint en een foutmelding die met `aria-describedby` aan het veld hangt (`aria-invalid` bij een fout). Bij verzenden controleert `useFormErrors` alles, zet de foutmeldingen en geeft het eerste foute veld de focus. Een checkbox (rond-vierkant, telt na verzenden) en een schakelaar (`role="switch"`, werkt meteen) zijn bewust verschillend getekend.

## Overzicht als hoofdscherm

Na de samenvatting volgen Vandaag, Deadlines en Punten per vak. Mijn vakken staat daarna en scrolt horizontaal op smalle schermen. De prioriteitskaarten gaan van drie kolommen naar twee en vervolgens naar één, op basis van de beschikbare breedte van het Overzicht.

De vier Figma-schermen voor Overzicht hebben een 8px-raster. De hoofdafstanden zijn 16, 24 en 32 px, met 8 px in compactere groepen. De grafiekkop houdt in Figma en React 16 px tussen de titel en de periodekeuze. Week en Semester delen de beschikbare breedte en zijn elk 48 px hoog.

## De twee interacties

1. **Week of semester in de grafiek** (`src/components/ScoreChart.jsx`, `ScoreChart.css`). Een klik op de segmentknop wisselt de reeks. De staven groeien of krimpen met een transitie op `transform` (ease-out, 450 ms), de cijfers wisselen en de beschrijving voor schermlezers wordt bijgewerkt.
2. **Een weekdoel afvinken** (`src/components/GoalsCard.jsx`, `GoalsCard.css`). Het vakje kleurt, het vinkje tekent zich (streepanimatie), de tekst dimt en de voortgangsring schuift mee. Het is een echte checkbox, dus het werkt ook met Spatie.

## De nieuwe CSS-features

De opdracht vraagt twee nieuwe CSS-features uit de lijst "Future CSS features". Grijs gemarkeerd (de docent behandelt ze zelf in de les, ze tellen niet mee): native nesting, `interpolate-size`, scroll-linked animations, `linear()`, `light-dark()`, popover, `:user-valid` en `:user-invalid`, anchor positioning en `calc-size()`. Een view transition is verplicht en telt ook niet mee.

**De twee gekozen features**

1. **Container queries.** Een paneel (`Panel.css`) en een vakkaart (`CourseSection.css`, `CoursesPage.css`) zijn containers. De agenda-rij (`Lists.css`) en de vakkaart (`CourseCard.css`) passen zich aan de breedte van hun container aan, niet aan het scherm.
2. **`:has()`.** Een taakrij reageert op de toestand van zijn checkbox (`GoalsCard.css`), de zoekbalk krijgt zijn focusring wanneer het invoerveld de focus heeft (`Topbar.css`), een klikbare kaart licht op wanneer zijn link wordt aangewezen (`Links.css`), en een veld met een fout kleurt zijn label rood (`Fields.css`).

**Meer van de lijst die meetelt en in de code zit:** `@starting-style` (de melding en het bevestigingsvenster schuiven in, de staven groeien bij het laden: `Fields.css`, `ScoreChart.css`), `color-mix()` (decoratie op de vakkaart), `@layer` (de volgorde `reset, tokens, base, layout, components, utilities`), logical properties (`inline-size`, `block-size`, `inset-block-start` overal in plaats van `width` en `height`), de dynamische viewport-eenheid `100dvh` en individuele transform-eigenschappen (`translate` en `scale` in de schakelaar, de melding en het venster).

**In de code maar zonder mee te tellen:** `light-dark()` voor elke kleurtoken, native nesting (`Fields.css`), de popover van de melding (`Toast.jsx`) en `:user-invalid` (`Fields.css`). Ook gebruikt: het native `<dialog>` voor de bevestiging (`ConfirmDialog.jsx`) en `<details name>` voor de examens (`ExamsPage.jsx`), twee HTML-functies zonder JavaScript.

De size container query die StudyHub gebruikt is sinds februari 2023 beschikbaar in de grote browserfamilies. Maak in DevTools de kaart voor Vandaag smaller terwijl de viewport hetzelfde blijft. Bij minder dan `18rem` zet de container query het label van de lessoort op een aparte regel. [MDN over container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)

`:has()` is sinds december 2023 beschikbaar in de grote browserfamilies. Vink een weekdoel aan en bekijk in DevTools welke `:has(:checked)`-regel op de taakrij actief wordt. Tab naar de zoekbalk om dezelfde selector met `:focus-visible` te zien. [MDN over :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has)

## De view transitions

- **Wisselen van pagina** (`src/router.js`, `src/components/AppLink.jsx`, `App.css`): `useViewNavigate` start `document.startViewTransition` rond de navigatie van React Router, React zet de nieuwe pagina in de DOM (`flushSync`) en de browser animeert tussen beide. `.main` heeft `view-transition-name: page`.
- **Vakkaart naar vakdetail** (`src/components/CourseCard.jsx`, `src/pages/Screens.css`): een shared element, zoals de tegels in Lavos (week 5). De kaart waarop je klikt krijgt vlak voor de navigatie `view-transition-name: course-card`, het paneel "Over dit vak" heeft die naam altijd, en de browser laat de kaart uitgroeien tot dat paneel. Gemeten in de browser: group-, old- en new-animatie van 300 ms. De naam staat bewust niet vast op elke kaart, anders raakt de tabwissel hieronder zijn schuifeffect kwijt.
- **Wisselen van tab in "Mijn vakken"** (`src/components/CourseSection.jsx`, `CourseSection.css`): de lijst heeft `view-transition-name: course-list`.

Bij een browser zonder View Transitions, `prefers-reduced-motion` of ingeschakelde verminderde beweging wisselt de inhoud direct.

## Opbouw

- `src/styles/tokens.css`: twee lagen tokens. Laag 1 zijn base tokens (`--indigo-600`), laag 2 zijn design tokens (`--color-brand-primary`) met `light-dark()`. De namen volgen de Figma-variabelen.
- `src/styles/reset.css`, `global.css`, `accents.css`, `controls.css`: reset, focus, skip link, de accentkleuren en knoppen en schakelaars.
- `src/pages/`: één bestand per pagina, met een eigen CSS waar nodig.
- `src/components/`: herbruikbare onderdelen (`Panel`, `Ring`, `StatusChip`, `CourseCard`, ...), elk met een eigen CSS-bestand in een `@layer`.
- `src/data.js`: alle mockdata. `src/router.js`: de tabel met schermen en paden, de hook `usePageRoute` (welk scherm staat open) en `useViewNavigate` (navigeren met een view transition).

## Thema, voorkeuren en toegankelijkheid

- Het thema volgt het besturingssysteem (`color-scheme: light dark`). De knop rechtsboven en de pagina Instellingen kiezen zelf een thema.
- Compacte weergave en verminderde beweging komen als `data-density` en `data-motion` op `<html>` en veranderen tokens (`tokens.css`).
- De lettergroottes gebruiken `rem` en volgen de browserinstelling. Inter wordt lokaal geladen. [Inter en de SIL Open Font License](https://rsms.me/inter/)
- Toetsenbord: skip link, zichtbare `:focus-visible` op elk element, echte `button`, `a`, `select`, `input`, `table`. Na het wisselen van pagina krijgt de titel de focus en verandert de paginatitel.
- De grafiek is een SVG met `role="img"` en een `title` en `desc` die alle waarden opsommen.
- Status heeft altijd icoon én tekst. Een ongelezen bericht heeft een stip én verborgen tekst. Een schakelaar is een echte checkbox met `role="switch"`.
- Tekstcontrast en bedienbare randen hebben eigen tokens. `--color-border-control` correspondeert met Figma’s `border/control`. Status en betekenis blijven ook zonder kleur te herkennen.

## Afwijkingen van het design

- De **agenda** heeft Week en Dag, maar geen Maand en geen knoppen Vorige en Volgende: er is maar één week data. Het Figma-bestand toont de agenda sinds 26-11-2026 ook zo, met de knop Nieuwe afspraak.
- Op mobiel heet **Opdrachten** in de tabbalk **Taken**, zoals in het design. De overige schermen (Resultaten, Studieplanning, Examens, Meldingen, Profiel, Help, Instellingen) bereik je op mobiel via links in het Overzicht en de topbalk.
- Het aantal **open deadlines** is in de code afgeleid uit de data en verandert mee wanneer je een opdracht afrondt of toevoegt.
- Op de opdrachtpagina hebben **Markeer als ingediend**, **Verwijderen** en de knoppen **Nieuwe …** in de code een icoon links van de tekst. In Figma hebben die knoppen enkel een label. Het icoon staat altijd naast de tekst (`.button` is `inline-flex`), nooit erboven. Enkel de tabbalk onderaan op mobiel heeft een icoon boven een kort label, zoals in het design.
- Op Overzicht en Resultaten loopt dezelfde doellijn over de grafiek. Het actuele doel staat in het midden, bijvoorbeeld **Doel 70%**. Zo kun je de vakken vergelijken met één referentiewaarde. De tabel en de feedback onder de weekgrafiek gebruiken hetzelfde percentage. [Datawrapper over referentielijnen](https://www.datawrapper.de/docs/range-highlights-and-lines)
- De lijn gebruikt `chart/target-line` en loopt van de eerste tot de laatste staaf. De staven nemen de tint van het bijbehorende vak over. Een contrasterend lijntje op de hoogte van elke score maakt het verschil tussen de gevulde staaf en het spoor zichtbaar in beide thema’s. [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
- Sleep de lijn of het label omhoog en omlaag, of voer bij **Doel** een percentage van 0 tot 100 in. Het getalveld is bereikbaar met het toetsenbord en werkt met het schermtoetsenbord. StudyHub bewaart het doel op dit toestel. De lijn en het invoerveld worden gedeeld via `ScoreTarget.jsx`. [WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)
- Op **Studieplanning** staan Weekdoelen en de Pomodoro-timer even hoog naast elkaar, zoals in Figma. Onderaan Weekdoelen staat het veld om een doel toe te voegen, en in de timer staan vier blokjes voor de sessies met een regel over wat er straks komt. Dat staat sinds 26-11-2026 ook in Figma. Enkel het kruisje om een weekdoel te verwijderen en het plusicoon in knoppen staan alleen in de code. De inhoud van de timer staat in het midden van de kaart, zodat er geen lege strook onder blijft als de lijst langer wordt.
- De zoekbalk filtert op de pagina zelf; Enter opent het zoekscherm met alle resultaten.
