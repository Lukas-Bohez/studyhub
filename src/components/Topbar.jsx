import AppLink from './AppLink.jsx'
import Icon from './Icon.jsx'
import './Topbar.css'

export default function Topbar({
  title,
  subtitle,
  query,
  onQuery,
  onSearch,
  isDark,
  onToggleTheme,
  unread,
}) {
  const sentence = subtitle.charAt(0).toUpperCase() + subtitle.slice(1)
  return (
    <header className="topbar">
      <div className="topbar__greeting">
        {/* tabIndex -1: na het wisselen van pagina krijgt de titel de focus (zie App.jsx) */}
        <h1 id="page-title" className="topbar__title" tabIndex={-1}>
          {title}
        </h1>
        <p className="topbar__subtitle">{sentence}</p>
      </div>

      <div className="topbar__actions">
        {/* Formulierelement dat echt iets doet: filtert vakken, agenda en deadlines terwijl je typt,
            en Enter opent het zoekscherm met alle resultaten. De sneltoets "/" brengt je hier. */}
        <search className="search">
          <form
            className="search__form"
            onSubmit={(event) => {
              event.preventDefault()
              onSearch()
            }}
          >
            <label className="sr-only" htmlFor="search">
              Zoek in vakken, opdrachten en berichten
            </label>
            <Icon name="search" className="search__icon" />
            <input
              id="search"
              className="search__input"
              type="search"
              name="q"
              placeholder="Zoek vakken, opdrachten…"
              autoComplete="off"
              value={query}
              onChange={(event) => onQuery(event.target.value)}
            />
          </form>
        </search>

        <button
          type="button"
          className="icon-button theme-toggle"
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <Icon name="moon" className="theme-toggle__moon" />
          <Icon name="sun" className="theme-toggle__sun" />
          <span className="sr-only">Donker thema</span>
        </button>

        <AppLink to="/meldingen" className="icon-button icon-button--bell">
          <Icon name="bell" />
          {unread > 0 ? (
            <span className="icon-button__badge" aria-hidden="true">
              {unread}
            </span>
          ) : null}
          <span className="sr-only">Meldingen, {unread} ongelezen</span>
        </AppLink>
      </div>
    </header>
  )
}
