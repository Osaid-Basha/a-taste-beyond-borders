import type {
  ArchivalExhibit,
  BeyondStop,
  CraftMoment,
  Language,
  LocalizedText,
  NavLinkItem,
  TasteCreation,
} from '../types/exhibition';

export function t(item: LocalizedText, lang: Language): string {
  return item[lang] || item.ar;
}

export const BRAND = {
  brandName: {
    ar: 'الأمين عايش',
    en: 'Al Ameen Ayesh',
  },
  companyLegalName: {
    ar: 'شركة عريب عايش وأولاده لصناعة الطحينة والحلاوة',
    en: 'Orib Ayesh and Sons Company for Tahini and Halva',
  },
  projectTitle: {
    ar: 'مذاقٌ يتخطّى الحدود',
    en: 'A Taste Beyond Borders',
  },
  primaryTagline: {
    ar: 'وُلدت في فلسطين. صُنعت للعالم.',
    en: 'Born in Palestine. Made for the World.',
  },
  secondaryTagline: {
    ar: 'جذورٌ في التراث. جاهزيةٌ للغد.',
    en: 'Rooted in Heritage. Ready for Tomorrow.',
  },
  heroSupporting: {
    ar: 'إرثٌ فلسطيني عريق. رحلةٌ دولية جديدة.',
    en: 'A Palestinian legacy. A new international journey.',
  },
  originCity: {
    ar: 'نابلس، فلسطين',
    en: 'Nablus, Palestine',
  },
  foundingYear: '1927',
  arabicDedication: {
    eyebrow: 'إلى من أسسوا طعم الأصالة',
    body: 'إلى الأرواح التي أسست هذا الإرث العريق، إلى من عجنوا بجهدهم وعرقهم تاريخاً وأصالةً بقيت حية الأثر، نُهدي ثمرة هذا الجهد إلى أرواح مؤسسي شركة العريب عايش.',
    translationEn:
      'To the souls who laid the foundation of this enduring heritage — kneading with dedication a living legacy of Palestinian authenticity since 1927.',
  },
  closingQuote: {
    ar: 'قد يتغيّر العالم، لكن الأصالة تبقى.',
    en: 'The world may change. Authenticity remains.',
  },
};

export const UI = {
  continueIntro: { ar: 'متابعة', en: 'Continue' },
  beginJourney: { ar: 'ابدأ الرحلة', en: 'Begin the Journey' },
  replayIntro: { ar: 'إعادة المقدمة', en: 'Replay Intro' },
  scrollCue: { ar: 'تتبّع الخيط الذهبي', en: 'Follow the Golden Ribbon' },
  soundOn: { ar: 'كتم الصوت المحيطي', en: 'Mute ambient sound' },
  soundOff: { ar: 'تشغيل الصوت المحيطي', en: 'Enable ambient sound' },
};

export const ARCHIVAL_EXHIBITS: ArchivalExhibit[] = [
  {
    id: 'founders-hall',
    title: {
      ar: 'مؤسسو الدار — نابلس',
      en: 'Founding Circle — Nablus',
    },
    era: '1927',
    shortNote: {
      ar: 'صورة تاريخية للرواد الذين أرسوا تقليد الطحينة والحلاوة بالصبر والإخلاص.',
      en: 'Archival portrait of the pioneers who established our craft in Nablus with patience and integrity.',
    },
    story: {
      ar: 'في هذه الصورة الأرشيفية الأصلية، تقف ملامح الجيل المؤسس الذي جعل من حبة السمسم المتواضعة علامة ثقة لدى العائلات. ما بدأ عام 1927 في أزقة نابلس الحجرية ما زال ينبض حتى اليوم باسم شركة عريب عايش وأولاده.',
      en: 'Captured in the original family archive, the founding circle forged a promise of purity in Nablus’s stone workshops. Since 1927, Orib Ayesh & Sons has carried that quiet integrity from hand to hand across generations.',
    },
    image: '/assets/founders-archive-1.webp',
  },
  {
    id: 'masters-craft',
    title: {
      ar: 'ذاكرة الأواني والحِرفة',
      en: 'Memory of the Craft',
    },
    era: '1927 — ∞',
    shortNote: {
      ar: 'أيدٍ عرفت كيف تحمّص السمسم على مهل وتحول البساطة إلى كرم ضيافة.',
      en: 'Archive portrait honoring the craftsmen who turned gentle roasting and copper kettles into heirloom hospitality.',
    },
    story: {
      ar: 'كل دُفعة حلاوة أو طحينة تحمل أثر صبرهم: تحميصٌ متأنٍّ يوقظ الزيوت الطبيعية للسمسم، وطحنٌ متوازن يحفظ دفء الطعم الأصيل دون إضافات أو تسرّع.',
      en: 'Every batch echoes their patience: unhurried roasting that awakens the sesame’s golden oil, paired with slow milling that preserves warmth and clarity without shortcuts.',
    },
    image: '/assets/founders-archive-2.webp',
  },
];

