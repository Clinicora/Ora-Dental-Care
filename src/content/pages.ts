import type { IconName, Localized } from './types'

/* ---------------------------------- About --------------------------------- */

export const about = {
  badge: { ar: 'عن عيادة أورا لطب الأسنان', en: 'About Ora Dental Care' } satisfies Localized,
  title: {
    lead: { ar: 'عيادة أورا لطب الأسنان', en: 'Ora Dental Care' },
    accent: { ar: 'مع د/ عمرو السبكي', en: 'with Dr. Amr El-Sobky' },
  },
  lead: {
    ar: 'عيادة أورا لطب الأسنان مع د/ عمرو السبكي، وتقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان في سيدي بشر، الإسكندرية.',
    en: 'Ora Dental Care with Dr. Amr El-Sobky offers all services for dental treatment, cosmetic dentistry, and implants in Sidi Bishr, Alexandria.',
  } satisfies Localized,
  teamImageCaption: {
    ar: 'صورة توضيحية — عيادة أورا لطب الأسنان',
    en: 'Illustrative image — Ora Dental Care',
  } satisfies Localized,
  who: {
    title: {
      lead: { ar: 'من نحن ولماذا', en: 'Who We Are & Why' },
      accent: { ar: 'يختارنا المرضى؟', en: 'Patients Choose Us' },
    },
    paragraphs: {
      ar: [
        'عيادة أورا لطب الأسنان مع د/ عمرو السبكي، وتقع في شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب، الإسكندرية. نقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
        'يصف المرضى على Google د/ عمرو بأنه صبور ومحترم وخفيف اليد، ويشيدون بنظافة العيادة وتعقيمها، والأجهزة الحديثة، والالتزام بالمواعيد، والمتابعة بعد الزيارة.',
      ],
      en: [
        'Ora Dental Care with Dr. Amr El-Sobky is located at 30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque, Alexandria. We offer all services for dental treatment, cosmetic dentistry, and implants.',
        'Patients on Google describe Dr. Amr as patient, respectful, and gentle, and praise the clinic’s cleanliness and sterilization, modern equipment, punctuality, and follow-up after visits.',
      ],
    },
  },
  story: {
    kicker: { ar: 'نهجنا', en: 'Our Approach' } satisfies Localized,
    title: {
      lead: { ar: 'ابتسامتك تستحق', en: 'Your smile deserves' },
      accent: { ar: 'رعاية متكاملة', en: 'complete care' },
    },
    paragraph: {
      ar: 'في عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية، نستقبلكم بجميع الخدمات لعلاج وتجميل وزراعة الأسنان، مع شرح واضح وتجربة مريحة.',
      en: 'At Ora Dental Care in Sidi Bishr, Alexandria, we welcome you with all services for dental treatment, cosmetic dentistry, and implants, clear explanations, and a comfortable experience.',
    } satisfies Localized,
    videoLabel: { ar: 'موقع عيادة أورا لطب الأسنان', en: 'Ora Dental Care location' } satisfies Localized,
    videoAction: { ar: 'عرض العنوان', en: 'View address' } satisfies Localized,
    videoUnavailable: {
      ar: 'شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب، الإسكندرية، مصر.',
      en: '30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque, Alexandria, Egypt.',
    } satisfies Localized,
  },
  careBand: {
    title: { ar: 'رعاية تضع المريض أولًا', en: 'Care That Puts Patients First' } satisfies Localized,
    lead: {
      ar: 'هذه أبرز النقاط التي يذكرها المرضى في مراجعات Google عن عيادة أورا لطب الأسنان.',
      en: 'Here is what patients highlight in Google reviews of Ora Dental Care.',
    } satisfies Localized,
    cards: [
      {
        icon: 'tooth',
        title: { ar: 'نظافة العيادة', en: 'Clinic cleanliness' },
        text: {
          ar: 'نظافة العيادة من أول ما يذكره المرضى في مراجعاتهم على Google.',
          en: 'Clinic cleanliness is one of the first things patients mention in their Google reviews.',
        },
      },
      {
        icon: 'scan',
        title: { ar: 'التعقيم', en: 'Sterilization' },
        text: {
          ar: 'التعقيم من أبرز النقاط التي يشيد بها المرضى.',
          en: 'Sterilization is one of the highlights patients praise.',
        },
      },
      {
        icon: 'smile',
        title: { ar: 'طبيب بخفة يد', en: 'A gentle, light touch' },
        text: {
          ar: 'يشيد المرضى بخفة يد د/ عمرو، حتى مع الإبر، وبصبره واحترامه.',
          en: 'Patients praise Dr. Amr’s light touch, even with needles, along with his patience and respect.',
        },
      },
      {
        icon: 'chat',
        title: { ar: 'التزام ومتابعة', en: 'Punctuality & follow-up' },
        text: {
          ar: 'مواعيد منظمة وانتظار قصير، ومتابعة بعد الزيارة.',
          en: 'Organized appointments, short waits, and follow-up after your visit.',
        },
      },
    ] as { icon: IconName; title: Localized; text: Localized }[],
  },
}

