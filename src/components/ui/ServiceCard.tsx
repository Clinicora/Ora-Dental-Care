import { Link } from 'react-router-dom'
import { ui } from '../../content/site'
import type { Service } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

export function ServiceCard({ service }: { service: Service }) {
  const { t } = useLanguage()
  const name = t(service.name)
  const short = t(service.short)
  const href = `/services/${service.slug}`

  return (
    <article className="service-card">
      <div className="service-card__media">
        <img src={service.image} alt={`${name} — ${short}`} loading="lazy" width="200" height="200" />
      </div>
      <div className="service-card__body">
        <h3 className="service-card__title">
          <Link to={href}>{name}</Link>
        </h3>
        <p className="service-card__text">{short}</p>
        <Link to={href} className="text-link">
          <span>{t(ui.learnMore)}</span>
          <Icon name="arrow" size={17} />
        </Link>
      </div>
    </article>
  )
}
