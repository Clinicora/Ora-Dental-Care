import type { ChangeEventHandler, ReactNode } from 'react'
import { ui } from '../../content/site'
import { useLanguage } from '../../i18n/language'

type FieldShellProps = {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactNode
}

function RequiredMark({ required }: { required?: boolean }) {
  const { t } = useLanguage()
  if (!required) return null
  return (
    <span className="field__required" aria-hidden="true">
      * <span className="sr-only">{t(ui.required)}</span>
    </span>
  )
}

export function FieldShell({ id, label, error, hint, required, children }: FieldShellProps) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
        <RequiredMark required={required} />
      </label>
      {children}
      {hint && !error && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

type TextFieldProps = {
  id: string
  label: string
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
  type?: 'text' | 'email' | 'tel' | 'date'
  placeholder?: string
  autoComplete?: string
  required?: boolean
  error?: string
  hint?: string
  min?: string
}

export function TextField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  required,
  error,
  hint,
  min,
}: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} required={required}>
      <input
        className="field__input"
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        min={min}
      />
    </FieldShell>
  )
}

type TextAreaFieldProps = {
  id: string
  label: string
  value: string
  onChange: ChangeEventHandler<HTMLTextAreaElement>
  placeholder?: string
  rows?: number
  error?: string
  required?: boolean
}

export function TextAreaField({ id, label, value, onChange, placeholder, rows = 4, error, required }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} required={required}>
      <textarea
        className="field__input field__textarea"
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
    </FieldShell>
  )
}

type SelectFieldProps = {
  id: string
  label: string
  value: string
  onChange: ChangeEventHandler<HTMLSelectElement>
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
  required?: boolean
}

export function SelectField({ id, label, value, onChange, options, placeholder, error, required }: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} required={required}>
      <select
        className="field__input field__select"
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  )
}
