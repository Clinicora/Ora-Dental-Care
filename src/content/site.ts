import type { Localized } from './types'

export const brand: Localized<{ name: string; short: string }> = {
  ar: { name: 'أورا لطب الأسنان', short: 'أورا' },
  en: { name: 'Ora Dental Care', short: 'Ora' },
}

export const nav: { to: string; label: Localized }[] = [
  { to: '/', label: { ar: 'الرئيسية', en: 'Home' } },
  { to: '/services', label: { ar: 'الخدمات', en: 'Services' } },
  { to: '/dentists', label: { ar: 'طبيبك', en: 'Our Dentist' } },
  { to: '/about', label: { ar: 'من نحن', en: 'About Us' } },
  { to: '/appointment', label: { ar: 'اتصل بنا', en: 'Contact Us' } },
]

export const ui = {
  book: { ar: 'احجز زيارتك الآن', en: 'Book Your Visit' } satisfies Localized,
  bookShort: { ar: 'احجز زيارتك', en: 'Book' } satisfies Localized,
  call: { ar: 'اتصل بنا', en: 'Call Us' } satisfies Localized,
  callNow: { ar: 'اتصل الآن', en: 'Call Now' } satisfies Localized,
  learnMore: { ar: 'اعرف المزيد', en: 'Learn More' } satisfies Localized,
  viewAllServices: { ar: 'عرض جميع الخدمات', en: 'View All Services' } satisfies Localized,
  viewAllDentists: { ar: 'تعرّف على الطبيب', en: 'View Doctor Profile' } satisfies Localized,
  backHome: { ar: 'العودة للرئيسية', en: 'Go to Home' } satisfies Localized,
  goBack: { ar: 'رجوع', en: 'Go Back' } satisfies Localized,
  close: { ar: 'إغلاق', en: 'Close' } satisfies Localized,
  menu: { ar: 'القائمة', en: 'Menu' } satisfies Localized,
  skip: { ar: 'انتقل إلى المحتوى الرئيسي', en: 'Skip to main content' } satisfies Localized,
  languageLabel: { ar: 'تغيير اللغة', en: 'Change language' } satisfies Localized,
  switchTo: { ar: 'English', en: 'العربية' } satisfies Localized,
  home: { ar: 'الرئيسية', en: 'Home' } satisfies Localized,
  services: { ar: 'الخدمات', en: 'Services' } satisfies Localized,
  details: { ar: 'التفاصيل', en: 'Details' } satisfies Localized,
  placeholderDemo: {
    ar: 'لعلاج وتجميل وزراعة الأسنان',
    en: 'Treatment, Cosmetic & Implant Dentistry',
  } satisfies Localized,
  breadcrumb: { ar: 'مسار التصفح', en: 'Breadcrumb' } satisfies Localized,
  navLabel: { ar: 'التنقل الرئيسي', en: 'Main navigation' } satisfies Localized,
  openMenu: { ar: 'فتح القائمة', en: 'Open menu' } satisfies Localized,
  closeMenu: { ar: 'إغلاق القائمة', en: 'Close menu' } satisfies Localized,
  bookNav: { ar: 'حجز موعد', en: 'Appointment' } satisfies Localized,
  required: { ar: 'مطلوب', en: 'required' } satisfies Localized,
} as const

export const placeholders = {
  phone: { ar: 'تواصل معنا', en: 'Contact us' } satisfies Localized,
  email: { ar: 'تواصل معنا', en: 'Contact us' } satisfies Localized,
  address: { ar: 'تواصل معنا لمعرفة العنوان', en: 'Contact us for the address' } satisfies Localized,
  hours: {
    ar: 'تواصل معنا لمعرفة ساعات العمل',
    en: 'Contact us for opening hours',
  } satisfies Localized,
  map: { ar: 'موقع العيادة', en: 'Clinic location' } satisfies Localized,
  stats: {
    ar: 'د/ عمرو السبكي — تقييم 4.9 على Google',
    en: 'Dr. Amr El-Sobky — rated 4.9 on Google',
  } satisfies Localized,
  portrait: { ar: 'د/ عمرو السبكي — طبيب الأسنان', en: 'Dr. Amr El-Sobky — Dentist' } satisfies Localized,
  testimonials: {
    ar: 'مختارات من آراء المرضى على Google',
    en: 'Selected patient reviews from Google',
  } satisfies Localized,
} as const

