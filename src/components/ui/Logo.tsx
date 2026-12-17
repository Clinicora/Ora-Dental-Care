import { Link } from 'react-router-dom'
import { brand } from '../../content/site'
import { useLanguage } from '../../i18n/language'

export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  const { lang } = useLanguage()
  const name = brand[lang].name

  return (
    <Link to="/" className="logo" dir="ltr" aria-label={name} onClick={onNavigate}>
      <img
        className="logo__img"
        src="/images/logo.png"
        alt=""
        width="1302"
        height="526"
      />
    </Link>
  )
}
