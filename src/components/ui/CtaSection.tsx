import { Link } from 'react-router-dom'
import { cta } from '../../content/home'
import { ui } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { CallButton } from './CallButton'
import { Icon } from './Icon'

export function CtaSection() {
  const { t } = useLanguage()

  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-card">
          <h2 id="cta-title" className="cta-card__title">
            {t(cta.title.lead)} <span className="accent">{t(cta.title.accent)}</span>
          </h2>
          <p className="cta-card__text">{t(cta.text)}</p>
          <div className="cta-card__actions">
            <Link to="/appointment" className="btn btn--primary">
              <Icon name="calendar" size={18} />
              <span>{t(ui.book)}</span>
            </Link>
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  )
}
