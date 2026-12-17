import type { Stat } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

export function HeroStats({ items, note }: { items: Stat[]; note?: string }) {
  const { t } = useLanguage()

  return (
    <div className="hero-stats-wrap">
      <ul className="hero-stats">
        {items.map((stat) => (
          <li key={stat.label.en} className="hero-stats__item">
            <span className="hero-stats__icon" aria-hidden="true">
              <Icon name={stat.icon} size={18} />
            </span>
            <span className="hero-stats__copy">
              <span className="hero-stats__value">{t(stat.value)}</span>
              <span className="hero-stats__label">{t(stat.label)}</span>
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="hero-stats__note">{note}</p>}
    </div>
  )
}

export function BlueStats({ items }: { items: Stat[] }) {
  const { t } = useLanguage()

  return (
    <ul className="blue-stats">
      {items.map((stat) => (
        <li key={stat.label.en} className="blue-stat">
          <span className="blue-stat__icon" aria-hidden="true">
            <Icon name={stat.icon} size={22} />
          </span>
          <span className="blue-stat__value">{t(stat.value)}</span>
          <span className="blue-stat__label">{t(stat.label)}</span>
        </li>
      ))}
    </ul>
  )
}
