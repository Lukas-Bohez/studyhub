import { useViewState } from '../../../router.js'
import { TODAY_DAY, WEEK_END_HOUR, WEEK_START_HOUR, agendaTypeAccent, weekDays } from '../../../data.js'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import './AgendaPage.css'

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

const HOURS = Array.from(
  { length: WEEK_END_HOUR - WEEK_START_HOUR },
  (_, index) => WEEK_START_HOUR + index,
)

const VIEWS = [
  { id: 'week', label: 'Week' },
  { id: 'dag', label: 'Dag' },
]

export default function AgendaPage({ events }) {
  const [view, setView] = useViewState('week')
  const [day, setDay] = useViewState(TODAY_DAY)

  const eventsOf = (dayId) =>
    events
      .filter((event) => event.day === dayId)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))

  const selected = weekDays.find((item) => item.id === day)
  const dayEvents = eventsOf(day)

  return (
    <section className="agenda" data-view={view} aria-labelledby="agenda-title">
      <h2 id="agenda-title" className="sr-only">
        Weekrooster
      </h2>

      <div className="agenda__controls">
        <p className="agenda__range">26 – 30 okt 2026</p>
        <div className="segments agenda__segments" role="group" aria-label="Weergave">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="segment"
              aria-pressed={item.id === view}
              onClick={() => setView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Weekweergave: CSS grid met een tijdkolom en vijf dagkolommen. Een afspraak staat op
          zijn plaats via twee custom properties: --start (minuten na 08:00) en --dur (duur). */}
      <div className="week" data-view-panel>
        <div className="week__head" aria-hidden="true">
          <span />
          {weekDays.map((item) => (
            <span key={item.id} className="week__daylabel" data-today={item.id === TODAY_DAY}>
              {item.label}
              {item.id === TODAY_DAY ? ' · vandaag' : ''}
            </span>
          ))}
        </div>

        <div className="week__body">
          <div className="week__hours" aria-hidden="true">
            {HOURS.map((hour, index) => (
              <span key={hour} className="week__hour" style={{ '--n': index }}>
                {String(hour).padStart(2, '0')}:00
              </span>
            ))}
          </div>

          {weekDays.map((item) => (
            <ol
              key={item.id}
              className="week__day"
              data-today={item.id === TODAY_DAY}
              aria-label={`Afspraken op ${item.long}`}
            >
              {eventsOf(item.id).map((event) => (
                <li
                  key={event.id}
                  className="event"
                  data-accent={agendaTypeAccent[event.type]}
                  style={{
                    '--start': toMinutes(event.start) - WEEK_START_HOUR * 60,
                    '--dur': toMinutes(event.end) - toMinutes(event.start),
                  }}
                >
                  <span className="event__title">{event.title}</span>
                  <span className="event__details">
                    {event.type} · {event.place}
                  </span>
                  <span className="sr-only">
                    {event.start} tot {event.end}
                  </span>
                </li>
              ))}
            </ol>
          ))}
        </div>
      </div>

      {/* Dagweergave: de lijst van één dag. Op mobiel de enige weergave. */}
      <div className="day-view">
        <div className="tabs day-picker" role="group" aria-label="Kies een dag">
          {weekDays.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tab"
              aria-pressed={item.id === day}
              onClick={() => setDay(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="day-view__card" data-view-panel>
          <h3 className="day-view__title">
            {selected.long.charAt(0).toUpperCase() + selected.long.slice(1)}
            <span className="panel__meta"> · {dayEvents.length} afspraken</span>
          </h3>
          <ul className="rows" aria-live="polite">
            {dayEvents.map((event) => (
              <li key={event.id} className="agenda-item">
                <p className="agenda-item__time">
                  <span className="agenda-item__start">{event.start}</span>
                  <span className="agenda-item__end">{event.end}</span>
                </p>
                <div className="agenda-item__content">
                  <h4 className="agenda-item__title">{event.title}</h4>
                  <p className="agenda-item__place">
                    <Icon name="pin" size={16} />
                    {event.place}
                  </p>
                </div>
                <span className="chip" data-accent={agendaTypeAccent[event.type]}>
                  {event.type}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <AppLink to="/agenda/nieuw" className="button button--primary agenda__new">
        Nieuwe afspraak
      </AppLink>
    </section>
  )
}
