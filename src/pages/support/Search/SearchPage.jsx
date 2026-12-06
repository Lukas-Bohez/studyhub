import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import StatusChip from '../../../components/ui/StatusChip/StatusChip.jsx'
import { getSearchResults } from '../../../search.js'
import '../../../styles/screens.css'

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

  const { groups, total } = getSearchResults(q, tasks, messages)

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
