// Alle mockdata van StudyHub. Componenten krijgen dit via props; ze bevatten zelf geen inhoud.
// De fictieve student is Noor Janssens, MCT, met vakken uit het tweede en derde jaar.

// "Vandaag" staat vast, zodat de countdown en de datums in de demo niet verschuiven.
export const TODAY = new Date('2026-10-30T09:00:00')

export const student = {
  name: 'Noor Janssens',
  firstName: 'Noor',
  initials: 'NJ',
  track: 'MCT · 2e + 3e jaar',
  email: 'noor.janssens@student.example',
  number: 's0123456',
}

export const navItems = [
  { id: 'overzicht', label: 'Overzicht', icon: 'home' },
  { id: 'vakken', label: 'Vakken', icon: 'book' },
  { id: 'agenda', label: 'Agenda', icon: 'calendar' },
  { id: 'opdrachten', label: 'Opdrachten', shortLabel: 'Taken', icon: 'tasks' },
  { id: 'resultaten', label: 'Resultaten', icon: 'chart', mobileHidden: true },
  { id: 'berichten', label: 'Berichten', icon: 'message' },
  { id: 'planning', label: 'Studieplanning', icon: 'clock', mobileHidden: true },
  { id: 'instellingen', label: 'Instellingen', icon: 'settings', mobileHidden: true, bottom: true },
  { id: 'help', label: 'Help', icon: 'help', mobileHidden: true, bottom: true },
]

// accent verwijst naar de kleurfamilie in tokens.css (--color-course-<accent>-bg/text)
export const courses = [
  {
    id: 'afsd',
    name: 'Advanced Full Stack Development',
    teacher: 'Dhr. Peeters',
    moment: 'ma 09:00',
    year: 3,
    ects: 6,
    progress: 58,
    accent: 'blue',
    tab: 'lopend',
  },
  {
    id: 'backend',
    name: 'Back-End Development',
    teacher: 'Mevr. Vermeulen',
    moment: 'di 13:00',
    year: 2,
    ects: 6,
    progress: 71,
    accent: 'green',
    tab: 'lopend',
  },
  {
    id: 'ixd',
    name: 'Interaction Design',
    teacher: 'Dhr. Peeters',
    moment: 'wo 10:30',
    year: 2,
    ects: 5,
    progress: 83,
    accent: 'purple',
    tab: 'lopend',
  },
  {
    id: 'team',
    name: 'Team Project',
    teacher: 'Mevr. Jacobs',
    moment: 'do 08:30',
    year: 3,
    ects: 8,
    progress: 46,
    accent: 'orange',
    tab: 'lopend',
  },
  {
    id: 'motion',
    name: 'Motion Design',
    teacher: 'Dhr. Claes',
    moment: 'afgerond in 2025',
    year: 2,
    ects: 4,
    progress: 100,
    accent: 'orange',
    tab: 'gearchiveerd',
  },
  {
    id: 'web1',
    name: 'Web Fundamentals',
    teacher: 'Mevr. Smets',
    moment: 'afgerond in 2024',
    year: 1,
    ects: 6,
    progress: 100,
    accent: 'blue',
    tab: 'gearchiveerd',
  },
  {
    id: 'industry',
    name: 'Industry Project',
    teacher: 'Dhr. Wouters',
    moment: 'start in februari',
    year: 3,
    ects: 10,
    progress: 0,
    accent: 'green',
    tab: 'aankomend',
  },
  {
    id: 'ai',
    name: 'Applied AI',
    teacher: 'Mevr. Aerts',
    moment: 'start in februari',
    year: 3,
    ects: 4,
    progress: 0,
    accent: 'purple',
    tab: 'aankomend',
  },
]

export const courseTabs = [
  { id: 'lopend', label: 'Lopend' },
  { id: 'gearchiveerd', label: 'Gearchiveerd' },
  { id: 'aankomend', label: 'Aankomend' },
]

