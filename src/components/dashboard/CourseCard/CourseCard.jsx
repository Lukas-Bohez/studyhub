import { paths } from '../../../router.js'
import AppLink from '../../navigation/AppLink/AppLink.jsx'
import './CourseCard.css'

// Shared element (zoals de tegels in Lavos, week 5): de kaart waarop je klikt krijgt vlak voor de
// navigatie de view-transition-name "course-card". Het paneel "Over dit vak" op het detailscherm heeft
// dezelfde naam (CourseDetailPage.css), dus de browser laat de kaart uitgroeien tot dat paneel.
// De naam staat niet vast op elke kaart: dan zouden de kaarten uit de tabwissel in "Mijn vakken"
// (CourseSection) uit de schuivende lijst gehaald worden.
const markAsSharedElement = (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  const card = event.currentTarget.closest('.course-card')
  if (card) card.style.viewTransitionName = 'course-card'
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
          <AppLink to={paths.vak(id)} className="stretched-link" onClick={markAsSharedElement}>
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
