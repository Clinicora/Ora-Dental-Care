import { placeholders } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

type Props = {
  withLabel?: boolean
  className?: string
}

/** Neutral stand-in shown until a verified dentist portrait is supplied. */
export function PortraitPlaceholder({ withLabel = false, className = '' }: Props) {
  const { t } = useLanguage()
  const label = t(placeholders.portrait)

  return (
    <div
      className={`portrait ${className}`.trim()}
      role={withLabel ? 'img' : undefined}
      aria-label={withLabel ? label : undefined}
      aria-hidden={withLabel ? undefined : true}
    >
      <span className="portrait__ring" aria-hidden="true" />
      <span className="portrait__icon" aria-hidden="true">
        <Icon name="tooth" size={withLabel ? 46 : 34} />
      </span>
      {withLabel && <span className="portrait__label">{label}</span>}
    </div>
  )
}
