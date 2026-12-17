export type Lang = 'ar' | 'en'

/** A string that exists in both site languages. */
export type Localized<T = string> = Record<Lang, T>

export type IconName =
  | 'tooth'
  | 'toothSolid'
  | 'calendar'
  | 'phone'
  | 'arrow'
  | 'arrowUp'
  | 'star'
  | 'starSolid'
  | 'users'
  | 'shield'
  | 'sparkles'
  | 'check'
  | 'quote'
  | 'plus'
  | 'minus'
  | 'menu'
  | 'close'
  | 'globe'
  | 'pin'
  | 'mail'
  | 'clock'
  | 'car'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'x'
  | 'chevronLeft'
  | 'chevronRight'
  | 'play'
  | 'smile'
  | 'heart'
  | 'scan'
  | 'chat'
  | 'award'
  | 'home'

export type Service = {
  slug: string
  icon: IconName
  image: string
  name: Localized<string>
  short: Localized<string>
  intro: Localized<string>
  paragraphs: Localized<string[]>
  includes: Localized<string[]>
}

export type Testimonial = {
  name: Localized<string>
  role: Localized<string>
  /** Star rating out of 5. */
  rating: number
  quote: Localized<string>
}

export type FaqItem = {
  question: Localized<string>
  answer: Localized<string>
}

export type Stat = {
  icon: IconName
  value: Localized<string>
  label: Localized<string>
}
