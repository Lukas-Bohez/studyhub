import { TODAY } from '../../../data.js'
import AppLink from '../../navigation/AppLink/AppLink.jsx'
import Panel from '../../layout/Panel/Panel.jsx'
import '../../../styles/Lists.css'

const MS_PER_DAY = 24 * 60 * 60 * 1000

const daysUntil = (date) => Math.ceil((new Date(`${date}T00:00:00`) - TODAY) / MS_PER_DAY)

export default function ExamsCard({ exams }) {
  const next = exams[0]
  return (
    <Panel
      id="examens"
      title="Examens"
      aside={
        <AppLink to="/examens" className="panel__link">
          Alle examens
        </AppLink>
      }
    >
      <p className="countdown">
        <span className="countdown__days">{daysUntil(next.date)}</span>
        <span className="countdown__text">
          <span className="countdown__label">dagen tot je eerste examen</span>
          <span className="countdown__detail">{next.title}</span>
        </span>
      </p>
      <ul className="rows rows--spaced">
        {exams.map((exam) => (
          <li key={exam.id} className="exam" data-accent="orange">
            <p className="exam__date">
              <span className="exam__day">{exam.day}</span>
              <span className="exam__month">{exam.month}</span>
            </p>
            <div>
              <h3 className="exam__title">
                <AppLink to="/examens" className="stretched-link">
                  {exam.title}
                </AppLink>
              </h3>
              <p className="exam__meta">{exam.meta}</p>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
