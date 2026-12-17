import { Link } from 'react-router-dom'
import { serviceImage } from '../content/images'
import { clinic } from '../content/clinic'
import {
  dentistsSection,
  faqSection,
  faqs,
  hero,
  servicesSection,
  whySection,
} from '../content/home'
import { placeholders, ui } from '../content/site'
import { services } from '../content/services'
import { dentists } from '../content/dentists'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { CallButton } from '../components/ui/CallButton'
import { CtaSection } from '../components/ui/CtaSection'
import { FaqAccordion } from '../components/ui/FaqAccordion'
import { Icon } from '../components/ui/Icon'
import { PortraitPlaceholder } from '../components/ui/PortraitPlaceholder'
import { ServiceCard } from '../components/ui/ServiceCard'
import { HeroStats } from '../components/ui/Stats'
import { Testimonials } from '../components/ui/Testimonials'

const doctor = dentists[0]

const meta = {
  title: {
    ar: 'عيادة أورا لطب الأسنان | د/ عمرو السبكي — سيدي بشر، الإسكندرية',
    en: 'Ora Dental Care | Dr. Amr El-Sobky — Sidi Bishr, Alexandria',
  },
  description: {
    ar: 'عيادة أورا لطب الأسنان مع د/ عمرو السبكي في سيدي بشر، الإسكندرية: جميع الخدمات لعلاج وتجميل وزراعة الأسنان. احجز زيارتك عبر واتساب +20 15 5046 2247.',
    en: 'Ora Dental Care with Dr. Amr El-Sobky in Sidi Bishr, Alexandria: all services for dental treatment, cosmetic dentistry, and implants. Book via WhatsApp at +20 15 5046 2247.',
  },
}

