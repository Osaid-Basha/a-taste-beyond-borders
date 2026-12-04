import { RotateCcw } from 'lucide-react';
import type { Language } from '../../types/exhibition';
import { BRAND, SCENE_COPY, UI, t } from '../../data/brandStory';

interface Scene05FinaleProps {
  lang: Language;
  onReplayIntro: () => void;
}

export function Scene05Finale({ lang, onReplayIntro }: Scene05FinaleProps) {
  const copy = SCENE_COPY.scene05;

  return (
    <footer
      id="finale"
      className="scene-defer texture-sanctuary relative overflow-hidden border-t border-[#C3A064]/30 pt-28 pb-20 text-[#EDE1CA] sm:pt-36 sm:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-14">
        <span className="font-display text-xs font-semibold tracking-[0.28em] text-[#C3A064] uppercase">
          {t(copy.eyebrow, lang)} · {t(copy.title, lang)}
        </span>

        <h2 className="font-display mx-auto mt-5 max-w-4xl text-4xl font-semibold leading-tight text-[#EDE1CA] sm:text-5xl lg:text-6xl">
          {t(BRAND.closingQuote, lang)}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base text-[#EDE1CA]/75 sm:text-lg">
          {t(BRAND.primaryTagline, lang)}
        </p>

        {/* Returning Product Ensemble & Golden Ribbon Loop */}
        <div className="relative mx-auto mt-14 max-w-3xl">
          <img
            src="/assets/product-full-lineup.webp"
            alt={
              lang === 'ar'
                ? 'تشكيلة منتجات الأمين عايش للطحينة والحلاوة'
                : 'Al Ameen Ayesh signature tahini and halawa collection'
            }
            loading="lazy"
            className="mx-auto max-h-60 w-auto object-contain drop-shadow-[0_26px_42px_rgba(0,0,0,0.72)]"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 600 44"
            className="mx-auto mt-4 h-10 w-full max-w-md"
          >
            <path
              d="M 20 8 Q 300 42, 580 8"
              fill="none"
              stroke="#C3A064"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="300" cy="25" r="4" fill="#EDE1CA" stroke="#C3A064" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Original Crest & 1927 Finale Lockup */}
        <div className="mt-12 flex flex-col items-center">
          <img
            src="/assets/logo-1927.webp"
            alt={t(BRAND.brandName, lang)}
            loading="lazy"
            className="h-28 w-28 object-contain drop-shadow-[0_14px_30px_rgba(195,160,100,0.3)]"
          />
          <p className="font-display mt-4 text-4xl font-semibold tracking-[0.26em] text-[#C3A064]">
            {BRAND.foundingYear}
          </p>
          <p className="mt-2 text-xs tracking-[0.2em] text-[#EDE1CA]/70 uppercase">
            {t(BRAND.companyLegalName, lang)} · {t(BRAND.originCity, lang)}
          </p>

          <button
            type="button"
            onClick={onReplayIntro}
            className="mt-8 inline-flex items-center gap-1.5 text-xs text-[#C3A064]/80 transition hover:text-[#EDE1CA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI.replayIntro, lang)}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
