import { useViewState } from '../../../router.js'
import { courses } from '../../../data.js'
import CourseCard from '../../../components/dashboard/CourseCard/CourseCard.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import './CoursesPage.css'

const SECTIONS = [
  { tab: 'lopend', title: 'Lopend' },
  { tab: 'aankomend', title: 'Aankomend · semester 2' },
  { tab: 'gearchiveerd', title: 'Gearchiveerd · afgerond' },
]

const YEARS = [
  { id: 'all', label: 'Alle vakken' },
  { id: 2, label: 'Tweede jaar' },
  { id: 3, label: 'Derde jaar' },
]

const SORTS = {
  naam: { label: 'Sorteer op naam', compare: (a, b) => a.name.localeCompare(b.name, 'nl') },
  voortgang: { label: 'Sorteer op voortgang', compare: (a, b) => b.progress - a.progress },
}

export default function CoursesPage({ query, matches }) {
  const [year, setYear] = useViewState('all')
  const [sort, setSort] = useViewState('naam')

  const visible = courses
    .filter(
      (course) =>
        (year === 'all' || course.year === year) && matches(query, course.name, course.teacher),
    )
    .sort(SORTS[sort].compare)

  return (
    <>
      <div className="toolbar">
        <div className="tabs" role="group" aria-label="Filter op jaar">
          {YEARS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tab"
              aria-pressed={item.id === year}
              onClick={() => setYear(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="select">
          <label className="sr-only" htmlFor="course-sort">
            Sorteren
          </label>
          <select
            id="course-sort"
            className="select__input"
            defaultValue="naam"
            onChange={(event) => setSort(event.target.value)}
          >
            {Object.entries(SORTS).map(([id, item]) => (
              <option key={id} value={id}>
                {item.label}
              </option>
            ))}
          </select>
          <Icon name="chevron" className="select__icon" size={20} />
        </div>
      </div>

      {SECTIONS.map((section) => {
        const items = visible.filter((course) => course.tab === section.tab)
        if (!items.length) return null
        return (
          <section
            key={section.tab}
            className="course-group"
            data-view-panel
            style={{ '--view-panel': `courses-${section.tab}` }}
            aria-labelledby={`group-${section.tab}`}
          >
            <h2 id={`group-${section.tab}`} className="course-group__title">
              {section.title} · {items.length} {items.length === 1 ? 'vak' : 'vakken'}
            </h2>
            <ul className="course-group__list">
              {items.map((course) => (
                <li key={course.id} className="course-group__item">
                  <CourseCard course={course} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      {visible.length === 0 ? (
        <p className="panel__empty" data-view-panel>Geen vakken gevonden voor deze keuze.</p>
      ) : null}
    </>
  )
}
