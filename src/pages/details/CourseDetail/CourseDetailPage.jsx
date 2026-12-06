import { scores, weekDays } from '../../../data.js'
import { paths } from '../../../router.js'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import BackLink from '../../../components/navigation/BackLink/BackLink.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import Ring from '../../../components/charts/Ring/Ring.jsx'
import StatusChip from '../../../components/ui/StatusChip/StatusChip.jsx'
import NotFoundPage from '../../support/NotFound/NotFoundPage.jsx'
import '../../../styles/screens.css'

// Eén vak: wat het is, hoe ver je staat, wat er nog aankomt en wie je kan bereiken.
export default function CourseDetailPage({ course, detail, tasks, messages, events }) {
  if (!course) return <NotFoundPage what="Dit vak" backTo="/vakken" backLabel="Naar alle vakken" />

  const courseTasks = tasks.filter((task) => task.courseId === course.id)
  const score = scores.find((item) => item.id === course.id)
  const lessons = events
    .filter((event) => event.title.toLowerCase().includes(course.name.split(' ')[0].toLowerCase()))
    .slice(0, 4)
  const fromTeacher = messages.filter((message) => message.role.includes(course.name.split(' ')[0]))

  return (
    <div className="screen">
      <BackLink to="/vakken">Alle vakken</BackLink>

      <div className="detail">
        <div className="detail__main">
          {/* Eindpunt van de shared-element-overgang vanaf de vakkaart (zie CourseCard.jsx). */}
          <div className="shared-course">
            <Panel id="over-dit-vak" title="Over dit vak">
              <p className="prose">{detail.description}</p>
              <ul className="topic-list" aria-label="Onderwerpen">
                {detail.topics.map((topic) => (
                  <li key={topic} className="topic">
                    {topic}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          <Panel
            id="vak-opdrachten"
            title="Opdrachten"
            aside={<span className="panel__meta">{courseTasks.length} in totaal</span>}
          >
            {courseTasks.length ? (
              <ul className="rows">
                {courseTasks.map((task) => (
                  <li key={task.id} className="deadline">
                    <div className="deadline__text">
                      <h3 className="deadline__title">
                        <AppLink to={paths.opdracht(task.id)} className="stretched-link">
                          {task.title}
                        </AppLink>
                      </h3>
                      <p className="deadline__meta">{task.due}</p>
                    </div>
                    <StatusChip status={task.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="panel__empty">Voor dit vak staan er geen opdrachten in je lijst.</p>
            )}
          </Panel>

          {lessons.length ? (
            <Panel id="vak-lessen" title="Lesmomenten deze week">
              <ul className="rows">
                {lessons.map((event) => (
                  <li key={event.id} className="agenda-item">
                    <p className="agenda-item__time">
                      <span className="agenda-item__start">{event.start}</span>
                      <span className="agenda-item__end">{event.end}</span>
                    </p>
                    <div className="agenda-item__content">
                      <h3 className="agenda-item__title">{event.title}</h3>
                      <p className="agenda-item__place">
                        {weekDays.find((day) => day.id === event.day)?.long} · {event.place}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}
        </div>

        <div className="detail__side">
          <Panel id="vak-voortgang" title="Voortgang">
            <Ring fraction={course.progress / 100} size={120} stroke={8}>
              <span className="ring__percent">{course.progress}%</span>
            </Ring>
            <p className="panel__meta">
              {course.progress === 100
                ? 'Afgerond'
                : course.progress === 0
                  ? 'Nog niet gestart'
                  : 'van de lesstof gedaan'}
            </p>
            {score ? (
              <p className="panel__meta">
                Punten: {score.semester}% dit semester ({score.trend >= 0 ? '+' : '−'}
                {Math.abs(score.trend)} deze week)
              </p>
            ) : null}
          </Panel>

          <Panel id="vak-gegevens" title="Gegevens">
            <dl className="facts">
              <dt>Docent</dt>
              <dd>{course.teacher}</dd>
              <dt>Lesmoment</dt>
              <dd>{course.moment}</dd>
              <dt>Lokaal</dt>
              <dd>{detail.room}</dd>
              <dt>Studiepunten</dt>
              <dd>{course.ects} ECTS</dd>
              <dt>Jaar</dt>
              <dd>{course.year}e jaar</dd>
              <dt>Contact</dt>
              <dd>{detail.contact}</dd>
            </dl>
            <div className="page-actions">
              <AppLink to="/berichten/nieuw" className="button button--primary">
                Stuur een bericht
              </AppLink>
            </div>
          </Panel>

          {fromTeacher.length ? (
            <Panel id="vak-berichten" title="Berichten van het vak">
              <ul className="link-list">
                {fromTeacher.map((message) => (
                  <li key={message.id}>
                    <AppLink to={paths.bericht(message.id)}>{message.subject}</AppLink>
                    <span className="link-list__meta">{message.when}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}
        </div>
      </div>
    </div>
  )
}
