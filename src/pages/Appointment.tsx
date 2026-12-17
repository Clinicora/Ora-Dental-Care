import { clinic } from '../content/clinic'
import { appointment, contact } from '../content/pages'
import { placeholders } from '../content/site'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { BookingForm } from '../components/forms/BookingForm'
import { CallButton } from '../components/ui/CallButton'
import { Icon } from '../components/ui/Icon'
import { PageHero } from '../components/ui/PageHero'

const meta = {
  title: {
    ar: 'احجز زيارتك | أورا لطب الأسنان',
    en: 'Book Your Visit | Ora Dental Care',
  },
  description: {
    ar: 'احجز زيارتك في عيادة أورا لطب الأسنان: راسلنا على واتساب +20 15 5046 2247 أو اتصل على نفس الرقم. العنوان: شارع ٣٠ سيدي بشر قبلي، الإسكندرية.',
    en: 'Book your visit at Ora Dental Care: message us on WhatsApp at +20 15 5046 2247 or call the same number. Located at 30 St., Sidi Bishr Qebli, Alexandria.',
  },
}

export function AppointmentPage() {
  const { t } = useLanguage()
  usePageMeta(meta.title, meta.description)

  return (
    <>
      <PageHero badge={appointment.badge} badgeIcon="calendar" title={{ lead: appointment.title }} lead={appointment.lead} />

      <section className="section appointment" aria-labelledby="appointment-form-title">
        <div className="container appointment__grid">
          <aside className="appointment__aside">
            <h2 className="appointment__aside-title">{t(appointment.sideTitle)}</h2>
            <ul className="check-list check-list--compact">
              {t(appointment.sidePoints).map((point) => (
                <li key={point.slice(0, 20)}>
                  <span className="check-list__icon" aria-hidden="true">
                    <Icon name="check" size={15} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="appointment__contact">
              <p className="appointment__contact-label">{t(contact.info.call)}</p>
              {clinic.phone ? (
                <a href={`tel:${clinic.phone.replace(/\s+/g, '')}`} className="appointment__phone" dir="ltr">
                  {clinic.phone}
                </a>
              ) : (
                <p className="placeholder-text appointment__phone">{t(placeholders.phone)}</p>
              )}
              <CallButton variant="outline" />
            </div>

            <p className="appointment__note">{t(appointment.sideNote)}</p>
          </aside>

          <div className="booking-card booking-card--appointment">
            <h2 id="appointment-form-title" className="booking-card__title">
              {t(appointment.formTitle)}
            </h2>
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  )
}
