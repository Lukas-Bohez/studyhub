import { useRef, useState } from 'react'
import { courses, deadlineStatusLabel, scores } from '../../../data.js'
import { paths, updateView } from '../../../router.js'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import StatTile from '../../../components/dashboard/StatTile/StatTile.jsx'
import StatusChip from '../../../components/ui/StatusChip/StatusChip.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import './AssignmentsPage.css'

const STATUS_OPTIONS = [
  { id: 'all', label: 'Alle statussen' },
  ...Object.entries(deadlineStatusLabel).map(([id, label]) => ({ id, label })),
]

export default function AssignmentsPage({ query, matches, tasks }) {
  const deadlines = tasks
  const [{ courseId, status, animateEntry }, setFilters] = useState({
    courseId: 'all',
    status: 'all',
    animateEntry: false,
  })
  // De keuzelijsten volgen invoer direct. De resultaten wisselen bij de volgende snapshot.
  const requestedFilters = useRef({ courseId: 'all', status: 'all' })

  function selectFilter(name, value) {
    const next = { ...requestedFilters.current, [name]: value }
    requestedFilters.current = next
    updateView((nativeTransition) => {
      if (requestedFilters.current === next) {
        setFilters({ ...next, animateEntry: !nativeTransition })
      }
    }, 'deadline-filter')
  }

  const open = deadlines.filter((deadline) => deadline.status !== 'done')
  const late = deadlines.filter((deadline) => deadline.status === 'late')
  const done = deadlines.filter((deadline) => deadline.status === 'done')
  const nextTask = deadlines.find((deadline) => deadline.status === 'todo')
  const average = Math.round(scores.reduce((sum, item) => sum + item.semester, 0) / scores.length)

  const courseOptions = courses.filter((course) =>
    deadlines.some((deadline) => deadline.courseId === course.id),
  )

  const visible = deadlines.filter(
    (deadline) =>
      (courseId === 'all' || deadline.courseId === courseId) &&
      (status === 'all' || deadline.status === status) &&
      matches(query, deadline.title, deadline.course),
  )

  return (
    <>
      <section className="grid-stats" aria-label="Samenvatting van opdrachten">
        <StatTile
          accent="orange"
          icon="tasks"
          label="Open deadlines"
          value={String(open.length)}
          hint={`waarvan ${late.length} te laat`}
          hover
        />
        <StatTile
          accent="teal"
          icon="clock"
          label="Volgende deadline"
          value={nextTask ? nextTask.due.split(', ')[0].split(' ').slice(1).join(' ') : '–'}
          hint={nextTask ? nextTask.title : 'niets meer open'}
          hover
        />
        <StatTile
          accent="green"
          icon="tasks"
          label="Ingediend"
          value={String(done.length)}
          hint="op tijd afgeleverd"
          hover
        />
        <StatTile
          accent="brand"
          icon="chart"
          label="Gemiddelde punten"
          value={`${average}%`}
          hint="doel 70%"
          hover
        />
      </section>

      <div className="toolbar">
        <p className="panel__meta" aria-live="polite">
          {visible.length} van {deadlines.length} opdrachten getoond
        </p>
        <div className="toolbar__filters">
          <div className="select">
            <label className="sr-only" htmlFor="assignment-course">
              Filter op vak
            </label>
            <select
              id="assignment-course"
              className="select__input"
              defaultValue="all"
              onChange={(event) => selectFilter('courseId', event.target.value)}
            >
              <option value="all">Alle vakken</option>
              {courseOptions.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
            <Icon name="chevron" className="select__icon" size={20} />
          </div>
          <div className="select">
            <label className="sr-only" htmlFor="assignment-status">
              Filter op status
            </label>
            <select
              id="assignment-status"
              className="select__input"
              defaultValue="all"
              onChange={(event) => selectFilter('status', event.target.value)}
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <Icon name="chevron" className="select__icon" size={20} />
          </div>
          <AppLink to="/opdrachten/nieuw" className="button button--primary">
            <Icon name="plus" size={20} />
            Nieuwe opdracht
          </AppLink>
        </div>
      </div>

      <div className="deadline-results">
        <div key={courseId + ':' + status} data-enter={animateEntry ? '' : undefined}>
          {visible.length ? (
            <div className="table-card">
              <table className="table">
                <caption className="sr-only">Opdrachten met vak, deadline en status</caption>
                <thead>
                  <tr>
                    <th scope="col">Opdracht</th>
                    <th scope="col">Vak</th>
                    <th scope="col">Deadline</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((deadline) => (
                    <tr key={deadline.id}>
                      <th scope="row" className="table__title">
                        <AppLink to={paths.opdracht(deadline.id)}>{deadline.title}</AppLink>
                      </th>
                      <td data-label="Vak">{deadline.course}</td>
                      <td data-label="Deadline">{deadline.due}</td>
                      <td data-label="Status">
                        <StatusChip status={deadline.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="panel__empty">Geen opdrachten gevonden voor deze keuze.</p>
          )}
        </div>
      </div>
    </>
  )
}
