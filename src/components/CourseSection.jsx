import { useState } from 'react'
import { flushSync } from 'react-dom'
import { courseTabs } from '../data.js'
import { canAnimateView } from '../router.js'
import CourseCard from './CourseCard.jsx'
import AppLink from './AppLink.jsx'
import './CourseSection.css'

export default function CourseSection({ courses, query, matches }) {
  const [tab, setTab] = useState('lopend')

  // View transition: de browser maakt een snapshot van de oude lijst, wij zetten de
  // nieuwe lijst in de DOM (flushSync zorgt dat React dat meteen doet), de browser maakt
  // een tweede snapshot en animeert ertussen. Bestaat de API niet, dan wisselen we direct.
  const selectTab = (id) => {
    if (id === tab) return
    if (!canAnimateView()) {
      setTab(id)
      return
    }
    const transition = document.startViewTransition(() => {
      flushSync(() => setTab(id))
    })
    transition.ready.catch(() => {})
  }

  const visible = courses.filter(
    (course) => course.tab === tab && matches(query, course.name, course.teacher),
  )

  return (
    <section id="vakken" className="courses" aria-labelledby="vakken-title">
      <header className="courses__header">
        <h2 id="vakken-title" className="courses__title">
          Mijn vakken
        </h2>
        <div className="tabs" role="group" aria-label="Soort vakken">
          {courseTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tab"
              aria-pressed={item.id === tab}
              onClick={() => selectTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <AppLink to="/vakken" className="panel__link courses__link">
          Alle vakken
        </AppLink>
      </header>

      <ul className="courses__list" aria-live="polite">
        {visible.map((course) => (
          <li key={course.id} className="courses__item">
            <CourseCard course={course} />
          </li>
        ))}
        {visible.length === 0 ? (
          <li className="courses__empty">Geen vakken gevonden voor deze zoekopdracht.</li>
        ) : null}
      </ul>
    </section>
  )
}
