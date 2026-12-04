import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Expand, X } from 'lucide-react';
import type { ArchivalExhibit, Language } from '../../types/exhibition';
import { ARCHIVAL_EXHIBITS, BRAND, SCENE_COPY, t } from '../../data/brandStory';

gsap.registerPlugin(ScrollTrigger);

interface Scene01HeritageProps {
  lang: Language;
  reducedMotion: boolean;
}

export function Scene01Heritage({ lang, reducedMotion }: Scene01HeritageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [selectedExhibit, setSelectedExhibit] = useState<ArchivalExhibit | null>(null);
  const copy = SCENE_COPY.scene01;

  useEffect(() => {
    if (!selectedExhibit) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExhibit(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedExhibit]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.s1-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 74%',
          once: true,
        },
      });

      // Masked paper reveal only on outer archival frame — founder portraits remain dignified & still
      gsap.from('.s1-archive-frame', {
        clipPath: 'inset(0% 0% 100% 0%)',
        opacity: 0.25,
        duration: 1.25,
        stagger: 0.28,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.s1-archive-gallery',
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !spotlightRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(195,160,100,0.16), transparent 68%)`;
  };

  return (
    <section
      id="heritage"
      ref={sectionRef}
      onMouseMove={handleSpotlightMove}
      className="texture-stone relative overflow-hidden border-t border-[#C3A064]/35 py-28 text-[#3D2920] sm:py-36"
    >
      {/* Antique paper texture wash (no blend mode for fast scroll compositing) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'url(/assets/paper-heritage.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Warm museum gallery spotlight following pointer */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-14">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Narrative & Heirloom Dedication */}
          <div className="s1-reveal lg:col-span-5">
            <span className="font-display text-xs font-semibold tracking-[0.28em] text-[#721F25] uppercase">
              {t(copy.eyebrow, lang)}
            </span>

            <h2 className="font-display mt-4 text-4xl font-semibold leading-tight text-[#3D2920] sm:text-5xl lg:text-6xl">
              {t(copy.title, lang)}
            </h2>

            <p className="font-display mt-3 text-2xl italic text-[#721F25]">
              {t(copy.lead, lang)}
            </p>

            <p className="mt-6 text-base leading-relaxed text-[#3D2920]/85 sm:text-lg">
              {t(copy.body, lang)}
            </p>

            {/* Heirloom Arabic Dedication Plaque */}
            <blockquote
              dir="rtl"
              lang="ar"
              className="mt-10 border-s-2 border-[#C3A064] bg-[#F6EFE2]/70 p-5 text-right shadow-sm"
            >
              <p className="font-arabic text-base font-bold text-[#721F25]">
                {BRAND.arabicDedication.eyebrow}
              </p>
              <p className="font-arabic mt-2 text-lg leading-[1.9] text-[#3D2920]">
                {BRAND.arabicDedication.body}
              </p>
              {lang !== 'ar' && (
                <p
                  dir="ltr"
                  className="mt-3 text-left text-xs italic leading-relaxed text-[#3D2920]/70"
                >
                  “{BRAND.arabicDedication.translationEn}”
                </p>
              )}
            </blockquote>
          </div>

          {/* Right Interactive Archival Museum Frames — Dignified Static Portraits */}
          <div className="s1-archive-gallery grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {ARCHIVAL_EXHIBITS.map((exhibit, idx) => (
              <figure
                key={exhibit.id}
                className={`s1-archive-frame group relative overflow-hidden rounded-sm border border-[#C3A064]/55 bg-[#EDE1CA] p-3.5 archive-shadow transition-transform duration-500 ${
                  !reducedMotion ? 'hover:-translate-y-1.5' : ''
                } ${idx === 1 ? 'sm:mt-10' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedExhibit(exhibit)}
                  className="block w-full text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#721F25]"
                  aria-label={`${t(exhibit.title, lang)} — ${
                    lang === 'ar' ? 'فتح قصة الأرشيف' : 'Open archival story'
                  }`}
                >
                  <div className="relative overflow-hidden border border-[#C3A064]/30 bg-[#E6D6BA]">
                    <img
                      src={exhibit.image}
                      alt={t(exhibit.title, lang)}
                      loading="lazy"
                      className="w-full object-contain"
                    />
                    <span className="absolute end-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-sm border border-[#C3A064]/60 bg-[#2B1B14]/85 px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#EDE1CA] uppercase opacity-90 transition group-hover:bg-[#721F25]">
                      <Expand className="h-3 w-3 text-[#C3A064]" aria-hidden="true" />
                      {lang === 'ar' ? 'اقرأ السيرة' : 'Inspect Exhibit'}
                    </span>
                  </div>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-1">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#721F25] uppercase">
                        {exhibit.era}
                      </span>
                      <p className="font-display text-lg font-semibold text-[#3D2920]">
                        {t(exhibit.title, lang)}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#3D2920]/75">
                        {t(exhibit.shortNote, lang)}
                      </p>
                    </div>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Archival Story Inspection Modal */}
      {selectedExhibit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(selectedExhibit.title, lang)}
          onClick={() => setSelectedExhibit(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140B08]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#C3A064]/55 bg-[#F6EFE2] text-[#3D2920] shadow-2xl sm:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedExhibit(null)}
              aria-label={lang === 'ar' ? 'إغلاق نافذة الأرشيف' : 'Close exhibit dialog'}
              className="absolute end-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#C3A064]/45 bg-[#2B1B14] text-[#EDE1CA] transition hover:bg-[#721F25]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center justify-center border-b border-[#C3A064]/30 bg-[#E6D6BA] p-6 sm:col-span-6 sm:border-e sm:border-b-0">
              <img
                src={selectedExhibit.image}
                alt={t(selectedExhibit.title, lang)}
                className="max-h-[420px] w-auto rounded-sm border border-[#C3A064]/50 object-contain shadow-lg"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:col-span-6 sm:p-8">
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#721F25] uppercase">
                {selectedExhibit.era} · {t(BRAND.originCity, lang)}
              </span>
              <h3 className="font-display mt-2 text-3xl font-semibold text-[#3D2920]">
                {t(selectedExhibit.title, lang)}
              </h3>
              <p className="mt-4 text-sm leading-[1.85] text-[#3D2920]/90 sm:text-base">
                {t(selectedExhibit.story, lang)}
              </p>
              <div className="mt-6 border-t border-[#C3A064]/35 pt-4 text-xs text-[#3D2920]/70">
                {t(BRAND.companyLegalName, lang)}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
