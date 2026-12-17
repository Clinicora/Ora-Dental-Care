import { Link } from 'react-router-dom'
import { ui } from '../../content/site'
import type { IconName, Localized } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

type PageHeroProps = {
  badge?: Localized
  badgeIcon?: IconName
  title?: { lead: Localized; accent?: Localized }
  lead: Localized
  variant?: 'light' | 'blue'
}

export function PageHero({ badge, badgeIcon = 'tooth', title, lead, variant = 'light' }: PageHeroProps) {
  const { t } = useLanguage()
  const HeadingTag = 'h1'

  return (
    <section className={`page-hero page-hero--${variant}`}>
      <div className="container page-hero__inner">
        {badge && (
          <p className="badge">
            <Icon name={badgeIcon} size={16} />
            <span>{t(badge)}</span>
          </p>
        )}
        {title && (
          <HeadingTag className="page-hero__title">
            {t(title.lead)}
            {title.accent && (
              <>
                {' '}
                <span className="accent">{t(title.accent)}</span>
              </>
            )}
          </HeadingTag>
        )}
        <p className="page-hero__lead">{t(lead)}</p>
      </div>
    </section>
  )
}

type Crumb = { label: Localized; to?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { dir, t } = useLanguage()
  const chevron = dir === 'rtl' ? 'chevronLeft' : 'chevronRight'

  return (
    <nav className="breadcrumbs" aria-label={t(ui.breadcrumb)}>
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label.en}>
              {item.to && !isLast ? (
                <Link to={item.to}>
                  {index === 0 && <Icon name="home" size={16} />}
                  <span>{t(item.label)}</span>
                </Link>
              ) : (
                <span aria-current="page">
                  {index === 0 && <Icon name="home" size={16} />}
                  {t(item.label)}
                </span>
              )}
              {!isLast && <Icon name={chevron} size={14} className="breadcrumbs__sep" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
