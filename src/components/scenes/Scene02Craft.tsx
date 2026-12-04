import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '../../types/exhibition';
import { CRAFT_MOMENTS, SCENE_COPY, t } from '../../data/brandStory';
import { SesameCanvas } from '../ui/SesameCanvas';

gsap.registerPlugin(ScrollTrigger);

interface Scene02CraftProps {
  lang: Language;
  reducedMotion: boolean;
}

export function Scene02Craft({ lang, reducedMotion }: Scene02CraftProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pourRibbonRef = useRef<SVGPathElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const copy = SCENE_COPY.scene02;
  const active = CRAFT_MOMENTS[activeIdx];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.s2-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 74%',
          once: true,
        },
      });

      if (pourRibbonRef.current) {
        const len = pourRibbonRef.current.getTotalLength();
        gsap.fromTo(
          pourRibbonRef.current,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 75%',
              end: 'center center',
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="texture-paper relative overflow-hidden border-t border-[#C3A064]/35 py-28 text-[#3D2920] sm:py-36"
    >
      {/* Floating golden sesame seeds drifting across the scene */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <SesameCanvas count={32} reducedMotion={reducedMotion} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-14">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Macro Ingredient Stage */}
          <div className="s2-reveal relative order-2 lg:order-1 lg:col-span-6">
            <div className="relative mx-auto flex max-w-lg flex-col items-center justify-center rounded-sm border border-[#C3A064]/45 bg-[#E6D6BA]/55 p-8 shadow-xl sm:p-10">
              <img
                src="/assets/accent-sesame-wheat.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 -start-5 h-36 w-auto opacity-65"
              />
              <img
                src="/assets/accent-pistachios.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -end-5 h-28 w-28 opacity-45"
              />

              <div className="relative flex h-72 w-full items-center justify-center sm:h-88">
                <img
                  key={active.id}
                  src={active.image}
                  alt={t(active.headline, lang)}
                  loading="lazy"
                  className="max-h-full w-auto object-contain drop-shadow-[0_22px_34px_rgba(61,41,32,0.28)] transition-all duration-500"
                />
              </div>

              {/* Flowing golden tahini line with subtle liquid shimmer beneath ingredient stage */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 34"
                className="mt-4 h-7 w-full max-w-sm overflow-visible"
              >
                <defs>
                  <linearGradient id="tahini-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#A88246" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#D8B87E" stopOpacity="1" />
                    <stop offset="100%" stopColor="#A88246" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <path
                  ref={pourRibbonRef}
                  d="M 10 17 Q 110 3, 210 17 T 410 17"
                  fill="none"
                  stroke="url(#tahini-flow-grad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {!reducedMotion && (
                  <circle r="3.5" fill="#F2D9A2">
                    <animateMotion
                      dur="4.8s"
                      repeatCount="indefinite"
                      path="M 10 17 Q 110 3, 210 17 T 410 17"
                    />
                  </circle>
                )}
              </svg>
            </div>
          </div>

          {/* Poetic Craft Narrative */}
          <div className="s2-reveal order-1 lg:order-2 lg:col-span-6">
            <span className="font-display text-xs font-semibold tracking-[0.28em] text-[#721F25] uppercase">
              {t(copy.eyebrow, lang)}
            </span>

            <h2 className="font-display mt-4 text-4xl font-semibold leading-tight text-[#3D2920] sm:text-5xl lg:text-6xl">
              {t(copy.title, lang)}
            </h2>

            <p className="font-display mt-3 text-2xl italic text-[#721F25]">
              {t(copy.lead, lang)}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D2920]/85 sm:text-lg">
              {t(copy.body, lang)}
            </p>

            {/* Tactile 3-Moment Ritual Switcher */}
            <div className="mt-10 flex flex-wrap gap-2.5">
              {CRAFT_MOMENTS.map((m, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={selected}
                    className={`rounded-sm border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                      selected
                        ? 'border-[#721F25] bg-[#721F25] text-[#EDE1CA] shadow-sm'
                        : 'border-[#3D2920]/20 bg-[#F6EFE2]/70 text-[#3D2920] hover:border-[#C3A064]'
                    }`}
                  >
                    {t(m.label, lang)}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-s-2 border-[#C3A064] ps-5">
              <h3 className="font-display text-2xl font-semibold text-[#3D2920]">
                {t(active.headline, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D2920]/80 sm:text-base">
                {t(active.caption, lang)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
