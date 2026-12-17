import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Lang, Localized } from '../content/types'
import { keepPhoneNumbersLtr } from '../lib/bidi'

const STORAGE_KEY = 'ora.lang'

/**
 * Keep phone numbers inside sentences in one left-to-right piece, so they do
 * not split across lines or reorder inside Arabic (RTL) paragraphs.
 */
function localizeValue<T>(value: T): T {
  if (typeof value === 'string') return keepPhoneNumbersLtr(value) as T
  if (Array.isArray(value) && value.every((item) => typeof item === 'string')) {
    return value.map((item) => keepPhoneNumbersLtr(item)) as T
  }
  return value
}

type LanguageValue = {
  lang: Lang
  dir: 'rtl' | 'ltr'
  setLang: (lang: Lang) => void
  toggleLang: () => void
  /** Read the current language from a localized content object. */
  t: <T>(value: Localized<T>) => T
}

const LanguageContext = createContext<LanguageValue | null>(null)

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    // Private mode or blocked storage: fall back to the default.
  }
  return 'ar'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Persisting is best-effort; the site still works for this session.
    }
  }, [lang, dir])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(() => setLangState((current) => (current === 'ar' ? 'en' : 'ar')), [])

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      dir,
      setLang,
      toggleLang,
      t: (localized) => localizeValue(localized[lang]),
    }),
    [lang, dir, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
