import BackLink from '../../../components/navigation/BackLink/BackLink.jsx'
import '../../../styles/screens.css'

// Een pagina of iets dat niet (meer) bestaat: zeg wat er mis is en geef een weg terug.
export default function NotFoundPage({
  what = 'Deze pagina',
  backTo = '/',
  backLabel = 'Terug naar het overzicht',
}) {
  return (
    <div className="screen">
      <BackLink to={backTo}>{backLabel}</BackLink>
      <section className="panel" aria-labelledby="not-found-title">
        <h2 id="not-found-title" className="panel__title">
          {what} bestaat niet
        </h2>
        <p className="prose">
          Het adres klopt niet, of wat je zocht is verwijderd. Ga terug en kies een scherm in het
          menu.
        </p>
      </section>
    </div>
  )
}