// type bepaalt de kleur en het label (Les, Labo, Examen); beide staan altijd als tekst
export const agenda = [
  {
    id: 'a1',
    start: '09:00',
    end: '10:30',
    title: 'Advanced Full Stack Development',
    place: 'B.1.02 · Peeters',
    type: 'Les',
  },
  {
    id: 'a2',
    start: '11:00',
    end: '12:30',
    title: 'Interaction Design',
    place: 'Labo 2.07 · Peeters',
    type: 'Labo',
  },
  {
    id: 'a3',
    start: '14:00',
    end: '15:30',
    title: 'Back-End Development',
    place: 'A.2.14 · Vermeulen',
    type: 'Les',
  },
  {
    id: 'a4',
    start: '16:00',
    end: '17:00',
    title: 'Team Project · sprintreview',
    place: 'Teamlokaal 1 · Jacobs',
    type: 'Les',
  },
]

export const agendaTypeAccent = { Les: 'blue', Labo: 'purple', Examen: 'orange', Studie: 'teal' }

export const deadlineStatusLabel = { todo: 'Te doen', done: 'Ingediend', late: 'Te laat' }

// featured: staat op het Overzicht (de vier die er het meest toe doen); de rest staat enkel bij Opdrachten
export const deadlines = [
  {
    id: 'd1',
    title: 'Wireframes Team Project',
    courseId: 'team',
    course: 'Team Project',
    due: 'ma 26 okt, 23:59',
    status: 'late',
    featured: true,
  },
  {
    id: 'd2',
    title: 'Live-codingoefening 3',
    courseId: 'backend',
    course: 'Back-End',
    due: 'di 3 nov, 17:00',
    status: 'todo',
    featured: true,
  },
  {
    id: 'd3',
    title: 'Labo 5: formulieren',
    courseId: 'ixd',
    course: 'Interaction',
    due: 'vr 6 nov, 23:59',
    status: 'todo',
    featured: true,
  },
  {
    id: 'd4',
    title: 'API-documentatie (OpenAPI)',
    courseId: 'afsd',
    course: 'Full Stack',
    due: 'vr 13 nov, 23:59',
    status: 'todo',
  },
  {
    id: 'd5',
    title: 'Sprintverslag 2',
    courseId: 'team',
    course: 'Team Project',
    due: 'do 19 nov, 12:00',
    status: 'todo',
  },
  {
    id: 'd6',
    title: 'Figma-bestand + React-dashboard',
    courseId: 'ixd',
    course: 'Interaction',
    due: 'do 10 dec, 23:59',
    status: 'todo',
  },
  {
    id: 'd7',
    title: 'Individuele reflectie',
    courseId: 'afsd',
    course: 'Full Stack',
    due: 'do 29 okt, 12:00',
    status: 'done',
    featured: true,
  },
  {
    id: 'd8',
    title: 'Labo 4: toegankelijkheid',
    courseId: 'ixd',
    course: 'Interaction',
    due: 'vr 23 okt, 23:59',
    status: 'done',
  },
]

// Gemiddelde punten (%) per vak, voor de week en voor het hele semester
export const scores = [
  {
    id: 'afsd',
    label: 'Full Stack',
    shortLabel: 'AFSD',
    series: 1,
    week: 78,
    semester: 72,
    trend: 6,
  },
  {
    id: 'backend',
    label: 'Back-End',
    shortLabel: 'BE',
    series: 2,
    week: 64,
    semester: 69,
    trend: -2,
  },
  {
    id: 'ixd',
    label: 'Interaction',
    shortLabel: 'IxD',
    series: 3,
    week: 71,
    semester: 75,
    trend: 3,
  },
  { id: 'team', label: 'Team', series: 4, week: 85, semester: 80, trend: 5 },
]

export const scoreTarget = 70

export const rangeOptions = [
  { id: 'week', label: 'Week', caption: 'Deze week' },
  { id: 'semester', label: 'Semester', caption: 'Dit semester' },
]

