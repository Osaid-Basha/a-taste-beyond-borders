export type HikawatiLang = 'ar' | 'en' | 'fr';

export type HikawatiActionType =
  | 'scroll:hero'
  | 'scroll:heritage'
  | 'scroll:craft'
  | 'scroll:taste'
  | 'scroll:beyond'
  | 'product:tahini-blanc'
  | 'product:pistachio-halawa'
  | 'product:qizha'
  | 'product:fluffy-halva'
  | 'product:halva-bars'
  | 'product:cocoa-no-sugar'
  | 'beyond:nablus'
  | 'beyond:canada';

export interface HikawatiRequestMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface HikawatiResponsePayload {
  reply: string;
  mode: 'ai' | 'knowledge-fallback';
  action?: {
    type: HikawatiActionType;
    label: string;
  };
  previewImage?: string;
  previewCaption?: string;
}

interface KnowledgeChunk {
  id: string;
  keywords: string[];
  actionType: HikawatiActionType;
  actionLabel: Record<HikawatiLang, string>;
  previewImage: string;
  previewCaption: Record<HikawatiLang, string>;
  facts: Record<HikawatiLang, string>;
}

const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: 'heritage-1927',
    keywords: [
      '1927', 'story', 'heritage', 'history', 'founder', 'founders', 'nablus', 'orib', 'ayesh', 'origin', 'began',
      'تراث', 'تاريخ', 'قصة', 'مؤسس', 'نابلس', 'عريب', 'عايش', 'الأمين', 'بداية', 'احك', '١٩٢٧',
      'histoire', 'héritage', 'fondateur', 'naplouse', 'origine', 'raconter',
    ],
    actionType: 'scroll:heritage',
    actionLabel: {
      ar: 'انتقل إلى متحف التراث (1927)',
      en: 'Visit Heritage Museum (1927)',
      fr: 'Visiter le musée du patrimoine (1927)',
    },
    previewImage: '/assets/founders-archive-2.webp',
    previewCaption: {
      ar: 'صور أرشيفية لمؤسسي شركة عريب عايش منذ عام 1927',
      en: 'Archival founder portraits of Orib Ayesh & Sons (Est. 1927)',
      fr: 'Portraits d’archives des fondateurs d’Orib Ayesh (depuis 1927)',
    },
    facts: {
      ar: 'بدأت حكاية «طحينة وحلاوة الأمين عايش» (شركة عريب عايش وأولاده لصناعة الطحينة والحلاوة) من مدينة نابلس في فلسطين، ويحمل الختم الرسمي المسجل سنة التأسيس 1927 وشعار «إسم عريق وتاريخ مجيد». في التقرير الأصلي، يُهدى العمل إلى أرواح المؤسسين الذين عجنوا بجهدهم وعرقهم تاريخاً وأصالةً بقيت حية الأثر دون اختلاق محطات زمنية غير موثقة.',
      en: 'Al Ameen Ayesh (Orib Ayesh and Sons Company for Tahini and Halva) is a traditional Palestinian house rooted in Nablus. Its official registered crest bears the founding year 1927 and the Arabic motto "An Illustrious Name and Glorious History." The project is respectfully dedicated to the founding generation whose hand-crafted legacy endures today.',
      fr: 'Al Ameen Ayesh (Orib Ayesh & Sons Company for Tahini and Halva) est une maison palestinienne née à Naplouse dont le sceau officiel porte l’année 1927 (« Un nom illustre et une histoire glorieuse »). Son savoir-faire se transmet avec fidélité aux fondateurs.',
    },
  },
  {
    id: 'tahini-craft',
    keywords: [
      'tahini', 'sesame', 'seed', 'seeds', 'white', 'oil', 'protein', 'calcium', 'iron', 'craft', 'made', 'blanc',
      'طحينة', 'سمسم', 'بذرة', 'بيضاء', 'حرفية', 'صناعة', 'بروتين', 'حديد', 'كالسيوم',
      'sésame', 'graine', 'savoir-faire', 'protéines',
    ],
    actionType: 'product:tahini-blanc',
    actionLabel: {
      ar: 'استعرض الطحينة البيضاء ثلاثية الأبعاد',
      en: 'Inspect Pure White Tahini in 3D',
      fr: 'Observer le Tahini Blanc en 3D',
    },
    previewImage: '/assets/hero-tahini-pour.webp',
    previewCaption: {
      ar: 'طحينة الأمين عايش — 100% سمسم صافي',
      en: 'Al Ameen Ayesh Pure White Tahini — 100% Sesame Seeds',
      fr: 'Tahini Blanc Al Ameen Ayesh — 100 % Sésame',
    },
    facts: {
      ar: 'تُصنع «الطحينة البيضاء» من الأمين عايش من 100% حبوب السمسم المختارة دون إضافات كيميائية، وتُبرز في التقرير كمصدر غني بالبروتين النباتي والدهون الصحية والكالسيوم والحديد (120 سعرة حرارية للحصة على الملصق الخلفي للعبوة).',
      en: 'Al Ameen Ayesh Pure White Tahini is milled from 100% sesame seeds with no chemical additives. Highlighted in the report for plant protein, healthy fats, calcium, and iron (with 120 calories per serving printed on the original jar back label).',
      fr: 'Le Tahini Blanc Al Ameen Ayesh est élaboré à partir de 100 % de graines de sésame sans additifs chimiques, apprécié pour ses protéines végétales, ses bons lipides, son calcium et son fer (120 calories par portion sur l’étiquette).',
    },
  },
  {
    id: 'halawa-pistachio',
    keywords: [
      'halva', 'halawa', 'pistachio', 'fluffy', 'cocoa', 'diet', 'sugar', 'bars', 'bar', 'sweet', 'snack',
      'حلاوة', 'فستق', 'كاكاو', 'شعرية', 'أصابع', 'دايت', 'سكر', 'حلوى', 'منتج', 'منتجات',
      'pistache', 'barres', 'cacao', 'sucre', 'produits',
    ],
    actionType: 'product:pistachio-halawa',
    actionLabel: {
      ar: 'تصفّح حلاوة الفستق في المعرض',
      en: 'Explore Pistachio Halawa Exhibit',
      fr: 'Explorer le Halawa aux Pistaches',
    },
    previewImage: '/assets/product-pistachio-wheel.webp',
    previewCaption: {
      ar: 'حلاوة الأمين عايش بالفستق الحلبي',
      en: 'Traditional Palestinian Pistachio Halawa',
      fr: 'Halawa palestinien aux pistaches',
    },
    facts: {
      ar: 'الحلاوة الطحينية هي المنتج الرئيسي للأمين عايش، ومن أبرز أصنافها التراثية: الحلاوة بالفستق الحلبي، والحلاوة الشعرية الناعمة، والحلاوة السادة، والحلاوة بالكاكاو. وللرؤية الدولية المقترحة في التقرير، صُمّمت تصورات لأصابع حلاوة فردية (38 غرام) وحلاوة بالكاكاو بدون سكر مضاف.',
      en: 'Halawa — a traditional sesame-based sweet — is the signature centerpiece of Orib Ayesh. Heritage creations include Pistachio Halawa, Fluffy Spun Halva, and Plain Halawa, while the envisioned international line proposes Diet Sugar-Free Cocoa Halva and convenient 38 g On-the-Go Halva Bars.',
      fr: 'Le halawa au sésame est la création phare d’Orib Ayesh : variantes traditionnelles aux pistaches, nature ou filandreuse, complétées dans la vision canadienne par une version Cacao sans sucre ajouté et des barres individuelles de 38 g.',
    },
  },
  {
    id: 'qizha-black-seed',
    keywords: [
      'qizha', 'black seed', 'nigella', 'black', 'قزحة', 'حبة البركة', 'سوداء', 'nigelle', 'graine noire',
    ],
    actionType: 'product:qizha',
    actionLabel: {
      ar: 'تعرّف على القزحة في المعرض',
      en: 'View Qizha Heritage Exhibit',
      fr: 'Découvrir la Qizha',
    },
    previewImage: '/assets/pkg-palette-qizha.webp',
    previewCaption: {
      ar: 'القزحة الفلسطينية الأصيلة وأصابعها',
      en: 'Authentic Palestinian Qizha (Black Seed Paste)',
      fr: 'Qizha palestinienne authentique',
    },
    facts: {
      ar: 'القزحة (عجينة حبة البركة المحمّصة) تُعد من ركائز الهوية الفلسطينية لدى عريب عايش، وتظهر في التقرير كعنصر تميّز فريد (سواء كمعجون قزحة أصيلة أو ضمن أصابع الحلاوة بالقزحة) يمنح العلامة طابعاً لا ينافَس بسهولة.',
      en: 'Qizha — roasted black seed (nigella) paste — stands alongside tahini and halawa as a treasured Palestinian specialty offered by Orib Ayesh, both as rich Qizha paste and marbled Qizha Halva Fingers.',
      fr: 'La qizha — pâte de graines de nigelle torréfiées — fait partie du patrimoine culinaire palestinien porté par Orib Ayesh, proposée en pot et en doigts de halva marbrés.',
    },
  },
  {
    id: 'canada-beyond',
    keywords: [
      'canada', 'toronto', 'montreal', 'switzerland', 'export', 'global', 'world', 'border', 'borders', 'abroad', 'why canada', 'bilingual', 'cfia',
      'كندا', 'تورونتو', 'مونتريال', 'سويسرا', 'تصدير', 'العالم', 'حدود', 'لماذا', 'دولي', 'كيبيك',
      'montréal', 'suisse', 'exportation', 'monde', 'pourquoi',
    ],
    actionType: 'beyond:canada',
    actionLabel: {
      ar: 'شاهد الكرة الأرضية: فلسطين ← كندا',
      en: 'Fly to Canada on 3D Globe',
      fr: 'Voir le trajet vers le Canada',
    },
    previewImage: '/assets/scene-canada-table.webp',
    previewCaption: {
      ar: 'رؤية مستقبلية مقترحة نحو تورونتو ومونتريال',
      en: 'Envisioned international horizon: Toronto & Montreal',
      fr: 'Horizon international envisagé : Toronto & Montréal',
    },
    facts: {
      ar: 'يمثل التوسع إلى كندا رؤيةً استراتيجية مقترحة في المشروع (وليس شحناتٍ تجارية منفذة بعد). اختيرت كندا بعد دراسة سويسرا وكندا نظراً لتنوّعها الثقافي ووجود جاليات عربية واسعة وانفتاح الكنديين على الأغذية النباتية والصحية، مع تركيز مبدئي مقترح على تورونتو ومونتريال وتغليف ثنائي اللغة يراعي متطلبات السلامة الكندية.',
      en: 'Canada represents the project’s proposed international vision — not an already completed commercial shipment. Selected after evaluating Switzerland and Canada, it targets Toronto and Montreal first due to vibrant Arab communities and strong interest in plant-based, natural foods, paired with envisioned English/French packaging.',
      fr: 'Le Canada incarne la vision internationale proposée par le projet (et non une exportation déjà réalisée). Choisi après étude comparative avec la Suisse, le Canada cible d’abord Toronto et Montréal pour sa diversité culturelle et son appétit pour les aliments naturels, avec un emballage bilingue envisagé.',
    },
  },
  {
    id: 'hero-start',
    keywords: [
      'beginning', 'start', 'top', 'home', 'hero', 'intro',
      'البداية', 'ابدأ', 'أول', 'خذني', 'الأول', 'الرئيسية',
      'début', 'commencer', 'accueil',
    ],
    actionType: 'scroll:hero',
    actionLabel: {
      ar: 'العودة إلى البداية',
      en: 'Return to Beginning',
      fr: 'Retour au début',
    },
    previewImage: '/assets/logo-1927.webp',
    previewCaption: {
      ar: 'الأمين عايش — مذاقٌ يتخطّى الحدود',
      en: 'Al Ameen Ayesh — A Taste Beyond Borders',
      fr: 'Al Ameen Ayesh — Un Goût au-delà des Frontières',
    },
    facts: {
      ar: '«مذاقٌ يتخطّى الحدود — وُلدت في فلسطين. صُنعت للعالم». تبدأ التجربة بسَكبة الطحينة الذهبية وإرث نابلس منذ عام 1927.',
      en: '"A Taste Beyond Borders — Born in Palestine. Made for the World." Your journey begins with golden pouring tahini and Nablus heritage since 1927.',
      fr: '« Un Goût au-delà des Frontières — Né en Palestine. Conçu pour le Monde. » Le voyage s’ouvre sur le tahini doré et l’héritage de 1927.',
    },
  },
];

