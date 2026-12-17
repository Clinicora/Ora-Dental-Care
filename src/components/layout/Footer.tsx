import { Link } from 'react-router-dom'
import { clinic } from '../../content/clinic'
import { footerServiceLinks } from '../../content/services'
import { brand, footer, nav, placeholders, ui } from '../../content/site'
import type { IconName } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'

const socialIcons: Record<string, IconName> = {
  facebook: 'facebook',
  instagram: 'instagram',
  youtube: 'youtube',
  x: 'x',
}

const socialNames: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  x: 'X',
}

export function Footer() {
  const { lang, t } = useLanguage()
  const year = new Date().getFullYear()
  const address = clinic.address[lang] ?? t(placeholders.address)
  const missingContact = !clinic.phone || !clinic.email || !clinic.address[lang]

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p className="footer__text">{t(footer.about)}</p>
            <div className="footer__socials">
              <span className="footer__socials-label">{t(footer.followUs)}</span>
              <div className="footer__social-list">
                {clinic.socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      className="social-link"
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={socialNames[social.id]}
                    >
                      <Icon name={socialIcons[social.id]} size={19} />
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      className="social-link social-link--inactive"
                      role="img"
                      aria-label={`${socialNames[social.id]} — ${t(footer.socialUnavailable)}`}
                      title={t(footer.socialUnavailable)}
                    >
                      <Icon name={socialIcons[social.id]} size={19} />
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="footer__col">
            <h2 className="footer__title">{t(footer.servicesTitle)}</h2>
            <ul className="footer__list">
              {footerServiceLinks.map((link) => (
                <li key={link.label.en}>
                  <Link to={link.to}>{t(link.label)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__title">{t(footer.quickLinksTitle)}</h2>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{t(item.label)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h2 className="footer__title">{t(footer.contactTitle)}</h2>
            <address className="footer__address">
              <span className="footer__row">
                <Icon name="pin" size={17} />
                <span>{address}</span>
              </span>
              <span className="footer__row">
                <Icon name="phone" size={17} />
                {clinic.phone ? (
                  <a href={`tel:${clinic.phone.replace(/\s+/g, '')}`} dir="ltr">
                    {clinic.phone}
                  </a>
                ) : (
                  <span className="placeholder-text">{t(placeholders.phone)}</span>
                )}
              </span>
              <span className="footer__row">
                <Icon name="mail" size={17} />
                {clinic.email ? (
                  <a href={`mailto:${clinic.email}`} dir="ltr">
                    {clinic.email}
                  </a>
                ) : (
                  <span className="placeholder-text">{t(placeholders.email)}</span>
                )}
              </span>
              <span className="footer__row footer__row--start">
                <Icon name="clock" size={17} />
                {clinic.hours ? (
                  <span className="footer__hours">
                    {clinic.hours.map((row) => (
                      <span key={row.days.en} className="footer__hours-row">
                        <span>{t(row.days)}</span>
                        <span>{t(row.time)}</span>
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="placeholder-text">{t(placeholders.hours)}</span>
                )}
              </span>
            </address>
            {missingContact && <p className="footer__note">{t(footer.placeholderNote)}</p>}
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {brand[lang].name} — {t(footer.rights)}
          </p>
          <p className="footer__demo-note">{t(ui.placeholderDemo)}</p>
        </div>
      </div>
    </footer>
  )
}