export const messages = [
  {
    id: 'm1',
    initials: 'MV',
    sender: 'Mevr. Vermeulen',
    role: 'Back-End Development',
    time: '09:41',
    when: 'Vandaag om 09:41',
    read: false,
    subject: 'Feedback op je wireframes is beschikbaar',
    body: [
      'Hoi Noor,',
      'Ik heb je wireframes bekeken. De structuur is helder en de navigatie is goed gekozen. Twee punten om aan te werken: het contrast van de grijze hulptekst en de ruimte tussen de kaarten op het dashboard.',
      'Bekijk mijn opmerkingen in het bijgevoegde bestand en lever de herwerkte versie in voor dinsdag 3 november.',
      'Groeten, Mevr. Vermeulen',
    ],
    attachment: { name: 'feedback-wireframes.pdf', size: '240 kB' },
  },
  {
    id: 'm2',
    initials: 'DP',
    sender: 'Dhr. Peeters',
    role: 'Interaction Design',
    time: 'gisteren',
    when: 'Gisteren om 16:12',
    read: false,
    subject: 'Herinnering: oefenexamen Interaction Design',
    body: [
      'Hoi Noor,',
      'Een korte herinnering: het oefenexamen voor Interaction Design staat klaar op Leho. Maak het zonder hulpmiddelen, zodat je ziet wat je al kan uitleggen.',
      'Groeten, Dhr. Peeters',
    ],
  },
  {
    id: 'm3',
    initials: 'SS',
    sender: 'Studentensecretariaat',
    role: 'Administratie',
    time: '28 okt',
    when: '28 oktober om 10:05',
    read: false,
    subject: 'Examenrooster januari gepubliceerd',
    body: [
      'Beste student,',
      'Het examenrooster voor januari staat online. Controleer je persoonlijke rooster op Leho en meld overlappingen vóór 13 november.',
    ],
  },
  {
    id: 'm4',
    initials: 'MJ',
    sender: 'Mevr. Jacobs',
    role: 'Team Project',
    time: '27 okt',
    when: '27 oktober om 14:30',
    read: true,
    subject: 'Notulen sprintplanning Team Project',
    body: [
      'Hoi team,',
      'In bijlage de notulen van de sprintplanning. Wie een actiepunt heeft, zet het vóór donderdag op het bord.',
    ],
    attachment: { name: 'notulen-sprint-2.pdf', size: '96 kB' },
  },
  {
    id: 'm5',
    initials: 'DW',
    sender: 'Dhr. Wouters',
    role: 'Industry Project',
    time: '24 okt',
    when: '24 oktober om 11:20',
    read: true,
    subject: 'Kennismaking Industry Project in februari',
    body: [
      'Hoi allemaal,',
      'In februari start het Industry Project. We organiseren een kennismaking met de bedrijven; de datum volgt.',
    ],
  },
  {
    id: 'm6',
    initials: 'IT',
    sender: 'Campus IT',
    role: 'Dienst ICT',
    time: '22 okt',
    when: '22 oktober om 08:00',
    read: true,
    subject: 'Onderhoud Leho op zaterdag 8 november',
    body: [
      'Beste student,',
      'Op zaterdag 8 november is Leho tussen 06:00 en 10:00 niet beschikbaar wegens onderhoud.',
    ],
  },
]

export const exams = [
  {
    id: 'e1',
    date: '2027-01-12',
    day: '12',
    month: 'JAN',
    title: 'Back-End Development',
    meta: '09:00 · A.2.14 · schriftelijk + live coding',
  },
  {
    id: 'e2',
    date: '2027-01-14',
    day: '14',
    month: 'JAN',
    title: 'Interaction Design',
    meta: '13:30 · B.1.02 · mondeling',
  },
  {
    id: 'e3',
    date: '2027-01-19',
    day: '19',
    month: 'JAN',
    title: 'Advanced Full Stack Development',
    meta: '09:00 · C.0.03 · verdediging project',
  },
  {
    id: 'e4',
    date: '2027-01-21',
    day: '21',
    month: 'JAN',
    title: 'Team Project',
    meta: '14:00 · Teamlokaal 1 · eindpresentatie',
  },
]

