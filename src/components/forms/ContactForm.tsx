import { useState } from 'react'
import type { FormEvent } from 'react'
import { formCopy } from '../../content/site'
import { useLanguage } from '../../i18n/language'
import { isValidEmail } from '../../lib/validation'
import { openWhatsApp } from '../../lib/whatsapp'
import { ConsentCheckbox, DemoNotice, FormSuccess } from './FormBits'
import { TextAreaField, TextField } from './FormControls'
import { Icon } from '../ui/Icon'

type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>

const initialValues = {
  name: '',
  email: '',
  preferred: 'phone' as 'phone' | 'email',
  message: '',
  consent: false,
}

export function ContactForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [whatsAppUrl, setWhatsAppUrl] = useState('')

  const validate = (): Errors => {
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = t(formCopy.errorName)
    if (!isValidEmail(values.email)) next.email = t(formCopy.errorEmail)
    if (!values.message.trim()) next.message = t(formCopy.errorMessage)
    if (!values.consent) next.consent = t(formCopy.errorConsent)
    return next
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    const message = [
      t(formCopy.waContactTitle),
      `${t(formCopy.name)}: ${values.name.trim()}`,
      `${t(formCopy.email)}: ${values.email.trim()}`,
      `${t(formCopy.preferredContact)}: ${
        values.preferred === 'email' ? t(formCopy.contactEmail) : t(formCopy.contactPhone)
      }`,
      `${t(formCopy.message)}: ${values.message.trim()}`,
    ].join('\n')

    setWhatsAppUrl(openWhatsApp(message))
    setSubmitted(true)
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setWhatsAppUrl('')
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <FormSuccess
        title={formCopy.successContactTitle}
        text={formCopy.successContact}
        link={whatsAppUrl ? { href: whatsAppUrl, label: formCopy.openWhatsApp } : undefined}
        onReset={reset}
      />
    )
  }

  return (
    <form className="clinic-form" onSubmit={handleSubmit} noValidate aria-describedby="contact-demo">
      <DemoNotice text={formCopy.demoContact} id="contact-demo" />
      <TextField
        id="contact-name"
        label={t(formCopy.name)}
        value={values.name}
        onChange={(event) => setValues({ ...values, name: event.target.value })}
        placeholder={t(formCopy.namePlaceholder)}
        autoComplete="name"
        required
        error={errors.name}
      />
      <TextField
        id="contact-email"
        label={t(formCopy.email)}
        type="email"
        value={values.email}
        onChange={(event) => setValues({ ...values, email: event.target.value })}
        placeholder={t(formCopy.emailPlaceholder)}
        autoComplete="email"
        required
        error={errors.email}
      />

      <fieldset className="field field--radio-group">
        <legend className="field__label">{t(formCopy.preferredContact)}</legend>
        <div className="radio-row">
          <label className="radio">
            <input
              type="radio"
              name="preferred-contact"
              value="phone"
              checked={values.preferred === 'phone'}
              onChange={() => setValues({ ...values, preferred: 'phone' })}
            />
            <span>{t(formCopy.contactPhone)}</span>
          </label>
          <label className="radio">
            <input
              type="radio"
              name="preferred-contact"
              value="email"
              checked={values.preferred === 'email'}
              onChange={() => setValues({ ...values, preferred: 'email' })}
            />
            <span>{t(formCopy.contactEmail)}</span>
          </label>
        </div>
      </fieldset>

      <TextAreaField
        id="contact-message"
        label={t(formCopy.message)}
        value={values.message}
        onChange={(event) => setValues({ ...values, message: event.target.value })}
        placeholder={t(formCopy.messagePlaceholder)}
        rows={5}
        required
        error={errors.message}
      />

      <ConsentCheckbox
        id="contact-consent"
        checked={values.consent}
        onChange={(checked) => setValues({ ...values, consent: checked })}
        error={errors.consent}
      />

      <button type="submit" className="btn btn--primary btn--block">
        <Icon name="chat" size={18} />
        <span>{t(formCopy.submitContact)}</span>
      </button>
      <p className="form-whatsapp-note">{t(formCopy.whatsAppNote)}</p>
    </form>
  )
}
