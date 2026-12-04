import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { paths, useViewNavigate } from '../../../router.js'
import AppLink from '../../navigation/AppLink/AppLink.jsx'
import Icon from '../../ui/Icon/Icon.jsx'
import './Sidebar.css'

function NavLink({ item, active, unread }) {
  const navigate = useViewNavigate()
  return (
    <li className="sidebar__item" data-mobile-hidden={item.mobileHidden}>
      <Link
        className="nav-link"
        to={paths.van(item.id)}
        aria-current={item.id === active ? 'page' : undefined}
        onClick={(event) => {
          // Gewone klik: React Router met view transition. Middelklik, Ctrl+klik e.d. blijven native.
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
          )
            return
          event.preventDefault()
          if (item.id !== active) navigate(paths.van(item.id))
        }}
      >
        <Icon name={item.icon} />
        <span className="nav-link__text">
          <span className="nav-link__full">{item.label}</span>
          {/* Op mobiel past een korter woord in de tabbalk. display:none verbergt het andere label ook voor schermlezers. */}
          {item.shortLabel ? <span className="nav-link__short">{item.shortLabel}</span> : null}
        </span>
        {item.id === 'berichten' && unread > 0 ? (
          <span className="nav-link__badge">
            {unread}
            <span className="sr-only"> ongelezen</span>
          </span>
        ) : null}
      </Link>
    </li>
  )
}

// Op desktop is dit de zijbalk, op mobiel dezelfde <nav> als tabbalk onderaan (CSS).
// De items zijn echte links naar pagina's (/vakken). De actieve staat staat in aria-current="page"
// en wordt met een achtergrondvlak en zwaardere tekst getoond.
export default function Sidebar({ items, active, student, unread }) {
  const sidebarRef = useRef(null)
  useEffect(() => {
    const sidebar = sidebarRef.current
    const root = document.documentElement
    const measure = () =>
      root.style.setProperty('--mobile-nav-height', `${sidebar.getBoundingClientRect().height}px`)
    const observer = new ResizeObserver(measure)
    observer.observe(sidebar)
    measure()
    return () => {
      observer.disconnect()
      root.style.removeProperty('--mobile-nav-height')
    }
  }, [])

  const main = items.filter((item) => !item.bottom)
  const bottom = items.filter((item) => item.bottom)

  return (
    <aside className="sidebar" ref={sidebarRef}>
      <div className="sidebar__brand">
        <span className="sidebar__logo" aria-hidden="true">
          S
        </span>
        <span className="sidebar__name">StudyHub</span>
      </div>

      <nav className="sidebar__nav" aria-label="Hoofdnavigatie">
        <p className="sidebar__label" aria-hidden="true">
          MENU
        </p>
        <ul className="sidebar__list">
          {main.map((item) => (
            <NavLink key={item.id} item={item} active={active} unread={unread} />
          ))}
        </ul>
      </nav>

      <div className="sidebar__bottom">
        <nav aria-label="Instellingen">
          <ul className="sidebar__list">
            {bottom.map((item) => (
              <NavLink key={item.id} item={item} active={active} unread={unread} />
            ))}
          </ul>
        </nav>
        {/* De profielkaart is een link naar het profiel. */}
        <AppLink to="/profiel" className="sidebar__profile">
          <span className="sr-only">Profiel van </span>
          <span className="sidebar__avatar" aria-hidden="true">
            {student.initials}
          </span>
          <span className="sidebar__who">
            <span className="sidebar__who-name">{student.name}</span>
            <span className="sidebar__who-track">{student.track}</span>
          </span>
        </AppLink>
      </div>
    </aside>
  )
}
