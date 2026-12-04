import { Suspense, lazy, useState } from 'react';
import { Box, Eye, Sparkles } from 'lucide-react';
import type { Language } from '../../types/exhibition';
import { SCENE_COPY, TASTE_CREATIONS, t } from '../../data/brandStory';
import { supportsWebGL } from '../../utils/webglSupport';

const Product3DViewer = lazy(() =>
  import('../three/Product3DViewer').then((m) => ({ default: m.Product3DViewer }))
);

interface Scene03TasteProps {
  lang: Language;
  reducedMotion: boolean;
  selectedProductId?: string;
  onSelectProduct?: (id: string) => void;
}

export function Scene03Taste({
  lang,
  reducedMotion,
  selectedProductId,
  onSelectProduct,
}: Scene03TasteProps) {
  const [internalId, setInternalId] = useState(TASTE_CREATIONS[0].id);
  const [showDetail, setShowDetail] = useState(false);
  const [comparePackaging, setComparePackaging] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const selectedId = selectedProductId ?? internalId;
  const setSelectedId = (id: string) => {
    setInternalId(id);
    onSelectProduct?.(id);
  };

  const copy = SCENE_COPY.scene03;
  const active = TASTE_CREATIONS.find((item) => item.id === selectedId) ?? TASTE_CREATIONS[0];
  const use3D = !reducedMotion && !webglFallback && !showDetail && supportsWebGL();
  const heroImage = comparePackaging
    ? '/assets/pkg-bilingual-label.webp'
    : showDetail && active.detailImage
      ? active.detailImage
      : active.image;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 13 });
  };

  return (
    <section
      id="taste"
      className="scene-defer texture-sanctuary relative overflow-hidden border-t border-[#C3A064]/20 py-28 text-[#EDE1CA] sm:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-14">
        {/* Emotional Scene Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-display text-xs font-semibold tracking-[0.28em] text-[#C3A064] uppercase">
              {t(copy.eyebrow, lang)}
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-[#EDE1CA] sm:text-5xl lg:text-6xl">
              {t(copy.title, lang)}
            </h2>
            <p className="font-display mt-2 text-2xl italic text-[#C3A064]">
              {t(copy.lead, lang)}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#EDE1CA]/80">
              {t(copy.body, lang)}
            </p>
          </div>

          {/* Toggle between Original Products & Bilingual Future Dress */}
          <button
            type="button"
            onClick={() => setComparePackaging((v) => !v)}
            aria-pressed={comparePackaging}
            className={`inline-flex items-center gap-2 self-start rounded-sm border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase transition ${
              comparePackaging
                ? 'border-[#C3A064] bg-[#C3A064] text-[#1E130E]'
                : 'border-[#C3A064]/45 bg-[#2B1B14]/80 text-[#EDE1CA] hover:border-[#C3A064]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {comparePackaging
                ? lang === 'ar'
                  ? 'العودة لعرض المنتجات'
                  : 'Back to Signature Creations'
                : lang === 'ar'
                  ? 'معاينة التغليف الدولي المقترح'
                  : 'Preview Bilingual World Dress'}
            </span>
          </button>
        </div>

        {/* Hero Product Stage */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="relative flex min-h-[420px] flex-col items-center justify-between overflow-hidden rounded-sm border border-[#C3A064]/30 bg-gradient-to-b from-[#2B1B14] to-[#170F0B] p-8 shadow-2xl sm:min-h-[490px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-radial from-[#C3A064]/22 via-transparent to-transparent"
              />

              <div className="relative z-10 flex w-full items-center justify-between text-xs">
                <span className="tracking-[0.22em] text-[#C3A064] uppercase">
                  {comparePackaging
                    ? lang === 'ar'
                      ? 'تصور التغليف الدولي المقترح'
                      : 'Envisioned Bilingual Dress'
                    : active.kind === 'heritage'
                      ? lang === 'ar'
                        ? 'أصالة منذ 1927'
                        : '1927 Original Classic'
                      : lang === 'ar'
                        ? 'إصدار مقترح للغد'
                        : 'Envisioned For Tomorrow'}
                </span>

                <div className="flex items-center gap-2">
                  {use3D && (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-[#C3A064]/35 bg-[#C3A064]/12 px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#C3A064] uppercase">
                      <Box className="h-3 w-3" aria-hidden="true" />
                      3D
                    </span>
                  )}
                  {!comparePackaging && active.detailImage && (
                    <button
                      type="button"
                      onClick={() => setShowDetail((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#C3A064]/35 px-3 py-1 text-[11px] font-medium text-[#EDE1CA]/85 hover:border-[#C3A064]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#C3A064]" aria-hidden="true" />
                      <span>
                        {showDetail
                          ? lang === 'ar'
                            ? 'العرض ثلاثي الأبعاد'
                            : '3D Pedestal'
                          : lang === 'ar'
                            ? 'نظرة عن قرب'
                            : 'Photo Detail'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {use3D ? (
                <div className="relative z-10 my-4 w-full">
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center">
                        <img
                          src={heroImage}
                          alt={t(active.name, lang)}
                          className="max-h-72 w-auto object-contain"
                        />
                      </div>
                    }
                  >
                    <Product3DViewer
                      key={`${active.id}-${comparePackaging ? 'world' : 'origin'}`}
                      creation={active}
                      lang={lang}
                      reducedMotion={reducedMotion}
                      showWorldDress={comparePackaging}
                      onFallbackRequested={() => setWebglFallback(true)}
                    />
                  </Suspense>
                </div>
              ) : (
                <div
                  className="relative z-10 my-6 flex h-72 w-full items-center justify-center transition-transform duration-300 ease-out sm:h-80"
                  style={{
                    transform: reducedMotion
                      ? undefined
                      : `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <img
                    key={heroImage}
                    src={heroImage}
                    alt={
                      comparePackaging
                        ? 'Envisioned bilingual packaging concept'
                        : t(active.name, lang)
                    }
                    loading="lazy"
                    className="max-h-full max-w-[90%] rounded-sm object-contain drop-shadow-[0_26px_42px_rgba(0,0,0,0.72)]"
                  />
                </div>
              )}

              <div className="relative z-10 text-center">
                {!comparePackaging ? (
                  <>
                    <p className="font-arabic text-base text-[#C3A064]">{active.arabicTitle}</p>
                    <h3 className="font-display mt-1 text-3xl font-semibold text-[#EDE1CA]">
                      {t(active.name, lang)}
                    </h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#EDE1CA]/80">
                      {t(active.essence, lang)}
                    </p>
                  </>
                ) : (
                  <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#EDE1CA]/85">
                    {lang === 'ar'
                      ? 'تصور مستقبلي يمنح مذاق فلسطين الأصيل عبوة مهيأة للأسواق الدولية دون أن يفقد شيئاً من روحه.'
                      : 'An envisioned bilingual wrapper dressing our Palestinian recipe for new international tables without losing its soul.'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Minimalist Tactile Collection Strip */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            {TASTE_CREATIONS.map((item) => {
              const isSelected = !comparePackaging && item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setComparePackaging(false);
                    setShowDetail(false);
                    setSelectedId(item.id);
                  }}
                  className={`group flex flex-col items-start rounded-sm border p-4 text-start transition ${
                    isSelected
                      ? 'border-[#C3A064] bg-[#3D2920] shadow-lg'
                      : 'border-[#C3A064]/20 bg-[#231610] hover:border-[#C3A064]/55'
                  }`}
                >
                  <div className="flex h-20 w-full items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="font-display mt-3 text-lg font-semibold leading-snug text-[#EDE1CA]">
                    {t(item.name, lang)}
                  </p>
                  <span className="mt-1 text-[10px] tracking-[0.2em] text-[#C3A064] uppercase">
                    {item.kind === 'heritage'
                      ? lang === 'ar'
                        ? 'تراثي'
                        : 'Heritage'
                      : lang === 'ar'
                        ? 'رؤية مستقبلية'
                        : 'Envisioned'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
