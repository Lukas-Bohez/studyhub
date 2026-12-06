import { useState } from 'react'
import { studyDays, studyGoalHours } from '../../../data.js'
import { TextField } from '../../../components/forms/Fields/Fields.jsx'
import GoalsCard from '../../../components/dashboard/GoalsCard/GoalsCard.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import PomodoroCard from '../../../components/dashboard/PomodoroCard/PomodoroCard.jsx'
import './PlanningPage.css'
import '../../../styles/screens.css'

const MAX_HOURS = 5 // hoogste staaf = 5 uur

const hoursText = (hours) => `${String(hours).replace('.', ',')} u`

export default function PlanningPage({ goals, onToggleGoal, onAddGoal, onRemoveGoal }) {
  const total = studyDays.reduce((sum, day) => sum + day.hours, 0)
  const [label, setLabel] = useState('')
  const [error, setError] = useState('')
  const add = (event) => {
    event.preventDefault()
    if (!label.trim()) {
      setError('Schrijf eerst wat je deze week wil doen.')
      return
    }
    setError('')
    onAddGoal(label.trim())
    setLabel('')
  }

  return (
    <>
      {/* Weekdoelen en timer staan naast elkaar en zijn even hoog, zoals in Figma. */}
      <div className="planning-row">
        <GoalsCard
          goals={goals}
          onToggle={onToggleGoal}
          onRemove={onRemoveGoal}
          footer={
            <form className="add-row" noValidate onSubmit={add}>
              <TextField
                label="Weekdoel toevoegen"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                error={error}
                autoComplete="off"
              />
              <button type="submit" className="button button--primary">
                Toevoegen
              </button>
            </form>
          }
        />
        <PomodoroCard />
      </div>

      <Panel
        id="studietijd"
        title="Studietijd deze week"
        aside={
          <span className="panel__meta">
            {hoursText(total)} van {studyGoalHours} uur doel
          </span>
        }
      >
        <ul className="studybars" aria-label="Studietijd per dag">
          {studyDays.map((day) => (
            <li
              key={day.id}
              className="studybar"
              data-today={day.today ? 'true' : undefined}
              aria-current={day.today ? 'date' : undefined}
            >
              <span className="studybar__value">{hoursText(day.hours)}</span>
              <svg
                className="studybar__track"
                viewBox="0 0 56 140"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect
                  className="studybar__fill"
                  width="56"
                  height="140"
                  style={{ '--v': day.hours / MAX_HOURS }}
                />
              </svg>
              <span className="studybar__label">
                {day.id}
                {day.today ? (
                  <span className="studybar__today" aria-hidden="true">
                    {' '}
                    · vandaag
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  )
}
