import { useState } from 'react'
import { TextField } from '../../../components/forms/Fields/Fields.jsx'
import { useFormErrors } from '../../../components/forms/useFormErrors.js'
import '../../../styles/screens.css'

// Het aanmeldscherm. Er is geen server, dus elk e-mailadres met een wachtwoord werkt.
export default function LoggedOutPage({ onLogin, firstName }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { errors, fail, formRef } = useFormErrors()

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!/^\S+@\S+\.\S+$/.test(email))
      next.email = 'Vul je e-mailadres in, bijvoorbeeld naam@school.example.'
    if (!password) next.password = 'Vul je wachtwoord in. In deze demo werkt elk wachtwoord.'
    if (Object.keys(next).length) return fail(next)
    onLogin()
  }

  return (
    <main id="main" className="login">
      <section className="login__card" aria-labelledby="page-title">
        <p className="login__brand">
          <span className="sidebar__logo" aria-hidden="true">
            S
          </span>
          StudyHub
        </p>
        <div>
          <h1 id="page-title" className="topbar__title" tabIndex={-1}>
            Tot snel, {firstName}
          </h1>
          <p className="panel__meta">Demo. Gebruik een verzonnen e-mailadres en wachtwoord.</p>
        </div>
        <form ref={formRef} className="form" noValidate onSubmit={submit}>
          <TextField
            label="E-mailadres"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errors.email}
            autoComplete="off"
          />
          <TextField
            label="Wachtwoord"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
            autoComplete="new-password"
          />
          <button type="submit" className="button button--primary">
            Aanmelden
          </button>
        </form>
      </section>
    </main>
  )
}
