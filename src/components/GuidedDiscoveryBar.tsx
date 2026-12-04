import { ChevronLeft, ChevronRight, Compass, X } from 'lucide-react';
import type { Language, SceneId } from '../types/exhibition';
import { GUIDED_STOPS, t } from '../data/brandStory';

interface GuidedDiscoveryBarProps {
  lang: Language;
  activeScene: SceneId;
  guidedActive: boolean;
  onToggleGuided: (next: boolean) => void;
  onSelectScene: (sceneId: SceneId) => void;
}

export function GuidedDiscoveryBar({
  lang,
  activeScene,
  guidedActive,
  onToggleGuided,
  onSelectScene,
}: GuidedDiscoveryBarProps) {
  const rawIdx = GUIDED_STOPS.findIndex((s) => s.id === activeScene);
  const currentIdx = rawIdx >= 0 ? rawIdx : 0;
  const currentStop = GUIDED_STOPS[currentIdx];
  const isRtl = lang === 'ar';

  const handleStep = (delta: number) => {
    const nextIdx = (currentIdx + delta + GUIDED_STOPS.length) % GUIDED_STOPS.length;
    onSelectScene(GUIDED_STOPS[nextIdx].id);
  };

  if (!guidedActive) {
    return (
      <div className="fixed bottom-5 start-5 z-40">
        <button
          type="button"
          onClick={() => {
            onToggleGuided(true);
            if (activeScene === 'finale') onSelectScene('hero');
          }}
          className="group inline-flex items-center gap-2.5 rounded-sm border border-[#C3A064]/45 bg-[#1E130E]/92 px-4 py-2.5 text-xs font-semibold text-[#EDE1CA] shadow-xl backdrop-blur-sm transition hover:border-[#C3A064] hover:bg-[#3D2920]"
        >
          <Compass
            className="h-4 w-4 text-[#C3A064] transition-transform duration-500 group-hover:rotate-45"
            aria-hidden="true"
          />
          <span>{lang === 'ar' ? 'جولة موجّهة' : 'Follow the Story'}</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label={lang === 'ar' ? 'شريط الجولة الموجهة' : 'Guided Discovery Tour'}
      className="fixed bottom-5 start-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-sm border border-[#C3A064]/50 bg-[#1E130E]/95 p-4 text-[#EDE1CA] shadow-2xl backdrop-blur-md sm:start-6"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#C3A064]/20 pb-2.5">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#C3A064]" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C3A064] uppercase">
            {lang === 'ar' ? 'وضع الاكتشاف الموجّه' : 'Guided Discovery'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleGuided(false)}
          className="inline-flex items-center gap-1 rounded-sm border border-[#C3A064]/30 px-2 py-0.5 text-[11px] text-[#EDE1CA]/75 transition hover:border-[#C3A064] hover:text-[#EDE1CA]"
          title={lang === 'ar' ? 'استكشف بحرية' : 'Explore Freely'}
        >
          <span>{lang === 'ar' ? 'استكشف بحرية' : 'Explore Freely'}</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3">
        <div className="flex items-baseline justify-between">
          <h3 className="font-display text-lg font-semibold text-[#EDE1CA]">
            {t(currentStop.label, lang)}
          </h3>
          <span className="text-xs font-medium text-[#C3A064]">
            {currentIdx + 1} / {GUIDED_STOPS.length}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#EDE1CA]/80">
          {t(currentStop.caption, lang)}
        </p>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {GUIDED_STOPS.map((stop, idx) => (
            <button
              key={stop.id}
              type="button"
              onClick={() => onSelectScene(stop.id)}
              aria-label={t(stop.label, lang)}
              className={`h-2 rounded-full transition-all ${
                idx === currentIdx
                  ? 'w-6 bg-[#C3A064]'
                  : 'w-2 bg-[#C3A064]/30 hover:bg-[#C3A064]/65'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={lang === 'ar' ? 'المحطة السابقة' : 'Previous chapter'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#C3A064]/35 bg-[#2B1B14] text-[#EDE1CA] transition hover:border-[#C3A064]"
          >
            {isRtl ? (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={lang === 'ar' ? 'المحطة التالية' : 'Next chapter'}
            className="inline-flex items-center gap-1 rounded-sm bg-[#C3A064] px-3 py-1.5 text-xs font-semibold text-[#1E130E] transition hover:bg-[#D8B87E]"
          >
            <span>{lang === 'ar' ? 'التالي' : 'Next'}</span>
            {isRtl ? (
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
