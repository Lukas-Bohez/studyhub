import { paths } from '../../../router.js'
import AppLink from '../../navigation/AppLink/AppLink.jsx'
import './CourseCard.css'

// Alleen de aangeklikte kaart deelt de naam met het detail in requirements.css.
// Ruim de markering op wanneer de browser de oude weergave heeft opgenomen.
let clearSharedSource
const markAsSharedElement = (link) => {
  clearSharedSource?.()
  const card = link.closest('.course-card')
  if (!card) return
  card.setAttribute('data-view-source', '')
  const clear = () => {
    if (clearSharedSource !== clear) return
    card.removeAttribute('data-view-source')
    clearSharedSource = undefined
  }
  clearSharedSource = clear
  return clear
}

export default function CourseCard({ course }) {
  const { id, name, teacher, moment, year, ects, progress, accent, tab } = course
  return (
    <article className="course-card" data-accent={accent}>
      <div className="course-card__cover" aria-hidden="true">
        <span className="course-card__pill">
          {year}e jaar · {ects} ECTS
        </span>
      </div>
      <div className="course-card__body">
        {/* De titel is de link; zijn ::after bedekt de hele kaart (Links.css), dus de kaart is aan te klikken. */}
        <h3 className="course-card__title">
          <AppLink to={paths.vak(id)} className="stretched-link" onBeforeCapture={markAsSharedElement}>
            {name}
          </AppLink>
        </h3>
        <p className="course-card__meta">
          {teacher} · {moment}
        </p>
        <div className="course-card__progress">
          {/* Een afgerond vak toont enkel "Afgerond", zoals in Figma: een balk op 100% zegt niets meer. */}
          {tab === 'gearchiveerd' ? (
            <span className="course-card__percent">Afgerond</span>
          ) : (
            <>
              <div
                className="progress"
                role="progressbar"
                aria-label={`Voortgang ${name}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                style={{ '--value': progress }}
              >
                <span className="progress__fill" />
              </div>
              <span className="course-card__percent">{progress}%</span>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