export const goals = [
  { id: 'g1', label: 'Reflectie Full Stack indienen', done: true },
  { id: 'g2', label: 'Labo 4 afwerken', done: true },
  { id: 'g3', label: 'Hoofdstuk 5 Back-End doornemen', done: true },
  { id: 'g4', label: 'Wireframes herwerken', done: false },
  { id: 'g5', label: 'Oefenexamen Interaction Design', done: false },
]

// Standaardinstellingen voor de weergave
export const stats = {
  credits: { earned: 42, total: 60 },
  attendance: { percent: 94, excused: 2 },
}

// Weekrooster (week 44). day 0 = maandag. Het type bepaalt de kleur én het label.
export const weekDays = [
  { id: 0, short: 'ma', label: 'ma 26', long: 'maandag 26 oktober' },
  { id: 1, short: 'di', label: 'di 27', long: 'dinsdag 27 oktober' },
  { id: 2, short: 'wo', label: 'wo 28', long: 'woensdag 28 oktober' },
  { id: 3, short: 'do', label: 'do 29', long: 'donderdag 29 oktober' },
  { id: 4, short: 'vr', label: 'vr 30', long: 'vrijdag 30 oktober' },
]
export const TODAY_DAY = 4
export const WEEK_START_HOUR = 8
export const WEEK_END_HOUR = 18

export const weekEvents = [
  {
    id: 'w1',
    day: 0,
    start: '09:00',
    end: '10:30',
    title: 'Advanced Full Stack',
    place: 'B.1.02',
    type: 'Les',
  },
  {
    id: 'w2',
    day: 0,
    start: '14:00',
    end: '16:00',
    title: 'Studeren: weekdoelen',
    place: 'Bibliotheek',
    type: 'Studie',
  },
  {
    id: 'w3',
    day: 1,
    start: '13:00',
    end: '14:30',
    title: 'Back-End Development',
    place: 'A.2.14',
    type: 'Les',
  },
  {
    id: 'w4',
    day: 1,
    start: '16:00',
    end: '17:00',
    title: 'Teamoverleg',
    place: 'Teamlokaal 1',
    type: 'Studie',
  },
  {
    id: 'w5',
    day: 2,
    start: '10:30',
    end: '12:30',
    title: 'Interaction Design',
    place: 'Labo 2.07',
    type: 'Labo',
  },
  {
    id: 'w6',
    day: 2,
    start: '14:00',
    end: '15:30',
    title: 'Studiegroep Back-End',
    place: 'Bibliotheek',
    type: 'Studie',
  },
  {
    id: 'w7',
    day: 3,
    start: '08:30',
    end: '10:30',
    title: 'Team Project',
    place: 'Teamlokaal 1',
    type: 'Les',
  },
  {
    id: 'w8',
    day: 3,
    start: '13:00',
    end: '14:00',
    title: 'Oefenexamen IxD',
    place: 'Thuis',
    type: 'Studie',
  },
  {
    id: 'w9',
    day: 4,
    start: '09:00',
    end: '10:30',
    title: 'Advanced Full Stack',
    place: 'B.1.02',
    type: 'Les',
  },
  {
    id: 'w10',
    day: 4,
    start: '11:00',
    end: '12:30',
    title: 'Interaction Design',
    place: 'Labo 2.07',
    type: 'Labo',
  },
  {
    id: 'w11',
    day: 4,
    start: '14:00',
    end: '15:30',
    title: 'Back-End Development',
    place: 'A.2.14',
    type: 'Les',
  },
  {
    id: 'w12',
    day: 4,
    start: '16:00',
    end: '17:00',
    title: 'Team sprintreview',
    place: 'Teamlokaal 1',
    type: 'Les',
  },
]

