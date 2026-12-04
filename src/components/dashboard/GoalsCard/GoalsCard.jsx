import Panel from '../../layout/Panel/Panel.jsx'
import Ring from '../../charts/Ring/Ring.jsx'
import './GoalsCard.css'

// Extra micro-interactie: een weekdoel afvinken.
// Trigger: een klik of Spatie op het vakje (een echte checkbox, dus ook met het toetsenbord).
// Regel: het doel wisselt tussen af en niet af.
// Feedback: het vakje kleurt, het vinkje tekent zich, de tekst dimt (GoalsCard.css),
// de voortgangsring schuift mee en de tekst "x van y gedaan" wordt voorgelezen.
export default function GoalsCard({ goals, onToggle, onRemove, aside, footer }) {
  const done = goals.filter((goal) => goal.done).length
  const total = goals.length
  const fraction = total ? done / total : 0

  return (
    <Panel id="planning" title="Weekdoelen" aside={aside}>
      <div className="goal-progress">
        <Ring fraction={fraction}>
          <span className="ring__percent">{Math.round(fraction * 100)}%</span>
        </Ring>
        <p className="goal-progress__text" aria-live="polite">
          <span className="goal-progress__count">
            {done} van {total} gedaan
          </span>
          <span className="goal-progress__hint">
            {total === 0 && 'Je hebt nog geen weekdoelen.'}
            {total > 0 &&
              (done === total
                ? 'Alles af voor deze week.'
                : `Nog ${total - done} te gaan voor zondag`)}
          </span>
        </p>
      </div>

      <ul className="rows">
        {goals.map((goal) => (
          <li key={goal.id}>
            <label className="task">
              <input
                className="task__input"
                type="checkbox"
                checked={goal.done}
                onChange={() => onToggle(goal.id)}
              />
              <span className="task__box" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none">
                  <path className="task__check" d="M3.5 8.5 L6.5 11.5 L12.5 4.5" pathLength="16" />
                </svg>
              </span>
              <span className="task__text">{goal.label}</span>
            </label>
            {onRemove ? (
              <button type="button" className="task__remove" onClick={() => onRemove(goal.id)}>
                <span aria-hidden="true">×</span>
                <span className="sr-only">Verwijder weekdoel {goal.label}</span>
              </button>
            ) : null}
          </li>
        ))}
      </ul>

      {footer ? <div className="goals-footer">{footer}</div> : null}
    </Panel>
  )
}
