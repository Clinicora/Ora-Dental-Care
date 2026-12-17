import type { FaqItem, IconName, Localized, Stat, Testimonial } from './types'

type Heading = { lead: Localized; accent: Localized }

export const hero = {
  badge: { ar: 'لعلاج وتجميل وزراعة الأسنان', en: 'Treatment · Cosmetic · Implant Dentistry' } satisfies Localized,
  title: {
    lead: { ar: 'رعاية متكاملة لابتسامتك', en: 'Complete care for your smile' },
    accent: { ar: 'مع د/ عمرو السبكي', en: 'with Dr. Amr El-Sobky' },
  } satisfies Heading,
  lead: {
   ar: 'في عيادة أورا لطب الأسنان بشارع ٣٠ في الإسكندرية، يقدّم د. عمرو السبكي رعاية متكاملة لعلاج الأسنان وتجميلها وزراعتها، باهتمام يضع راحتك وابتسامتك أولًا.',
en: 'At Ora Dental Care on 30th Street in Alexandria, Dr. Amr El-Sobky provides comprehensive care for dental treatment, cosmetic dentistry, and implants—with your comfort and smile at the heart of every visit.',
  } satisfies Localized,
  stats: [
    { icon: 'star', value: { ar: '4.9', en: '4.9' }, label: { ar: 'تقييم Google', en: 'Google rating' } },
    { icon: 'chat', value: { ar: '50', en: '50' }, label: { ar: 'مراجعة 5 نجوم', en: 'five-star reviews' } },
    // { icon: 'users', value: { ar: '166', en: '166' }, label: { ar: 'متابع', en: 'followers' } },
    {
      icon: 'shield',
      value: { ar: 'جميع الخدمات', en: 'All Services' },
      label: { ar: 'لعلاج وتجميل وزراعة الأسنان', en: 'for treatment, cosmetic & implants' },
    },
  ] as Stat[],
}

export const servicesSection = {
  badge: { ar: 'خدماتنا', en: 'Our Services' } satisfies Localized,
  title: {
    lead: { ar: 'علاج وتجميل وزراعة', en: 'Treatment, cosmetic & implants' },
    accent: { ar: 'تحت سقف واحد', en: 'all under one roof' },
  } satisfies Heading,
  lead: {
    ar: 'في عيادة أورا لطب الأسنان نقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان، مع شرح واضح ورعاية تهتم براحتك في سيدي بشر، الإسكندرية.',
    en: 'At Ora Dental Care we offer all services for dental treatment, cosmetic dentistry, and implants, with clear explanations and care that puts your comfort first in Sidi Bishr, Alexandria.',
  } satisfies Localized,
}

export const whySection = {
  badge: { ar: 'لماذا أورا لطب الأسنان', en: 'Why choose Ora Dental Care' } satisfies Localized,
  title: {
    lead: { ar: 'رعاية متقنة،', en: 'Skilled care,' },
    accent: { ar: 'وراحة من أول زيارة', en: 'comfortable from the first visit' },
  } satisfies Heading,
  lead: {
    ar: 'هذه أبرز النقاط التي يذكرها المرضى في مراجعاتهم على Google عن د/ عمرو السبكي وعيادة أورا لطب الأسنان.',
    en: 'These are the highlights patients mention in their Google reviews of Dr. Amr El-Sobky and Ora Dental Care.',
  } satisfies Localized,
  cards: [
    {
      icon: 'users',
      title: { ar: 'طبيب ماهر ولطيف', en: 'Skilled, gentle doctor' },
      text: {
        ar: 'يصف المرضى د/ عمرو بأنه صبور ومحترم وخفيف اليد، حتى مع الإبر.',
        en: 'Patients describe Dr. Amr as patient, respectful, and gentle — even with needles.',
      },
    },
    {
      icon: 'scan',
      title: { ar: 'التعقيم والنظافة', en: 'Sterilization & cleanliness' },
      text: {
        ar: 'نظافة العيادة والتعقيم من أبرز ما يشيد به المرضى في مراجعاتهم.',
        en: 'Clinic cleanliness and sterilization are among the things patients praise most.',
      },
    },
    {
      icon: 'sparkles',
      title: { ar: 'أحدث الأجهزة', en: 'Modern equipment' },
      text: {
        ar: 'عيادة مجهزة بأحدث الأجهزة والتقنيات، كما يذكر المرضى في تقييماتهم.',
        en: 'The clinic is equipped with modern equipment and technology, as patients note in their reviews.',
      },
    },
    {
      icon: 'calendar',
      title: { ar: 'مواعيد منظمة ومتابعة', en: 'Organized visits & follow-up' },
      text: {
        ar: 'التزام بالمواعيد وانتظار قصير، مع متابعة بعد الزيارة وتشغيل كرتون للأطفال.',
        en: 'Punctual appointments, short waits, follow-up after your visit, and cartoons for children.',
      },
    },
  ] as { icon: IconName; title: Localized; text: Localized }[],
}