/* --------------------------------- Contact -------------------------------- */

export const contact = {
  badge: { ar: 'تواصل مع عيادة أورا لطب الأسنان', en: 'Contact Ora Dental Care' } satisfies Localized,
  title: { ar: 'نحن هنا للمساعدة في ابتسامتك', en: 'We’re Here to Help Your Smile' } satisfies Localized,
  lead: {
    ar: 'لديك سؤال أو ترغب في حجز زيارة؟ راسلنا على واتساب +20 15 5046 2247 أو اتصل على نفس الرقم أو زر عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية.',
    en: 'Have a question or ready to book a visit? Message us on WhatsApp at +20 15 5046 2247, call the same number, or visit Ora Dental Care in Sidi Bishr, Alexandria.',
  } satisfies Localized,
  connectTitle: { ar: 'لنبقَ على تواصل', en: 'Let’s Connect' } satisfies Localized,
  connectText: {
    ar: 'في عيادة أورا لطب الأسنان نقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان مع د/ عمرو السبكي.',
    en: 'At Ora Dental Care we offer all services for dental treatment, cosmetic dentistry, and implants with Dr. Amr El-Sobky.',
  } satisfies Localized,
  formTitle: { ar: 'راسلنا', en: 'Send us a message' } satisfies Localized,
  info: {
    visit: { ar: 'زورونا', en: 'Visit us' } satisfies Localized,
    call: { ar: 'اتصل بنا', en: 'Call us' } satisfies Localized,
    email: { ar: 'راسلنا', en: 'Email us' } satisfies Localized,
    hours: { ar: 'ساعات العمل', en: 'Opening hours' } satisfies Localized,
  },
  visitTitle: { ar: 'زيارة عيادة أورا لطب الأسنان', en: 'Visit Ora Dental Care' } satisfies Localized,
  parkingTitle: { ar: 'موقعنا في سيدي بشر', en: 'Find us in Sidi Bishr' } satisfies Localized,
  parkingText: {
    ar: 'شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب.',
    en: '30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque.',
  } satisfies Localized,
  mapNote: {
    ar: 'خريطة موقع عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية.',
    en: 'Map showing Ora Dental Care in Sidi Bishr, Alexandria.',
  } satisfies Localized,
  questions: {
    badge: { ar: 'أسئلة سريعة', en: 'Common Questions' } satisfies Localized,
    title: {
      ar: 'إجابات سريعة تساعدك قبل التواصل',
      en: 'Quick answers to help you before you reach out',
    } satisfies Localized,
    items: [
      {
        icon: 'calendar' as IconName,
        question: { ar: 'كيف أحجز موعدًا؟', en: 'How can I book an appointment?' },
        answer: {
          ar: 'راسلنا على واتساب +20 15 5046 2247 أو اتصل على نفس الرقم.',
          en: 'Message us on WhatsApp at +20 15 5046 2247 or call the same number.',
        },
      },
      {
        icon: 'chat' as IconName,
        question: { ar: 'أين تقع عيادة أورا لطب الأسنان؟', en: 'Where is Ora Dental Care located?' },
        answer: {
          ar: 'شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب، الإسكندرية، مصر.',
          en: '30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque, Alexandria, Egypt.',
        },
      },
      {
        icon: 'calendar' as IconName,
        question: { ar: 'ما الذي تقدمه عيادة أورا لطب الأسنان؟', en: 'What does Ora Dental Care offer?' },
        answer: {
          ar: 'جميع الخدمات لعلاج وتجميل وزراعة الأسنان مع د/ عمرو السبكي، ومنها طب الأسنان التجميلي وتبييض الأسنان، تقويم الأسنان، زراعة الأسنان، حشوات الأسنان، خلع ضرس العقل، والاستشارات.',
          en: 'All services for dental treatment, cosmetic dentistry, and implants with Dr. Amr El-Sobky, including cosmetic dentistry and teeth whitening, orthodontics, dental implants, fillings, wisdom tooth extraction, and consultations.',
        },
      },
    ],
  },
}

/* -------------------------------- Appointment ------------------------------ */

