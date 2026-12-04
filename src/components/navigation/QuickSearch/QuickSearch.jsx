import { useRef, useState } from 'react'
import { getSearchResults } from '../../../search.js'
import AppLink from '../AppLink/AppLink.jsx'
import Icon from '../../ui/Icon/Icon.jsx'
import './QuickSearch.css'

export default function QuickSearch({ query, onQuery, onSearch, tasks, messages }) {
  const [active, setActive] = useState(false)
  const input = useRef(null)
  const open = active && Boolean(query.trim())
  const { groups, total } = open
    ? getSearchResults(query, tasks, messages)
    : { groups: [], total: 0 }
  const items = groups
    .flatMap((group) =>
      group.items.map((item) => ({ ...item, group: group.title, key: `${group.id}-${item.id}` })),
    )
    .slice(0, 4)

  return (
    <search
      className="search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(false)
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.preventDefault()
        input.current?.focus()
        setActive(false)
      }}
    >
      <form
        id="quick-search-form"
        className="search__form"
        onSubmit={(event) => {
          event.preventDefault()
          if (!query.trim()) return
          setActive(false)
          onSearch()
        }}
      >
        <label className="sr-only" htmlFor="search">
          Zoek in vakken, opdrachten en berichten
        </label>
        <Icon name="search" className="search__icon" />
        <input
          ref={input}
          id="search"
          className="search__input"
          type="search"
          name="q"
          placeholder="Zoek vakken, opdrachten…"
          autoComplete="off"
          value={query}
          aria-controls={open ? 'quick-results' : undefined}
          onFocus={() => setActive(true)}
          onClick={() => setActive(true)}
          onChange={(event) => {
            onQuery(event.target.value)
            setActive(true)
          }}
        />
      </form>

      <span className="sr-only" role="status">
        {open ? `${total} ${total === 1 ? 'zoekresultaat' : 'zoekresultaten'}` : ''}
      </span>
      {open ? (
        <div className="quick-results" id="quick-results">
          {total ? (
            <ul className="quick-results__list" aria-label="Snelle zoekresultaten">
              {items.map((item) => (
                <li key={item.key}>
                  <AppLink
                    className="quick-results__link"
                    to={item.to}
                    onClick={() => setActive(false)}
                  >
                    <span className="quick-results__title">{item.title}</span>
                    <span className="quick-results__meta">
                      {item.group} · {item.text}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="quick-results__empty">Geen resultaten. Probeer een ander zoekwoord.</p>
          )}
          {total > 0 ? (
            <button type="submit" form="quick-search-form" className="quick-results__all">
              Alle resultaten bekijken ({total})
            </button>
          ) : null}
        </div>
      ) : null}
    </search>
  )
}
