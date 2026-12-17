import type { Localized } from './types'

/**
 * Every image on the site is referenced from here.
 * Shared photo paths for hero and clinic imagery. Keep these paths in sync with
 * the files in public/images when swapping the template's image set.
 */
export const images = {
  heroTreatment: '/images/hero-treatment.jpg',
  clinicChair: '/images/clinic-chair.jpg',
  // Reuse the supplied wide clinic photo for interior sections.
  clinicInterior: '/images/clinic-chair.jpg',
} as const

export const serviceImage = (slug: string) => `/images/${slug}.jpg`

export const imageAlt = {
  heroTreatment: {
    ar: 'طبيب أسنان يعالج مريضًا في عيادة حديثة (صورة توضيحية)',
    en: 'A dentist treating a patient in a modern clinic (illustrative image)',
  } satisfies Localized,
  clinicChair: {
    ar: 'كرسي أسنان وشاشة أشعة داخل عيادة أسنان (صورة توضيحية)',
    en: 'A dental chair and X-ray screen inside a dental clinic (illustrative image)',
  } satisfies Localized,
  clinicInterior: {
    ar: 'استقبال عيادة أسنان بإضاءة دافئة وأثاث أزرق (صورة توضيحية)',
    en: 'A dental clinic reception area with warm lighting and blue seating (illustrative image)',
  } satisfies Localized,
}
