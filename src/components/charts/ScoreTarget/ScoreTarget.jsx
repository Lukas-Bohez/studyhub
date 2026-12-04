import { useId, useRef, useState } from 'react'
import Icon from '../../ui/Icon/Icon.jsx'
import './ScoreTarget.css'

const clamp = (value) => Math.min(100, Math.max(0, Math.round(value)))

export function ScoreTargetLine({ value, onChange, top, height, labelRef, inset }) {
  const drag = useRef(null)

  const start = (event) => {
    if (event.button !== 0 || drag.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id: event.pointerId, y: event.clientY, value }
  }

  const move = (event) => {
    const active = drag.current
    if (active?.id !== event.pointerId) return
    onChange(clamp(active.value + ((active.y - event.clientY) / height) * 100))
  }

  const stop = (event) => {
    if (drag.current?.id === event.pointerId) drag.current = null
  }

  const cancel = (event) => {
    if (drag.current?.id !== event.pointerId) return
    onChange(drag.current.value)
    stop(event)
  }

  return (
    <div
      className="score-target"
      style={{ insetBlockStart: top + height * (1 - value / 100), insetInline: inset }}
      aria-hidden="true"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={cancel}
      onLostPointerCapture={stop}
    >
      <span className="score-target__rule" />
      <span ref={labelRef} className="score-target__label" title="Sleep omhoog of omlaag">
        <Icon name="grip-vertical" size={10} />
        <span>
          Doel <strong>{value}%</strong>
        </span>
      </span>
    </div>
  )
}

export function ScoreTargetField({ value, onChange }) {
  const id = useId()
  const [draft, setDraft] = useState(null)

  const commit = (event) => {
    const next = event.target.valueAsNumber
    if (Number.isFinite(next)) onChange(clamp(next))
    setDraft(null)
  }

  return (
    <div className="score-target-field">
      <label htmlFor={id}>
        Doel<span className="sr-only"> aanpassen</span>
      </label>
      <span className="score-target-field__control">
        <input
          id={id}
          type="number"
          min="0"
          max="100"
          step="1"
          value={draft ?? value}
          aria-describedby={`${id}-unit`}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === 'Enter') commit(event)
          }}
        />
        <span aria-hidden="true">%</span>
      </span>
      <span id={`${id}-unit`} className="sr-only">
        Procent, van 0 tot 100
      </span>
    </div>
  )
}
