import { useState } from 'react'
import { agendaEventTypes, TODAY_DAY, weekDays } from '../../../data.js'
import { toMinutes } from '../../../format.js'
import BackLink from '../../../components/navigation/BackLink/BackLink.jsx'
import FormLayout from '../../../components/forms/FormLayout/FormLayout.jsx'
import { SelectField, TextField } from '../../../components/forms/Fields/Fields.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import { useFormErrors } from '../../../components/forms/useFormErrors.js'
import '../../../styles/screens.css'

const dayOptions = weekDays.map((day) => ({ value: String(day.id), label: day.long }))
const typeOptions = agendaEventTypes.map((type) => ({ value: type, label: type }))

// Een afspraak aan je agenda toevoegen. Het einde moet na het begin liggen: dat is een regel over twee velden samen.
export default function NewEventPage({ onAdd, today }) {
  const { errors, fail, formRef } = useFormErrors()
  const [form, setForm] = useState({
    title: '',
    type: 'Studie',
    day: String(TODAY_DAY),
    start: '14:00',
    end: '15:00',
    place: '',
  })
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.title.trim())
      next.title = 'Geef de afspraak een naam, bijvoorbeeld “Studiegroep Back-End”.'
    if (!form.start) next.start = 'Vul een begintijd in.'
    if (!form.end) next.end = 'Vul een eindtijd in.'
    else if (form.start && toMinutes(form.end) <= toMinutes(form.start)) {
      next.end = 'Het einde moet na het begin liggen. Kies een later uur.'
    }
    if (Object.keys(next).length) return fail(next)
    onAdd({ ...form, day: Number(form.day), title: form.title.trim(), place: form.place.trim() })
  }

  return (
    <div className="screen">
      <BackLink to="/agenda">Terug naar de agenda</BackLink>
      <FormLayout
        side={
          <Panel id="vandaag-agenda" title="Vandaag al gepland">
            <ul className="side-list">
              {today.map((item) => (
                <li key={item.id}>
                  <span className="side-list__title">{item.title}</span>
                  <span className="side-list__meta">
                    {item.start} tot {item.end} · {item.place}
                  </span>
                </li>
              ))}
            </ul>
            <p className="field__hint">Kies een tijd die niet over deze afspraken heen valt.</p>
          </Panel>
        }
      >
        <Panel id="nieuwe-afspraak" title="Nieuwe afspraak">
          <form ref={formRef} className="form form-panel" noValidate onSubmit={submit}>
            <TextField
              label="Naam"
              required
              value={form.title}
              onChange={set('title')}
              error={errors.title}
              autoComplete="off"
            />
            <div className="form__row">
              <SelectField
                label="Soort"
                options={typeOptions}
                value={form.type}
                onChange={set('type')}
              />
              <SelectField
                label="Dag"
                options={dayOptions}
                value={form.day}
                onChange={set('day')}
              />
            </div>
            <div className="form__row">
              <TextField
                label="Van"
                type="time"
                required
                value={form.start}
                onChange={set('start')}
                error={errors.start}
              />
              <TextField
                label="Tot"
                type="time"
                required
                value={form.end}
                onChange={set('end')}
                error={errors.end}
              />
            </div>
            <TextField
              label="Plaats"
              hint="Optioneel, bijvoorbeeld een lokaal of de bibliotheek."
              value={form.place}
              onChange={set('place')}
              autoComplete="off"
            />
            <div className="form__actions">
              <button type="submit" className="button button--primary">
                Toevoegen aan agenda
              </button>
            </div>
          </form>
        </Panel>
      </FormLayout>
    </div>
  )
}
