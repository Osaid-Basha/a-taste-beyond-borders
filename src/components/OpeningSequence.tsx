import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { Language } from '../types/exhibition';
import { BRAND, UI, t } from '../data/brandStory';
import { SesameCanvas } from './ui/SesameCanvas';

interface OpeningSequenceProps {
  lang: Language;
  reducedMotion: boolean;
  onComplete: () => void;
}

export function OpeningSequence({ lang, reducedMotion, onComplete }: OpeningSequenceProps) {
  const [phase, setPhase] = useState<'particles' | 'crest' | 'year' | 'ready' | 'exiting'>('particles');

  const handleContinue = useCallback(() => {
    setPhase((current) => {
      if (current === 'exiting') return current;
      window.setTimeout(onComplete, reducedMotion ? 150 : 650);
      return 'exiting';
    });
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    // Slow, unhurried cinematic reveal; stays poised until user clicks "Continue / متابعة"
    const t1 = window.setTimeout(() => setPhase('crest'), reducedMotion ? 160 : 1100);
    const t2 = window.setTimeout(() => setPhase('year'), reducedMotion ? 340 : 2500);
    const t3 = window.setTimeout(() => setPhase('ready'), reducedMotion ? 520 : 3800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (phase !== 'ready') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleContinue();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleContinue, phase]);

  const showCrest = phase !== 'particles';
  const showYear = phase === 'year' || phase === 'ready' || phase === 'exiting';
  const showContinue = phase === 'ready' || phase === 'exiting';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(BRAND.projectTitle, lang)}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#180F0B] text-[#EDE1CA] transition-opacity duration-700 ${
        phase === 'exiting' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0">
        <SesameCanvas count={48} converge reducedMotion={reducedMotion} />
      </div>

      {/* Warm radial glow behind medallion (zero GPU blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-96 w-96 rounded-full transition-transform duration-[1400ms] ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(195,160,100,0.22) 0%, transparent 68%)',
          transform: showCrest ? 'scale(1.15)' : 'scale(0.6)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Official 1927 Logo Seal */}
        <div
          className={`transition-all duration-[1200ms] ease-out ${
            showCrest
              ? 'scale-100 opacity-100'
              : 'scale-92 opacity-0'
          }`}
        >
          <img
            src="/assets/logo-1927.webp"
            alt={t(BRAND.brandName, lang)}
            className="h-32 w-32 object-contain drop-shadow-[0_14px_34px_rgba(195,160,100,0.32)] sm:h-44 sm:w-44"
          />
        </div>

        {/* Founding Year 1927 Reveal */}
        <div
          className={`mt-6 transition-all duration-[1100ms] ease-out ${
            showYear
              ? 'translate-y-0 opacity-100'
              : 'translate-y-4 opacity-0'
          }`}
        >
          <div className="flex items-center justify-center gap-3 text-xs tracking-[0.35em] text-[#C3A064] uppercase">
            <span className="h-px w-8 bg-[#C3A064]/50" />
            <span>{t(BRAND.originCity, lang)}</span>
            <span className="h-px w-8 bg-[#C3A064]/50" />
          </div>
          <p className="font-display mt-2 text-5xl font-semibold tracking-[0.22em] text-[#EDE1CA] sm:text-6xl">
            1927
          </p>
          <p className="mt-2 text-xs tracking-[0.2em] text-[#EDE1CA]/75 uppercase">
            {t(BRAND.primaryTagline, lang)}
          </p>
        </div>

        {/* Manual Continue CTA — never auto-exits */}
        <div
          className={`mt-9 transition-all duration-[900ms] ease-out ${
            showContinue
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={handleContinue}
            className="group inline-flex items-center gap-3 rounded-sm border border-[#C3A064]/75 bg-[#721F25]/90 px-8 py-3.5 text-sm font-semibold tracking-[0.18em] text-[#EDE1CA] uppercase shadow-[0_12px_30px_rgba(0,0,0,0.5)] transition hover:border-[#D8B87E] hover:bg-[#721F25]"
          >
            <span>{t(UI.continueIntro, lang)}</span>
            {lang === 'ar' ? (
              <ArrowLeft
                className="h-4 w-4 text-[#C3A064] transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            ) : (
              <ArrowRight
                className="h-4 w-4 text-[#C3A064] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
