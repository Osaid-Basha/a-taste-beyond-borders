import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import type { Language } from '../../types/exhibition';
import { BRAND, UI, t } from '../../data/brandStory';
import { SesameCanvas } from '../ui/SesameCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  lang: Language;
  reducedMotion: boolean;
  onBeginJourney: () => void;
}

export function HeroSection({
  lang,
  reducedMotion,
  onBeginJourney,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const streamRef = useRef<SVGPathElement | null>(null);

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

          <div className="mt-10">
            <button
              type="button"
              onClick={onBeginJourney}
              className="group inline-flex items-center gap-3 rounded-sm bg-[#C3A064] px-8 py-4 text-sm font-semibold tracking-wider text-[#1E130E] uppercase shadow-lg transition hover:bg-[#D8B87E]"
            >
              <span>{t(UI.beginJourney, lang)}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right Cinematic Product Composition + Signature Tahini Pour Stream */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto flex max-w-md items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(195,160,100,0.22) 0%, rgba(114,31,37,0.12) 48%, transparent 72%)',
              }}
            />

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
                className="mx-auto max-h-[430px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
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