export const GUIDED_STOPS = [
  {
    id: 'hero' as const,
    label: { ar: 'الافتتاحية', en: 'Opening' },
    caption: {
      ar: 'عالم ثلاثي الأبعاد يستحضر حبة السمسم والذهب السائل لعائلة الأمين عايش.',
      en: 'Step into the 3D prelude of Al Ameen Ayesh — floating sesame seeds and poured golden tahini.',
    },
  },
  {
    id: 'heritage' as const,
    label: { ar: 'متحف الذاكرة', en: 'Heritage Hall' },
    caption: {
      ar: 'صور أرشيفية أصيلة من نابلس عام 1927 حيث انطلقت السيرة العائلية.',
      en: 'Authentic archival portraits from Nablus in 1927, where the family promise began.',
    },
  },
  {
    id: 'craft' as const,
    label: { ar: 'الحِرفية', en: 'The Craft' },
    caption: {
      ar: 'من البذرة البيضاء الصافية إلى الطحينة الناعمة والحلاوة المغزولة باليد.',
      en: 'From sun-ripened sesame seeds to velvety tahini and delicately spun threads.',
    },
  },
  {
    id: 'taste' as const,
    label: { ar: 'صالة العرض', en: '3D Exhibits' },
    caption: {
      ar: 'دَوِّر العبوات في صالة ثلاثية الأبعاد واكتشف تفاصيل التغليف والمذاق.',
      en: 'Rotate each signature creation in 3D space and inspect our Nablus and envisioned packaging.',
    },
  },
  {
    id: 'beyond' as const,
    label: { ar: 'الرحلة العالمية', en: 'Global Vision' },
    caption: {
      ar: 'قوس ذهبي يتتبع الأفق المتصوّر من نابلس إلى موائد كندا في تورونتو ومونتريال.',
      en: 'Trace the envisioned golden arc stretching across the Atlantic from Nablus toward Canada.',
    },
  },
];

export const HIKAWATI_UI = {
  name: { ar: 'حكواتي', en: 'Hikawati' },
  subtitle: {
    ar: 'دليلك إلى المذاق الفلسطيني',
    en: 'Your guide to Palestinian taste.',
  },
  welcome: {
    ar: 'أهلاً بك في متحف الأمين عايش. أنا حكواتي — اسألني عن جذورنا في نابلس منذ ١٩٢٧، أو حِرفية الطحينة والحلاوة والقزحة، أو رؤيتنا المقترحة نحو كندا.',
    en: 'Welcome to the Al Ameen Ayesh exhibition. I am Hikawati — ask me about our Nablus roots since 1927, the craft of tahini, halawa, and qizha, or our envisioned horizon in Canada.',
  },
  suggestions: {
    ar: [
      'ما قصة تأسيس الأمين عايش في نابلس؟',
      'أرني الطحينة البيضاء والقزحة',
      'كيف تُصنع حلاوة الفستق؟',
      'ما هي الرؤية المقترحة نحو كندا؟',
    ],
    en: [
      'Tell me about the 1927 roots in Nablus',
      'Show me the 3D White Tahini & Qizha',
      'What goes into Pistachio Halawa?',
      'Take me to the envisioned Canadian journey',
    ],
    fr: [
      'Racontez-moi les origines à Naplouse en 1927',
      'Montrez-moi le tahini blanc et le qizha',
      'Qu’est-ce qui rend la halawa spéciale ?',
      'Où nous mène le voyage envisagé au Canada ?',
    ],
  },
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'heritage', label: { ar: 'التراث', en: 'Heritage' } },
  { id: 'craft', label: { ar: 'الحِرفية', en: 'The Craft' } },
  { id: 'taste', label: { ar: 'مذاقنا', en: 'Our Taste' } },
  { id: 'beyond', label: { ar: 'نحو العالم', en: 'Beyond Borders' } },
];

