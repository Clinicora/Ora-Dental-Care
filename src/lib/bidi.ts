/**
 * Phone numbers written as "+20 12 08260622" or "012 08260522" inside Arabic
 * (RTL) sentences can break across lines between their groups, which makes
 * them hard to read. Wrapping each number in a left-to-right bidi isolate and
 * joining its groups with no-break spaces keeps it in one piece and always
 * reads left-to-right.
 */
const LRI = '\u2066' // Left-to-Right Isolate
const PDI = '\u2069' // Pop Directional Isolate
const NBSP = '\u00a0'
const LRM = '\u200e' // legacy left-to-right mark that used to sit before "+20"

// A run of at least 9 digits (optionally starting with "+" and grouped by spaces).
const PHONE_RUN = /(?:\u200e)?\+?\d(?:[ \u00a0-]?\d){8,}/g

export function keepPhoneNumbersLtr(text: string): string {
  if (!text) return text
  return text.replace(PHONE_RUN, (match) => {
    const body = match.replace(LRM, '').replace(/[ \u00a0]/g, NBSP)
    return `${LRI}${body}${PDI}`
  })
}
