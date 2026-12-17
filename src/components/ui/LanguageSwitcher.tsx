import { ui } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import type { Lang } from '../../content/types'

const options: { value: Lang; label: string; title: string }[] = [
  { value: 'ar', label: 'عربي', title: 'العربية' },
  { value: 'en', label: 'EN', title: 'English' },
]

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className="lang-switch" role="group" aria-label={t(ui.languageLabel)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="lang-switch__option"
          onClick={() => setLang(option.value)}
          aria-pressed={lang === option.value}
          aria-label={option.title}
          lang={option.value}
          dir={option.value === 'ar' ? 'rtl' : 'ltr'}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
