import { Link } from 'react-router-dom'
import { notFound } from '../content/pages'
import { ui } from '../content/site'
import { useLanguage } from '../i18n/language'
import { usePageMeta } from '../hooks/usePageMeta'
import { CtaSection } from '../components/ui/CtaSection'
import { Icon } from '../components/ui/Icon'

export const notFoundMeta = {
  title: {
    ar: 'الصفحة غير موجودة | أورا لطب الأسنان',
    en: 'Page not found | Ora Dental Care',
  },
  description: {
    ar: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها. عُد إلى الصفحة الرئيسية لمواصلة تصفح عيادة أورا لطب الأسنان.',
    en: 'The page you are looking for does not exist or has moved. Return to the homepage to continue browsing Ora Dental Care.',
  },
}

export function NotFoundView() {
  const { t } = useLanguage()

  return (
    <>
      <section className="not-found">
        <div className="container not-found__inner">
          <div className="not-found__code" aria-hidden="true">
            <span>4</span>
            <span className="not-found__tooth">
              <Icon name="toothSolid" size={190} />
            </span>
            <span>4</span>
          </div>

          <div className="not-found__card">
            <h1 className="not-found__title">{t(notFound.title)}</h1>
            <p className="not-found__text">{t(notFound.text)}</p>
            <Link to="/" className="btn btn--primary">
              <Icon name="home" size={18} />
              <span>{t(ui.backHome)}</span>
            </Link>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  )
}

export function NotFoundPage() {
  usePageMeta(notFoundMeta.title, notFoundMeta.description)
  return <NotFoundView />
}