export function HomePage() {
  const { t } = useLanguage()
  usePageMeta(meta.title, meta.description)

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="badge">
              <Icon name="sparkles" size={16} />
              <span>{t(hero.badge)}</span>
            </p>
            <h1 className="hero__title">
              {t(hero.title.lead)} <span className="accent" >{t(hero.title.accent)}</span>
            </h1>
            <p className="hero__lead">{t(hero.lead)}</p>
            <div className="hero__actions">
              <Link to="/appointment" className="btn btn--primary">
                <Icon name="calendar" size={18} />
                <span>{t(ui.book)}</span>
              </Link>
              <CallButton />
            </div>
            <HeroStats items={hero.stats} note={t(placeholders.stats)} />
          </div>

          <div className="hero__media">
            <img
              src={serviceImage('hero-treatment')}
              alt={t({
                ar: 'طبيب أسنان يعالج مريضًا في عيادة حديثة (صورة توضيحية)',
                en: 'A dentist treating a patient in a modern clinic (illustrative image)',
              })}
              width="1672"
              height="941"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section section--soft services-section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="badge">
              <Icon name="tooth" size={16} />
              <span>{t(servicesSection.badge)}</span>
            </p>
            <h2 id="services-title" className="section-heading__title">
              {t(servicesSection.title.lead)} <span className="accent">{t(servicesSection.title.accent)}</span>
            </h2>
            <p className="section-heading__lead">{t(servicesSection.lead)}</p>
          </div>

          <div className="services-grid">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="section-more">
            <Link to="/services" className="text-link text-link--underline">
              <span>{t(ui.viewAllServices)}</span>
              <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section why-section" aria-labelledby="why-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="badge">
              <Icon name="shield" size={16} />
              <span>{t(whySection.badge)}</span>
            </p>
            <h2 id="why-title" className="section-heading__title">
              {t(whySection.title.lead)} <span className="accent">{t(whySection.title.accent)}</span>
            </h2>
            <p className="section-heading__lead">{t(whySection.lead)}</p>
          </div>

          <div className="why-grid">
            <div className="why-media">
              <img
                src={serviceImage('clinic-chair')}
                alt={t({
                  ar: 'كرسي أسنان وشاشة أشعة داخل عيادة أسنان (صورة توضيحية)',
                  en: 'A dental chair and X-ray screen inside a dental clinic (illustrative image)',
                })}
                width="557"
                height="520"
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

      <section className="section section--soft dentists-preview" aria-labelledby="dentists-title">
        <div className="container">
          <div className="dentist-spotlight">
            <div className="dentist-spotlight__visual">
              <figure className="dentist-spotlight__media">
                {doctor.photo ? (
                  <img
                    src={doctor.photo}
                    alt={t(doctor.photoAlt ?? doctor.name)}
                    width="1522"
                    height="2048"
                    loading="lazy"
                  />
                ) : (
                  <PortraitPlaceholder withLabel className="dentist-spotlight__placeholder" />
                )}
              </figure>
            </div>

            <div className="dentist-spotlight__body">
              <div className="section-heading">
                <p className="badge">
                  <Icon name="users" size={16} />
                  <span>{t(dentistsSection.badge)}</span>
                </p>
                <h2 id="dentists-title" className="section-heading__title">
                  {t(dentistsSection.title.lead)} <span className="accent">{t(dentistsSection.title.accent)}</span>
                </h2>
                <p className="section-heading__lead">{t(dentistsSection.lead)}</p>
              </div>

              <p className="dentist-spotlight__scope">{t(doctor.scope)}</p>

              <ul className="dentist-spotlight__tags">
                {services.map((service) => (
                  <li key={service.slug} className="dentist-spotlight__tag">
                    <Icon name={service.icon} size={16} />
                    <span>{t(service.name)}</span>
                  </li>
                ))}
              </ul>

              <ul className="dentist-spotlight__facts">
                {dentistsSection.facts.map((fact) => (
                  <li key={fact.label.en} className="dentist-spotlight__fact">
                    <Icon name={fact.icon} size={16} />
                    <span>
                      <strong>{t(fact.value)}</strong> {t(fact.label)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="dentist-spotlight__actions">
                <Link to="/appointment" className="btn btn--primary">
                  <Icon name="calendar" size={18} />
                  <span>{t(ui.book)}</span>
                </Link>
                <CallButton />
              </div>

              <div className="dentist-spotlight__more">
                <Link to="/dentists" className="text-link text-link--underline">
                  <span>{t(ui.viewAllDentists)}</span>
                  <Icon name="arrow" size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="section section--soft faq-section" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="badge">
              <Icon name="chat" size={16} />
              <span>{t(faqSection.badge)}</span>
            </p>
            <h2 id="faq-title" className="section-heading__title">
              {t(faqSection.title.lead)} <span className="accent">{t(faqSection.title.accent)}</span>
            </h2>
            <p className="section-heading__lead">{t(faqSection.lead)}</p>
          </div>

          <div className="faq-layout">
            <div className="faq-aside">
              <h3 className="faq-aside__title">
                {t(faqSection.asideTitle)} <span className="accent">{t(faqSection.asideAccent)}</span>
              </h3>
              <p className="faq-aside__text">{t(faqSection.asideText)}</p>
              <div className="contact-mini">
                <div className="contact-mini__item">
                  <span className="contact-mini__icon" aria-hidden="true">
                    <Icon name="phone" size={20} />
                  </span>
                  <span>
                    <span className="contact-mini__label">{t({ ar: 'اتصل بنا', en: 'Call us' })}</span>
                    {clinic.phone ? (
                      <a href={`tel:${clinic.phone.replace(/\s+/g, '')}`} dir="ltr">
                        {clinic.phone}
                      </a>
                    ) : (
                      <Link to="/contact#contact-details" className="placeholder-text">
                        {t(placeholders.phone)}
                      </Link>
                    )}
                  </span>
                </div>
                <div className="contact-mini__item">
                  <span className="contact-mini__icon" aria-hidden="true">
                    <Icon name="mail" size={20} />
                  </span>
                  <span>
                    <span className="contact-mini__label">{t({ ar: 'راسلنا', en: 'Email us' })}</span>
                    {clinic.email ? (
                      <a href={`mailto:${clinic.email}`} dir="ltr">
                        {clinic.email}
                      </a>
                    ) : (
                      <Link to="/contact" className="placeholder-text">
                        {t(placeholders.email)}
                      </Link>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="faq-aside-order">
              <FaqAccordion items={faqs} initialOpen={0} idPrefix="home-faq" />
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