// Studietijd per dag (uren) en het weekdoel
export const studyDays = [
  { id: 'ma', hours: 3.5 },
  { id: 'di', hours: 2 },
  { id: 'wo', hours: 4 },
  { id: 'do', hours: 1.5 },
  { id: 'vr', hours: 2.5, today: true },
  { id: 'za', hours: 0 },
  { id: 'zo', hours: 0 },
]
export const studyGoalHours = 15

// Pomodoro: seconden per fase
export const pomodoro = { focus: 25 * 60, pause: 5 * 60, sessions: 4 }

// ---------------------------------------------------------------------------------------------
// Extra gegevens voor de detailschermen (vak, opdracht, examen). Ze staan apart van de lijsten
// hierboven, zodat een lijst kort blijft en een detailscherm toch genoeg heeft om te tonen.
// ---------------------------------------------------------------------------------------------

export const courseDetails = {
  afsd: {
    description:
      'Je bouwt een volledige webapplicatie: een Vue-frontend, een GraphQL-API met NestJS en een MongoDB-database, met authenticatie, tests en Docker.',
    room: 'B.1.02',
    contact: 'peeters@school.example',
    topics: ['GraphQL', 'NestJS', 'MongoDB', 'Docker'],
  },
  backend: {
    description:
      'Je leert een API ontwerpen en bouwen: routes, validatie, databanken en documentatie. Elke week is er een live-codingoefening.',
    room: 'A.2.14',
    contact: 'vermeulen@school.example',
    topics: ['REST', 'Validatie', 'SQL', 'OpenAPI'],
  },
  ixd: {
    description:
      'Je ontwerpt een interface in Figma en bouwt hem uit in React: design system, toegankelijkheid, animatie en moderne CSS.',
    room: 'Labo 2.07',
    contact: 'peeters@school.example',
    topics: ['Design systems', 'Toegankelijkheid', 'Animatie', 'React'],
  },
  team: {
    description:
      'Je werkt in een team van vijf aan een echte opdrachtgever, in sprints van twee weken, met een review aan het einde van elke sprint.',
    room: 'Teamlokaal 1',
    contact: 'jacobs@school.example',
    topics: ['Scrum', 'Samenwerken', 'Oplevering'],
  },
  motion: {
    description:
      'Dit vak is afgerond. Je maakte bewegende beelden en een korte motion-reel voor een eigen merk.',
    room: 'Studio 1',
    contact: 'claes@school.example',
    topics: ['Animatie', 'Timing', 'Storyboard'],
  },
  web1: {
    description:
      'Dit vak is afgerond. Je leerde HTML, CSS en JavaScript van nul en bouwde een eerste website.',
    room: 'A.1.05',
    contact: 'smets@school.example',
    topics: ['HTML', 'CSS', 'JavaScript'],
  },
  industry: {
    description:
      'Dit vak start in februari. Je werkt een semester voor een bedrijf aan een echte opdracht, met een mentor uit het bedrijf.',
    room: 'nog niet bekend',
    contact: 'wouters@school.example',
    topics: ['Bedrijfsopdracht', 'Mentor', 'Rapportering'],
  },
  ai: {
    description:
      'Dit vak start in februari. Je past machine learning toe op een eigen dataset en leert de grenzen en risico’s kennen.',
    room: 'nog niet bekend',
    contact: 'aerts@school.example',
    topics: ['Machine learning', 'Datasets', 'Ethiek'],
  },
}