export const appointment = {
  badge: { ar: 'احجز زيارتك الآن', en: 'Book your visit' } satisfies Localized,
  title: { ar: 'احجز زيارتك في عيادة أورا لطب الأسنان', en: 'Book Your Visit at Ora Dental Care' } satisfies Localized,
  lead: {
    ar: 'لحجز زيارتك، املأ الاستمارة أدناه واضغط «احجز موعدك» لفتح واتساب برسالتك جاهزة وإرسالها إلى العيادة، أو اتصل على +20 15 5046 2247.',
    en: 'For appointments, fill in the form below and press “Book an Appointment” to open WhatsApp with your request ready and send it to the clinic, or call +20 15 5046 2247.',
  } satisfies Localized,
  formTitle: { ar: 'بيانات طلب الموعد', en: 'Appointment request details' } satisfies Localized,
  sideTitle: { ar: 'قبل أن تحجز', en: 'Before you book' } satisfies Localized,
  sidePoints: {
    ar: [
      'لحجز زيارتك، راسلنا على واتساب +20 15 5046 2247.',
      'أو اتصل بالعيادة على نفس الرقم.',
      'زورنا في شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب، الإسكندرية.',
    ],
    en: [
      'For appointments, message us on WhatsApp at +20 15 5046 2247.',
      'Or call the clinic on the same number.',
      'Visit us at 30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque, Alexandria.',
    ],
  } satisfies Localized<string[]>,
  sideNote: {
    ar: 'عند الضغط على «احجز موعدك» يُفتح واتساب برسالتك جاهزة، وتضغط أنت إرسال من واتساب الخاص بك. الموعد يُؤكَّد عند رد العيادة.',
    en: 'Pressing “Book an Appointment” opens WhatsApp with your request ready; you press Send from your own WhatsApp. The appointment is confirmed once the clinic replies.',
  } satisfies Localized,
}

/* ----------------------------- Service details ---------------------------- */

export const serviceDetail = {
  aboutTitle: { ar: 'عن هذا العلاج', en: 'About this treatment' } satisfies Localized,
  includesTitle: { ar: 'ماذا تشمل الرعاية', en: 'What the care includes' } satisfies Localized,
  stepsTitle: { ar: 'كيف تسير زيارتك', en: 'How your visit works' } satisfies Localized,
  steps: [
    {
      title: { ar: 'التقييم', en: 'Assessment' },
      text: {
        ar: 'نستمع إلى ما يزعجك ونفحص الأسنان واللثة قبل أي قرار.',
        en: 'We listen to your concerns and examine your teeth and gums before deciding anything.',
      },
    },
    {
      title: { ar: 'الخطة', en: 'Your plan' },
      text: {
        ar: 'نشرح الخيارات والخطوات والإطار الزمني المتوقع بوضوح.',
        en: 'We explain the options, steps, and expected timeframe clearly.',
      },
    },
    {
      title: { ar: 'العلاج', en: 'Treatment' },
      text: {
        ar: 'ننفّذ العلاج مع الاهتمام براحتك وبأعلى معايير النظافة والتعقيم.',
        en: 'We carry out treatment with attention to your comfort, cleanliness, and sterilization.',
      },
    },
    {
      title: { ar: 'المتابعة', en: 'Follow-up' },
      text: {
        ar: 'نراجع النتيجة ونقدّم إرشادات للعناية بعد الزيارة.',
        en: 'We review the result and give guidance for care after your visit.',
      },
    },
  ],
  consultTitle: { ar: 'استشارة تقييم أولية', en: 'Initial assessment consultation' } satisfies Localized,
  consultLead: {
    ar: 'تبدأ الرحلة باستشارة يستمع فيها د/ عمرو السبكي إلى مخاوفك ويقيّم حالتك ويشرح الخيارات المناسبة.',
    en: 'The journey starts with a consultation where Dr. Amr El-Sobky listens to your concerns, assesses your case, and explains suitable options.',
  } satisfies Localized,
  consultIncludes: {
    ar: [
      'تقييم شامل لصحة الفم',
      'مناقشة الخيارات المتاحة',
      'شرح واضح لخطوات العلاج',
      'إرشادات للعناية المنزلية',
    ],
    en: [
      'A comprehensive oral health assessment',
      'A discussion of the available options',
      'A clear explanation of the treatment steps',
      'Guidance for care at home',
    ],
  } satisfies Localized<string[]>,
  bookTitle: { ar: 'احجز زيارتك', en: 'Book your visit' } satisfies Localized,
  bookLeadTitle: { ar: 'امنح ابتسامتك رعاية متكاملة.', en: 'Give Your Smile Complete Care.' } satisfies Localized,
  bookLead: {
    ar: 'لحجز زيارتك، املأ الاستمارة أدناه واضغط «احجز موعدك» لفتح واتساب برسالتك جاهزة وإرسالها إلى العيادة، أو اتصل على +20 15 5046 2247.',
    en: 'For appointments, fill in the form below and press “Book an Appointment” to open WhatsApp with your request ready and send it to the clinic, or call +20 15 5046 2247.',
  } satisfies Localized,
}

