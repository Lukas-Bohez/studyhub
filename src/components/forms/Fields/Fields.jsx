import { useId } from 'react'
import Icon from '../../ui/Icon/Icon.jsx'
import './Fields.css'

// Formulierelementen van StudyHub. Elk veld heeft een echt <label>, optioneel een hint en een foutmelding.
// De foutmelding is gekoppeld met aria-describedby en het veld krijgt aria-invalid, zodat een schermlezer
// zegt wat er mis is. De fout zegt ook hoe je hem herstelt, niet enkel dat er iets mis is.
function useField(error, hint) {
  const base = useId()
  const hintId = hint ? `${base}-hint` : undefined
  const errorId = error ? `${base}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  return { id: base, hintId, errorId, describedBy }
}

function FieldShell({ id, label, hint, hintId, error, errorId, required, children }) {
  return (
    <div className="field" data-invalid={error ? 'true' : undefined}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="field__required">
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> (verplicht)</span>
          </span>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="field__error">
          <Icon name="alert" size={16} />
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function TextField({ label, hint, error, required, ...input }) {
  const field = useField(error, hint)
  return (
    <FieldShell {...field} label={label} hint={hint} error={error} required={required}>
      <input
        id={field.id}
        className="field__input"
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={field.describedBy}
        {...input}
      />
    </FieldShell>
  )
}

export function TextAreaField({ label, hint, error, required, rows = 5, ...input }) {
  const field = useField(error, hint)
  return (
    <FieldShell {...field} label={label} hint={hint} error={error} required={required}>
      <textarea
        id={field.id}
        className="field__input field__input--area"
        rows={rows}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={field.describedBy}
        {...input}
      />
    </FieldShell>
  )
}

// Een keuze uit bekende waarden is een dropdown (een echte <select>): het werkt met het toetsenbord,
// met een schermlezer en met de keuzelijst van een telefoon.
export function SelectField({ label, hint, error, required, options, placeholder, ...input }) {
  const field = useField(error, hint)
  return (
    <FieldShell {...field} label={label} hint={hint} error={error} required={required}>
      <span className="select">
        <select
          id={field.id}
          className="select__input"
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={field.describedBy}
          {...input}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevron" className="select__icon" size={20} />
      </span>
    </FieldShell>
  )
}

// Eén keuze uit een kleine, vaste lijst: radio's in een fieldset met een legend.
// Radio's horen bij elkaar door hetzelfde name; ze staan nooit alleen.
export function RadioGroup({ legend, name, value, onChange, options, hint }) {
  const hintId = useId()
  return (
    <fieldset className="field field--group" aria-describedby={hint ? hintId : undefined}>
      <legend className="field__label">{legend}</legend>
      <div className="choice-row">
        {options.map((option) => (
          <label key={option.value} className="choice">
            <input
              className="choice__input choice__input--radio"
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className="choice__text">{option.label}</span>
          </label>
        ))}
      </div>
      {hint ? (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      ) : null}
    </fieldset>
  )
}

// Een checkbox: een keuze die pas telt als je het formulier bevestigt (Opslaan, Verzenden), of een
// teken in een lijst. Een instelling die meteen werkt, zonder bevestiging, is een schakelaar (zie Instellingen).
export function CheckField({ label, hint, ...input }) {
  const hintId = useId()
  return (
    <div className="field field--check">
      <label className="choice">
        <input
          className="choice__input choice__input--check"
          type="checkbox"
          aria-describedby={hint ? hintId : undefined}
          {...input}
        />
        <span className="choice__text">{label}</span>
      </label>
      {hint ? (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
