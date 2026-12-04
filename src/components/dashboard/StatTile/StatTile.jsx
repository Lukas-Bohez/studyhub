import AppLink from '../../navigation/AppLink/AppLink.jsx'
import Icon from '../../ui/Icon/Icon.jsx'
import './StatTile.css'

export default function StatTile({ accent, icon, label, value, hint, to, hover = false }) {
  return (
    <article
      className={`stat${to ? ' stat--link' : ''}${to || hover ? ' stat--hover' : ''}`}
      data-accent={accent}
    >
      <span className="stat__icon">
        <Icon name={icon} />
      </span>
      <div className="stat__text">
        <p className="stat__label">
          {to ? (
            <AppLink to={to} className="stretched-link">
              {label}
            </AppLink>
          ) : (
            label
          )}
        </p>
        <p className="stat__value">{value}</p>
        <p className="stat__hint">{hint}</p>
      </div>
      {to && <Icon name="arrow-left" className="stat__arrow" size={18} />}
    </article>
  )
}
