import { useEffect, useRef } from 'react'
import { formCopy } from '../../content/site'
import type { Localized } from '../../content/types'
import { useLanguage } from '../../i18n/language'
import { Icon } from '../ui/Icon'

export function DemoNotice({ text, id }: { text: Localized; id?: string }) {
  const { t } = useLanguage()
  return (
    <div className="notice" role="note" id={id}>
      <span className="notice__icon" aria-hidden="true">
        <Icon name="chat" size={18} />
      </span>
      <div>
        <p className="notice__title">{t(formCopy.demoTitle)}</p>
        <p className="notice__text">{t(text)}</p>
      </div>
    </div>
  )
}

type FormSuccessProps = {
  title: Localized
  text: Localized
  onReset: () => void
  link?: { href: string; label: Localized }
}

export function FormSuccess({ title, text, onReset, link }: FormSuccessProps) {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return (
    <div className="form-success" ref={ref} tabIndex={-1} role="status">
      <span className="form-success__icon" aria-hidden="true">
        <Icon name="check" size={24} />
      </span>
      <h3 className="form-success__title">{t(title)}</h3>
      <p className="form-success__text">{t(text)}</p>
      {link && (
        <a className="btn btn--primary btn--sm" href={link.href} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" size={17} />
          {t(link.label)}
        </a>
      )}
      <button type="button" className="btn btn--outline btn--sm" onClick={onReset}>
        {t(formCopy.reset)}
      </button>
    </div>
  )
}

type ConsentProps = {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
}

export function ConsentCheckbox({ id, checked, onChange, error }: ConsentProps) {
  const { t } = useLanguage()
  return (
    <div className={`field field--checkbox${error ? ' field--error' : ''}`}>
      <div className="checkbox-row">
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <label htmlFor={id}>{t(formCopy.consent)}</label>
      </div>
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function PlaceholderChip({ label }: { label: string }) {
  return (
    <span className="chip">
      <span className="chip__dot" aria-hidden="true" />
      {label}
    </span>
  )
}
