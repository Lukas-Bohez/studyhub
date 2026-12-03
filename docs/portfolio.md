# StudyHub voor je portfolio

**StudyHub** is een responsive studentendashboard voor studenten met een afwijkend of gecombineerd studietraject. De eerste schermweergave helpt drie vragen beantwoorden. Welke lessen en deadlines vragen aandacht? Hoe sta ik ervoor in mijn vakken? Welke nieuwe berichten, te late opdrachten en examens moet ik zien?

[Live demo](https://lukas-bohez.github.io/studyhub/) · [Broncode](https://github.com/Lukas-Bohez/studyhub) · [Openbaar Figma-bestand](https://github.com/Lukas-Bohez/studyhub/releases/latest/download/StudyHub.fig) · [Requirements per onderdeel](requirements.md)

## Projectgegevens

| Veld | Waarde |
| --- | --- |
| Titel | StudyHub |
| Rol | Onderzoek naar dashboardreferenties, UX/UI-ontwerp in Figma en frontend in React |
| Type | Zelfstandig Interaction Design-project |
| Technologie | Figma, React, React Router, Vite, CSS Grid, SVG, CSS custom properties, native View Transition API |
| Doelgroep | Studenten die lessen, deadlines en resultaten uit verschillende jaren combineren |
| Data | Fictieve student, vakken, lessen, deadlines, scores en berichten |
| Toegang | Openbare demo en GitHub-repository met MIT-licentie |

## Korte portfoliotekst

> Ik ontwierp en bouwde StudyHub, een studentendashboard voor studenten die vakken uit verschillende jaren combineren. De belangrijkste lessen, deadlines en resultaten staan vooraan, zodat je snel weet wat aandacht vraagt. Het ontwerp werkt in licht en donker op desktop en mobiel. In de React-demo kun je live zoeken, weekdoelen afvinken en gegevens verkennen met interactieve SVG-grafieken. De themawissel en vakkaarten gebruiken native View Transitions.

## Ontwerp en technische keuzes

- **Prioriteit op één scherm.** Vandaag, deadlines en voortgang staan boven Mijn vakken. Op mobiel stapelen die kaarten en maakt de zijbalk plaats voor een tabbalk.
- **Gedeeld designsysteem.** De kleurprimitives staan los van semantische tokens voor tekst, achtergronden, statussen en focus. Figma en CSS gebruiken hetzelfde principe. De app volgt de systeemvoorkeur en biedt een handmatige themawissel.
- **Beweging geeft context.** De tegel Ongelezen berichten reageert op hover en toetsenbordfocus. In Deadlines beweegt de resultatenlijst mee wanneer je een vak kiest. De vakkaart groeit uit tot het detailpaneel en de themawisseling start bij de maan of zon. Bij minder beweging werken dezelfde handelingen direct.
- **Toegankelijkheid hoort bij de interactie.** De demo heeft zichtbare toetsenbordfocus, formulierfeedback, leesbare grafiekwaarden, semantische HTML en tekstgroottes in `rem`. In de toegankelijkheidscontrole van de motion-update zijn 21 routes in vijf combinaties van formaat en thema getest met axe.

## Screenshots

De beelden hieronder tonen de eigen React-demo met fictieve gegevens. Je kunt beide afbeeldingen vanuit deze repository opnemen in een portfolio.

### Desktop in licht thema

![StudyHub op desktop. De zijbalk staat links en overzichtskaarten met lessen, deadlines en resultaten vullen het scherm.](screenshots/studyhub-desktop-light.png)

### Mobiel in donker thema

![StudyHub op mobiel in donker thema. De prioriteiten staan onder elkaar en onderaan staat de tabbalk.](screenshots/studyhub-mobile-dark.png)

## Inspiratie

De vakkaarten en weekagenda zijn geïnspireerd door *University Student Hub* van Sofie Buur. De samenvatting van voortgang is geïnspireerd door *Learning Management System — Student Dashboard* van Shifat Jahid. [Sofie Buur op Dribbble](https://dribbble.com/shots/26947383--University-Student-Hub) · [Shifat Jahid op Dribbble](https://dribbble.com/shots/25302980-Learning-Management-System-Student-Dashboard)
