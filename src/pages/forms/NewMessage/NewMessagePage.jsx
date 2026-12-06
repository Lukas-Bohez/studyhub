import { useState } from 'react'
import { recipients } from '../../../data.js'
import BackLink from '../../../components/navigation/BackLink/BackLink.jsx'
import FormLayout from '../../../components/forms/FormLayout/FormLayout.jsx'
import { CheckField, SelectField, TextAreaField, TextField } from '../../../components/forms/Fields/Fields.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import { useFormErrors } from '../../../components/forms/useFormErrors.js'
import '../../../styles/screens.css'

const options = recipients.map((recipient) => ({
  value: recipient.id,
  label: `${recipient.name} · ${recipient.role}`,
}))

// Een nieuw bericht, een antwoord (?antwoord=m1) of een doorgestuurd bericht (?doorsturen=m1).
export default function NewMessagePage({ messages, replyTo, forward, onSend }) {
  const original = messages.find((message) => message.id === (replyTo ?? forward))
  const replyRecipient =
    original && recipients.find((recipient) => recipient.name === original.sender)

  const [form, setForm] = useState({
    toId: replyTo && replyRecipient ? replyRecipient.id : '',
    subject: original ? `${replyTo ? 'Re' : 'Fwd'}: ${original.subject}` : '',
    body: forward && original ? `\n\n— Doorgestuurd bericht —\n${original.body.join('\n')}` : '',
    copy: false,
  })
  const [attachment, setAttachment] = useState(null)
  const { errors, fail, formRef } = useFormErrors()
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.toId) next.toId = 'Kies aan wie je het bericht stuurt.'
    if (!form.subject.trim())
      next.subject = 'Geef het bericht een onderwerp, zodat de ontvanger weet waarover het gaat.'
    if (!form.body.trim()) next.body = 'Schrijf een bericht. Een paar zinnen is genoeg.'
    if (Object.keys(next).length) return fail(next)
    onSend({ ...form, subject: form.subject.trim(), body: form.body.trim(), attachment })
  }

  return (
    <div className="screen">
      <BackLink to="/berichten">Terug naar de berichten</BackLink>
      <FormLayout
        side={
          <>
            <Panel id="bericht-tips" title="Een goed bericht">
              <ul className="tip-list">
                <li>Zet in het onderwerp waarover het gaat, bijvoorbeeld “Vraag over labo 6”.</li>
                <li>Stel één vraag per bericht. Dat geeft het snelste antwoord.</li>
                <li>Noem je vak en je opdracht, zodat de docent niet moet zoeken.</li>
              </ul>
            </Panel>
            <Panel id="bericht-ontvangers" title="Mogelijke ontvangers">
              <ul className="side-list">
                {recipients.map((recipient) => (
                  <li key={recipient.id}>
                    <span className="side-list__title">{recipient.name}</span>
                    <span className="side-list__meta">{recipient.role}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </>
        }
      >
        <Panel
          id="nieuw-bericht"
          title={replyTo ? 'Antwoord schrijven' : forward ? 'Bericht doorsturen' : 'Nieuw bericht'}
        >
          <form ref={formRef} className="form form-panel" noValidate onSubmit={submit}>
            <SelectField
              label="Aan"
              required
              placeholder="Kies een ontvanger"
              options={options}
              value={form.toId}
              onChange={set('toId')}
              error={errors.toId}
            />
            <TextField
              label="Onderwerp"
              required
              value={form.subject}
              onChange={set('subject')}
              error={errors.subject}
              autoComplete="off"
            />
            <TextAreaField
              label="Bericht"
              required
              value={form.body}
              onChange={set('body')}
              error={errors.body}
              rows={8}
            />
            <div className="field">
              <label className="field__label" htmlFor="bijlage">
                Bijlage
              </label>
              <input
                id="bijlage"
                className="field__input"
                type="file"
                aria-describedby="bijlage-hint"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  setAttachment(
                    file ? { name: file.name, size: `${Math.ceil(file.size / 1024)} kB` } : null,
                  )
                }}
              />
              <p id="bijlage-hint" className="field__hint">
                {attachment
                  ? `Gekozen: ${attachment.name}`
                  : 'Optioneel. De demo toont alleen de bestandsnaam en grootte.'}
              </p>
            </div>
            <CheckField
              label="Bewaar een kopie in mijn postvak"
              checked={form.copy}
              onChange={(event) =>
                setForm((current) => ({ ...current, copy: event.target.checked }))
              }
            />
            <div className="form__actions">
              <button type="submit" className="button button--primary">
                Verzenden
              </button>
            </div>
          </form>
        </Panel>
      </FormLayout>
    </div>
  )
}
