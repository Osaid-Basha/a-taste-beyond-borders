import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '../../types/exhibition';
import { BEYOND_STOPS, SCENE_COPY, t } from '../../data/brandStory';
import { supportsWebGL } from '../../utils/webglSupport';

const Globe3D = lazy(() =>
  import('../three/Globe3D').then((m) => ({ default: m.Globe3D }))
);

gsap.registerPlugin(ScrollTrigger);

interface Scene04BeyondProps {
  lang: Language;
  reducedMotion: boolean;
  beyondFocus?: 'nablus' | 'crossing' | 'canada';
  onChangeBeyondFocus?: (stop: 'nablus' | 'crossing' | 'canada') => void;
}

export function Scene04Beyond({
  lang,
  reducedMotion,
  beyondFocus,
  onChangeBeyondFocus,
}: Scene04BeyondProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const arcRef = useRef<SVGPathElement | null>(null);
  const [internalStop, setInternalStop] = useState<'nablus' | 'crossing' | 'canada'>('canada');
  const [webglFallback, setWebglFallback] = useState(false);

  const activeStopId = beyondFocus ?? internalStop;
  const setStopById = (stopId: 'nablus' | 'crossing' | 'canada') => {
    setInternalStop(stopId);
    onChangeBeyondFocus?.(stopId);
  };

  const stopIdx = BEYOND_STOPS.findIndex((s) => s.id === activeStopId);
  const copy = SCENE_COPY.scene04;
  const currentStop = BEYOND_STOPS[stopIdx >= 0 ? stopIdx : 2];
  const use3DGlobe = !reducedMotion && !webglFallback && supportsWebGL();

  useEffect(() => {
    const el = sectionRef.current;
    const arc = arcRef.current;
    if (!el || !arc || reducedMotion) return;

    const len = arc.getTotalLength();
    gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });

    const ctx = gsap.context(() => {
      gsap.to(arc, {
        strokeDashoffset: 0,
        duration: 1.9,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="beyond"
      ref={sectionRef}
      className="scene-defer texture-paper relative overflow-hidden border-t border-[#C3A064]/35 py-28 text-[#3D2920] sm:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-14">
        {/* Emotional Scene Header */}
        <div className="max-w-3xl">
          <span className="font-display text-xs font-semibold tracking-[0.28em] text-[#721F25] uppercase">
            {t(copy.eyebrow, lang)}
          </span>
          <h2 className="font-display mt-3 text-4xl font-semibold text-[#3D2920] sm:text-5xl lg:text-6xl">
            {t(copy.title, lang)}
          </h2>
          <p className="font-display mt-2 text-2xl italic text-[#721F25]">
            {t(copy.lead, lang)}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#3D2920]/85 sm:text-lg">
            {t(copy.body, lang)}
          </p>
        </div>

        {/* Cinematic Geographic Canvas + Atmospheric Scene Switcher */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Artistic Golden Route Map */}
          <div className="rounded-sm border border-[#C3A064]/45 bg-[#1E130E] p-6 text-[#EDE1CA] shadow-2xl lg:col-span-7 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#C3A064] uppercase">
                {lang === 'ar'
                  ? 'نابلس، فلسطين ← تورونتو ومونتريال، كندا'
                  : 'Nablus, Palestine → Toronto & Montreal, Canada'}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {BEYOND_STOPS.map((stop) => (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setStopById(stop.id)}
                    className={`rounded-sm border px-2.5 py-1 text-[11px] font-medium transition ${
                      activeStopId === stop.id
                        ? 'border-[#C3A064] bg-[#C3A064] text-[#1E130E]'
                        : 'border-[#C3A064]/30 text-[#EDE1CA]/75 hover:border-[#C3A064]'
                    }`}
                  >
                    {t(stop.label, lang)}
                  </button>
                ))}
              </div>
            </div>

            {use3DGlobe ? (
              <div className="relative h-[340px] w-full overflow-hidden rounded-sm border border-[#C3A064]/20 bg-[#170F0B] sm:h-[390px]">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-xs tracking-[0.22em] text-[#C3A064] uppercase">
                      Nablus → Toronto
                    </div>
                  }
                >
                  <Globe3D
                    focusStop={activeStopId}
                    reducedMotion={reducedMotion}
                    onSelectStop={(stop) => setStopById(stop)}
                    onFallbackRequested={() => setWebglFallback(true)}
                  />
                </Suspense>
                <span className="pointer-events-none absolute bottom-2.5 start-3 rounded-sm bg-[#1E130E]/75 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#EDE1CA]/75 uppercase">
                  {lang === 'ar' ? 'اسحب لتدوير الكرة الأرضية' : 'Drag to rotate globe'}
                </span>
              </div>
            ) : (
              <div className="overflow-hidden rounded-sm border border-[#C3A064]/20 bg-[#241711] p-2">
                <svg
                  viewBox="0 0 820 380"
                  role="img"
                  aria-label={
                    lang === 'ar'
                      ? 'خريطة فنية لمسار الطحينة الذهبي المتصوّر من فلسطين إلى كندا'
                      : 'Artistic map tracing the envisioned golden journey from Nablus, Palestine to Canada'
                  }
                  className="h-auto w-full"
                >
                  <g stroke="#C3A064" strokeOpacity="0.09" strokeWidth="0.7" strokeDasharray="3 5">
                    <line x1="0" y1="95" x2="820" y2="95" />
                    <line x1="0" y1="190" x2="820" y2="190" />
                    <line x1="0" y1="285" x2="820" y2="285" />
                    <line x1="205" y1="0" x2="205" y2="380" />
                    <line x1="410" y1="0" x2="410" y2="380" />
                    <line x1="615" y1="0" x2="615" y2="380" />
                  </g>

                  {/* North America / Canada */}
                  <path
                    d="M 55 82 L 140 54 L 224 60 L 290 94 L 316 126 L 298 156 L 264 170 L 234 188 L 194 196 L 158 218 L 118 212 L 85 178 L 52 132 Z"
                    fill="#3D2920"
                    stroke="#C3A064"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />

                  {/* Mediterranean / Europe */}
                  <path
                    d="M 468 90 L 524 78 L 574 88 L 592 122 L 558 152 L 512 162 L 474 148 Z"
                    fill="#312018"
                    stroke="#C3A064"
                    strokeOpacity="0.3"
                    strokeWidth="1"
                  />

                  {/* Levant / Palestine & Eastern Med */}
                  <path
                    d="M 480 198 L 570 194 L 645 202 L 685 220 L 712 262 L 664 312 L 555 316 L 472 280 L 460 228 Z"
                    fill="#3D2920"
                    stroke="#C3A064"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />

                  {/* The Golden Tahini Arc across the ocean */}
                  <path
                    ref={arcRef}
                    d="M 654 218 C 535 110, 395 88, 266 150"
                    fill="none"
                    stroke="#C3A064"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 266 150 L 244 162"
                    fill="none"
                    stroke="#D8B87E"
                    strokeWidth="2.4"
                  />

                  {/* Nablus Origin */}
                  <g onClick={() => setStopById('nablus')} className="cursor-pointer">
                    <circle
                      cx="654"
                      cy="218"
                      r={activeStopId === 'nablus' ? '13' : '8'}
                      fill="#721F25"
                      fillOpacity="0.45"
                    />
                    <circle cx="654" cy="218" r="5.5" fill="#721F25" stroke="#EDE1CA" strokeWidth="1.5" />
                    <text x="665" y="216" fill="#EDE1CA" fontSize="12" fontWeight="600">
                      {lang === 'ar' ? 'نابلس، فلسطين' : 'Nablus, Palestine'}
                    </text>
                  </g>

                  {/* Montreal & Toronto Horizon */}
                  <g onClick={() => setStopById('canada')} className="cursor-pointer">
                    <circle
                      cx="266"
                      cy="150"
                      r={activeStopId === 'canada' ? '13' : '8'}
                      fill="#C3A064"
                      fillOpacity="0.32"
                    />
                    <circle cx="266" cy="150" r="5.5" fill="#C3A064" stroke="#1E130E" strokeWidth="1.5" />
                    <text x="276" y="144" fill="#C3A064" fontSize="11" fontWeight="600">
                      Montreal
                    </text>

                    <circle cx="244" cy="162" r="5" fill="#C3A064" stroke="#1E130E" strokeWidth="1.5" />
                    <text x="166" y="176" fill="#EDE1CA" fontSize="11" fontWeight="600">
                      Toronto
                    </text>
                  </g>
                </svg>
              </div>
            )}

            <p className="mt-4 text-xs italic text-[#EDE1CA]/68">
              {t(copy.visionNote, lang)}
            </p>
          </div>

          {/* Atmospheric Destination Card */}
          <div className="rounded-sm border border-[#C3A064]/45 bg-[#F6EFE2] p-6 shadow-xl lg:col-span-5">
            <div className="relative h-64 overflow-hidden rounded-sm border border-[#3D2920]/15 bg-[#1E130E]">
              <img
                key={currentStop.image}
                src={currentStop.image}
                alt={t(currentStop.headline, lang)}
                loading="lazy"
                className="h-full w-full object-cover transition-opacity duration-500"
              />
              {currentStop.stamp && (
                <img
                  src={currentStop.stamp}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-3 end-3 h-16 w-auto rounded-sm bg-[#EDE1CA]/90 p-1 shadow-md"
                />
              )}
            </div>

            <span className="mt-5 inline-block text-[11px] font-semibold tracking-[0.22em] text-[#721F25] uppercase">
              {t(currentStop.label, lang)}
            </span>

            <h3 className="font-display mt-2 text-2xl font-semibold text-[#3D2920] sm:text-3xl">
              {t(currentStop.headline, lang)}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#3D2920]/80 sm:text-base">
              {t(currentStop.caption, lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
