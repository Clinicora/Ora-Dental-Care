import type { IconName, Service } from './types'

export const services: Service[] = [
  {
    slug: 'esthetic-dentistry',
    icon: 'smile',
    image: '/images/dental-veneers.jpg',
    name: { ar: 'طب الأسنان التجميلي وتبييض الأسنان', en: 'Cosmetic Dentistry & Teeth Whitening' },
    short: {
      ar: 'ابتسامة أكثر إشراقًا مع رعاية تجميلية وتبييض للأسنان ضمن خطة تناسبك.',
      en: 'A brighter smile with cosmetic care and teeth whitening tailored to you.',
    },
    intro: {
      ar: 'ابتسامتك تبدأ من هنا. في عيادة أورا لطب الأسنان نقدّم طب الأسنان التجميلي وتبييض الأسنان مع د/ عمرو السبكي، بخطة تناسب ملامحك وأهدافك وشرح واضح لكل خطوة.',
      en: 'Your smile starts here. At Ora Dental Care, Dr. Amr El-Sobky offers cosmetic dentistry and teeth whitening with a plan suited to your features and goals, and a clear explanation of every step.',
    },
    paragraphs: {
      ar: [
        'نبدأ بالاستماع إلى ما يهمك: هل ترغب في تبييض الأسنان، أم تحسين شكل الابتسامة؟ ثم يفحص د/ عمرو أسنانك ولثتك ويشرح الخيارات المناسبة.',
        'نناقش معك خطوات العلاج والمدة المتوقعة قبل البدء، ونحرص على أن تكون النتيجة طبيعية ومتناسقة مع ملامحك.',
        'نقدّم إرشادات العناية بالأسنان بعد الجلسة للحفاظ على النتيجة أطول فترة ممكنة.',
      ],
      en: [
        'We start by listening to what matters to you: are you interested in teeth whitening, or in refining the look of your smile? Dr. Amr then examines your teeth and gums and explains the suitable options.',
        'We discuss the treatment steps and expected timeline before starting, aiming for a natural result that harmonizes with your features.',
        'We give you guidance on caring for your teeth after the appointment so the result lasts as long as possible.',
      ],
    },
    includes: {
      ar: [
        'استشارة وتقييم تجميلي للابتسامة',
        'مناقشة أهدافك والخيارات المتاحة',
        'خطة علاج مخصصة وشرح واضح للخطوات',
        'جلسات تبييض الأسنان حسب الحالة',
        'العناية براحتك خلال العلاج',
        'إرشادات العناية والمتابعة بعد الجلسة',
      ],
      en: [
        'Cosmetic consultation and smile assessment',
        'A discussion of your goals and available options',
        'A personalized treatment plan with clear steps',
        'Teeth whitening sessions suited to your case',
        'Attention to your comfort during treatment',
        'Aftercare guidance and follow-up',
      ],
    },
  },
  {
    slug: 'orthodontics',
    icon: 'sparkles',
    image: '/images/braces.jpg',
    name: { ar: 'تقويم الأسنان', en: 'Orthodontics & Braces' },
    short: {
      ar: 'تصحيح اصطفاف الأسنان والعضة بخطة تقويم مدروسة ومتابعة منتظمة.',
      en: 'Correcting tooth alignment and bite with a considered orthodontic plan and regular follow-up.',
    },
    intro: {
      ar: 'يساعد تقويم الأسنان على ترتيب الأسنان وتحسين العضة والمظهر العام للابتسامة. في عيادة أورا لطب الأسنان يقيّم د/ عمرو السبكي حالتك ويشرح لك خطة التقويم المناسبة.',
      en: 'Orthodontics helps straighten teeth and improve your bite and smile. At Ora Dental Care, Dr. Amr El-Sobky assesses your case and explains the right orthodontic plan for you.',
    },
    paragraphs: {
      ar: [
        'يبدأ التقويم بفحص الأسنان والعضة ومناقشة النتيجة التي تطمح إليها، ثم شرح خيارات التقويم والمدة المتوقعة بوضوح.',
        'نتابع تقدم العلاج خطوة بخطوة ونقدّم إرشادات العناية بالأسنان أثناء فترة التقويم.',
        'نحرص على أن تكون كل زيارة واضحة ومنظمة، مع الإجابة على أسئلتك قبل اتخاذ أي خطوة.',
      ],
      en: [
        'Orthodontic care begins with a thorough examination of your teeth and bite, a discussion of the result you hope for, and a clear explanation of the options and expected duration.',
        'We follow your progress step by step and give guidance on caring for your teeth throughout treatment.',
        'We make sure every visit is clear and well organized, answering your questions before any step is taken.',
      ],
    },
    includes: {
      ar: [
        'فحص الأسنان والعضة',
        'شرح خيارات التقويم والمدة المتوقعة',
        'خطة تقويم مناسبة لحالتك',
        'متابعة دورية لتقدم العلاج',
        'إرشادات النظافة أثناء التقويم',
        'العناية براحتك في كل زيارة',
      ],
      en: [
        'Examination of your teeth and bite',
        'A clear explanation of the options and expected duration',
        'An orthodontic plan suited to your case',
        'Regular follow-up on your progress',
        'Hygiene guidance during orthodontic treatment',
        'Attention to your comfort at every visit',
      ],
    },
  },
  {
    slug: 'dental-implants',
    icon: 'shield',
    image: '/images/dental-implants.jpg',
    name: { ar: 'زراعة الأسنان', en: 'Dental Implants' },
    short: {
      ar: 'حلول لتعويض الأسنان المفقودة بزراعة دقيقة ومتابعة بعد العلاج.',
      en: 'Solutions for missing teeth with precise implant care and follow-up.',
    },
    intro: {
      ar: 'زراعة الأسنان من الخيارات المهمة لتعويض الأسنان المفقودة واستعادة وظيفة المضغ والمظهر الطبيعي. في عيادة أورا لطب الأسنان يشرح لك د/ عمرو السبكي الخيارات المناسبة لحالتك ضمن خدمات زراعة الأسنان.',
      en: 'Dental implants are an important option for replacing missing teeth and restoring comfortable chewing and a natural look. At Ora Dental Care, Dr. Amr El-Sobky explains the implant options suited to your case.',
    },
    paragraphs: {
      ar: [
        'نبدأ بتقييم شامل لصحة الفم واللثة وعظام الفك لتحديد مدى ملاءمة الزراعة لحالتك.',
        'نشرح مراحل العلاج والمدة المتوقعة والتكلفة بوضوح قبل البدء، مع الحرص على التعقيم الكامل في كل مرحلة.',
        'نتابع حالتك بعد الزراعة ونقدّم إرشادات العناية اللازمة للحفاظ على النتيجة.',
      ],
      en: [
        'We begin with a thorough assessment of your oral health, gums, and jawbone to determine whether an implant is suitable for your case.',
        'We explain the treatment stages, expected timeline, and cost clearly before starting, with full sterilization at every stage.',
        'We follow up after placement and give the guidance you need to care for the result.',
      ],
    },
    includes: {
      ar: [
        'تقييم شامل لصحة الفم والفك',
        'شرح خيارات تعويض الأسنان المفقودة',
        'خطة زراعة مناسبة لحالتك',
        'تعقيم كامل في كل مرحلة',
        'شرح واضح للمراحل والمدة المتوقعة',
        'متابعة وإرشادات العناية بعد الزراعة',
      ],
      en: [
        'A thorough assessment of your oral and jaw health',
        'A discussion of options for replacing missing teeth',
        'An implant plan suited to your case',
        'Full sterilization at every stage',
        'Clear explanations of the stages and expected timeline',
        'Follow-up and aftercare guidance',
      ],
    },
  },
  {
    slug: 'dental-fillings',
    icon: 'tooth',
    image: '/images/dental-fillings.jpg',
    name: { ar: 'حشوات الأسنان', en: 'Dental Fillings' },
    short: {
      ar: 'ترميم الأسنان المتضررة بحشوات دقيقة مع شرح واضح ورعاية مريحة.',
      en: 'Restoring damaged teeth with precise fillings, clear explanations, and comfortable care.',
    },
    intro: {
      ar: 'عندما يتضرر السن بسبب التسوس أو الكسر، تساعد الحشوة على استعادة شكله ووظيفته وحمايته. في عيادة أورا لطب الأسنان نفحص السن ونشرح لك العلاج المناسب.',
      en: 'When a tooth is damaged by decay or a fracture, a filling helps restore its shape and function and protect it. At Ora Dental Care, we examine the tooth and explain the right treatment for you.',
    },
    paragraphs: {
      ar: [
        'نفحص السن المصاب ونناقش معك الخيارات المناسبة قبل بدء العلاج، مع شرح كل خطوة بوضوح.',
        'نحرص على راحتك أثناء الجلسة وعلى تشطيب الحشوة بعناية لتعود إلى يومك بثقة.',
        'نقدّم إرشادات العناية بعد العلاج ونحدد موعد متابعة عند الحاجة.',
      ],
      en: [
        'We examine the affected tooth and discuss suitable options with you before treatment, explaining every step clearly.',
        'We protect your comfort during the appointment and finish the filling carefully so you can return to daily life with confidence.',
        'We provide aftercare guidance and arrange a follow-up when needed.',
      ],
    },
    includes: {
      ar: [
        'فحص السن وتقييم الحالة',
        'شرح واضح قبل بدء العلاج',
        'حشوة الأسنان المناسبة',
        'تشطيب دقيق للحشوة',
        'العناية براحتك خلال الجلسة',
        'إرشادات العناية والمتابعة',
      ],
      en: [
        'Tooth examination and case assessment',
        'Clear explanation before treatment',
        'The appropriate dental filling',
        'Careful finishing of the filling',
        'Attention to your comfort during the appointment',
        'Aftercare guidance and follow-up',
      ],
    },
  },
  {
    slug: 'wisdom-tooth-extraction',
    icon: 'toothSolid',
    image: '/images/tooth-removal.jpg',
    name: { ar: 'خلع ضرس العقل', en: 'Wisdom Tooth Extraction' },
    short: {
      ar: 'خلع ضرس العقل بعناية كاملة براحتك قبل الجلسة وبعدها.',
      en: 'Wisdom tooth removal with complete attention to your comfort before and after.',
    },
    intro: {
      ar: 'عندما يسبب ضرس العقل ألمًا أو ازدحامًا أو التهابًا، قد يكون الخلع هو الحل الأنسب. في عيادة أورا لطب الأسنان نقيّم الحالة ونشرح الإجراء بوضوح.',
      en: 'When a wisdom tooth causes pain, crowding, or inflammation, extraction may be the most suitable solution. At Ora Dental Care, we assess the case and explain the procedure clearly.',
    },
    paragraphs: {
      ar: [
        'نفحص ضرس العقل ونقيّم وضعه لتحديد ما إذا كان الخلع ضروريًا أم يمكن التعامل معه بطريقة أخرى.',
        'نشرح خطوات الخلع والعناية بعده بوضوح، ونلتزم بالتعقيم الكامل ونحرص على راحتك طوال الجلسة.',
        'يشيد المرضى بخفة يد د/ عمرو ولطفه مع الإبر، وهذا ما نحرص عليه في كل خطوة.',
      ],
      en: [
        'We examine the wisdom tooth and assess its position to decide whether extraction is necessary or another approach is more suitable.',
        'We explain the extraction steps and aftercare clearly, maintain full sterilization, and protect your comfort throughout the appointment.',
        'Patients praise Dr. Amr’s gentle touch and calm approach with needles — something we pay attention to at every step.',
      ],
    },
    includes: {
      ar: [
        'فحص وتقييم ضرس العقل',
        'شرح واضح للإجراء',
        'خلع ضرس العقل عند الحاجة',
        'تعقيم كامل ونظافة',
        'العناية براحتك خلال الجلسة',
        'إرشادات ما بعد الخلع',
      ],
      en: [
        'Examination and assessment of the wisdom tooth',
        'Clear explanation of the procedure',
        'Wisdom tooth extraction when needed',
        'Full sterilization and cleanliness',
        'Attention to your comfort during the appointment',
        'Aftercare instructions following extraction',
      ],
    },
  },
  {
    slug: 'consultation',
    icon: 'chat',
    image: '/images/clinic-chair.jpg',
    name: { ar: 'استشارة الأسنان', en: 'Dental Consultation' },
    short: {
      ar: 'استشارة هادئة تُشرح فيها حالتك وخيارات علاجك بوضوح ودون استعجال.',
      en: 'A calm consultation that explains your case and treatment options clearly, without rushing.',
    },
    intro: {
      ar: 'سواء كانت هذه زيارتك الأولى أو كنت تبحث عن رأي ثانٍ، نستمع إليك في عيادة أورا لطب الأسنان ونفحص أسنانك ونشرح الخيارات المتاحة بصراحة.',
      en: 'Whether this is your first visit or you are seeking a second opinion, at Ora Dental Care we listen to you, examine your teeth, and explain your options honestly.',
    },
    paragraphs: {
      ar: [
        'نبدأ بالاستماع إلى مخاوفك وأهدافك، ثم نفحص أسنانك ولثتك لتكوين صورة واضحة عن حالتك.',
        'نشرح خيارات العلاج ومزايا كل خيار وخطة العمل والمدة المتوقعة والتكلفة بشفافية قبل اتخاذ أي قرار.',
        'الهدف أن تخرج من الاستشارة بفهم كامل لحالتك وقادرًا على اختيار الخطوة التالية بثقة.',
      ],
      en: [
        'We start by listening to your concerns and goals, then examine your teeth and gums to build a clear picture of your case.',
        'We explain the treatment options, the advantages of each, the plan, expected timeline, and cost transparently before you decide anything.',
        'You leave the consultation understanding your case and ready to choose your next step with confidence.',
      ],
    },
    includes: {
      ar: [
        'فحص شامل للأسنان واللثة',
        'الاستماع إلى مخاوفك وأهدافك',
        'نصيحة مهنية صادقة',
        'شرح واضح لخيارات العلاج',
        'خطة علاج والمدة والتكلفة بشفافية',
        'الإجابة على جميع أسئلتك',
      ],
      en: [
        'A thorough examination of your teeth and gums',
        'A discussion of your concerns and goals',
        'Honest professional advice',
        'Clear explanations of treatment options',
        'A treatment plan, timeline, and transparent costs',
        'Answers to all your questions',
      ],
    },
  },
]

export const serviceBySlug = (slug: string) => services.find((service) => service.slug === slug)

export const serviceIcons: Record<string, IconName> = Object.fromEntries(
  services.map((service) => [service.slug, service.icon]),
)

/** Footer shortcuts mirror the services offered at Ora Dental Care. */
export const footerServiceLinks = [
  { label: { ar: 'طب الأسنان التجميلي وتبييض الأسنان', en: 'Cosmetic Dentistry & Whitening' }, to: '/services/esthetic-dentistry' },
  { label: { ar: 'تقويم الأسنان', en: 'Orthodontics & Braces' }, to: '/services/orthodontics' },
  { label: { ar: 'زراعة الأسنان', en: 'Dental Implants' }, to: '/services/dental-implants' },
  { label: { ar: 'حشوات الأسنان', en: 'Dental Fillings' }, to: '/services/dental-fillings' },
  { label: { ar: 'خلع ضرس العقل', en: 'Wisdom Tooth Extraction' }, to: '/services/wisdom-tooth-extraction' },
  { label: { ar: 'استشارة الأسنان', en: 'Dental Consultation' }, to: '/services/consultation' },
]
