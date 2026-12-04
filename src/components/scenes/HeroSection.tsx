import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Sparkles } from 'lucide-react';
import type { Language } from '../../types/exhibition';
import { BRAND, UI, t } from '../../data/brandStory';
import { SesameCanvas } from '../ui/SesameCanvas';
import { supportsWebGL } from '../../utils/webglSupport';

const Hero3DStage = lazy(() =>
  import('../three/Hero3DStage').then((m) => ({ default: m.Hero3DStage }))
);

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  lang: Language;
  reducedMotion: boolean;
  onBeginJourney: () => void;
  onOpenHikawati?: () => void;
}

export function HeroSection({
  lang,
  reducedMotion,
  onBeginJourney,
  onOpenHikawati,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const streamRef = useRef<SVGPathElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  const use3D = !reducedMotion && !webglFallback && supportsWebGL();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-parallax-slow', {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-parallax-fast', {
        y: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (streamRef.current) {
        const len = streamRef.current.getTotalLength();
        gsap.fromTo(
          streamRef.current,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out', delay: 0.25 }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 10;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
    ctaRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const resetMagnetic = () => {
    if (ctaRef.current) ctaRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="texture-sanctuary relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Floating golden sesame dust */}
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <SesameCanvas count={36} reducedMotion={reducedMotion} />
      </div>

      {/* Restrained Palestinian Tatreez corner texture accent */}
      <img
        src="/assets/tatreez-border.webp"
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute end-4 top-20 hidden h-[65vh] w-auto opacity-10 lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
        {/* Narrative Lead */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-3 rounded-sm border border-[#C3A064]/35 bg-[#3D2920]/60 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.24em] text-[#C3A064] uppercase">
            <span>{t(BRAND.brandName, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(BRAND.originCity, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>1927</span>
          </div>

          <p className="mt-6 text-sm font-medium tracking-[0.18em] text-[#C3A064] uppercase">
            {t(BRAND.primaryTagline, lang)}
          </p>

          <h1 className="font-display mt-3 text-5xl leading-[1.02] font-semibold text-[#EDE1CA] sm:text-6xl lg:text-7xl">
            {t(BRAND.projectTitle, lang)}.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#EDE1CA]/85 sm:text-xl">
            {t(BRAND.heroSupporting, lang)}
          </p>

          <p className="mt-2 font-display text-lg italic text-[#C3A064]">
            {t(BRAND.secondaryTagline, lang)}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              ref={ctaRef}
              type="button"
              onClick={onBeginJourney}
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              className="group inline-flex items-center gap-3 rounded-sm bg-[#C3A064] px-8 py-4 text-sm font-semibold tracking-wider text-[#1E130E] uppercase shadow-lg transition-[background-color,transform] duration-200 hover:bg-[#D8B87E]"
            >
              <span>{t(UI.beginJourney, lang)}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            {onOpenHikawati && (
              <button
                type="button"
                onClick={onOpenHikawati}
                className="inline-flex items-center gap-2.5 rounded-sm border border-[#C3A064]/45 bg-[#2B1B14]/70 px-6 py-4 text-sm font-medium text-[#EDE1CA] transition hover:border-[#C3A064] hover:bg-[#3D2920]"
              >
                <Sparkles className="h-4 w-4 text-[#C3A064]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'اسأل حكواتي' : 'Ask Hikawati'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right 3D / 2.5D Product Composition + Signature Tahini Pour Stream */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto flex h-[400px] max-w-md items-center justify-center sm:h-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(195,160,100,0.22) 0%, rgba(114,31,37,0.12) 48%, transparent 72%)',
              }}
            />

            {use3D ? (
              <Suspense
                fallback={
                  <div className="hero-parallax-slow relative z-10 w-full will-change-transform">
                    <img
                      src="/assets/hero-tahini-pour.webp"
                      alt={
                        lang === 'ar'
                          ? 'سكب طحينة الأمين عايش الذهبية في وعاء'
                          : 'Al Ameen Ayesh golden tahini pouring from heritage jar into ceramic bowl'
                      }
                      fetchPriority="high"
                      decoding="async"
                      className="mx-auto max-h-[410px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
                    />
                  </div>
                }
              >
                <div className="relative z-10 h-full w-full">
                  <Hero3DStage
                    reducedMotion={reducedMotion}
                    onWebGLUnavailable={() => setWebglFallback(true)}
                  />
                  <img
                    src="/assets/logo-1927.webp"
                    alt={t(BRAND.brandName, lang)}
                    fetchPriority="high"
                    decoding="async"
                    className="pointer-events-none absolute -top-2 end-2 z-20 h-20 w-20 object-contain drop-shadow-[0_8px_18px_rgba(195,160,100,0.3)] sm:h-24 sm:w-24"
                  />
                </div>
              </Suspense>
            ) : (
              <>
                <div className="hero-parallax-slow relative z-10 w-full will-change-transform">
                  <img
                    src="/assets/hero-tahini-pour.webp"
                    alt={
                      lang === 'ar'
                        ? 'سكب طحينة الأمين عايش الذهبية في وعاء'
                        : 'Al Ameen Ayesh golden tahini pouring from heritage jar into ceramic bowl'
                    }
                    fetchPriority="high"
                    decoding="async"
                    className="mx-auto max-h-[410px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
                  />
                </div>

                <img
                  src="/assets/product-pistachio-wheel.webp"
                  alt={
                    lang === 'ar'
                      ? 'قالب حلاوة بالفستق الحلبي'
                      : 'Traditional Palestinian pistachio halawa wheel'
                  }
                  decoding="async"
                  className="hero-parallax-fast absolute -bottom-6 -start-4 z-20 h-32 w-auto object-contain will-change-transform drop-shadow-[0_14px_22px_rgba(0,0,0,0.5)] sm:h-40"
                />

                <img
                  src="/assets/logo-1927.webp"
                  alt={t(BRAND.brandName, lang)}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-parallax-fast absolute -top-4 end-0 z-20 h-24 w-24 object-contain will-change-transform drop-shadow-[0_8px_18px_rgba(195,160,100,0.3)] sm:h-28 sm:w-28"
                />
              </>
            )}
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 120"
            className="mx-auto -mt-4 h-20 w-44 overflow-visible"
          >
            <path
              ref={streamRef}
              d="M 110 0 C 110 40, 82 64, 110 92 C 128 108, 110 116, 110 120"
              fill="none"
              stroke="#C3A064"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <p className="text-center text-[11px] tracking-[0.26em] text-[#C3A064]/80 uppercase">
            {t(UI.scrollCue, lang)}
          </p>
        </div>
      </div>
    </section>
  );
}