export const dentistsSection = {
  badge: { ar: 'تعرّف على طبيبك', en: 'Meet Your Dentist' } satisfies Localized,
  title: {
    lead: { ar: 'د/ عمرو السبكي،', en: 'Dr. Amr El-Sobky,' },
    accent: { ar: 'طبيب أسنانك في أورا', en: 'your dentist at Ora Dental Care' },
  } satisfies Heading,
  lead: {
    ar: 'يرحب بك د/ عمرو السبكي في عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية.',
    en: 'Dr. Amr El-Sobky welcomes you at Ora Dental Care in Sidi Bishr, Alexandria.',
  } satisfies Localized,
  facts: [
    {
      icon: 'star',
      value: { ar: '4.9', en: '4.9' },
      label: { ar: 'تقييم Google', en: 'Google rating' },
    },
    {
      icon: 'chat',
      value: { ar: '16', en: '16' },
      label: { ar: 'مراجعة 5 نجوم', en: 'five-star reviews' },
    },
    {
      icon: 'users',
      value: { ar: '166', en: '166' },
      label: { ar: 'متابع', en: 'followers' },
    },
  ] as Stat[],
}

export const testimonialsSection = {
  badge: { ar: 'آراء مرضانا', en: 'What Our Patients Say' } satisfies Localized,
  title: {
    lead: { ar: 'مختارات من مراجعات', en: 'Highlights from' },
    accent: { ar: 'المرضى على Google', en: 'Google patient reviews' },
  } satisfies Heading,
  lead: {
    ar: 'تقييم 4.9 على Google — اقرأ ما يقوله المرضى عن د/ عمرو السبكي وعيادة أورا لطب الأسنان.',
    en: 'Rated 4.9 on Google — read what patients say about Dr. Amr El-Sobky and Ora Dental Care.',
  } satisfies Localized,
}

