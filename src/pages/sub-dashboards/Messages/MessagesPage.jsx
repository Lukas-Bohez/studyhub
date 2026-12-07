import { useEffect } from 'react'
import { useViewState } from '../../../router.js'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import './MessagesPage.css'
import '../../../styles/screens.css'

const FOLDERS = [
  { id: 'ontvangen', label: 'Ontvangen' },
  { id: 'verzonden', label: 'Verzonden' },
]

const FILTERS = [
  { id: 'all', label: 'Alle' },
  { id: 'unread', label: 'Ongelezen' },
]

// Lijst links, bericht rechts. Een bericht openen markeert het als gelezen (de teller in de
// zijbalk en op het Overzicht volgt, want de berichten staan in App.jsx). De map en het
// geopende bericht komen uit de URL (?open=m1&map=verzonden), zodat elk bericht een eigen link heeft.
export default function MessagesPage({
  messages,
  onRead,
  onUnread,
  openId,
  folder: initialFolder,
  initialFilter,
}) {
  const [folder, setFolder] = useViewState(initialFolder === 'verzonden' ? 'verzonden' : 'ontvangen')
  const [filter, setFilter] = useViewState(initialFilter === 'unread' ? 'unread' : 'all')
  const [selectedId, setSelectedId] = useViewState(openId)

  const inFolder = messages.filter((message) => Boolean(message.sent) === (folder === 'verzonden'))
  const visible = inFolder.filter(
    (message) => folder === 'verzonden' || filter === 'all' || !message.read,
  )
  const selected = inFolder.find((message) => message.id === selectedId) ?? visible[0]

  // Een bericht dat via de URL wordt geopend, telt meteen als gelezen.
  useEffect(() => {
    if (openId) onRead(openId)
  }, [openId, onRead])

  const open = (message) => setSelectedId(message.id, () => onRead(message.id))

  return (
    <div className="inbox">
      <section className="inbox__list panel-shell" aria-labelledby="inbox-title">
        <h2 id="inbox-title" className="sr-only">
          Berichten
        </h2>
        <div className="inbox__toolbar">
          <div className="tabs" role="group" aria-label="Map">
            {FOLDERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="tab"
                aria-pressed={item.id === folder}
                onClick={() => setFolder(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <AppLink to="/berichten/nieuw" className="button button--primary">
            <Icon name="plus" size={20} />
            Nieuw bericht
          </AppLink>
        </div>

        {folder === 'ontvangen' ? (
          <div className="tabs" role="group" aria-label="Filter berichten">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="tab"
                aria-pressed={item.id === filter}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}

        <ul className="inbox__items" data-view-panel>
          {visible.map((message) => (
            <li key={message.id}>
              <button
                type="button"
                className="inbox-item"
                data-read={message.read}
                aria-current={selected && message.id === selected.id ? 'true' : undefined}
                onClick={() => open(message)}
              >
                <span className="message__avatar" aria-hidden="true">
                  {message.initials}
                </span>
                <span className="inbox-item__content">
                  <span className="message__head">
                    <span className="message__sender">
                      {message.sent ? `Aan ${message.sender}` : message.sender}
                    </span>
                    <span className="message__time">{message.time}</span>
                  </span>
                  <span className="message__subject">{message.subject}</span>
                </span>
                {message.read ? null : (
                  <>
                    <span className="message__dot" aria-hidden="true" />
                    <span className="sr-only">Ongelezen</span>
                  </>
                )}
              </button>
            </li>
          ))}
          {visible.length === 0 ? (
            <li className="panel__empty">
              {folder === 'verzonden'
                ? 'Je hebt nog niets verzonden.'
                : 'Geen ongelezen berichten.'}
            </li>
          ) : null}
        </ul>
      </section>

      {selected ? (
        <article className="inbox__detail panel-shell" data-view-panel style={{ '--view-panel': 'content-detail' }} aria-labelledby="message-subject">
          <h2 id="message-subject" className="inbox__subject">
            {selected.subject}
          </h2>
          <div className="inbox__from">
            <span className="message__avatar" aria-hidden="true">
              {selected.initials}
            </span>
            <p>
              <span className="inbox__name">
                {selected.sent ? 'Aan ' : ''}
                {selected.sender} · {selected.role}
              </span>
              <span className="inbox__when">
                {selected.when}
                {selected.sent ? '' : ' · aan jou'}
              </span>
            </p>
          </div>
          <div className="inbox__body">
            {selected.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {selected.attachment ? (
            <p className="inbox__attachment">
              <span className="inbox__file">{selected.attachment.name}</span>
              <span className="inbox__size">{selected.attachment.size}</span>
            </p>
          ) : null}
          <div className="inbox__actions">
            {selected.sent ? null : (
              <AppLink
                to={`/berichten/nieuw?antwoord=${selected.id}`}
                className="button button--primary"
              >
                Beantwoorden
              </AppLink>
            )}
            <AppLink to={`/berichten/nieuw?doorsturen=${selected.id}`} className="button">
              Doorsturen
            </AppLink>
            {selected.sent ? null : (
              <button type="button" className="button" onClick={() => onUnread(selected.id)}>
                Markeer als ongelezen
              </button>
            )}
          </div>
        </article>
      ) : (
        <p className="panel__empty" data-view-panel style={{ '--view-panel': 'content-detail' }}>Kies links een bericht om het te lezen.</p>
      )}
    </div>
  )
}
