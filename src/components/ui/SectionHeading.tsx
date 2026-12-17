import type { ReactNode } from 'react'
import type { IconName, Localized } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

type SectionHeadingProps = {
  badge?: Localized
  badgeIcon?: IconName
  title: { lead: Localized; accent: Localized }
  lead?: Localized
  align?: 'center' | 'start'
  titleId?: string
  as?: 'h1' | 'h2'
  children?: ReactNode
  className?: string
}

export function SectionHeading({
  badge,
  badgeIcon = 'tooth',
  title,
  lead,
  align = 'center',
  titleId,
  as: Heading = 'h2',
  className = '',
}: SectionHeadingProps) {
  const { t } = useLanguage()

  return (
    <div className={`section-heading section-heading--${align} ${className}`.trim()}>
      {badge && (
        <p className="badge">
          <Icon name={badgeIcon} size={16} />
          <span>{t(badge)}</span>
        </p>
      )}
      <Heading id={titleId} className="section-heading__title">
        {t(title.lead)} <span className="accent">{t(title.accent)}</span>
      </Heading>
      {lead && <p className="section-heading__lead">{t(lead)}</p>}
    </div>
  )
}