export const footer = {
  about: {
    ar: 'عيادة أورا لطب الأسنان مع د/ عمرو السبكي في سيدي بشر، الإسكندرية — نقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
    en: 'Ora Dental Care with Dr. Amr El-Sobky in Sidi Bishr, Alexandria — offering all services for dental treatment, cosmetic dentistry, and implants.',
  } satisfies Localized,
  servicesTitle: { ar: 'خدماتنا', en: 'Our Services' } satisfies Localized,
  quickLinksTitle: { ar: 'روابط سريعة', en: 'Quick Links' } satisfies Localized,
  contactTitle: { ar: 'معلومات التواصل', en: 'Contact' } satisfies Localized,
  followUs: { ar: 'تابعنا', en: 'Follow us' } satisfies Localized,
  socialUnavailable: {
    ar: 'الرابط غير متوفر بعد',
    en: 'Link not available yet',
  } satisfies Localized,
  rights: {
    ar: 'جميع الحقوق محفوظة',
    en: 'All rights reserved',
  } satisfies Localized,
  placeholderNote: {
    ar: 'تواصل معنا لمعرفة ساعات العمل.',
    en: 'Contact us for opening hours.',
  } satisfies Localized,
} as const

export const formCopy = {
  name: { ar: 'الاسم الكامل', en: 'Full name' } satisfies Localized,
  namePlaceholder: { ar: 'أدخل اسمك الكامل', en: 'Enter your full name' } satisfies Localized,
  email: { ar: 'البريد الإلكتروني', en: 'Email address' } satisfies Localized,
  emailPlaceholder: { ar: 'you@example.com', en: 'you@example.com' } satisfies Localized,
  service: { ar: 'الخدمة المطلوبة', en: 'Service' } satisfies Localized,
  servicePlaceholder: { ar: 'اختر الخدمة', en: 'Select a service' } satisfies Localized,
  date: { ar: 'التاريخ المفضّل', en: 'Preferred date' } satisfies Localized,
  time: { ar: 'الوقت المفضّل', en: 'Preferred time' } satisfies Localized,
  timeMorning: { ar: 'صباحًا', en: 'Morning' } satisfies Localized,
  timeAfternoon: { ar: 'بعد الظهر', en: 'Afternoon' } satisfies Localized,
  timeEvening: { ar: 'مساءً', en: 'Evening' } satisfies Localized,
  timeAny: { ar: 'أي وقت مناسب', en: 'Any time' } satisfies Localized,
  message: { ar: 'الرسالة', en: 'Message' } satisfies Localized,
  messagePlaceholder: {
    ar: 'أخبرنا كيف يمكننا مساعدتك',
    en: 'Tell us how we can help',
  } satisfies Localized,
  preferredContact: { ar: 'طريقة التواصل المفضّلة', en: 'Preferred contact method' } satisfies Localized,
  contactPhone: { ar: 'الهاتف', en: 'Phone' } satisfies Localized,
  contactEmail: { ar: 'البريد الإلكتروني', en: 'Email' } satisfies Localized,
  consent: {
    ar: 'أوافق على استخدام بياناتي للتواصل معي بخصوص هذا الطلب.',
    en: 'I agree that my details may be used to contact me about this request.',
  } satisfies Localized,
  submitBooking: { ar: 'احجز موعدك', en: 'Book an Appointment' } satisfies Localized,
  submitContact: { ar: 'أرسل عبر واتساب', en: 'Send via WhatsApp' } satisfies Localized,
  required: { ar: 'مطلوب', en: 'required' } satisfies Localized,
  optional: { ar: 'اختياري', en: 'optional' } satisfies Localized,
  errorRequired: { ar: 'هذا الحقل مطلوب.', en: 'This field is required.' } satisfies Localized,
  errorName: {
    ar: 'أدخل الاسم الكامل (حرفان على الأقل).',
    en: 'Enter your full name (at least 2 characters).',
  } satisfies Localized,
  errorEmail: {
    ar: 'أدخل بريدًا إلكترونيًا صالحًا.',
    en: 'Enter a valid email address.',
  } satisfies Localized,
  errorDate: {
    ar: 'اختر تاريخًا في المستقبل.',
    en: 'Choose a future date.',
  } satisfies Localized,
  notSpecified: { ar: 'غير محدد', en: 'Not specified' } satisfies Localized,
  errorMessage: {
    ar: 'اكتب رسالتك.',
    en: 'Please write your message.',
  } satisfies Localized,
  errorConsent: {
    ar: 'يرجى الموافقة على استخدام بياناتك للمتابعة.',
    en: 'Please agree to the use of your details to continue.',
  } satisfies Localized,
  demoTitle: { ar: 'أكمل الإرسال عبر واتساب', en: 'Send through WhatsApp' } satisfies Localized,
  demoBooking: {
    ar: 'املأ بياناتك واضغط «احجز موعدك». سيُفتح واتساب برسالتك جاهزة، ثم اضغط إرسال من واتساب الخاص بك لإرسال طلب الموعد إلى العيادة على +20 15 5046 2247.',
    en: 'Fill in your details and press “Book an Appointment”. WhatsApp opens with your request ready — press Send in your own WhatsApp to deliver it to the clinic at +20 15 5046 2247.',
  } satisfies Localized,
  demoContact: {
    ar: 'املأ بياناتك واضغط «أرسل عبر واتساب». سيُفتح واتساب برسالتك جاهزة، ثم اضغط إرسال من واتساب الخاص بك لإرسالها إلى العيادة على +20 15 5046 2247.',
    en: 'Fill in your details and press “Send via WhatsApp”. WhatsApp opens with your message ready — press Send in your own WhatsApp to deliver it to the clinic at +20 15 5046 2247.',
  } satisfies Localized,
  successBookingTitle: { ar: 'أكمل الإرسال من واتساب', en: 'Finish sending in WhatsApp' } satisfies Localized,
  successBooking: {
    ar: 'فُتح واتساب في تبويب جديد وطلب الموعد جاهز. اضغط إرسال في واتساب لإرساله إلى العيادة. إذا لم يُفتح واتساب، استخدم الزر أدناه.',
    en: 'WhatsApp opened in a new tab with your appointment request ready. Press Send in WhatsApp to deliver it to the clinic. If WhatsApp didn’t open, use the button below.',
  } satisfies Localized,
  successContactTitle: { ar: 'أكمل الإرسال من واتساب', en: 'Finish sending in WhatsApp' } satisfies Localized,
  successContact: {
    ar: 'فُتح واتساب في تبويب جديد ورسالتك جاهزة. اضغط إرسال في واتساب لإرسالها إلى العيادة. إذا لم يُفتح واتساب، استخدم الزر أدناه.',
    en: 'WhatsApp opened in a new tab with your message ready. Press Send in WhatsApp to deliver it to the clinic. If WhatsApp didn’t open, use the button below.',
  } satisfies Localized,
  openWhatsApp: { ar: 'فتح واتساب', en: 'Open WhatsApp' } satisfies Localized,
  whatsAppNote: {
    ar: 'سيفتح واتساب برسالتك جاهزة، وتضغط أنت إرسال من واتساب الخاص بك.',
    en: 'WhatsApp opens with your message ready; you press Send from your own WhatsApp.',
  } satisfies Localized,
  waContactTitle: { ar: 'رسالة جديدة — Ora Dental Care', en: 'New message — Ora Dental Care' } satisfies Localized,
  reset: { ar: 'تعبئة نموذج آخر', en: 'Fill the form again' } satisfies Localized,
} as const
