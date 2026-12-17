import { allServicesHeading, whyServiceSection, whySection } from '../content/home'
import { images } from '../content/images'
import { services } from '../content/services'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { CtaSection } from '../components/ui/CtaSection'
import { Icon } from '../components/ui/Icon'
import { PageHero } from '../components/ui/PageHero'
import { ServiceCard } from '../components/ui/ServiceCard'

const meta = {
  title: {
    ar: 'الخدمات | أورا لطب الأسنان',
    en: 'Services | Ora Dental Care',
  },
  description: {
    ar: 'تعرّف على خدمات عيادة أورا لطب الأسنان مع د/ عمرو السبكي: طب الأسنان التجميلي وتبييض الأسنان، تقويم الأسنان، زراعة الأسنان، حشوات الأسنان، خلع ضرس العقل، والاستشارات.',
    en: 'Explore Ora Dental Care services with Dr. Amr El-Sobky: cosmetic dentistry and teeth whitening, orthodontics, dental implants, fillings, wisdom tooth extraction, and consultations.',
  },
}

export function ServicesPage() {
  const { t } = useLanguage()
  usePageMeta(meta.title, meta.description)

  return (
    <>
      <PageHero
        badge={allServicesHeading.badge}
        title={allServicesHeading.title}
        lead={allServicesHeading.lead}
      />

      <section className="section section--soft section--flush-top" aria-label={t(allServicesHeading.badge)}>
        <div className="container">
          <div className="services-grid services-grid--page">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section services-why" aria-labelledby="services-why-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <h2 id="services-why-title" className="section-heading__title">
              {t(whyServiceSection.title.lead)}{' '}
              <span className="accent">{t(whyServiceSection.title.accent)}</span>
            </h2>
            <p className="section-heading__lead">{t(whyServiceSection.lead)}</p>
          </div>

          <div className="why-grid">
            <div className="why-media">
              <img
                src={images.clinicInterior}
                alt={t({
                  ar: 'استقبال عيادة أسنان بإضاءة دافئة وأثاث أزرق (صورة توضيحية)',
                  en: 'A dental clinic reception area with warm lighting and blue seating (illustrative image)',
                })}
                width="552"
                height="550"
                loading="lazy"
              />
            </div>
            {whySection.cards.map((card) => (
              <article key={card.title.en} className="feature-card">
                <span className="feature-card__icon" aria-hidden="true">
                  <Icon name={card.icon} size={21} />
                </span>
                <h3 className="feature-card__title">{t(card.title)}</h3>
                <p className="feature-card__text">{t(card.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
