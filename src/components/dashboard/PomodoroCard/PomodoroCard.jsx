import { useEffect, useReducer } from 'react'
import { pomodoro } from '../../../data.js'
import Panel from '../../layout/Panel/Panel.jsx'
import Ring from '../../charts/Ring/Ring.jsx'
import './PomodoroCard.css'

const format = (seconds) => {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

const initial = { phase: 'focus', left: pomodoro.focus, session: 1, running: false }

// Alle regels van de timer staan op één plek, in een pure functie:
// 25 minuten focus, 5 minuten pauze, vier sessies. Na de laatste focus is de reeks klaar.
function reducer(state, action) {
  switch (action.type) {
    case 'toggle':
      return { ...state, running: !state.running }
    case 'reset':
      return initial
    case 'tick': {
      const left = state.left - 1
      if (left > 0) return { ...state, left }
      if (state.phase === 'focus') {
        if (state.session >= pomodoro.sessions) return initial
        return { ...state, phase: 'pauze', left: pomodoro.pause }
      }
      return { ...state, phase: 'focus', session: state.session + 1, left: pomodoro.focus }
    }
    default:
      return state
  }
}

// Een echte timer. Een effect met setInterval tikt elke seconde zolang hij loopt en wordt
// opgeruimd wanneer de timer stopt of de pagina verdwijnt (anders blijven er tikkende timers achter).
export default function PomodoroCard() {
  const [state, dispatch] = useReducer(reducer, initial)
  const { phase, left, session, running } = state

  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => clearInterval(id)
  }, [running])

  const total = phase === 'focus' ? pomodoro.focus : pomodoro.pause
  const untouched = left === total && phase === 'focus' && session === 1
  const next =
    phase === 'pauze'
      ? `Straks: sessie ${session + 1} van ${pomodoro.sessions}`
      : session >= pomodoro.sessions
        ? 'Dit is de laatste sessie van de reeks'
        : `Straks: ${pomodoro.pause / 60} minuten pauze`

  return (
    <Panel id="pomodoro" title="Pomodoro-timer">
      <div className="pomodoro">
        <Ring fraction={(total - left) / total} size={200} stroke={6} tone={3}>
          <span className="pomodoro__time" role="timer" aria-label={`Nog ${format(left)}`}>
            {format(left)}
          </span>
          <span className="pomodoro__phase" aria-live="polite">
            {phase === 'focus' ? 'Focus' : 'Pauze'} · sessie {session} van {pomodoro.sessions}
          </span>
        </Ring>

        {/* De reeks in één oogopslag: afgerond, bezig of nog te gaan. Kleur is niet het enige signaal:
            elk blokje heeft ook een tekst voor schermlezers. */}
        <ol className="pomodoro__steps" aria-label="Voortgang van de reeks">
          {Array.from({ length: pomodoro.sessions }, (_, index) => {
            const number = index + 1
            const status =
              number < session || (number === session && phase === 'pauze')
                ? 'klaar'
                : number === session
                  ? 'bezig'
                  : 'volgt'
            const text = { klaar: 'afgerond', bezig: 'bezig', volgt: 'nog te gaan' }[status]
            return (
              <li key={number} className="pomodoro__step" data-status={status}>
                <span className="sr-only">
                  Sessie {number}: {text}
                </span>
              </li>
            )
          })}
        </ol>

        <p className="pomodoro__next">{next}</p>

        <div className="pomodoro__actions">
          <button
            type="button"
            className="button button--primary"
            aria-pressed={running}
            onClick={() => dispatch({ type: 'toggle' })}
          >
            {running ? 'Pauzeer' : untouched ? 'Start' : 'Hervat'}
          </button>
          <button type="button" className="button" onClick={() => dispatch({ type: 'reset' })}>
            Opnieuw
          </button>
        </div>

        <p className="pomodoro__help">
          25 minuten focus, daarna 5 minuten pauze. Na vier sessies is de reeks klaar.
        </p>
      </div>
    </Panel>
  )
}
