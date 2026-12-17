import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, ui } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { Icon } from '../ui/Icon'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { Logo } from '../ui/Logo'

export function Header() {
  const { t, dir } = useLanguage()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <header className="site-header" dir="ltr">
      <div className="container header__inner">
        <Logo onNavigate={() => setOpen(false)} />

        <nav className="desktop-nav" dir={dir} aria-label={t(ui.navLabel)}>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `desktop-nav__link${isActive ? ' is-active' : ''}`}
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <LanguageSwitcher />
          <Link to="/appointment" className="btn btn--primary btn--sm header__cta">
            <Icon name="calendar" size={17} />
            <span>{t(ui.book)}</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t(ui.closeMenu) : t(ui.openMenu)}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <Logo onNavigate={close} />
              <button
                ref={closeRef}
                type="button"
                className="icon-button"
                onClick={close}
                aria-label={t(ui.closeMenu)}
              >
                <Icon name="close" size={22} />
              </button>
            </div>
            <nav className="mobile-menu__nav" dir={dir} aria-label={t(ui.navLabel)}>
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `mobile-menu__link${isActive ? ' is-active' : ''}`}
                  onClick={close}
                >
                  {t(item.label)}
                  <Icon name="arrow" size={18} />
                </NavLink>
              ))}
            </nav>
            <div className="mobile-menu__footer">
              <Link to="/appointment" className="btn btn--primary btn--block" onClick={close}>
                <Icon name="calendar" size={18} />
                <span>{t(ui.book)}</span>
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
          <button type="button" className="mobile-menu__scrim" aria-label={t(ui.closeMenu)} onClick={close} tabIndex={-1} />
        </div>
      )}
    </header>
  )
}
