import { agendaTypeAccent } from '../data.js'
import AppLink from './AppLink.jsx'
import Icon from './Icon.jsx'
import Panel from './Panel.jsx'
import './Lists.css'

export default function AgendaCard({ items }) {
  return (
    <Panel
      id="agenda"
      title="Vandaag"
      aside={
        <AppLink to="/agenda" className="panel__link">
          vr 30 okt · {items.length} afspraken
        </AppLink>
      }
    >
      {items.length ? (
        <ul className="rows">
          {items.map((item) => (
            <li key={item.id} className="agenda-item">
              <p className="agenda-item__time">
                <span className="agenda-item__start">{item.start}</span>
                <span className="agenda-item__end">{item.end}</span>
              </p>
              <div className="agenda-item__content">
                <h3 className="agenda-item__title">{item.title}</h3>
                <p className="agenda-item__place">
                  <Icon name="pin" size={16} />
                  {item.place}
                </p>
              </div>
              <span className="chip" data-accent={agendaTypeAccent[item.type]}>
                {item.type}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="panel__empty">Geen lesmomenten gevonden voor deze zoekopdracht.</p>
      )}
    </Panel>
  )
}
