import { Link, Navigate, useParams } from 'react-router-dom'
import { clinic } from '../content/clinic'
import { dentistBySlug, dentists } from '../content/dentists'
import { dentistsSection } from '../content/home'
import { contact, dentistDetail, dentistsPage } from '../content/pages'
import { placeholders, ui } from '../content/site'
import { services } from '../content/services'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { CallButton } from '../components/ui/CallButton'
import { CtaSection } from '../components/ui/CtaSection'
import { Icon } from '../components/ui/Icon'
import { PageHero } from '../components/ui/PageHero'
import { PortraitPlaceholder } from '../components/ui/PortraitPlaceholder'
import { NotFoundPage } from './NotFound'

const doctor = dentists[0]

const meta = {
  title: {
    ar: 'د/ عمرو السبكي | أورا لطب الأسنان',
    en: 'Dr. Amr El-Sobky | Ora Dental Care',
  },
  description: {
    ar: 'تعرّف على د/ عمرو السبكي، طبيب الأسنان في عيادة أورا لطب الأسنان بسيدي بشر، الإسكندرية: جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
    en: 'Meet Dr. Amr El-Sobky, dentist at Ora Dental Care in Sidi Bishr, Alexandria: all services for dental treatment, cosmetic dentistry, and implants.',
  },
}

/**
 * The clinic has a single doctor, so the old listing and profile URLs both land
 * on the combined page. Unknown slugs still resolve to the 404 view.
 */
export function DentistSlugRedirect() {
  const { slug } = useParams()
  return dentistBySlug(slug ?? '') ? <Navigate replace to="/dentists" /> : <NotFoundPage />
}