/* ----------------------------- Dentist details ---------------------------- */

export const dentistsPage = {
  badge: { ar: 'طبيبك', en: 'Your Dentist' } satisfies Localized,
  title: {
    lead: { ar: 'د/ عمرو السبكي،', en: 'Dr. Amr El-Sobky,' },
    accent: { ar: 'طبيب أسنانك في أورا', en: 'your dentist at Ora Dental Care' },
  },
  lead: {
    ar: 'عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية — جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
    en: 'Ora Dental Care in Sidi Bishr, Alexandria — all services for dental treatment, cosmetic dentistry, and implants.',
  } satisfies Localized,
}

export const dentistDetail = {
  aboutTitle: { ar: 'نبذة عن الطبيب', en: 'About the Doctor' } satisfies Localized,
  bio: {
    ar: [
      'د/ عمرو السبكي هو طبيب الأسنان في عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية، ويقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
      'يصفه المرضى على Google بأنه صبور ومحترم وخفيف اليد، ويشيدون بنظافة العيادة وتعقيمها، والأجهزة الحديثة، والالتزام بالمواعيد، والمتابعة بعد الزيارة.',
    ],
    en: [
      'Dr. Amr El-Sobky is the dentist at Ora Dental Care in Sidi Bishr, Alexandria, offering all services for dental treatment, cosmetic dentistry, and implants.',
      'Patients on Google describe him as patient, respectful, and gentle, and praise the clinic’s cleanliness and sterilization, modern equipment, punctuality, and follow-up after visits.',
    ],
  } satisfies Localized<string[]>,
  factsTitle: { ar: 'تقييمات وآراء المرضى', en: 'Ratings & Patient Reviews' } satisfies Localized,
  careTitle: { ar: 'مجالات الرعاية في عيادة أورا لطب الأسنان', en: 'Care areas at Ora Dental Care' } satisfies Localized,
  clinicTitle: { ar: 'بيانات العيادة', en: 'Clinic Details' } satisfies Localized,
  highlightsTitle: { ar: 'لماذا يختار المرضى د/ عمرو السبكي؟', en: 'Why patients choose Dr. Amr El-Sobky' } satisfies Localized,
  highlights: [
    {
      title: { ar: 'خفة يد ولطف في التعامل', en: 'A light touch and gentle manner' },
      note: { ar: 'من مراجعات المرضى على Google', en: 'From patient reviews on Google' },
      text: {
        ar: 'يذكر المرضى أن يد الطبيب خفيفة، حتى مع الإبر، وأنه صبور ومحترم مع المريض والمرافقين.',
        en: 'Patients note that his hand is light, even with needles, and that he is patient and respectful with patients and their companions.',
      },
    },
    {
      title: { ar: 'التعقيم والنظافة', en: 'Sterilization & cleanliness' },
      note: { ar: 'من مراجعات المرضى على Google', en: 'From patient reviews on Google' },
      text: {
        ar: 'نظافة العيادة والتعقيم من أكثر ما يشيد به المرضى في مراجعاتهم.',
        en: 'Clinic cleanliness and sterilization are among the things patients praise most in their reviews.',
      },
    },
    {
      title: { ar: 'أحدث الأجهزة', en: 'Modern equipment' },
      note: { ar: 'من مراجعات المرضى على Google', en: 'From patient reviews on Google' },
      text: {
        ar: 'عيادة مجهزة بأحدث الأجهزة والتقنيات، كما يشير المرضى في تقييماتهم.',
        en: 'A clinic equipped with modern equipment and technology, as patients point out in their reviews.',
      },
    },
    {
      title: { ar: 'مواعيد منظمة ومتابعة', en: 'Organized visits & follow-up' },
      note: { ar: 'من مراجعات المرضى على Google', en: 'From patient reviews on Google' },
      text: {
        ar: 'التزام بالمواعيد وانتظار قصير، ومتابعة بعد الزيارة تجعل التجربة أسهل وأكثر راحة.',
        en: 'Punctual appointments, short waits, and follow-up after your visit make the experience easier and more comfortable.',
      },
    },
  ],
}

/* ---------------------------------- 404 ---------------------------------- */

export const notFound = {
  badge: { ar: 'صفحة غير موجودة', en: 'Page not found' } satisfies Localized,
  title: { ar: 'عذرًا! هذه الصفحة غير موجودة', en: 'Oops! This page is missing' } satisfies Localized,
  text: {
    ar: 'يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها. لا تقلق، يمكنك العودة إلى الصفحة الرئيسية لمواصلة تصفح عيادة أورا لطب الأسنان.',
    en: 'It looks like the page you are looking for does not exist or may have been moved. Don’t worry, return to the homepage to continue browsing Ora Dental Care.',
  } satisfies Localized,
}