export const deadlineDetails = {
  d1: {
    description:
      'Lever de wireframes van je dashboard in als één PDF. Elke pagina heeft een titel, de navigatie en een korte toelichting bij de keuzes.',
    effort: 6,
    steps: [
      'Schets de zes belangrijkste schermen',
      'Werk de navigatie uit',
      'Schrijf bij elk scherm één zin toelichting',
      'Exporteer alles als pdf',
    ],
  },
  d2: {
    description:
      'Een oefening van twee uur tijdens de les. Neem je laptop mee en zorg dat je ontwikkelomgeving werkt.',
    effort: 2,
    steps: [
      'Installeer de ontwikkelomgeving',
      'Oefen met de voorbeeldopdracht',
      'Lees de opgave vooraf',
    ],
  },
  d3: {
    description:
      'Maak het formulier uit het labo: labels, validatie en foutmeldingen die duidelijk zeggen wat er mis is en hoe je het herstelt.',
    effort: 4,
    steps: [
      'Bouw het formulier met echte labels',
      'Voeg validatie toe',
      'Test met alleen het toetsenbord',
      'Lever in op Leho',
    ],
  },
  d4: {
    description:
      'Beschrijf je API in OpenAPI: routes, parameters, antwoorden en een voorbeeld per route.',
    effort: 5,
    steps: [
      'Lijst alle routes op',
      'Beschrijf de parameters',
      'Voeg voorbeelden toe',
      'Valideer het bestand',
    ],
  },
  d5: {
    description:
      'Schrijf met je team het verslag van sprint 2: wat lukte, wat niet en wat doen we anders.',
    effort: 3,
    steps: [
      'Verzamel de punten van het team',
      'Schrijf de eerste versie',
      'Laat een teamgenoot nalezen',
    ],
  },
  d6: {
    description:
      'Het ontwerp in Figma en het dashboard in React. Het Figma-bestand lever je in als .fig, de code als zip zonder node_modules.',
    effort: 30,
    steps: [
      'Maak het ontwerp met tokens en components',
      'Bouw het dashboard in React',
      'Controleer contrast en toetsenbord',
      'Schrijf de README',
      'Lever in op Leho',
    ],
  },
  d7: {
    description:
      'Een korte reflectie over je aanpak van het project: wat lukte, wat leerde je en wat doe je volgende keer anders.',
    effort: 2,
    steps: ['Schrijf de reflectie', 'Dien in'],
  },
  d8: {
    description: 'Het labo over toegankelijkheid: toetsenbord, contrast en een schermlezer.',
    effort: 3,
    steps: ['Maak het labo', 'Lever in'],
  },
}

export const examDetails = {
  e1: {
    prep: [
      'Hoofdstuk 1 tot en met 5 doornemen',
      'Twee oefenexamens maken',
      'Live coding oefenen met een timer',
    ],
    note: 'Breng je studentenkaart mee. Een laptop mag niet.',
  },
  e2: {
    prep: [
      'De twee CSS-features hardop uitleggen',
      'Figma en code naast elkaar kunnen tonen',
      'De cursusvragen overlopen',
    ],
    note: 'Je toont je eigen werk en beantwoordt vragen. Er is geen AI tijdens het mondeling.',
  },
  e3: {
    prep: [
      'De demo op een verse database doorlopen',
      'Per flow weten waarom je ze toont',
      'Vragen over je code voorbereiden',
    ],
    note: 'Je verdedigt je project in twintig minuten. Zorg dat alles lokaal draait.',
  },
  e4: {
    prep: [
      'De presentatie afspreken met het team',
      'De demo repeteren',
      'De laatste sprint afronden',
    ],
    note: 'Elk teamlid vertelt een deel. De volgorde spreek je vooraf af.',
  },
}

// Wie je een bericht kan sturen (docenten van je lopende vakken en de administratie)
export const recipients = [
  {
    id: 'peeters',
    name: 'Dhr. Peeters',
    role: 'Interaction Design en Advanced Full Stack Development',
  },
  { id: 'vermeulen', name: 'Mevr. Vermeulen', role: 'Back-End Development' },
  { id: 'jacobs', name: 'Mevr. Jacobs', role: 'Team Project' },
  { id: 'secretariaat', name: 'Studentensecretariaat', role: 'Administratie' },
]

export const agendaEventTypes = ['Les', 'Labo', 'Examen', 'Studie']