export const testimonials: Testimonial[] = [
  {
    name: { ar: 'Bishoy Saeed', en: 'Bishoy Saeed' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'دي أول مرة أعمل حشو لأسناني. الموضوع مكانش صعب، والدكتور محترف وممتاز. شكرًا يا دكتور. المكان حلو',
      en: 'This is the first time I have had my teeth filled. It wasn’t difficult — the doctor is professional and excellent. Thank you, doctor. The place is nice.',
    },
  },
  {
    name: { ar: 'Mohamed Elshazly', en: 'Mohamed Elshazly' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: '💯💯',
      en: '💯💯',
    },
  },
  {
    name: { ar: 'Manal Edokmak', en: 'Manal Edokmak' },
    role: { ar: 'مراجعة Google · قبل شهرين', en: 'Google review · 2 months ago' },
    rating: 5,
    quote: {
      ar: 'د/ عمرو ربنا يبارك فيه، خفيف اليد، وإنسان محترم جدًا وصبور، ومتقن لعمله. والتعقيم عنده ممتاز.',
      en: 'Dr. Amr, may God bless him, has a light touch, is a very respectful and patient person, and is very conscientious in his work. His sterilization is excellent.',
    },
  },
  {
    name: { ar: 'Abdo Hamad', en: 'Abdo Hamad' },
    role: { ar: 'مراجعة Google · قبل 4 أشهر', en: 'Google review · 4 months ago' },
    rating: 5,
    quote: {
      ar: 'من أفضل عيادات الأسنان اللي تعاملت معاها. احترافية واحترام وتنظيم ونظافة وتعقيم. الخدمة كانت ممتازة، باهتمام كبير ومعاملة رائعة من كل فريق العمل.',
      en: "One of the best dental clinics I've ever dealt with. Professionalism, respect, organization, cleanliness, and sterilization. The service was outstanding, with great attention and wonderful treatment from the entire staff.",
    },
  },
  {
    name: { ar: 'Koko Koko', en: 'Koko Koko' },
    role: { ar: 'مراجعة Google · قبل 4 أشهر', en: 'Google review · 4 months ago' },
    rating: 5,
    quote: {
      ar: 'المكان نظيف جدًا، والدكتور فعلًا ماهر وخفيف اليد وفاهم شغله كويس جدًا، والبنات اللي معاه في منتهى الذوق.',
      en: 'The place is very clean, the doctor is truly skilled, has a light touch, understands his work very well, and the girls with him are very polite.',
    },
  },
  {
    name: { ar: 'Kemo hamad', en: 'Kemo hamad' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'ربنا يبارك فيه، الدكتور خفيف اليد على الأسنان وخدمته ممتازة وبيستخدم أحدث الأجهزة والمكان مريح. وأما د/ عمرو فمُتقن لعمله جدًا.',
      en: 'God bless him, the doctor has a gentle touch on teeth, provides excellent service, uses the latest equipment, and the place is comfortable. As for Dr. Amr, he is very conscientious in his work.',
    },
  },
  {
    name: { ar: 'فاطمة حسام', en: 'Fatima Hossam' },
    role: { ar: 'مراجعة Google · قبل شهر', en: 'Google review · a month ago' },
    rating: 5,
    quote: {
      ar: 'العيادة مجهزة بأحدث التقنيات، والدكتور محترم وهادئ.',
      en: 'The clinic is equipped with the latest technology, and the doctor is respectful and calm.',
    },
  },
  {
    name: { ar: 'Moustafa Khanfour', en: 'Moustafa Khanfour' },
    role: { ar: 'مراجعة Google · قبل 11 شهرًا', en: 'Google review · 11 months ago' },
    rating: 5,
    quote: {
      ar: 'بصراحة وباختصار، ما شاء الله، محترفون ومهرة في عملهم.',
      en: "Honestly and in short, Masha'Allah, professional and skilled in their work.",
    },
  },
  {
    name: { ar: 'abdallah gamal', en: 'abdallah gamal' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'الدكتور ممتاز وفاهم شغله جدًا. المكان نظيف والاستقبال جميل، والمتابعة بعد الزيارة رائعة.',
      en: 'The doctor is excellent and very knowledgeable about his work. The place is clean, the reception is pleasant, and the follow-up after the visit is great.',
    },
  },
  {
    name: { ar: 'Abdalfattah “Abby” Abdallah', en: 'Abdalfattah “Abby” Abdallah' },
    role: { ar: 'مراجعة Google · قبل 9 أشهر', en: 'Google review · 9 months ago' },
    rating: 5,
    quote: {
      ar: 'د/ عمرو طبيب محترم وربنا يخاف منه. أسعاره منافسة، وبيستخدم أحدث التقنيات، وملتزم بمعايير نظافة عالية، وخدمته احترافية.',
      en: 'Dr. Amr is a respectable and God-fearing doctor. He offers competitive prices, uses the latest technologies, maintains high standards of cleanliness, and provides professional service.',
    },
  },
  {
    name: { ar: 'roka dody', en: 'roka dody' },
    role: { ar: 'مراجعة Google · قبل 10 أشهر', en: 'Google review · 10 months ago' },
    rating: 5,
    quote: {
      ar: 'بصراحة د/ عمرو ممتاز، إيده خفيفة جدًا في الإبر، وتعقيمه ممتاز.',
      en: 'Honestly, Dr. Amr is excellent, his hand is very light when it comes to needles, and his sterilization is superb.',
    },
  },
  {
    name: { ar: 'Zahra Kamel', en: 'Zahra Kamel' },
    role: { ar: 'مراجعة Google · قبل 6 أشهر', en: 'Google review · 6 months ago' },
    rating: 5,
    quote: {
      ar: 'العيادة كانت نظيفة والمواعيد منظمة جدًا، ومستنيتش كتير. فيها أجهزة جديدة والشغل مختلف. عملت حشو أسناني في يوم واحد ومستنيتش أيام علشان أخلص الحشو زي ما بيحصل عادةً.',
      en: "The clinic was clean and the appointments were well-organized. I didn't have to wait long. It has new equipment and the work is different. I got my teeth filled in one day and didn't have to wait days to finish the filling like I usually do.",
    },
  },
  {
    name: { ar: 'Shaimaa 3nbar', en: 'Shaimaa 3nbar' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'شكرًا د/ عمرو على صبرك وخدمتك الممتازة وحسن الاستقبال. العيادة نظيفة ومجهزة بأحدث تقنيات طب الأسنان والمواعيد دقيقة. بالتوفيق دائمًا.',
      en: 'Thank you, Dr. Amr, for your patience, your excellent service, and the warm welcome. The clinic is clean, equipped with the latest dental technology, and the appointments are punctual. Best of luck always.',
    },
  },
  {
    name: { ar: 'Hamo Hamo', en: 'Hamo Hamo' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'السلام عليكم ورحمة الله وبركاته. شكرًا جزيلًا د/ عمرو. فعلًا ربنا يبارك فيه، دكتور ماهر جدًا وملتزم بالمواعيد بدقة، والمكان نظيف جدًا وتعقيمه ممتاز.',
      en: 'Peace, mercy, and blessings of God be upon you. Thank you so much, Dr. Amr. Truly, God bless him, he is a very skilled doctor, extremely punctual, and the place is very clean with excellent sterilization.',
    },
  },
  {
    name: { ar: 'Wessam Mostafa', en: 'Wessam Mostafa' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'ما شاء الله، ربنا يبارك في د/ عمرو! العيادة نظيفة وجميلة جدًا، والأهم إنه بيشغّل كرتون للأطفال.',
      en: 'Wow, may God bless Dr. Amr! The clinic is very clean and beautiful, and most importantly, he plays cartoons for children.',
    },
  },
  {
    name: { ar: 'Taha mohammed', en: 'Taha mohammed' },
    role: { ar: 'مراجعة Google · قبل سنة', en: 'Google review · a year ago' },
    rating: 5,
    quote: {
      ar: 'أعجبني الأسلوب المحترم والذوق في التعامل مع المريض والمرافقين.',
      en: 'I was impressed by the respectful and courteous manner in which they treated the patient and their companions.',
    },
  },
]

