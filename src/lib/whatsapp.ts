import { clinic } from '../content/clinic'

/** Digits-only WhatsApp number derived from the clinic phone (+20 15 5046 2247 -> 201550462247). */
export const whatsappNumber = (clinic.phone ?? '').replace(/\D/g, '')

export const buildWhatsAppUrl = (message: string) => {
  // WhatsApp reliably renders CRLF line breaks on its web and mobile apps.
  const withLineBreaks = message.replace(/\r?\n/g, '\r\n')
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(withLineBreaks)}`
}

/**
 * Open WhatsApp in a new tab with a prefilled message so the visitor sends it
 * from their own WhatsApp account. Returns the URL for a fallback link.
 */
export function openWhatsApp(message: string) {
  const url = buildWhatsAppUrl(message)
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  link.remove()
  return url
}
