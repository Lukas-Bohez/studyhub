import { courses, exams } from '../data.js'
import { matchesAll } from '../format.js'
import { paths } from '../router.js'
import AppLink from '../components/AppLink.jsx'
import Panel from '../components/Panel.jsx'
import StatusChip from '../components/StatusChip.jsx'
import './Screens.css'

// Zoeken in alles tegelijk: vakken, opdrachten, berichten en examens. Elk resultaat is een link naar zijn scherm.
export default function SearchPage({ query, tasks, messages }) {
  const q = query.trim()
  if (!q) {
    return (
      <div className="screen">
        <p className="panel__empty">
          Typ in de zoekbalk bovenaan wat je zoekt en druk op Enter. De sneltoets “/” brengt je naar
          de zoekbalk.
        </p>
      </div>
    )
  }

  const groups = [
    {
      id: 'vakken',
      title: 'Vakken',
      items: courses
        .filter((course) => matchesAll(q, course.name, course.teacher))
        .map((course) => ({
          id: course.id,
          to: paths.vak(course.id),
          title: course.name,
          text: `${course.teacher} · ${course.moment}`,
        })),
    },
    {
      id: 'opdrachten',
      title: 'Opdrachten',
      items: tasks
        .filter((task) => matchesAll(q, task.title, task.course))
        .map((task) => ({
          id: task.id,
          to: paths.opdracht(task.id),
          title: task.title,
          text: `${task.course} · ${task.due}`,
          status: task.status,
        })),
    },
    {
      id: 'berichten',
      title: 'Berichten',
      items: messages
        .filter((message) => matchesAll(q, message.subject, message.sender, message.body.join(' ')))
        .map((message) => ({
          id: message.id,
          to: paths.bericht(message.id),
          title: message.subject,
          text: `${message.sender} · ${message.when}`,
        })),
    },
    {
      id: 'examens',
      title: 'Examens',
      items: exams
        .filter((exam) => matchesAll(q, exam.title, exam.meta))
        .map((exam) => ({
          id: exam.id,
          to: '/examens',
          title: exam.title,
          text: `${exam.day} ${exam.month} · ${exam.meta}`,
        })),
    },
  ]
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <div className="screen">
      <p className="panel__meta" aria-live="polite">
        {total} {total === 1 ? 'resultaat' : 'resultaten'} voor “{q}”
      </p>
      {total === 0 ? (
        <p className="panel__empty">Niets gevonden. Probeer een ander woord of minder woorden.</p>
      ) : (
        groups
          .filter((group) => group.items.length)
          .map((group) => (
            <Panel
              key={group.id}
              id={`zoek-${group.id}`}
              title={`${group.title} · ${group.items.length}`}
            >
              <ul className="notice-list">
                {group.items.map((item) => (
                  <li key={item.id} className="entry">
                    <h3 className="entry__title">
                      <AppLink to={item.to} className="stretched-link">
                        {item.title}
                      </AppLink>
                    </h3>
                    <span className="entry__text">{item.text}</span>
                    {item.status ? <StatusChip status={item.status} /> : null}
                  </li>
                ))}
              </ul>
            </Panel>
          ))
      )}
    </div>
  )
}
