import AppLink from '../../../components/navigation/AppLink/AppLink.jsx'
import Icon from '../../../components/ui/Icon/Icon.jsx'
import Panel from '../../../components/layout/Panel/Panel.jsx'
import '../../../styles/screens.css'
import './SettingsPage.css'

const THEMES = [
  {
    id: 'light',
    value: 'light',
    label: 'Licht',
    hint: 'Heldere achtergrond, ideaal overdag',
    icon: 'sun',
  },
  {
    id: 'dark',
    value: 'dark',
    label: 'Donker',
    hint: "Rustig voor je ogen 's avonds",
    icon: 'moon',
  },
  {
    id: 'system',
    value: null,
    label: 'Systeem',
    hint: 'Volgt de instelling van je besturingssysteem',
    icon: 'settings',
  },
]

const PREFS = [
  { key: 'compact', label: 'Compacte weergave', hint: 'Minder witruimte, meer inhoud per scherm' },
  {
    key: 'reduceMotion',
    label: 'Animaties verminderen',
    hint: 'Schermovergangen en micro-interacties direct uitvoeren',
  },
  {
    key: 'slowMotion',
    label: 'Animaties vertragen',
    hint: 'Langzamere overgangen voor een demonstratie',
  },
  {
    key: 'characterShortcuts',
    label: 'Sneltoetsen met één teken',
    hint: 'Gebruik / voor zoeken en ? voor Help',
  },
  {
    key: 'notifyDeadlines',
    label: 'Meldingen over deadlines',
    hint: 'Toon deadlines in het meldingenscherm',
  },
  {
    key: 'notifyMessages',
    label: 'Melding bij berichten van docenten',
    hint: 'Toon ongelezen berichten in het meldingenscherm',
  },
]

export default function SettingsPage({ theme, onTheme, prefs, onPref, onLogout }) {
  return (
    <>
      <Panel id="account" title="Account">
        <p className="settings__hint">Je naam, e-mailadres en traject pas je aan in je profiel.</p>
        <div className="page-actions">
          <AppLink to="/profiel" className="button button--primary">
            Profiel openen
          </AppLink>
          <button type="button" className="button" onClick={onLogout}>
            Uitloggen
          </button>
        </div>
      </Panel>

      <div className="grid-panels settings-row">
        <Panel id="thema" title="Thema">
          <p className="settings__hint">
            Kies hoe StudyHub eruitziet. Bij Systeem volgt het je besturingssysteem.
          </p>
          <fieldset className="theme-options">
            <legend className="sr-only">Thema</legend>
            {THEMES.map((item) => (
              <label key={item.id} className="theme-option">
                <input
                  className="theme-option__input"
                  type="radio"
                  name="theme"
                  value={item.id}
                  checked={theme === item.value}
                  onChange={(event) => onTheme(item.value, event.currentTarget.closest('label'))}
                />
                <Icon name={item.icon} />
                <span className="theme-option__text">
                  <span className="theme-option__name">{item.label}</span>
                  <span className="theme-option__hint">{item.hint}</span>
                </span>
                <span className="theme-option__chosen">Gekozen</span>
              </label>
            ))}
          </fieldset>
        </Panel>

        <Panel id="voorkeuren" title="Weergave en meldingen">
          <p className="settings__hint settings__motion-note">
            Je systeem vraagt om minder beweging. StudyHub volgt die voorkeur.
          </p>
          <ul className="prefs">
            {PREFS.map((pref) => (
              <li key={pref.key}>
                <label className="pref">
                  <span className="pref__text">
                    <span className="pref__name" id={`pref-${pref.key}-name`}>{pref.label}</span>
                    <span className="pref__hint" id={`pref-${pref.key}-hint`}>{pref.hint}</span>
                  </span>
                  <input
                    id={`pref-${pref.key}`}
                    className="sr-only switch"
                    type="checkbox"
                    role="switch"
                    aria-labelledby={`pref-${pref.key}-name`}
                    aria-describedby={`pref-${pref.key}-hint`}
                    checked={prefs[pref.key]}
                    onChange={(event) => onPref(pref.key, event.target.checked)}
                  />
                  <span className="switch__track" aria-hidden="true" />
                </label>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  )
}
