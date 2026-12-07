import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  agenda as todayAgenda,
  courseDetails,
  courses,
  deadlineDetails,
  deadlines as initialDeadlines,
  exams,
  goals as initialGoals,
  messages as initialMessages,
  navItems,
  recipients,
  scoreTarget as defaultScoreTarget,
  student as initialStudent,
  TODAY_DAY,
  weekEvents as initialEvents,
} from './data.js'
import { formatDue, initialsOf, isPast, matchesAll } from './format.js'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { inNativeViewUpdate, paths, SCREENS, updateView, usePageRoute, useViewNavigate } from './router.js'
import Sidebar from './components/layout/Sidebar/Sidebar.jsx'
import Topbar from './components/layout/Topbar/Topbar.jsx'
import Toast from './components/feedback/Toast/Toast.jsx'
import OverviewPage from './pages/main-dashboard/Overview/OverviewPage.jsx'
import CoursesPage from './pages/sub-dashboards/Courses/CoursesPage.jsx'
import CourseDetailPage from './pages/details/CourseDetail/CourseDetailPage.jsx'
import AgendaPage from './pages/sub-dashboards/Agenda/AgendaPage.jsx'
import NewEventPage from './pages/forms/NewEvent/NewEventPage.jsx'
import AssignmentsPage from './pages/sub-dashboards/Assignments/AssignmentsPage.jsx'
import AssignmentDetailPage from './pages/details/AssignmentDetail/AssignmentDetailPage.jsx'
import NewAssignmentPage from './pages/forms/NewAssignment/NewAssignmentPage.jsx'
import ResultsPage from './pages/sub-dashboards/Results/ResultsPage.jsx'
import MessagesPage from './pages/sub-dashboards/Messages/MessagesPage.jsx'
import NewMessagePage from './pages/forms/NewMessage/NewMessagePage.jsx'
import PlanningPage from './pages/sub-dashboards/Planning/PlanningPage.jsx'
import ExamsPage from './pages/sub-dashboards/Exams/ExamsPage.jsx'
import NotificationsPage from './pages/sub-dashboards/Notifications/NotificationsPage.jsx'
import ProfilePage from './pages/account/Profile/ProfilePage.jsx'
import SearchPage from './pages/support/Search/SearchPage.jsx'
import HelpPage from './pages/support/Help/HelpPage.jsx'
import SettingsPage from './pages/account/Settings/SettingsPage.jsx'
import LoggedOutPage from './pages/account/LoggedOut/LoggedOutPage.jsx'
import NotFoundPage from './pages/support/NotFound/NotFoundPage.jsx'

// Filter voor de lijsten op de pagina zelf (vakken, opdrachten, agenda): alle woorden moeten voorkomen.
const matches = (query, ...fields) => matchesAll(query, ...fields)

const defaultPrefs = {
  compact: false,
  reduceMotion: false,
  slowMotion: false,
  notifyDeadlines: true,
  notifyMessages: true,
  characterShortcuts: true,
}

// Een deadline uit data.js krijgt zijn beschrijving, stappen en notities erbij.
const withDetails = (deadline) => {
  const detail = deadlineDetails[deadline.id]
  const done = deadline.status === 'done'
  return {
    ...deadline,
    description: detail.description,
    effort: detail.effort,
    notes: '',
    steps: detail.steps.map((text, index) => ({ id: `${deadline.id}-s${index}`, text, done })),
  }
}

const todayText = 'vrijdag 30 oktober'
const scoreTargetKey = 'studyhub.scoreTarget'
const motionPrefsKey = 'studyhub.motion'
const prefersDark = '(prefers-color-scheme: dark)'

function readMotionPrefs() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(motionPrefsKey))
    return {
      ...defaultPrefs,
      reduceMotion: saved?.reduceMotion === true,
      slowMotion: saved?.slowMotion === true,
    }
  } catch {
    return defaultPrefs
  }
}

