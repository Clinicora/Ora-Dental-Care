import { clinic } from '../content/clinic'
import { contact } from '../content/pages'
import { placeholders } from '../content/site'
import type { IconName } from '../content/types'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { ContactForm } from '../components/forms/ContactForm'
import { CtaSection } from '../components/ui/CtaSection'
import { Icon } from '../components/ui/Icon'
import { PageHero } from '../components/ui/PageHero'

const meta = {
  title: {
    ar: 'اتصل بنا | أورا لطب الأسنان',
    en: 'Contact Us | Ora Dental Care',
  },
  description: {
    ar: 'تواصل مع عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية: واتساب وهاتف +20 15 5046 2247، البريد الإلكتروني oradentalcare30@gmail.com، والموقع على الخريطة.',
    en: 'Contact Ora Dental Care in Sidi Bishr, Alexandria: WhatsApp and phone +20 15 5046 2247, email oradentalcare30@gmail.com, and map location.',
  },
}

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

export function ContactPage() {
  const { lang, t } = useLanguage()
  usePageMeta(meta.title, meta.description)
  const address = clinic.address[lang] ?? t(placeholders.address)

  return (
    <>
      <PageHero
        badge={contact.badge}
        badgeIcon="chat"
        title={{ lead: contact.title }}
        lead={contact.lead}
        variant="blue"
      />

      <section className="section contact-main" aria-labelledby="contact-form-title">
        <div className="container contact-main__grid">
          <div className="contact-main__details" id="contact-details">
            <h2 className="contact-main__title">{t(contact.connectTitle)}</h2>
            <p className="contact-main__text">{t(contact.connectText)}</p>

            <ul className="info-list">
              <li className="info-list__item">
                <span className="info-list__icon" aria-hidden="true">
                  <Icon name="pin" size={20} />
                </span>
                <span>
                  <span className="info-list__label">{t(contact.info.visit)}</span>
                  <span className={clinic.address[lang] ? 'info-list__value' : 'info-list__value placeholder-text'}>
                    {address}
                  </span>
                </span>
              </li>
              <li className="info-list__item">
                <span className="info-list__icon" aria-hidden="true">
                  <Icon name="phone" size={20} />
                </span>
                <span>
                  <span className="info-list__label">{t(contact.info.call)}</span>
                  {clinic.phone ? (
                    <a className="info-list__value" href={`tel:${clinic.phone.replace(/\s+/g, '')}`} dir="ltr">
                      {clinic.phone}
                    </a>
                  ) : (
                    <span className="info-list__value placeholder-text">{t(placeholders.phone)}</span>
                  )}
                </span>
              </li>
              <li className="info-list__item">
                <span className="info-list__icon" aria-hidden="true">
                  <Icon name="mail" size={20} />
                </span>
                <span>
                  <span className="info-list__label">{t(contact.info.email)}</span>
                  {clinic.email ? (
                    <a className="info-list__value" href={`mailto:${clinic.email}`} dir="ltr">
                      {clinic.email}
                    </a>
                  ) : (
                    <span className="info-list__value placeholder-text">{t(placeholders.email)}</span>
                  )}
                </span>
              </li>
              <li className="info-list__item">
                <span className="info-list__icon" aria-hidden="true">
                  <Icon name="clock" size={20} />
                </span>
                <span>
                  <span className="info-list__label">{t(contact.info.hours)}</span>
                  {clinic.hours ? (
                    <span className="info-list__hours">
                      {clinic.hours.map((row) => (
                        <span key={row.days.en} className="info-list__hours-row">
                          <span>{t(row.days)}</span>
                          <span>{t(row.time)}</span>
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className="info-list__value placeholder-text">{t(placeholders.hours)}</span>
                  )}
                </span>
              </li>
            </ul>

            <div className="contact-socials">
              <span className="contact-socials__label">{t({ ar: 'تابعنا', en: 'Follow us' })}</span>
              <div className="contact-socials__list">
                {clinic.socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      className="social-link social-link--ghost"
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={socialNames[social.id]}
                    >
                      <Icon name={socialIcons[social.id]} size={18} />
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      className="social-link social-link--ghost social-link--inactive"
                      role="img"
                      aria-label={`${socialNames[social.id]} — ${t({ ar: 'الرابط غير متوفر بعد', en: 'Link not available yet' })}`}
                    >
                      <Icon name={socialIcons[social.id]} size={18} />
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2 id="contact-form-title" className="contact-form-card__title">
              {t(contact.formTitle)}
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section section--soft contact-visit" aria-labelledby="visit-title">
        <div className="container">
          <div className="contact-visit__head">
            <div>
              <h2 id="visit-title" className="contact-visit__title">
                {t(contact.visitTitle)}
              </h2>
              <p className={clinic.address[lang] ? '' : 'placeholder-text'}>
                {clinic.address[lang] ?? t(placeholders.address)}
              </p>
            </div>
            <div className="parking-card">
              <span className="parking-card__icon" aria-hidden="true">
                <Icon name="car" size={22} />
              </span>
              <span>
                <strong>{t(contact.parkingTitle)}</strong>
                <span>{t(contact.parkingText)}</span>
              </span>
            </div>
          </div>

          <div className="map-panel">
            {clinic.mapEmbedUrl ? (
              <iframe
                src={clinic.mapEmbedUrl}
                title={`${t(contact.visitTitle)} — ${t(placeholders.map)}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="map-placeholder" role="img" aria-label={t(placeholders.map)}>
                <span className="map-placeholder__grid" aria-hidden="true" />
                <span className="map-placeholder__pin" aria-hidden="true">
                  <Icon name="pin" size={26} />
                </span>
                <span className="map-placeholder__label">{t(placeholders.map)}</span>
                <span className="map-placeholder__note">{t(contact.mapNote)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section contact-questions" aria-labelledby="contact-questions-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="badge">
              <Icon name="chat" size={16} />
              <span>{t(contact.questions.badge)}</span>
            </p>
            <h2 id="contact-questions-title" className="section-heading__title section-heading__title--sm">
              {t(contact.questions.title)}
            </h2>
          </div>

          <div className="question-grid">
            {contact.questions.items.map((item) => (
              <article key={item.question.en} className="question-card">
                <span className="question-card__icon" aria-hidden="true">
                  <Icon name={item.icon} size={21} />
                </span>
                <h3 className="question-card__title">{t(item.question)}</h3>
                <p className="question-card__text">{t(item.answer)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
