import { Outlet } from 'react-router-dom'
import { ui } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollManager } from './ScrollManager'

export function Layout() {
  const { t } = useLanguage()

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        {t(ui.skip)}
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