function scoreChunk(chunk: KnowledgeChunk, query: string): number {
  const q = query.toLowerCase();
  let score = 0;
  for (const kw of chunk.keywords) {
    if (q.includes(kw.toLowerCase())) {
      score += kw.length > 4 ? 3 : 2;
    }
  }
  return score;
}

function retrieveChunks(query: string): KnowledgeChunk[] {
  const ranked = KNOWLEDGE_BASE.map((c) => ({ chunk: c, score: scoreChunk(c, query) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length > 0) {
    return ranked.slice(0, 3).map((r) => r.chunk);
  }
  return [KNOWLEDGE_BASE[0], KNOWLEDGE_BASE[1], KNOWLEDGE_BASE[4]];
}

const OUT_OF_SCOPE_REPLY: Record<HikawatiLang, string> = {
  ar: 'أنا حكواتي، دليلك داخل حكاية «الأمين عايش» منذ عام 1927. يمكنني إخبارك عن إرث نابلس، صناعة الطحينة والحلاوة والقزحة، أو الرؤية المقترحة نحو كندا — أمّا تفاصيل الشهادات المعتمدة أو التوافر التجاري الفعلي خارج فلسطين أو الأسعار النهائية فهي غير موثقة كوقائع تجارية منجزة في أرشيف المشروع.',
  en: 'I am Hikawati, your guide through Al Ameen Ayesh’s 1927 heritage. I can share verified details about our Nablus roots, tahini, halawa, qizha, and the envisioned journey toward Canada — while specific commercial retail availability, finalized certifications, or unverified claims are not documented as active facts.',
  fr: 'Je suis Hikawati, votre guide dans l’histoire d’Al Ameen Ayesh depuis 1927. Je peux vous parler de nos racines à Naplouse, du tahini, du halawa, de la qizha et de la vision canadienne — toutefois, la disponibilité commerciale effective ou des certifications non vérifiées ne figurent pas comme faits établis.',
};

function isUnverifiableQuestion(q: string): boolean {
  const lower = q.toLowerCase();
  const triggers = [
    'where can i buy', 'amazon', 'walmart', 'costco', 'price in store', 'certified', 'fda', 'iso', 'organic certified', 'cure', 'medicine',
    'وين بقدر اشتري', 'متوفر في كندا', 'سعره الآن', 'شهادة', 'علاج', 'مرض',
    'où acheter', 'certifié', 'disponible en magasin',
  ];
  return triggers.some((t) => lower.includes(t));
}

async function callConfiguredLlm(
  lang: HikawatiLang,
  messages: HikawatiRequestMessage[],
  contextChunks: KnowledgeChunk[]
): Promise<string | null> {
  const apiKey =
    process.env.HIKAWATI_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.GEMINI_API_KEY;

  if (!apiKey) return null;

  const provider =
    process.env.HIKAWATI_PROVIDER ||
    (process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY ? 'gemini' : 'openai');

  const contextText = contextChunks
    .map((c) => `- [${c.id}] ${c.facts[lang]}`)
    .join('\n');

  const systemPrompt = `You are "Hikawati | حكواتي", the poetic, warm, and authentic digital storyteller for Al Ameen Ayesh (Orib Ayesh and Sons Company for Tahini and Halva, founded in Nablus, Palestine in 1927).
Reply ONLY in language: ${lang === 'ar' ? 'Arabic' : lang === 'fr' ? 'French' : 'English'}.
Rules:
1. Keep responses concise (2–4 evocative sentences), warm, proud of Palestinian heritage, and conversational.
2. Rely STRICTLY on these grounded brand archive facts:
${contextText}
3. NEVER invent dates, founder names not listed, completed exports, health claims, certifications, or Canadian store availability. Clearly clarify that Canadian expansion is a proposed vision. If asked something outside these verified facts, say politely that it is not documented in the brand archive.`;

  try {
    if (provider === 'gemini') {
      const model = process.env.HIKAWATI_MODEL || 'gemini-2.0-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const contents = messages.slice(-6).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.45, maxOutputTokens: 280 },
        }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
    }

    // Default OpenAI-compatible Chat Completions endpoint
    const model = process.env.HIKAWATI_MODEL || 'gpt-4o-mini';
    const baseUrl = process.env.HIKAWATI_BASE_URL || 'https://api.openai.com/v1';
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.45,
        max_tokens: 280,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

export async function generateHikawatiReply(
  lang: HikawatiLang,
  messages: HikawatiRequestMessage[]
): Promise<HikawatiResponsePayload> {
  const latestUser = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
  const chunks = retrieveChunks(latestUser);
  const topChunk = chunks[0];

  if (isUnverifiableQuestion(latestUser)) {
    const llmReply = await callConfiguredLlm(lang, messages, chunks);
    return {
      reply: llmReply || OUT_OF_SCOPE_REPLY[lang],
      mode: llmReply ? 'ai' : 'knowledge-fallback',
      action: {
        type: topChunk.actionType,
        label: topChunk.actionLabel[lang],
      },
      previewImage: topChunk.previewImage,
      previewCaption: topChunk.previewCaption[lang],
    };
  }

  const llmReply = await callConfiguredLlm(lang, messages, chunks);
  if (llmReply) {
    return {
      reply: llmReply,
      mode: 'ai',
      action: {
        type: topChunk.actionType,
        label: topChunk.actionLabel[lang],
      },
      previewImage: topChunk.previewImage,
      previewCaption: topChunk.previewCaption[lang],
    };
  }

  // Honest Grounded Retrieval Knowledge Fallback when no server API key is configured
  return {
    reply: topChunk.facts[lang],
    mode: 'knowledge-fallback',
    action: {
      type: topChunk.actionType,
      label: topChunk.actionLabel[lang],
    },
    previewImage: topChunk.previewImage,
    previewCaption: topChunk.previewCaption[lang],
  };
}

// Simple sliding-window in-memory rate limiter (per IP, 24 requests / 60s)
const ipBuckets = new Map<string, number[]>();

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxReq = 24;
  const prev = (ipBuckets.get(clientKey) || []).filter((ts) => now - ts < windowMs);
  if (prev.length >= maxReq) {
    ipBuckets.set(clientKey, prev);
    return false;
  }
  prev.push(now);
  ipBuckets.set(clientKey, prev);
  if (ipBuckets.size > 500) {
    const firstKey = ipBuckets.keys().next().value;
    if (firstKey) ipBuckets.delete(firstKey);
  }
  return true;
}

export function validateHikawatiPayload(body: unknown): {
  valid: boolean;
  lang: HikawatiLang;
  messages: HikawatiRequestMessage[];
  error?: string;
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, lang: 'ar', messages: [], error: 'Invalid JSON request body.' };
  }
  const raw = body as { language?: unknown; messages?: unknown };
  const lang: HikawatiLang =
    raw.language === 'en' || raw.language === 'fr' || raw.language === 'ar'
      ? raw.language
      : 'ar';

  if (!Array.isArray(raw.messages) || raw.messages.length === 0) {
    return { valid: false, lang, messages: [], error: 'Messages array is required.' };
  }

  const sanitized: HikawatiRequestMessage[] = [];
  for (const item of raw.messages.slice(-12)) {
    if (!item || typeof item !== 'object') continue;
    const msg = item as { role?: unknown; content?: unknown };
    if ((msg.role === 'user' || msg.role === 'assistant') && typeof msg.content === 'string') {
      const trimmed = msg.content.trim().slice(0, 600);
      if (trimmed.length > 0) {
        sanitized.push({ role: msg.role, content: trimmed });
      }
    }
  }

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    return { valid: false, lang, messages: [], error: 'Latest message must be a non-empty user prompt.' };
  }

  return { valid: true, lang, messages: sanitized };
}