export const faqSection = {
  badge: { ar: 'الأسئلة الشائعة', en: 'FAQ' } satisfies Localized,
  title: {
    lead: { ar: 'الأسئلة الشائعة', en: 'Frequently Asked Questions' },
    accent: { ar: 'نحن هنا للمساعدة', en: 'We’re Here to Help' },
  } satisfies Heading,
  lead: {
    ar: 'إجابات عن المواعيد والموقع وخدمات عيادة أورا لطب الأسنان.',
    en: 'Find answers about appointments, location, and services at Ora Dental Care.',
  } satisfies Localized,
  asideTitle: { ar: 'لا تزال لديك أسئلة؟', en: 'Still have questions?' } satisfies Localized,
  asideAccent: { ar: 'نحن هنا من أجلك!', en: 'We’re here for you!' } satisfies Localized,
  asideText: {
    ar: 'للحجز أو الاستفسار، راسلنا على واتساب +20 15 5046 2247 أو اتصل على نفس الرقم.',
    en: 'For appointments or enquiries, message us on WhatsApp at +20 15 5046 2247 or call the same number.',
  } satisfies Localized,
}

export const faqs: FaqItem[] = [
  {
    question: { ar: 'كيف أحجز موعدًا؟', en: 'How do I book an appointment?' },
    answer: {
      ar: 'لحجز زيارتك، راسلنا على واتساب +20 15 5046 2247 أو اتصل على نفس الرقم، أو املأ نموذج الحجز في صفحة «احجز زيارتك».',
      en: 'For appointments, message us on WhatsApp at +20 15 5046 2247 or call the same number, or fill in the booking form on the “Book Your Visit” page.',
    },
  },
  {
    question: { ar: 'أين تقع عيادة أورا لطب الأسنان؟', en: 'Where is Ora Dental Care located?' },
    answer: {
      ar: 'العنوان: شارع ٣٠ سيدي بشر قبلي، باتجاه شارع القاهرة، أمام مسجد العزيز المجيب، الإسكندرية، مصر.',
      en: 'Address: 30 St., Sidi Bishr Qebli, towards Cairo Street, in front of Al-Aziz Al-Mujeeb Mosque, Alexandria, Egypt.',
    },
  },
  {
    question: { ar: 'من الطبيب في عيادة أورا لطب الأسنان؟', en: 'Who is the dentist at Ora Dental Care?' },
    answer: {
      ar: 'د/ عمرو السبكي، طبيب الأسنان في عيادة أورا لطب الأسنان، ويقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان.',
      en: 'Dr. Amr El-Sobky, dentist at Ora Dental Care, offering all services for dental treatment, cosmetic dentistry, and implants.',
    },
  },
  {
    question: { ar: 'ما الخدمات التي تقدمها العيادة؟', en: 'What services does the clinic offer?' },
    answer: {
      ar: 'نقدّم جميع الخدمات لعلاج وتجميل وزراعة الأسنان، ومنها طب الأسنان التجميلي وتبييض الأسنان، تقويم الأسنان، زراعة الأسنان، حشوات الأسنان، خلع ضرس العقل، والاستشارات.',
      en: 'We offer all services for dental treatment, cosmetic dentistry, and implants, including cosmetic dentistry and teeth whitening, orthodontics, dental implants, fillings, wisdom tooth extraction, and consultations.',
    },
  },
  {
    question: { ar: 'ماذا يقول المرضى عن العيادة؟', en: 'What do patients say about the clinic?' },
    answer: {
      ar: 'يقيّم المرضى العيادة بـ 4.9 على Google، ويشيدون بخفة يد د/ عمرو ولطفه واحترامه، ونظافة العيادة وتعقيمها، والأجهزة الحديثة، والالتزام بالمواعيد، والمتابعة بعد الزيارة.',
      en: 'Patients rate the clinic 4.9 on Google, praising Dr. Amr’s gentle touch, kindness, and respect, the clinic’s cleanliness and sterilization, its modern equipment, punctuality, and follow-up after visits.',
    },
  },
  {
    question: { ar: 'كيف يمكنني التواصل مع العيادة؟', en: 'How can I contact the clinic?' },
    answer: {
      ar: 'واتساب وهاتف: +20 15 5046 2247 · البريد الإلكتروني: oradentalcare30@gmail.com · إنستغرام: oradentalcare30.',
      en: 'WhatsApp and phone: +20 15 5046 2247 · Email: oradentalcare30@gmail.com · Instagram: oradentalcare30.',
    },
  },
]