export const SCENE_COPY = {
  scene01: {
    eyebrow: { ar: 'المشهد 01 · التراث', en: 'Scene 01 · Heritage' },
    title: {
      ar: 'حيث بدأ كلّ شيء',
      en: 'Where It All Began',
    },
    lead: {
      ar: '1927. بداية إرثٍ لا يزول.',
      en: '1927. The beginning of a legacy.',
    },
    body: {
      ar: 'من قلب نابلس، حملت عائلة عريب عايش وأولاده عبق السمسم المحمّص عبر الأجيال. ما بدأ بأيدٍ مخلصة وأوانٍ تراثية صار عهداً حياً بالدفء والأصالة الفلسطينية.',
      en: 'Born in Nablus, Orib Ayesh & Sons has carried the unmistakable aroma of roasted sesame across generations. What began with weathered hands and copper cauldrons became a living promise of Palestinian warmth.',
    },
  },
  scene02: {
    eyebrow: { ar: 'المشهد 02 · الحِرفية', en: 'Scene 02 · The Craft' },
    title: {
      ar: 'من بذرةٍ واحدة',
      en: 'From a Single Seed',
    },
    lead: {
      ar: 'كلّ مذاقٍ عظيم يبدأ من شيءٍ بسيط.',
      en: 'Every great taste begins with something simple.',
    },
    body: {
      ar: 'حبوب سمسم صافية، وصبرٌ متوارث، وطحنٌ بطيء. لا عَجَلة ولا إضافات مصنّعة.',
      en: 'Pure white sesame seeds, patience, and stone-milled stillness. Nothing rushed. Nothing artificial.',
    },
  },
  scene03: {
    eyebrow: { ar: 'المشهد 03 · مذاقنا', en: 'Scene 03 · Our Taste' },
    title: {
      ar: 'مذاقُ البيت والذاكرة',
      en: 'A Taste of Home',
    },
    lead: {
      ar: 'أكثر من مجرّد طعم. إنها ذاكرة.',
      en: 'More than a taste. A memory.',
    },
    body: {
      ar: 'على موائد الصباح في نابلس أو في بيوتٍ بعيدة عن الوطن، تكفي لحظة تذوقٍ لتستعيد دفء الدار الأولى.',
      en: 'At breakfast tables in Nablus or gathered kitchens far away, one spoonful of golden tahini or spun halawa brings home a little closer.',
    },
  },
  scene04: {
    eyebrow: { ar: 'المشهد 04 · نحو العالم', en: 'Scene 04 · Beyond Borders' },
    title: {
      ar: 'مذاقٌ يعبر الحدود',
      en: 'Beyond Borders',
    },
    lead: {
      ar: 'وُلدت في فلسطين. ومستعدةٌ للعالم.',
      en: 'Born in Palestine. Ready for the world.',
    },
    body: {
      ar: 'أفقٌ متصوّر يحمل حِرفية نابلس الممتدة قرابة قرنٍ عبر الأطلسي — ليدعو موائد تورونتو ومونتريال وما بعدهما إلى مشاركة إرث فلسطين الغذائي الحي.',
      en: 'An envisioned horizon carrying nearly a century of Nablus craft across the Atlantic — inviting tables in Toronto, Montreal, and beyond to share in Palestine’s living food heritage.',
    },
    visionNote: {
      ar: 'رؤية مستقبلية مقترحة — تصون جذور الماضي وهي تخطو نحو الغد.',
      en: 'Envisioned international journey — honoring the past while stepping toward tomorrow.',
    },
  },
  scene05: {
    eyebrow: { ar: 'المشهد 05 · الخاتمة', en: 'Scene 05 · Finale' },
    title: {
      ar: 'الإرثُ يستمر',
      en: 'The Legacy Continues',
    },
  },
};