function readScoreTarget() {
  try {
    const saved = window.localStorage.getItem(scoreTargetKey)
    const value = Number(saved)
    if (saved !== null && Number.isInteger(value) && value >= 0 && value <= 100) return value
  } catch {
    // De instelling blijft beschikbaar binnen de sessie als opslag geblokkeerd is.
  }
  return defaultScoreTarget
}

export default function App() {
  const route = usePageRoute()
  const { pathname, search } = useLocation()
  const navigate = useViewNavigate()
  const [query, setQuery] = useState(route.query.q ?? '')
  const [scoreTarget, setScoreTarget] = useState(readScoreTarget)
  // null = volg het besturingssysteem; 'light' of 'dark' = eigen keuze van de gebruiker
  const [theme, setTheme] = useState(null)
  const [themeBop, setThemeBop] = useState(0)
  const requestedTheme = useRef(theme)
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(prefersDark).matches)
  const [prefs, setPrefs] = useState(readMotionPrefs)
  const [profile, setProfile] = useState({
    name: initialStudent.name,
    email: initialStudent.email,
    phone: '',
    track: initialStudent.track,
  })
  const [tasks, setTasks] = useState(() => initialDeadlines.map(withDetails))
  const [goals, setGoals] = useState(initialGoals)
  const [messages, setMessages] = useState(initialMessages)
  const [events, setEvents] = useState(initialEvents)
  const [readNotifications, setReadNotifications] = useState([])
  const [prepDone, setPrepDone] = useState({})
  const [loggedIn, setLoggedIn] = useState(true)
  const [toast, setToast] = useState('')
  const { reduceMotion, slowMotion } = prefs
  const routeKey = `${pathname}${search}|${loggedIn}`

  useEffect(() => {
    try {
      window.localStorage.setItem(scoreTargetKey, String(scoreTarget))
    } catch {
      // De huidige waarde blijft beschikbaar via React.
    }
  }, [scoreTarget])

  useEffect(() => {
    try {
      window.localStorage.setItem(motionPrefsKey, JSON.stringify({ reduceMotion, slowMotion }))
    } catch {
      // De huidige waarde blijft beschikbaar via React.
    }
  }, [reduceMotion, slowMotion])

  useEffect(() => {
    const media = window.matchMedia(prefersDark)
    const onChange = (event) => setSystemDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  // Voorkeuren komen als data-attributen op <html>; tokens.css en global.css doen de rest.
  useLayoutEffect(() => {
    const root = document.documentElement
    if (theme) root.dataset.theme = theme
    else delete root.dataset.theme
    root.dataset.density = prefs.compact ? 'compact' : 'comfortable'
    const motion = prefs.slowMotion ? 'slow' : 'full'
    root.dataset.motion = prefs.reduceMotion ? 'reduced' : motion
  }, [theme, prefs])

  const isDark = theme ? theme === 'dark' : systemDark
  const changeTheme = (next, control, bop = false) => {
    if (requestedTheme.current === next) return
    requestedTheme.current = next
    const root = document.documentElement
    const { left, top, width, height } = control.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.toggleAttribute('data-theme-bop', bop)
    root.style.setProperty('--theme-origin', `${x}px ${y}px`)
    root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`)
    updateView(() => {
      if (requestedTheme.current !== next) return
      setTheme(next)
      if (bop) setThemeBop((value) => value + 1)
    }, 'theme')
  }
  const toggleTheme = (event) => {
    const current = requestedTheme.current
    const dark = current === null ? systemDark : current === 'dark'
    changeTheme(dark ? 'light' : 'dark', event.currentTarget, true)
  }
  const student = useMemo(
    () => ({
      ...initialStudent,
      name: profile.name,
      firstName: profile.name.split(' ')[0],
      initials: initialsOf(profile.name),
      email: profile.email,
      track: profile.track,
    }),
    [profile],
  )

  // ---------- afgeleide gegevens ----------
  const inbox = messages.filter((message) => !message.sent)
  const unread = inbox.filter((message) => !message.read).length
  const openTasks = tasks.filter((task) => task.status !== 'done')
  const lateCount = tasks.filter((task) => task.status === 'late').length
  const doneGoals = goals.filter((goal) => goal.done).length

  // Wat de bel meldt: afgeleid uit de rest van de gegevens, zodat het nooit verschilt van de pagina's zelf.
  const notifications = useMemo(() => {
    const list = []
    const deadlineTasks = prefs.notifyDeadlines
      ? tasks.filter((task) => task.reminder !== false)
      : []
    const receivedMessages = prefs.notifyMessages ? messages : []
    deadlineTasks
      .filter((task) => task.status === 'late')
      .forEach((task) =>
        list.push({
          id: `late-${task.id}`,
          kind: 'Te laat',
          text: `${task.title} had af moeten zijn (${task.due}).`,
          to: paths.opdracht(task.id),
        }),
      )
    deadlineTasks
      .filter((task) => task.status === 'todo')
      .slice(0, 2)
      .forEach((task) =>
        list.push({
          id: `soon-${task.id}`,
          kind: 'Deadline',
          text: `${task.title}: ${task.due}.`,
          to: paths.opdracht(task.id),
        }),
      )
    receivedMessages
      .filter((message) => !message.sent && !message.read)
      .forEach((message) =>
        list.push({
          id: `msg-${message.id}`,
          kind: 'Bericht',
          text: `${message.sender}: ${message.subject}`,
          to: paths.bericht(message.id),
        }),
      )
    list.push({
      id: 'exam-rooster',
      kind: 'Examen',
      text: 'Je eerste examen is Back-End Development op 12 januari.',
      to: '/examens',
    })
    return list.map((item) => ({ ...item, read: readNotifications.includes(item.id) }))
  }, [tasks, messages, readNotifications, prefs.notifyDeadlines, prefs.notifyMessages])
  const unreadNotifications = notifications.filter((item) => !item.read).length

  // "Vandaag": de vaste lessen plus de afspraken die je zelf voor vandaag toevoegde.
  const todayItems = useMemo(() => {
    const added = events
      .filter((event) => event.day === TODAY_DAY && event.added)
      .map((event) => ({
        id: event.id,
        start: event.start,
        end: event.end,
        title: event.title,
        place: event.place,
        type: event.type,
      }))
    return [...todayAgenda, ...added].sort((a, b) => a.start.localeCompare(b.start))
  }, [events])

  // ---------- acties ----------
  const notify = useCallback((text) => setToast(text), [])
  const clearToast = useCallback(() => setToast(''), [])

  const toggleGoal = (id) =>
    setGoals((current) =>
      current.map((goal) => (goal.id === id ? { ...goal, done: !goal.done } : goal)),
    )
  const addGoal = (label) => {
    setGoals((current) => [...current, { id: `g${Date.now()}`, label, done: false }])
    notify('Weekdoel toegevoegd')
  }
  const removeGoal = (id) => {
    setGoals((current) => current.filter((goal) => goal.id !== id))
    notify('Weekdoel verwijderd')
  }

  // Stabiele functie: MessagesPage gebruikt hem in een effect dat alleen bij een nieuwe ?open= mag lopen.
  const markRead = useCallback(
    (id) =>
      setMessages((current) =>
        current.some((message) => message.id === id && !message.read)
          ? current.map((message) => (message.id === id ? { ...message, read: true } : message))
          : current,
      ),
    [],
  )
  const markUnread = (id) => {
    setMessages((current) =>
      current.map((message) => (message.id === id ? { ...message, read: false } : message)),
    )
    notify('Gemarkeerd als ongelezen')
  }
  const sendMessage = ({ toId, subject, body, copy, attachment }) => {
    const to = recipients.find((recipient) => recipient.id === toId)
    const id = `m${Date.now()}`
    const sent = {
      id,
      initials: initialsOf(to.name),
      sender: to.name,
      role: to.role,
      time: 'nu',
      when: 'Vandaag',
      read: true,
      sent: true,
      subject,
      body: body.split(/\n+/).filter(Boolean),
      attachment,
    }
    const inboxCopy = {
      ...sent,
      id: `${id}-kopie`,
      initials: student.initials,
      sender: student.name,
      role: 'Kopie aan jezelf',
      sent: false,
    }
    setMessages((current) => (copy ? [sent, inboxCopy, ...current] : [sent, ...current]))
    notify(copy ? 'Opgeslagen in Verzonden en Postvak IN' : 'Opgeslagen in Verzonden')
    navigate(`/berichten?open=${id}&map=verzonden`)
  }

  const setTaskStatus = (id, status) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status,
              steps:
                status === 'done'
                  ? task.steps.map((step) => ({ ...step, done: true }))
                  : task.steps,
            }
          : task,
      ),
    )
    notify(status === 'done' ? 'Opdracht ingediend' : 'Opdracht weer open gezet')
  }
  const toggleStep = (taskId, stepId) =>
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? {
              ...task,
              steps: task.steps.map((step) =>
                step.id === stepId ? { ...step, done: !step.done } : step,
              ),
            }
          : task,
      ),
    )
  const setTaskNotes = (id, notes) =>
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, notes } : task)))
  const addTask = ({ title, courseId, date, time, description, priority, started, reminder }) => {
    const course = courses.find((item) => item.id === courseId)
    const id = `d${Date.now()}`
    const status = isPast(date, time) ? 'late' : 'todo'
    setTasks((current) => [
      ...current,
      {
        id,
        title,
        courseId,
        course: course.name,
        due: formatDue(date, time),
        status,
        description: description || 'Geen beschrijving.',
        effort: 2,
        priority,
        reminder,
        notes: '',
        steps: [{ id: `${id}-s0`, text: 'Begin eraan', done: started }],
      },
    ])
    notify('Opdracht toegevoegd')
    navigate(paths.opdracht(id))
  }
  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id))
    notify('Opdracht verwijderd')
    navigate('/opdrachten')
  }

  const addEvent = ({ title, type, day, start, end, place }) => {
    setEvents((current) => [
      ...current,
      {
        id: `w${Date.now()}`,
        day,
        start,
        end,
        title,
        place: place || 'nog te kiezen',
        type,
        added: true,
      },
    ])
    notify('Afspraak toegevoegd aan je agenda')
    navigate('/agenda')
  }

  const saveProfile = (next) => {
    setProfile(next)
    notify('Profiel opgeslagen')
  }
  const setPref = (key, value) => setPrefs((current) => ({ ...current, [key]: value }))
  const togglePrep = (examId, index) =>
    setPrepDone((current) => ({
      ...current,
      [`${examId}-${index}`]: !current[`${examId}-${index}`],
    }))
  const readNotification = (id) =>
    setReadNotifications((current) => (current.includes(id) ? current : [...current, id]))
  const readAllNotifications = () => {
    setReadNotifications(notifications.map((item) => item.id))
    notify('Alle meldingen gelezen')
  }

  const logout = () => navigate('/uitgelogd', { update: () => setLoggedIn(false) })
  const login = () => navigate('/', {
    update: () => {
      setLoggedIn(true)
      notify(`Welkom terug, ${student.firstName}`)
    },
  })

  // ---------- titel en ondertitel per scherm ----------
  const course = courses.find((item) => item.id === route.params.id)
  const task = tasks.find((item) => item.id === route.params.id)
  const lateText = lateCount ? `, ${lateCount} te laat` : ''
  const META = {
    overzicht: {
      title: `Goeiemorgen, ${student.firstName}`,
      subtitle: `${todayText} · ${openTasks.length} open deadlines${lateText}`,
    },
    vakken: {
      title: 'Vakken',
      subtitle: `${courses.filter((c) => c.tab === 'lopend').length} lopende vakken · ${courses.filter((c) => c.tab === 'aankomend').length} aankomend · ${courses.filter((c) => c.tab === 'gearchiveerd').length} afgerond`,
    },
    vak: {
      title: course?.name ?? 'Vak niet gevonden',
      subtitle: course
        ? `${course.teacher} · ${course.moment} · ${course.ects} ECTS`
        : 'Dit vak bestaat niet',
    },
    agenda: { title: 'Agenda', subtitle: 'Week 44 · 26 oktober tot 30 oktober' },
    'agenda-nieuw': {
      title: 'Nieuwe afspraak',
      subtitle: 'Voeg een les, labo, examen of studiemoment toe',
    },
    opdrachten: {
      title: 'Opdrachten',
      subtitle: `${openTasks.length} open deadlines${lateText} · ${tasks.length - openTasks.length} ingediend`,
    },
    opdracht: {
      title: task?.title ?? 'Opdracht niet gevonden',
      subtitle: task ? `${task.course} · ${task.due}` : 'Deze opdracht bestaat niet (meer)',
    },
    'opdracht-nieuw': { title: 'Nieuwe opdracht', subtitle: 'Noteer een taak met een deadline' },
    resultaten: { title: 'Resultaten', subtitle: `Semester 1 · doel ${scoreTarget}%` },
    berichten: {
      title: 'Berichten',
      subtitle: `${unread} ongelezen · ${inbox.length} berichten ontvangen`,
    },
    'bericht-nieuw': {
      title: 'Nieuw bericht',
      subtitle: 'Stuur een docent of de administratie een bericht',
    },
    planning: {
      title: 'Studieplanning',
      subtitle: `Week 44 · ${doneGoals} van ${goals.length} weekdoelen gedaan`,
    },
    examens: { title: 'Examens', subtitle: `${exams.length} examens in januari` },
    meldingen: {
      title: 'Meldingen',
      subtitle: `${unreadNotifications} ongelezen · ${notifications.length} in totaal`,
    },
    profiel: { title: 'Profiel', subtitle: `${student.number} · ${student.track}` },
    zoeken: {
      title: 'Zoeken',
      subtitle: route.query.q
        ? `Resultaten voor “${route.query.q}”`
        : 'Typ in de zoekbalk wat je zoekt',
    },
    help: { title: 'Help', subtitle: 'Sneltoetsen, kleuren en uitleg' },
    instellingen: { title: 'Instellingen', subtitle: 'Weergave en meldingen' },
    uitgelogd: { title: 'Je bent uitgelogd', subtitle: 'Meld je opnieuw aan om verder te gaan' },
    'niet-gevonden': { title: 'Pagina niet gevonden', subtitle: 'Deze pagina bestaat niet' },
  }
  const meta = META[route.id]

  // Paginatitel en focus: een schermlezer hoort bij elke pagina een nieuwe titel,
  // en het toetsenbord begint bovenaan de nieuwe pagina.
  const previousRoute = useRef(routeKey)
  useLayoutEffect(() => {
    document.title = `${route.id === 'overzicht' ? 'Overzicht' : meta.title} · StudyHub`
    if (previousRoute.current === routeKey) return
    previousRoute.current = routeKey
    document.getElementById('page-title')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)

    const main = document.getElementById('main')
    main?.removeAttribute('data-route-enter')
    if (main && !inNativeViewUpdate()) {
      // Herstart dezelfde CSS-ingang bij browser-terug en in browsers zonder de API.
      main.getBoundingClientRect()
      main.setAttribute('data-route-enter', '')
    }
  }, [route.id, routeKey, meta.title])

  // Sneltoetsen: "/" gaat naar de zoekbalk en "?" naar de help. Ze doen niets zolang je in een veld typt.
  useEffect(() => {
    if (!prefs.characterShortcuts || !loggedIn || route.id === 'uitgelogd') return
    const onKey = (event) => {
      const target = event.target
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      if (
        typing ||
        event.defaultPrevented ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      )
        return
      if (document.querySelector('dialog[open]')) return
      if (event.key === '/') {
        event.preventDefault()
        document.getElementById('search')?.focus()
      } else if (event.key === '?') {
        event.preventDefault()
        navigate('/help')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, prefs.characterShortcuts, loggedIn, route.id])

  const shared = { query, matches }

  // Het scherm bij elke route. De paden staan in router.js (SCREENS); <Routes> hieronder
  // zoekt zelf het scherm dat bij de URL past.
  const pages = {
    overzicht: (
      <OverviewPage
        {...shared}
        agenda={todayItems}
        tasks={tasks}
        goals={goals}
        onToggleGoal={toggleGoal}
        messages={inbox}
        unread={unread}
        openCount={openTasks.length}
        lateCount={lateCount}
        scoreTarget={scoreTarget}
        onScoreTargetChange={setScoreTarget}
      />
    ),
    vakken: <CoursesPage {...shared} />,
    vak: (
      <CourseDetailPage
        course={course}
        detail={courseDetails[route.params.id]}
        tasks={tasks}
        messages={inbox}
        events={events}
      />
    ),
    agenda: <AgendaPage events={events} />,
    'agenda-nieuw': <NewEventPage onAdd={addEvent} today={todayItems} />,
    opdrachten: <AssignmentsPage {...shared} tasks={tasks} />,
    opdracht: (
      <AssignmentDetailPage
        task={task}
        onStatus={setTaskStatus}
        onStep={toggleStep}
        onNotes={setTaskNotes}
        onDelete={deleteTask}
      />
    ),
    'opdracht-nieuw': <NewAssignmentPage onAdd={addTask} tasks={tasks} />,
    resultaten: <ResultsPage scoreTarget={scoreTarget} onScoreTargetChange={setScoreTarget} />,
    berichten: (
      <MessagesPage
        key={`${route.query.map}-${route.query.open}-${route.query.filter}`}
        messages={messages}
        onRead={markRead}
        onUnread={markUnread}
        openId={route.query.open}
        folder={route.query.map}
        initialFilter={route.query.filter}
      />
    ),
    'bericht-nieuw': (
      <NewMessagePage
        messages={messages}
        replyTo={route.query.antwoord}
        forward={route.query.doorsturen}
        onSend={sendMessage}
      />
    ),
    planning: (
      <PlanningPage
        goals={goals}
        onToggleGoal={toggleGoal}
        onAddGoal={addGoal}
        onRemoveGoal={removeGoal}
      />
    ),
    examens: <ExamsPage exams={exams} done={prepDone} onToggle={togglePrep} />,
    meldingen: (
      <NotificationsPage
        items={notifications}
        onRead={readNotification}
        onReadAll={readAllNotifications}
      />
    ),
    profiel: (
      <ProfilePage profile={profile} student={student} onSave={saveProfile} onLogout={logout} />
    ),
    zoeken: <SearchPage query={route.query.q ?? ''} tasks={tasks} messages={inbox} />,
    help: <HelpPage />,
    instellingen: (
      <SettingsPage
        theme={theme}
        onTheme={changeTheme}
        prefs={prefs}
        onPref={setPref}
        onLogout={logout}
      />
    ),
  }

  // Uitgelogd: enkel het aanmeldscherm, zonder zijbalk.
  if (!loggedIn || route.id === 'uitgelogd') {
    return (
      <>
        <LoggedOutPage onLogin={login} firstName={student.firstName} />
        <Toast message={toast} onDone={clearToast} />
      </>
    )
  }

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Ga naar de inhoud
      </a>

      <Sidebar items={navItems} active={route.nav} student={student} unread={unread} />

      <main id="main" className="main" tabIndex={-1}>
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          search={{
            query,
            onQuery: setQuery,
            onSearch: () => navigate(paths.zoek(query.trim())),
            tasks,
            messages: inbox,
          }}
          isDark={isDark}
          themeBop={themeBop}
          onToggleTheme={toggleTheme}
          unread={unreadNotifications}
        />

        <Routes>
          {SCREENS.map((screen) => (
            <Route
              key={screen.id}
              index={screen.path === '/'}
              path={screen.path === '/' ? undefined : screen.path}
              element={pages[screen.id]}
            />
          ))}
          <Route path="/overzicht" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Toast message={toast} onDone={clearToast} />
    </div>
  )
}
