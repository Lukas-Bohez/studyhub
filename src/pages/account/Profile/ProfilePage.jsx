import { useState } from 'react'
import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import { SelectField, TextField } from '../../../components/forms/Fields/Fields.jsx'
import FormLayout from '../../../components/forms/FormLayout/FormLayout.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import { useFormErrors } from '../../../components/forms/useFormErrors.js'
import '../../../styles/screens.css'
import '../Settings/SettingsPage.css'

const tracks = ['MCT · 2e + 3e jaar', 'MCT · 2e jaar', 'MCT · 3e jaar', 'MCT · keuzetraject'].map(
  (track) => ({
    value: track,
    label: track,
  }),
)

// Je profiel: de naam en het e-mailadres kan je aanpassen, het studentennummer niet (dat staat vast).
export default function ProfilePage({ profile, student, onSave, onLogout }) {
  const [form, setForm] = useState(profile)
  const { errors, fail, formRef } = useFormErrors()
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Vul je naam in, zoals je hem op StudyHub wil zien.'
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      next.email = 'Vul een geldig e-mailadres in, bijvoorbeeld naam@school.example.'
    if (Object.keys(next).length) return fail(next)
    onSave({ ...form, name: form.name.trim() })
  }

  return (
    <div className="screen">
      <section className="profile" aria-labelledby="profile-title">
        <span className="profile__avatar" aria-hidden="true">
          {student.initials}
        </span>
        <div className="profile__text">
          <h2 id="profile-title" className="profile__name">
            {student.name}
          </h2>
          <p className="profile__mail">{student.email}</p>
          <p className="profile__track">Studentennummer {student.number}</p>
        </div>
      </section>

      <FormLayout
        side={
          <Panel id="profiel-snel" title="Snel naar">
            <ul className="side-list">
              <li>
                <AppLink to="/instellingen" className="side-list__title">
                  Instellingen
                </AppLink>
                <span className="side-list__meta">Thema, weergave en meldingen</span>
              </li>
              <li>
                <AppLink to="/meldingen" className="side-list__title">
                  Meldingen
                </AppLink>
                <span className="side-list__meta">Wat je gemist hebt</span>
              </li>
              <li>
                <AppLink to="/help" className="side-list__title">
                  Help
                </AppLink>
                <span className="side-list__meta">Sneltoetsen en uitleg</span>
              </li>
            </ul>
          </Panel>
        }
      >
        <Panel id="profiel-bewerken" title="Gegevens aanpassen">
          <form ref={formRef} className="form form-panel" noValidate onSubmit={submit}>
            <TextField
              label="Naam"
              required
              value={form.name}
              onChange={set('name')}
              error={errors.name}
              autoComplete="name"
            />
            <TextField
              label="E-mailadres"
              type="email"
              required
              value={form.email}
              onChange={set('email')}
              error={errors.email}
              autoComplete="email"
            />
            <TextField
              label="Telefoon"
              type="tel"
              value={form.phone}
              onChange={set('phone')}
              autoComplete="tel"
            />
            <SelectField
              label="Traject"
              options={tracks}
              value={form.track}
              onChange={set('track')}
            />
            <TextField
              label="Studentennummer"
              value={student.number}
              disabled
              readOnly
              hint="Dit nummer kan je niet aanpassen."
            />
            <div className="form__actions">
              <button type="submit" className="button button--primary">
                Opslaan
              </button>
              <button type="button" className="button" onClick={onLogout}>
                <Icon name="logout" size={20} />
                Uitloggen
              </button>
            </div>
          </form>
        </Panel>
      </FormLayout>
    </div>
  )
}
