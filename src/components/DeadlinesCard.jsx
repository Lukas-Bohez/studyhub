import { useState } from 'react'
import { paths } from '../router.js'
import AppLink from './AppLink.jsx'
import Icon from './Icon.jsx'
import Panel from './Panel.jsx'
import StatusChip from './StatusChip.jsx'
import './Lists.css'

export default function DeadlinesCard({ deadlines, courses, query, matches }) {
  const [courseId, setCourseId] = useState('all')

  // Enkel vakken waarvoor er een deadline bestaat, zodat de filter nooit een lege keuze toont.
  const options = courses.filter((course) =>
    deadlines.some((deadline) => deadline.courseId === course.id),
  )

  const visible = deadlines.filter(
    (deadline) =>
      (courseId === 'all' || deadline.courseId === courseId) &&
      matches(query, deadline.title, deadline.course),
  )

  return (
    <Panel
      id="opdrachten"
      title="Deadlines"
      aside={
        <div className="select">
          <label className="sr-only" htmlFor="deadline-filter">
            Filter deadlines op vak
          </label>
          <select
            id="deadline-filter"
            className="select__input"
            value={courseId}
            onChange={(event) => setCourseId(event.target.value)}
          >
            <option value="all">Alle vakken</option>
            {options.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
          <Icon name="chevron" className="select__icon" size={20} />
        </div>
      }
    >
      <p className="sr-only" aria-live="polite">
        {visible.length} deadlines getoond
      </p>
      {visible.length ? (
        <ul className="rows">
          {visible.map((deadline) => (
            <li key={deadline.id} className="deadline">
              <div className="deadline__text">
                <h3 className="deadline__title">
                  <AppLink to={paths.opdracht(deadline.id)} className="stretched-link">
                    {deadline.title}
                  </AppLink>
                </h3>
                <p className="deadline__meta">
                  {deadline.course} · {deadline.due}
                </p>
              </div>
              <StatusChip status={deadline.status} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="panel__empty">Geen deadlines gevonden voor deze keuze.</p>
      )}
    </Panel>
  )
}
