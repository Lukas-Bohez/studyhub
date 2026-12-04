import AppLink from '../AppLink/AppLink.jsx'
import Icon from '../../ui/Icon/Icon.jsx'
import './BackLink.css'

// De weg terug naar het scherm waar je vandaan komt. Altijd het eerste onderdeel van een detail- of formulierscherm.
export default function BackLink({ to, children }) {
  return (
    <AppLink to={to} className="back-link">
      <Icon name="arrow-left" size={20} />
      {children}
    </AppLink>
  )
}
