import { Link } from 'react-router-dom'
import { ui } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { Icon } from './Icon'

type CallButtonProps = {
  variant?: 'primary' | 'outline'
  label?: 'call' | 'callNow'
  className?: string
}

/** Secondary action that sends visitors to the appointment page. */
export function CallButton({ variant = 'outline', label = 'call', className = '' }: CallButtonProps) {
  const { t } = useLanguage()
  const classes = `btn btn--${variant} ${className}`.trim()

  return (
    <Link className={classes} to="/appointment">
      <Icon name="phone" size={18} />
      <span>{t(ui[label])}</span>
    </Link>
  )
}