export const CRAFT_MOMENTS: CraftMoment[] = [
  {
    id: 'seed',
    label: { ar: 'البذرة', en: 'The Seed' },
    headline: {
      ar: 'سمسمٌ ذهبي منتقى لنقائه الطبيعي.',
      en: 'Sun-ripened sesame, chosen for purity.',
    },
    caption: {
      ar: 'بذرةٌ واحدة متواضعة تختزن قرناً من الذاكرة الفلسطينية.',
      en: 'One humble ingredient holds a hundred years of Palestinian memory.',
    },
    image: '/assets/product-sesame-globe.webp',
  },
  {
    id: 'tahini',
    label: { ar: 'الذهب السائل', en: 'Liquid Gold' },
    headline: {
      ar: 'طحينة ناعمة مطحونة من السمسم الصافي 100%.',
      en: 'Velvety stone-ground tahini, 100% sesame.',
    },
    caption: {
      ar: 'قوامٌ حريري دافئ وعبقٌ أصيل يشكّل روح المطبخ الشامي.',
      en: 'Silky, warm, and deeply fragrant — the quiet soul of Levantine kitchens.',
    },
    image: '/assets/product-tahini-spoon.webp',
  },
  {
    id: 'halawa',
    label: { ar: 'الحلاوة والغَزل', en: 'Hand-Spun' },
    headline: {
      ar: 'خيوط سمسم هشة مع الفستق الحلبي أو الكاكاو أو القزحة.',
      en: 'Delicate sesame threads folded with pistachio, cocoa, or black seed.',
    },
    caption: {
      ar: 'رقيقةٌ تذوب بلطف، وغنيةٌ بمذاقٍ يبقى في الذاكرة.',
      en: 'Soft enough to melt on the tongue; rich enough to linger in memory.',
    },
    image: '/assets/product-pistachio-slices.webp',
  },
];

