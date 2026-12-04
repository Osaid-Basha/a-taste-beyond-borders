import type {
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
    essence: {
      ar: 'السَّكْبة الذهبية الأولى — سمسمٌ خالص يحتفظ بروحه منذ عام 1927.',
      en: 'The original golden pour — bottled pure sesame, unchanged in spirit since 1927.',
    },
    image: '/assets/product-tahini-duo.webp',
    detailImage: '/assets/hero-tahini-pour.webp',
  },
  {
    id: 'pistachio-halawa',
    name: { ar: 'حلاوة بالفستق الحلبي', en: 'Pistachio Halawa' },
    arabicTitle: 'حلاوة الأمين بالفستق',
    kind: 'heritage',
    essence: {
      ar: 'طبقات سمسم مخملية متوّجة بالفستق الأخضر للحظات الألفة والضيافة.',
      en: 'Velvet sesame layers crowned with vibrant emerald pistachios for shared family moments.',
    },
    image: '/assets/product-pistachio-wheel.webp',
    detailImage: '/assets/product-pistachio-cubes.webp',
  },
  {
    id: 'qizha',
    name: { ar: 'القزحة الأصيلة', en: 'Qizha & Black Seed' },
    arabicTitle: 'قزحة أصيلة',
    kind: 'heritage',
    essence: {
      ar: 'عجينة حبة البركة العميقة وأصابعها الرخامية — جوهرة المطبخ الفلسطيني الأصيل.',
      en: 'Deep, earthy nigella seed paste and marbled fingers — a signature treasure of Palestinian kitchens.',
    },
    image: '/assets/pkg-palette-qizha.webp',
    detailImage: '/assets/price-qizha-999.webp',
  },
  {
    id: 'fluffy-halva',
    name: { ar: 'حلاوة شعرية ناعمة', en: 'Fluffy Spun Halva' },
    arabicTitle: 'حلاوة شعرية سادة',
    kind: 'heritage',
    essence: {
      ar: 'خيوط سمسم خفيفة كالغيم، تُغزل بتأنٍّ حتى تبلغ ذروة النعومة.',
      en: 'Cloud-light threads of roasted sesame, spun slowly until airy and tender.',
    },
    image: '/assets/product-fluffy-tub.webp',
    detailImage: '/assets/product-plain-halva-block.webp',
  },
  {
    id: 'halva-bars',
    name: { ar: 'أصابع الحلاوة الطبيعية', en: 'Natural Halva Bars' },
    arabicTitle: 'أصابع حلاوة للتنقل',
    kind: 'envisioned',
    essence: {
      ar: 'وصفتنا منذ 1927 برؤيةٍ معاصرة في أصابع فردية مهيأة لرحلات الصباح السريعة.',
      en: 'Our 1927 recipe envisioned for modern pocket-sized journeys — wrapped cleanly for busy mornings.',
    },
    image: '/assets/pkg-halva-bars-studio.webp',
    detailImage: '/assets/pkg-gift-box.webp',
  },
  {
    id: 'cocoa-no-sugar',
    name: { ar: 'حلاوة بالكاكاو بدون سكر مضاف', en: 'Cocoa Without Added Sugar' },
    arabicTitle: 'حلاوة دايت بالكاكاو',
    kind: 'envisioned',
    essence: {
      ar: 'تموّجات الكاكاو الدافئة في قلب السمسم — متصوّرة لموائد عصرية أخفّ.',
      en: 'Warm roasted cocoa swirled through sesame threads — crafted with lighter modern tables in mind.',
    },
    image: '/assets/price-diet-cocoa-999.webp',
    detailImage: '/assets/product-cocoa-tray.webp',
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
