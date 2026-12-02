import { TODAY } from './data.js'

const dayFormat = new Intl.DateTimeFormat('nl-BE', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

// "2026-11-12" en "17:00" worden "do 12 nov, 17:00", in dezelfde vorm als de bestaande deadlines.
export const formatDue = (date, time) => {
  const parts = dayFormat.formatToParts(new Date(`${date}T12:00:00`))
  const pick = (type) => parts.find((part) => part.type === type)?.value.replace('.', '') ?? ''
  return `${pick('weekday')} ${pick('day')} ${pick('month')}, ${time || '23:59'}`
}

// Is een deadline al voorbij op de dag van de demo (30 oktober 2026)?
export const isPast = (date, time) => new Date(`${date}T${time || '23:59'}:00`) < TODAY

// "09:30" wordt 570 minuten, zodat je twee tijden kan vergelijken.
export const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export const initialsOf = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

// Een tekst bij een zoekopdracht: alle onderdelen moeten voorkomen in het veld (hoofdletters maken niet uit).
export const matchesAll = (query, ...fields) => {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = fields.join(' ').toLowerCase()
  return q.split(/\s+/).every((word) => haystack.includes(word))
}