export const TASTE_CREATIONS: TasteCreation[] = [
  {
    id: 'tahini-blanc',
    name: { ar: 'طحينة بيضاء صافية', en: 'Pure White Tahini' },
    arabicTitle: 'طحينة الأمين عايش',
    kind: 'heritage',
    shape: 'jar',
    accentColor: '#EBD3A6',
    essence: {
      ar: 'السَّكْبة الذهبية الأولى — سمسمٌ خالص يحتفظ بروحه منذ عام 1927.',
      en: 'The original golden pour — bottled pure sesame, unchanged in spirit since 1927.',
    },
    image: '/assets/product-tahini-duo.webp',
    detailImage: '/assets/hero-tahini-pour.webp',
    backLabelImage: '/assets/product-tahini-back-label.webp',
    hotspots: [
      {
        id: 'tahini-pure',
        position: [0.05, 0.35, 0.78],
        title: { ar: 'سمسم خالص 100%', en: '100% Pure Sesame' },
        detail: {
          ar: 'مكوّن واحد صافي دون زيوت مضافة أو مواد حافظة.',
          en: 'One single ingredient stone-milled into velvet liquidity with zero additives.',
        },
      },
      {
        id: 'tahini-label',
        position: [-0.25, -0.05, -0.78],
        title: { ar: 'بطاقة الأصالة الخلفية', en: 'Authentic Label Craft' },
        detail: {
          ar: 'دَوِّر العبوة لرؤية تفاصيل التغليف الأصلي في الخلف.',
          en: 'Rotate 180 degrees to inspect the genuine factory back label details.',
        },
      },
    ],
  },
  {
    id: 'pistachio-halawa',
    name: { ar: 'حلاوة بالفستق الحلبي', en: 'Pistachio Halawa' },
    arabicTitle: 'حلاوة الأمين بالفستق',
    kind: 'heritage',
    shape: 'wheel',
    accentColor: '#545C3D',
    essence: {
      ar: 'طبقات سمسم مخملية متوّجة بالفستق الأخضر للحظات الألفة والضيافة.',
      en: 'Velvet sesame layers crowned with vibrant emerald pistachios for shared family moments.',
    },
    image: '/assets/product-pistachio-wheel.webp',
    detailImage: '/assets/product-pistachio-cubes.webp',
    hotspots: [
      {
        id: 'pistachio-crown',
        position: [0.3, 0.38, 0.35],
        title: { ar: 'تاج الفستق الحلبي', en: 'Emerald Pistachio Crown' },
        detail: {
          ar: 'حبات فستق خضراء كاملة تنثر فوق خيوط السمسم الهشة.',
          en: 'Whole crunchy green pistachios pressed generously over spun sesame ribbons.',
        },
      },
      {
        id: 'pistachio-floss',
        position: [-0.6, 0.08, 0.6],
        title: { ar: 'غزل الطبقات', en: 'Hand-Spun Layers' },
        detail: {
          ar: 'قوام متفتت يذوب برقة عند أول قطعة للضيافة الصباحية.',
          en: 'Delicate flaky fibers crafted for slicing beside bitter Arabic coffee.',
        },
      },
    ],
  },
  {
    id: 'qizha',
    name: { ar: 'القزحة الأصيلة', en: 'Qizha & Black Seed' },
    arabicTitle: 'قزحة أصيلة',
    kind: 'heritage',
    shape: 'tray',
    accentColor: '#3D2920',
    essence: {
      ar: 'عجينة حبة البركة العميقة وأصابعها الرخامية — جوهرة المطبخ الفلسطيني الأصيل.',
      en: 'Deep, earthy nigella seed paste and marbled fingers — a signature treasure of Palestinian kitchens.',
    },
    image: '/assets/pkg-palette-qizha.webp',
    detailImage: '/assets/price-qizha-999.webp',
    hotspots: [
      {
        id: 'qizha-seed',
        position: [0.4, 0.32, 0.4],
        title: { ar: 'كنز حبة البركة', en: 'Roasted Black Seed' },
        detail: {
          ar: 'تُعصر بذور القزحة المحمصة لتمنح لوناً داكناً وعبقاً فلسطينياً لا يُنسى.',
          en: 'Pressed roasted nigella seeds give qizha its dramatic depth and heirloom aroma.',
        },
      },
      {
        id: 'qizha-marbled',
        position: [-0.5, 0.12, -0.35],
        title: { ar: 'تقاليد نابلسية أصيلة', en: 'Levantine Heritage' },
        detail: {
          ar: 'نكهة نادرة قليلاً ما تُرى في الأسواق العالمية، تميّز تراث نابلس.',
          en: 'A rarely found Palestinian specialty poised to captivate curious Canadian kitchens.',
        },
      },
    ],
  },
  {
    id: 'fluffy-halva',
    name: { ar: 'حلاوة شعرية ناعمة', en: 'Fluffy Spun Halva' },
    arabicTitle: 'حلاوة شعرية سادة',
    kind: 'heritage',
    shape: 'wheel',
    accentColor: '#EDE1CA',
    essence: {
      ar: 'خيوط سمسم خفيفة كالغيم، تُغزل بتأنٍّ حتى تبلغ ذروة النعومة.',
      en: 'Cloud-light threads of roasted sesame, spun slowly until airy and tender.',
    },
    image: '/assets/product-fluffy-tub.webp',
    detailImage: '/assets/product-plain-halva-block.webp',
    hotspots: [
      {
        id: 'fluffy-texture',
        position: [0.0, 0.38, 0.45],
        title: { ar: 'نعومة الغزل اليدوي', en: 'Cloud-Light Texture' },
        detail: {
          ar: 'تُسحب الخيوط الحريرية مرات متتالية فتصبح خفيفة وتذوب دون ثقل.',
          en: 'Pulled repeatedly into gossamer strands that melt effortlessly on the palate.',
        },
      },
    ],
  },
  {
    id: 'halva-bars',
    name: { ar: 'أصابع الحلاوة الطبيعية', en: 'Natural Halva Bars' },
    arabicTitle: 'أصابع حلاوة للتنقل',
    kind: 'envisioned',
    shape: 'bar',
    accentColor: '#721F25',
    essence: {
      ar: 'وصفتنا منذ 1927 برؤيةٍ معاصرة في أصابع فردية مهيأة لرحلات الصباح السريعة.',
      en: 'Our 1927 recipe envisioned for modern pocket-sized journeys — wrapped cleanly for busy mornings.',
    },
    image: '/assets/pkg-halva-bars-studio.webp',
    detailImage: '/assets/pkg-gift-box.webp',
    hotspots: [
      {
        id: 'bars-format',
        position: [0.35, 0.34, 0.25],
        title: { ar: 'تنسيق عصري مقترح', en: 'Envisioned On-the-Go Format' },
        detail: {
          ar: 'تصوّر حديث يجمع طعم الحلاوة الأصيل في حصص فردية للتنقل.',
          en: 'A proposed grab-and-go silhouette translating century-old halawa for daily commutes.',
        },
      },
    ],
  },
  {
    id: 'cocoa-no-sugar',
    name: { ar: 'حلاوة بالكاكاو بدون سكر مضاف', en: 'Cocoa Without Added Sugar' },
    arabicTitle: 'حلاوة دايت بالكاكاو',
    kind: 'envisioned',
    shape: 'tray',
    accentColor: '#3D2920',
    essence: {
      ar: 'تموّجات الكاكاو الدافئة في قلب السمسم — متصوّرة لموائد عصرية أخفّ.',
      en: 'Warm roasted cocoa swirled through sesame threads — crafted with lighter modern tables in mind.',
    },
    image: '/assets/price-diet-cocoa-999.webp',
    detailImage: '/assets/product-cocoa-tray.webp',
    hotspots: [
      {
        id: 'cocoa-ribbon',
        position: [0.25, 0.3, 0.45],
        title: { ar: 'مذاق خفيف متوازن', en: 'No-Added-Sugar Concept' },
        detail: {
          ar: 'تصوّر مستقبلي يزاوج دفء السمسم بنكهة الكاكاو الداكنة دون سكر مضاف.',
          en: 'An envisioned modern edition pairing warm sesame paste with unsweetened cocoa ribbons.',
        },
      },
    ],
  },
];

