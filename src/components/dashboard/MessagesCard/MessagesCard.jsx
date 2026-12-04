import { paths } from '../../../router.js'
import AppLink from '../../navigation/AppLink/AppLink.jsx'
import Panel from '../../layout/Panel/Panel.jsx'
import '../../../styles/Lists.css'

export default function MessagesCard({ items, unread }) {
  return (
    <Panel
      id="berichten"
      title="Berichten"
      aside={
        <AppLink to="/berichten?filter=unread" className="panel__link">
          {unread} ongelezen
        </AppLink>
      }
    >
      <ul className="rows">
        {items.map((message) => (
          <li key={message.id} className="message" data-read={message.read}>
            <span className="message__avatar" aria-hidden="true">
              {message.initials}
            </span>
            <div className="message__content">
              <p className="message__head">
                <span className="message__sender">{message.sender}</span>
                <span className="message__time">{message.time}</span>
              </p>
              <p className="message__subject">
                <AppLink to={paths.bericht(message.id)} className="stretched-link">
                  {message.subject}
                </AppLink>
              </p>
            </div>
            {/* Ongelezen: een stip (vorm) plus tekst voor de schermlezer, en vet in de lijst. */}
            {message.read ? null : (
              <>
                <span className="message__dot" aria-hidden="true" />
                <span className="sr-only">Ongelezen</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  )
}
