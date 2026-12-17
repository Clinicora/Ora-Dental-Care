export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const isValidEmail = (value: string) => emailPattern.test(value.trim())

export const countDigits = (value: string) => value.replace(/\D/g, '').length

export const isValidPhone = (value: string) => countDigits(value) >= 7

export function toDateInputValue(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function isValidFutureDate(value: string) {
  if (!value) return true
  const today = toDateInputValue(new Date())
  return value >= today
}
