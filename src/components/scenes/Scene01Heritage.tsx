import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '../../types/exhibition';
import { BRAND, SCENE_COPY, t } from '../../data/brandStory';

gsap.registerPlugin(ScrollTrigger);

interface Scene01HeritageProps {
  lang: Language;
  reducedMotion: boolean;
}

export function Scene01Heritage({ lang, reducedMotion }: Scene01HeritageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copy = SCENE_COPY.scene01;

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

  return (
    <section
      id="heritage"
      ref={sectionRef}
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

          {/* Right Archival Founder Photography — Breathing Room & Gilded Frames */}
          <div className="s1-archive-gallery grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <figure className="s1-archive-frame overflow-hidden rounded-sm border border-[#C3A064]/50 bg-[#EDE1CA] p-3.5 archive-shadow">
              <img
                src="/assets/founders-archive-2.webp"
                alt={
                  lang === 'ar'
                    ? 'صور أرشيفية لمؤسسي شركة عريب عايش أثناء صناعة الحلاوة'
                    : 'Archival framed portraits of Orib Ayesh founders crafting traditional halawa'
                }
                loading="lazy"
                className="w-full object-contain"
              />
            </figure>

            <figure className="s1-archive-frame overflow-hidden rounded-sm border border-[#C3A064]/50 bg-[#EDE1CA] p-3.5 archive-shadow sm:mt-10">
              <img
                src="/assets/founders-archive-1.webp"
                alt={
                  lang === 'ar'
                    ? 'صور أرشيفية مزدوجة من ذاكرة عائلة عايش'
                    : 'Archival gilded heritage portraits preserving the Ayesh family memory'
                }
                loading="lazy"
                className="w-full object-contain"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
