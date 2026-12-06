import { agendaTypeAccent, deadlineStatusLabel } from '../../../data.js'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import StatusChip from '../../../components/ui/StatusChip/StatusChip.jsx'
import '../../../styles/screens.css'

const SHORTCUTS = [
  { keys: ['/'], text: 'Naar de zoekbalk' },
  { keys: ['?'], text: 'Deze helppagina openen' },
  { keys: ['Tab'], text: 'Naar het volgende bedienbare onderdeel' },
  { keys: ['Shift', 'Tab'], text: 'Naar het vorige onderdeel' },
  { keys: ['Enter'], text: 'Een link of knop openen, of een zoekopdracht verzenden' },
  { keys: ['Spatie'], text: 'Een checkbox of schakelaar omzetten, een knop indrukken' },
  { keys: ['Esc'], text: 'Een venster sluiten' },
]

// Hulp: sneltoetsen, wat de kleuren en labels betekenen, en hoe StudyHub met je gegevens omgaat.
export default function HelpPage() {
  return (
    <div className="screen">
      <div className="detail">
        <div className="detail__main">
          <Panel id="sneltoetsen" title="Sneltoetsen">
            <ul className="keys">
              {SHORTCUTS.map((item) => (
                <li key={item.text} className="key-row">
                  <span>{item.text}</span>
                  <span>
                    {item.keys.map((key, index) => (
                      <span key={key}>
                        {index > 0 ? ' + ' : ''}
                        <kbd>{key}</kbd>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p className="prose">Je kunt de sneltoetsen met één teken uitzetten in Instellingen.</p>
          </Panel>

          <Panel id="uitleg-statussen" title="Wat betekenen de labels?">
            <p className="prose">
              Elke status heeft een icoon én een woord, zodat je hem ook herkent zonder kleur te
              zien.
            </p>
            <ul className="legend-row" aria-label="Statussen van opdrachten">
              {Object.keys(deadlineStatusLabel).map((status) => (
                <li key={status}>
                  <StatusChip status={status} />
                </li>
              ))}
            </ul>
            <ul className="legend-row" aria-label="Soorten afspraken">
              {Object.entries(agendaTypeAccent).map(([type, accent]) => (
                <li key={type}>
                  <span className="chip" data-accent={accent}>
                    {type}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="detail__side">
          <Panel id="over-studyhub" title="Over StudyHub">
            <p className="prose">
              StudyHub is een demo met verzonnen gegevens. Wat je toevoegt, blijft staan zolang je
              de pagina open hebt. Je scoredrempel wordt op dit toestel onthouden. StudyHub
              verstuurt geen gegevens.
            </p>
          </Panel>
          <Panel id="toegankelijkheid" title="Toegankelijkheid">
            <p className="prose">
              Alles is bedienbaar met het toetsenbord. De lettergrootte van je browser wordt
              gevolgd, en bij “beweging verminderen” in je besturingssysteem beweegt er niets meer
              dan nodig.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  )
}
