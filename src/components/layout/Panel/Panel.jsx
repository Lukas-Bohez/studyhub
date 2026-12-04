import './Panel.css'

// De kaartschil die alle panelen delen: titel, optioneel iets rechts, en de inhoud.
// Het paneel is zelf een container (zie Panel.css), zodat zijn inhoud op zijn eigen
// breedte reageert in plaats van op het scherm.
export default function Panel({ id, title, aside, children }) {
  const headingId = `${id}-title`
  return (
    <section id={id} className="panel" aria-labelledby={headingId}>
      <header className="panel__header">
        <h2 id={headingId} className="panel__title">
          {title}
        </h2>
        {aside}
      </header>
      {children}
    </section>
  )
}
