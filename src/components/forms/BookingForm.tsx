import { useState } from 'react'
import type { FormEvent } from 'react'
import { formCopy } from '../../content/site'
import { services } from '../../content/services'
import { useLanguage } from '../../i18n/language'
import { isValidFutureDate, toDateInputValue } from '../../lib/validation'
import { openWhatsApp } from '../../lib/whatsapp'
import { ConsentCheckbox, DemoNotice, FormSuccess } from './FormBits'
import { SelectField, TextAreaField, TextField } from './FormControls'
import { Icon } from '../ui/Icon'

type Errors = Partial<Record<'name' | 'service' | 'date' | 'consent', string>>

const initialValues = {
  name: '',
  service: '',
  date: '',
  message: '',
  consent: false,
}

export function BookingForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [whatsAppUrl, setWhatsAppUrl] = useState('')

  const minDate = toDateInputValue(new Date())
  const serviceOptions = services.map((service) => ({
    value: service.slug,
    label: t(service.name),
  }))

  const validate = (): Errors => {
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = t(formCopy.errorName)
    if (!values.service) next.service = t(formCopy.errorRequired)
    if (!isValidFutureDate(values.date)) next.date = t(formCopy.errorDate)
    if (!values.consent) next.consent = t(formCopy.errorConsent)
    return next
  }

  const buildMessage = () => {
    const serviceName = serviceOptions.find((option) => option.value === values.service)?.label ?? values.service
    return [
      `${t(formCopy.name)}: ${values.name.trim()}`,
      `${t(formCopy.service)}: ${serviceName}`,
      `${t(formCopy.date)}: ${values.date || t(formCopy.notSpecified)}`,
      `${t(formCopy.message)}: ${values.message.trim() || '—'}`,
    ].join('\n')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`booking-${firstError}`)?.focus()
      return
    }

    setWhatsAppUrl(openWhatsApp(buildMessage()))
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
        title={formCopy.successBookingTitle}
        text={formCopy.successBooking}
        link={whatsAppUrl ? { href: whatsAppUrl, label: formCopy.openWhatsApp } : undefined}
        onReset={reset}
      />
    )
  }

  return (
    <form className="clinic-form" onSubmit={handleSubmit} noValidate aria-describedby="booking-demo">
      <DemoNotice text={formCopy.demoBooking} id="booking-demo" />
      <div className="form-grid">
        <TextField
          id="booking-name"
          label={t(formCopy.name)}
          value={values.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
          placeholder={t(formCopy.namePlaceholder)}
          autoComplete="name"
          required
          error={errors.name}
        />
        <SelectField
          id="booking-service"
          label={t(formCopy.service)}
          value={values.service}
          onChange={(event) => setValues({ ...values, service: event.target.value })}
          options={serviceOptions}
          placeholder={t(formCopy.servicePlaceholder)}
          required
          error={errors.service}
        />
        <TextField
          id="booking-date"
          label={t(formCopy.date)}
          type="date"
          value={values.date}
          onChange={(event) => setValues({ ...values, date: event.target.value })}
          min={minDate}
          hint={t(formCopy.optional)}
          error={errors.date}
        />
        <div className="form-grid__full">
          <TextAreaField
            id="booking-message"
            label={t(formCopy.message)}
            value={values.message}
            onChange={(event) => setValues({ ...values, message: event.target.value })}
            placeholder={t(formCopy.messagePlaceholder)}
          />
        </div>
        <div className="form-grid__full">
          <ConsentCheckbox
            id="booking-consent"
            checked={values.consent}
            onChange={(checked) => setValues({ ...values, consent: checked })}
            error={errors.consent}
          />
        </div>
      </div>
      <button type="submit" className="btn btn--primary btn--block">
        <Icon name="calendar" size={18} />
        <span>{t(formCopy.submitBooking)}</span>
      </button>
      <p className="form-whatsapp-note">{t(formCopy.whatsAppNote)}</p>
    </form>
  )
}
