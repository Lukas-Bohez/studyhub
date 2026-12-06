import { TODAY, examDetails } from '../../../data.js'
import { CheckField } from '../../../components/forms/Fields/Fields.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import '../../../styles/screens.css'

const MS_PER_DAY = 24 * 60 * 60 * 1000
const daysUntil = (date) => Math.ceil((new Date(`${date}T00:00:00`) - TODAY) / MS_PER_DAY)

// Alle examens met een countdown en een voorbereiding om af te vinken. Elk examen is een <details>:
// uitklappen werkt native, zonder JavaScript, met het toetsenbord en voor een schermlezer.
export default function ExamsPage({ exams, done, onToggle }) {
  return (
    <div className="screen">
      <Panel
        id="examenlijst"
        title="Examens in januari"
        aside={<span className="panel__meta">{exams.length} examens</span>}
      >
        <ul className="notice-list">
          {exams.map((exam) => {
            const detail = examDetails[exam.id]
            const finished = detail.prep.filter((_, index) => done[`${exam.id}-${index}`]).length
            return (
              <li key={exam.id}>
                <details className="exam-details" name="examens">
                  <summary className="exam-details__summary">
                    <span className="exam__date" data-accent="orange">
                      <span className="exam__day">{exam.day}</span>
                      <span className="exam__month">{exam.month}</span>
                    </span>
                    <span className="exam-details__text">
                      <span className="exam__title">{exam.title}</span>
                      <span className="exam__meta">{exam.meta}</span>
                    </span>
                    <span className="chip" data-status="todo">
                      nog {daysUntil(exam.date)} dagen
                    </span>
                  </summary>
                  <div className="exam-details__body">
                    <p className="prose">{detail.note}</p>
                    <h3 className="group-title">
                      Voorbereiding{' '}
                      <span className="panel__meta">
                        {finished} van {detail.prep.length} gedaan
                      </span>
                    </h3>
                    <ul className="step-list">
                      {detail.prep.map((item, index) => (
                        <li key={item}>
                          <CheckField
                            label={item}
                            checked={Boolean(done[`${exam.id}-${index}`])}
                            onChange={() => onToggle(exam.id, index)}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
