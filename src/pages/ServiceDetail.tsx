import { Link, useParams } from 'react-router-dom'
import { images } from '../content/images'
import { serviceDetail } from '../content/pages'
import { brand, ui } from '../content/site'
import { serviceBySlug } from '../content/services'
import type { Localized } from '../content/types'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { BookingForm } from '../components/forms/BookingForm'
import { Breadcrumbs } from '../components/ui/PageHero'
import { CallButton } from '../components/ui/CallButton'
import { CtaSection } from '../components/ui/CtaSection'
import { Icon } from '../components/ui/Icon'
import { NotFoundView, notFoundMeta } from './NotFound'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const service = serviceBySlug(slug ?? '')

  const title = service
    ? {
        ar: `${service.name.ar} | ${brand.ar.name}`,
        en: `${service.name.en} | ${brand.en.name}`,
      }
    : notFoundMeta.title
  const description = service
    ? { ar: service.short.ar, en: service.short.en }
    : notFoundMeta.description

  usePageMeta(title, description)

  if (!service) return <NotFoundView />

  const name = t(service.name)
  const heroImage = images.heroTreatment
  const heroAlt: Localized = {
    ar: 'صورة توضيحية لعلاج أسنان داخل العيادة',
    en: 'Illustrative image of a dental treatment inside the clinic',
  }

  return (
    <>
      <section className="service-hero">
        <div className="container">
          <Breadcrumbs
            items={[ui.home, ui.services, service.name].map((label, index) => ({
              label,
              to: index === 0 ? '/' : index === 1 ? '/services' : undefined,
            }))}
          />
          <div className="service-hero__head">
            <h1 className="service-hero__title">{name}</h1>
            <p className="service-hero__lead">{t(service.intro)}</p>
          </div>
          <figure className="service-hero__media">
            <img src={heroImage} alt={t(heroAlt)} width="1133" height="782" fetchPriority="high" />
          </figure>
        </div>
      </section>

      <section className="section service-content">
        <div className="container service-content__inner">
          <div className="prose">
            <h2 id="about-treatment">{t(serviceDetail.aboutTitle)}</h2>
            {t(service.paragraphs).map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}

            <h2 id="care-includes">{t(serviceDetail.includesTitle)}</h2>
            <ul className="check-list">
              {t(service.includes).map((item) => (
                <li key={item}>
                  <span className="check-list__icon" aria-hidden="true">
                    <Icon name="check" size={15} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 id="visit-steps">{t(serviceDetail.stepsTitle)}</h2>
            <ol className="step-list">
              {serviceDetail.steps.map((step, index) => (
                <li key={step.title.en} className="step-list__item">
                  <span className="step-list__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <strong>{t(step.title)}</strong>
                    <span>{t(step.text)}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="consult-card" id="consultation">
              <h2 id="consultation-title">{t(serviceDetail.consultTitle)}</h2>
              <p>{t(serviceDetail.consultLead)}</p>
              <ul className="check-list check-list--compact">
                {t(serviceDetail.consultIncludes).map((item) => (
                  <li key={item}>
                    <span className="check-list__icon" aria-hidden="true">
                      <Icon name="check" size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="consult-card__actions">
                <Link to="/appointment" className="btn btn--primary">
                  <Icon name="calendar" size={18} />
                  <span>{t(ui.book)}</span>
                </Link>
                <CallButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft booking-section" aria-labelledby="service-book-title">
        <div className="container booking-layout">
          <div className="booking-intro">
            <h2 id="service-book-title">{t(serviceDetail.bookLeadTitle)}</h2>
            <p>{t(serviceDetail.bookLead)}</p>
            <figure className="booking-intro__media">
              <img
                src={images.heroTreatment}
                alt={t({
                  ar: 'طبيب أسنان يعالج مريضًا في عيادة حديثة (صورة توضيحية)',
                  en: 'A dentist treating a patient in a modern clinic (illustrative image)',
                })}
                width="675"
                height="780"
                loading="lazy"
              />
            </figure>
          </div>
          <div className="booking-card">
            <h2 className="booking-card__title">
              {t(serviceDetail.bookTitle)} — {name}
            </h2>
            <BookingForm />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
