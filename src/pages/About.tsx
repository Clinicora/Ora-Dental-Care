import { useState } from 'react'
import { images } from '../content/images'
import { hero } from '../content/home'
import { about } from '../content/pages'
import { placeholders } from '../content/site'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { CtaSection } from '../components/ui/CtaSection'
import { Icon } from '../components/ui/Icon'
import { PageHero } from '../components/ui/PageHero'
import { BlueStats } from '../components/ui/Stats'

const meta = {
  title: {
    ar: 'من نحن | أورا لطب الأسنان',
    en: 'About Us | Ora Dental Care',
  },
  description: {
    ar: 'تعرّف على عيادة أورا لطب الأسنان مع د/ عمرو السبكي في سيدي بشر، الإسكندرية: جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
    en: 'Learn about Ora Dental Care with Dr. Amr El-Sobky in Sidi Bishr, Alexandria: all services for dental treatment, cosmetic dentistry, and implants.',
  },
}

export function AboutPage() {
  const { t } = useLanguage()
  usePageMeta(meta.title, meta.description)
  const [videoNotice, setVideoNotice] = useState(false)

  return (
    <>
      <PageHero badge={about.badge} title={about.title} lead={about.lead} />

      <section className="about-media container" aria-label={t(about.teamImageCaption)}>
        <figure className="about-media__figure">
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
          <figcaption>{t(about.teamImageCaption)}</figcaption>
        </figure>
      </section>

      <section className="section about-who" aria-labelledby="about-who-title">
        <div className="container">
          <div className="about-who__grid">
            <h2 id="about-who-title" className="about-who__title">
              {t(about.who.title.lead)} <span className="accent">{t(about.who.title.accent)}</span>
            </h2>
            <div className="about-who__text">
              {t(about.who.paragraphs).map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <BlueStats items={hero.stats} />
          <p className="section-note section-note--center">{t(placeholders.stats)}</p>
        </div>
      </section>

      <section className="section section--soft about-story" aria-labelledby="about-story-title">
        <div className="container about-story__grid">
          <div className="about-story__content">
            <p className="kicker">{t(about.story.kicker)}</p>
            <h2 id="about-story-title" className="about-story__title">
              {t(about.story.title.lead)} <span className="accent">{t(about.story.title.accent)}</span>
            </h2>
            <p>{t(about.story.paragraph)}</p>
          </div>

          <div className="about-story__media">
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
            <button type="button" className="video-card" onClick={() => setVideoNotice((value) => !value)}>
              <span className="video-card__play" aria-hidden="true">
                <Icon name="play" size={18} />
              </span>
              <span className="video-card__text">
                <span>{t(about.story.videoLabel)}</span>
                <strong>{t(about.story.videoAction)}</strong>
              </span>
            </button>
            {videoNotice && (
              <p className="video-note" role="status">
                {t(about.story.videoUnavailable)}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section care-band" aria-labelledby="care-band-title">
        <div className="container">
          <div className="section-heading section-heading--center section-heading--on-blue">
            <h2 id="care-band-title" className="section-heading__title">
              {t(about.careBand.title)}
            </h2>
            <p className="section-heading__lead">{t(about.careBand.lead)}</p>
          </div>
          <div className="care-band__grid">
            {about.careBand.cards.map((card) => (
              <article key={card.title.en} className="band-card">
                <span className="band-card__icon" aria-hidden="true">
                  <Icon name={card.icon} size={22} />
                </span>
                <h3 className="band-card__title">{t(card.title)}</h3>
                <p className="band-card__text">{t(card.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
