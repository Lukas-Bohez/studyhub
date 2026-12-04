import { useRef, useState } from 'react'
import { paths, updateView } from '../../../router.js'
import AppLink from '../../navigation/AppLink/AppLink.jsx'
import Icon from '../../ui/Icon/Icon.jsx'
import Panel from '../../layout/Panel/Panel.jsx'
import StatusChip from '../../ui/StatusChip/StatusChip.jsx'
import '../../../styles/Lists.css'

export default function DeadlinesCard({ deadlines, courses, query, matches }) {
  const [{ courseId, animateEntry }, setFilter] = useState({ courseId: 'all', animateEntry: false })
  const requestedCourse = useRef('all')

  function selectCourse(nextCourseId) {
    requestedCourse.current = nextCourseId
    updateView((nativeTransition) => {
      if (requestedCourse.current === nextCourseId) {
        setFilter({ courseId: nextCourseId, animateEntry: !nativeTransition })
      }
    }, 'deadline-filter')
  }

  // Enkel vakken waarvoor er een deadline bestaat, zodat de filter nooit een lege keuze toont.
  const options = courses.filter((course) =>
    deadlines.some((deadline) => deadline.courseId === course.id),
  )

  const visible = deadlines.filter(
    (deadline) =>
      (courseId === 'all' || deadline.courseId === courseId) &&
      matches(query, deadline.title, deadline.course),
  )
  const resultCount =
    visible.length === deadlines.length
      ? `${visible.length} ${visible.length === 1 ? 'deadline' : 'deadlines'}`
      : `${visible.length} van ${deadlines.length} deadlines`

  return (
    <Panel id="opdrachten" title="Deadlines">
      <div className="deadline-filter">
        <label htmlFor="deadline-filter">Vak</label>
        <div className="select">
          <select
            id="deadline-filter"
            className="select__input"
            defaultValue="all"
            onChange={(event) => selectCourse(event.target.value)}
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
      </div>
      <div className="deadline-results">
        <p className="deadline-results__count" role="status">
          {resultCount}
        </p>
        <div key={courseId} data-enter={animateEntry ? '' : undefined}>
          {visible.length ? (
            <ul className="rows rows--deadlines">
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
        </div>
      </div>
    </Panel>
  )
}
