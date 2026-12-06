import { useState } from 'react'
import { courses } from '../../../data.js'
import { paths } from '../../../router.js'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import BackLink from '../../../components/navigation/BackLink/BackLink.jsx'
import FormLayout from '../../../components/forms/FormLayout/FormLayout.jsx'
import {
  CheckField,
  RadioGroup,
  SelectField,
  TextAreaField,
  TextField,
} from '../../../components/forms/Fields/Fields.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import { useFormErrors } from '../../../components/forms/useFormErrors.js'
import '../../../styles/screens.css'

const courseOptions = courses
  .filter((course) => course.tab === 'lopend')
  .map((course) => ({ value: course.id, label: course.name }))

// Een nieuwe opdracht noteren. Een dropdown voor een keuze uit bekende waarden, radio's voor één keuze
// uit een kleine lijst en checkboxen voor iets dat pas telt na "Toevoegen". (Een schakelaar hoort hier niet:
// die is voor een instelling die meteen werkt, zoals op Instellingen.)
export default function NewAssignmentPage({ onAdd, tasks }) {
  const { errors, fail, formRef } = useFormErrors()
  const upcoming = tasks.filter((task) => task.status !== 'done').slice(0, 4)
  const [form, setForm] = useState({
    title: '',
    courseId: '',
    date: '',
    time: '23:59',
    description: '',
    priority: 'normaal',
    started: false,
    reminder: true,
  })
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.title.trim())
      next.title = 'Geef de opdracht een titel, bijvoorbeeld “Labo 6 afwerken”.'
    if (!form.courseId) next.courseId = 'Kies bij welk vak de opdracht hoort.'
    if (!form.date)
      next.date = 'Kies een deadline. Gebruik het formaat dag-maand-jaar of de datumkiezer.'
    if (Object.keys(next).length) return fail(next)
    onAdd({ ...form, title: form.title.trim(), description: form.description.trim() })
  }

  return (
    <div className="screen">
      <BackLink to="/opdrachten">Alle opdrachten</BackLink>
      <FormLayout
        side={
          <Panel id="komende-deadlines" title="Komende deadlines">
            <ul className="side-list">
              {upcoming.map((task) => (
                <li key={task.id}>
                  <AppLink to={paths.opdracht(task.id)} className="side-list__title">
                    {task.title}
                  </AppLink>
                  <span className="side-list__meta">
                    {task.course} · {task.due}
                  </span>
                </li>
              ))}
            </ul>
            <p className="field__hint">
              Kijk hier of je nieuwe deadline niet botst met een andere.
            </p>
          </Panel>
        }
      >
        <Panel id="nieuwe-opdracht" title="Nieuwe opdracht">
          <form ref={formRef} className="form form-panel" noValidate onSubmit={submit}>
            <TextField
              label="Titel"
              required
              value={form.title}
              onChange={set('title')}
              error={errors.title}
              autoComplete="off"
            />
            <SelectField
              label="Vak"
              required
              placeholder="Kies een vak"
              options={courseOptions}
              value={form.courseId}
              onChange={set('courseId')}
              error={errors.courseId}
            />
            <div className="form__row">
              <TextField
                label="Deadline"
                type="date"
                required
                value={form.date}
                onChange={set('date')}
                error={errors.date}
              />
              <TextField label="Uur" type="time" value={form.time} onChange={set('time')} />
            </div>
            <TextAreaField
              label="Beschrijving"
              hint="Optioneel. Eén of twee zinnen over wat er moet gebeuren."
              value={form.description}
              onChange={set('description')}
              rows={4}
            />
            <RadioGroup
              legend="Prioriteit"
              name="priority"
              value={form.priority}
              onChange={(value) => setForm((current) => ({ ...current, priority: value }))}
              options={[
                { value: 'normaal', label: 'Normaal' },
                { value: 'hoog', label: 'Hoog' },
              ]}
            />
            <CheckField
              label="Ik ben er al aan begonnen"
              hint="Telt pas wanneer je de opdracht toevoegt."
              checked={form.started}
              onChange={(event) =>
                setForm((current) => ({ ...current, started: event.target.checked }))
              }
            />
            <CheckField
              label="Opnemen in StudyHub-meldingen"
              hint="Telt pas wanneer je de opdracht toevoegt."
              checked={form.reminder}
              onChange={(event) =>
                setForm((current) => ({ ...current, reminder: event.target.checked }))
              }
            />
            <div className="form__actions">
              <button type="submit" className="button button--primary">
                Toevoegen
              </button>
            </div>
          </form>
        </Panel>
      </FormLayout>
    </div>
  )
}