export const BEYOND_STOPS: BeyondStop[] = [
  {
    id: 'nablus',
    label: { ar: 'جذور نابلس', en: 'Nablus Roots' },
    headline: {
      ar: 'أزقّة الحجر العتيقة، والأواني النحاسية، وقرنٌ من الحِرفة.',
      en: 'Stone streets, copper vessels, and a century of craft.',
    },
    caption: {
      ar: 'من نابلس، تنطلق كل قطعة حاملةً صبر الصنّاع وفخر المكان.',
      en: 'From our home in Nablus, every creation carries the patience and pride of Palestinian makers.',
    },
    image: '/assets/scene-factory-vision.webp',
    stamp: '/assets/stamp-palestine.webp',
  },
  {
    id: 'crossing',
    label: { ar: 'القوس الذهبي', en: 'The Golden Arc' },
    headline: {
      ar: 'شريطٌ ذهبي يمتد من بلاد الشام عبر المحيط الأطلسي.',
      en: 'A golden ribbon stretching from the Levant across the Atlantic.',
    },
    caption: {
      ar: 'رؤيةٌ تمنح هويتنا العريقة منذ 1927 ثوباً يلائم الأسواق الدولية، دون أن تفقد شيئاً من روحها.',
      en: 'Designed to dress our 1927 identity for international shelves — without ever losing our soul.',
    },
    image: '/assets/pkg-bilingual-label.webp',
  },
  {
    id: 'canada',
    label: { ar: 'موائد كندا', en: 'Canadian Tables' },
    headline: {
      ar: 'أفقٌ متصوّر نحو تورونتو ومونتريال وموائد تحتفي بالثقافات.',
      en: 'Envisioned for Toronto, Montreal, and welcoming kitchens afar.',
    },
    caption: {
      ar: 'حيث تستعيد العائلات الفلسطينية مذاق الدار، ويتذوّقه الجيران الجدد لأول مرة.',
      en: 'Where Palestinian families rediscover a taste of home, and new neighbors taste it for the very first time.',
    },
    image: '/assets/scene-canada-table.webp',
    stamp: '/assets/stamp-toronto.webp',
  },
];
