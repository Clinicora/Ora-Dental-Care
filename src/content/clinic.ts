import type { Lang } from './types'

/**
 * Single source of truth for clinic facts supplied for Ora Dental Care.
 * Opening hours were not supplied, so they remain null and the UI directs
 * visitors to contact the clinic instead of showing invented times.
 */
type MaybeLocalized = Record<Lang, string | null>

export const clinic = {
  /** Appointments phone / WhatsApp number (+20 15 5046 2247 = 015 50462247). */
  phone: '+20 15 5046 2247' as string | null,
  email: 'oradentalcare30@gmail.com' as string | null,
  address: {
    ar: 'شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب، الإسكندرية، مصر',
    en: '30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque, Alexandria, Egypt',
  } as MaybeLocalized,
  /** Opening hours were not provided. */
  hours: null as { days: Record<Lang, string>; time: Record<Lang, string> }[] | null,
  /** Google Maps embed for the clinic listing (Ora Dental Care — Sidi Bishr). */
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Ora%20Dental%20Care%20%D8%AF%D9%83%D8%AA%D9%88%D8%B1%20%D8%B9%D9%85%D8%B1%D9%88%20%D8%A7%D9%84%D8%B3%D8%A8%D9%83%D9%8A&hl=ar&z=16&output=embed' as string | null,
  socials: [
    { id: 'instagram', url: 'https://www.instagram.com/oradentalcare30/' },
  ] as { id: 'facebook' | 'instagram' | 'youtube' | 'x'; url: string | null }[],
}

export const hasPhone = Boolean(clinic.phone)
export const hasEmail = Boolean(clinic.email)