export const cta = {
  title: {
    lead: { ar: 'جاهز لابتسامة', en: 'Ready for a healthier,' },
    accent: { ar: 'أكثر صحة وثقة؟', en: 'more confident smile?' },
  } satisfies Heading,
  text: {
    ar: 'لحجز زيارتك، راسلنا على واتساب +20 15 5046 2247 أو اتصل على نفس الرقم. عيادة أورا لطب الأسنان في سيدي بشر، الإسكندرية.',
    en: 'For appointments, message us on WhatsApp at +20 15 5046 2247 or call the same number. Ora Dental Care is in Sidi Bishr, Alexandria.',
  } satisfies Localized,
}

export const allServicesHeading = {
  badge: { ar: 'خدماتنا', en: 'Our Dental Services' } satisfies Localized,
  title: {
    lead: { ar: 'خدمات متكاملة', en: 'Complete dental services' },
    accent: { ar: 'لعلاج وتجميل وزراعة الأسنان', en: 'for treatment, cosmetics & implants' },
  } satisfies Heading,
  lead: {
    ar: 'تعرّف على خدمات عيادة أورا لطب الأسنان: طب الأسنان التجميلي وتبييض الأسنان، تقويم الأسنان، زراعة الأسنان، حشوات الأسنان، خلع ضرس العقل، والاستشارات.',
    en: 'Explore the services at Ora Dental Care: cosmetic dentistry and teeth whitening, orthodontics, dental implants, fillings, wisdom tooth extraction, and consultations.',
  } satisfies Localized,
}

export const whyServiceSection = {
  title: {
    lead: { ar: 'رعاية أسنان شخصية', en: 'Personalized dental care' },
    accent: { ar: 'في عيادة أورا لطب الأسنان', en: 'at Ora Dental Care' },
  } satisfies Heading,
  lead: {
    ar: 'يقدّم د/ عمرو السبكي رعاية متكاملة لعلاج وتجميل وزراعة الأسنان مع شرح واضح ونصيحة صادقة ورعاية تهتم براحتك في سيدي بشر، الإسكندرية.',
    en: 'Dr. Amr El-Sobky offers complete care for dental treatment, cosmetic dentistry, and implants, with clear explanations, honest advice, and comfort-focused care in Sidi Bishr, Alexandria.',
  } satisfies Localized,
}
