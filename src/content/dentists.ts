import type { Localized } from './types'

export type Dentist = {
  slug: string
  name: Localized
  role: Localized
  scope: Localized
  photo?: string
  photoAlt?: Localized
}

export const dentists: Dentist[] = [
  {
    slug: 'amr-el-sobky',
    name: { ar: 'د/ عمرو السبكي', en: 'Dr. Amr El-Sobky' },
    role: { ar: 'طبيب الأسنان', en: 'Dentist' },
    scope: {
      ar: 'يستقبل د/ عمرو السبكي المرضى في عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية، ويقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
      en: 'Dr. Amr El-Sobky sees patients at Ora Dental Care in Sidi Bishr, Alexandria, offering all services for dental treatment, cosmetic dentistry, and implants.',
    },
    photoAlt: {
      ar: 'د/ عمرو السبكي، طبيب الأسنان في عيادة أورا لطب الأسنان',
      en: 'Dr. Amr El-Sobky, dentist at Ora Dental Care',
    },
  },
]

export const dentistBySlug = (slug: string) => dentists.find((dentist) => dentist.slug === slug)
