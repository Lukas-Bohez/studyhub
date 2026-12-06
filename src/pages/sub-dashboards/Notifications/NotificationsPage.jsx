import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import '../../../styles/screens.css'

// Alle meldingen van de bel. Een melding openen markeert hem als gelezen en brengt je naar het juiste scherm.
export default function NotificationsPage({ items, onRead, onReadAll }) {
  const unread = items.filter((item) => !item.read).length
  return (
    <div className="screen">
      <Panel
        id="meldingenlijst"
        title="Meldingen"
        aside={
          <button type="button" className="button" disabled={unread === 0} onClick={onReadAll}>
            Alles gelezen
          </button>
        }
      >
        <p className="sr-only" aria-live="polite">
          {unread} ongelezen meldingen
        </p>
        <ul className="notice-list">
          {items.map((item) => (
            <li key={item.id} className="entry" data-read={item.read}>
              <span className="entry__kind">{item.kind}</span>
              <h3 className="entry__title">
                <AppLink to={item.to} className="stretched-link" onClick={() => onRead(item.id)}>
                  {item.text}
                </AppLink>
              </h3>
              <span className="entry__text">{item.read ? 'Gelezen' : 'Ongelezen'}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