export function DentistPage() {
  const { lang, t } = useLanguage()
  usePageMeta(meta.title, meta.description)

  const address = clinic.address[lang]

  return (
    <>
      <PageHero
        badge={dentistsPage.badge}
        badgeIcon="users"
        title={dentistsPage.title}
        lead={dentistsPage.lead}
      />

      <section
        className="section section--flush-top dentist-profile"
        id="profile"
        aria-labelledby="doctor-about-title"
      >
        <div className="container">
          <article className="doctor-hero">
            <div className="doctor-hero__visual">
              <figure className="doctor-hero__media">
                {doctor.photo ? (
                  <img
                    src={doctor.photo}
                    alt={t(doctor.photoAlt ?? doctor.name)}
                    width="1522"
                    height="2048"
                  />
                ) : (
                  <PortraitPlaceholder withLabel className="doctor-hero__placeholder" />
                )}
              </figure>
            </div>

            <div className="doctor-hero__body">
              <h2 id="doctor-about-title" className="doctor-hero__title">
                {t(dentistDetail.aboutTitle)}
              </h2>

              {t(dentistDetail.bio).map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="prose-paragraph">
                  {paragraph}
                </p>
              ))}

              <div className="dentist-profile__actions">
                <Link to="/appointment" className="btn btn--primary">
                  <Icon name="calendar" size={18} />
                  <span>{t(ui.book)}</span>
                </Link>
                <CallButton />
              </div>
            </div>
          </article>

          <div className="doctor-facts" role="group" aria-labelledby="doctor-facts-title">
            <h2 id="doctor-facts-title" className="sr-only">
              {t(dentistDetail.factsTitle)}
            </h2>
            <ul className="doctor-facts__grid">
              {dentistsSection.facts.map((fact) => (
                <li key={fact.label.en} className="doctor-fact">
                  <span className="doctor-fact__icon" aria-hidden="true">
                    <Icon name={fact.icon} size={20} />
                  </span>
                  <span className="doctor-fact__copy">
                    <strong className="doctor-fact__value">{t(fact.value)}</strong>
                    <span className="doctor-fact__label">{t(fact.label)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--soft doctor-services" aria-labelledby="care-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="badge">
              <Icon name="tooth" size={16} />
              <span>{t(ui.services)}</span>
            </p>
            <h2 id="care-title" className="section-heading__title">
              {t(dentistDetail.careTitle)}
            </h2>
          </div>

          <div className="care-grid care-grid--links">
            {services.map((service) => (
              <article key={service.slug} className="care-card care-card--link">
                <span className="care-card__icon" aria-hidden="true">
                  <Icon name={service.icon} size={22} />
                </span>
                <h3 className="care-card__title">
                  <Link to={`/services/${service.slug}`} className="care-card__link">
                    {t(service.name)}
                  </Link>
                </h3>
                <p className="care-card__text">{t(service.short)}</p>
                <span className="care-card__more" aria-hidden="true">
                  <span>{t(ui.learnMore)}</span>
                  <Icon name="arrow" size={16} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section doctor-practice" aria-labelledby="practice-title">
        <div className="container doctor-practice__grid">
          <div className="doctor-practice__content">
            <h2 id="practice-title" className="education__title">
              {t(dentistDetail.highlightsTitle)}
            </h2>
            <ol className="timeline">
              {dentistDetail.highlights.map((entry) => (
                <li key={entry.title.en} className="timeline__item">
                  <span className="timeline__dot" aria-hidden="true" />
                  <div>
                    <h3 className="timeline__title">{t(entry.title)}</h3>
                    <p className="timeline__org">{t(entry.text)}</p>
                    <p className="timeline__years">{t(entry.note)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="clinic-card" aria-labelledby="clinic-card-title">
            <h2 id="clinic-card-title" className="clinic-card__title">
              {t(dentistDetail.clinicTitle)}
            </h2>
            <ul className="clinic-card__list">
              <li className="clinic-card__item">
                <span className="clinic-card__icon" aria-hidden="true">
                  <Icon name="pin" size={19} />
                </span>
                <span className="clinic-card__copy">
                  <span className="clinic-card__label">{t(contact.info.visit)}</span>
                  <span className={address ? 'clinic-card__value' : 'clinic-card__value placeholder-text'}>
                    {address ?? t(placeholders.address)}
                  </span>
                </span>
              </li>
              <li className="clinic-card__item">
                <span className="clinic-card__icon" aria-hidden="true">
                  <Icon name="phone" size={19} />
                </span>
                <span className="clinic-card__copy">
                  <span className="clinic-card__label">{t(contact.info.call)}</span>
                  {clinic.phone ? (
                    <a
                      className="clinic-card__value clinic-card__value--link"
                      href={`tel:${clinic.phone.replace(/\s+/g, '')}`}
                      dir="ltr"
                    >
                      {clinic.phone}
                    </a>
                  ) : (
                    <span className="clinic-card__value placeholder-text">{t(placeholders.phone)}</span>
                  )}
                </span>
              </li>
              <li className="clinic-card__item">
                <span className="clinic-card__icon" aria-hidden="true">
                  <Icon name="mail" size={19} />
                </span>
                <span className="clinic-card__copy">
                  <span className="clinic-card__label">{t(contact.info.email)}</span>
                  {clinic.email ? (
                    <a
                      className="clinic-card__value clinic-card__value--link"
                      href={`mailto:${clinic.email}`}
                      dir="ltr"
                    >
                      {clinic.email}
                    </a>
                  ) : (
                    <span className="clinic-card__value placeholder-text">{t(placeholders.email)}</span>
                  )}
                </span>
              </li>
              <li className="clinic-card__item">
                <span className="clinic-card__icon" aria-hidden="true">
                  <Icon name="clock" size={19} />
                </span>
                <span className="clinic-card__copy">
                  <span className="clinic-card__label">{t(contact.info.hours)}</span>
                  {clinic.hours ? (
                    <span className="clinic-card__hours">
                      {clinic.hours.map((row) => (
                        <span key={row.days.en} className="clinic-card__hours-row">
                          <span>{t(row.days)}</span>
                          <span>{t(row.time)}</span>
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className="clinic-card__value placeholder-text">{t(placeholders.hours)}</span>
                  )}
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
