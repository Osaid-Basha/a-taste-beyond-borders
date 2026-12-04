import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { Language, SceneId } from './types/exhibition';
import { OpeningSequence } from './components/OpeningSequence';
import { TopNav } from './components/TopNav';
import { GoldenTahiniRibbon } from './components/GoldenTahiniRibbon';
import { HeroSection } from './components/scenes/HeroSection';
import { Scene01Heritage } from './components/scenes/Scene01Heritage';
import { Scene02Craft } from './components/scenes/Scene02Craft';

const Scene03Taste = lazy(() =>
  import('./components/scenes/Scene03Taste').then((m) => ({ default: m.Scene03Taste }))
);
const Scene04Beyond = lazy(() =>
  import('./components/scenes/Scene04Beyond').then((m) => ({ default: m.Scene04Beyond }))
);
const Scene05Finale = lazy(() =>
  import('./components/scenes/Scene05Finale').then((m) => ({ default: m.Scene05Finale }))
);

gsap.registerPlugin(ScrollTrigger);

const TRACKED_SCENES: SceneId[] = ['hero', 'heritage', 'craft', 'taste', 'beyond', 'finale'];

export function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activeScene, setActiveScene] = useState<SceneId>('hero');

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || showIntro) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, showIntro]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id as SceneId);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    const observeAll = () => {
      TRACKED_SCENES.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    observeAll();
    const refreshId = window.setTimeout(() => {
      observeAll();
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      clearTimeout(refreshId);
      observer.disconnect();
    };
  }, []);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, []);

  const jumpToScene = useCallback(
    (id: SceneId) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -54 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      setActiveScene(id);
    },
    [reducedMotion]
  );

  return (
    <div className={`relative min-h-screen ${reducedMotion ? 'reduced-motion-active' : ''}`}>
      <div className="film-grain fixed inset-0 z-30" aria-hidden="true" />

      {showIntro && (
        <OpeningSequence
          lang={lang}
          reducedMotion={reducedMotion}
          onComplete={handleCompleteIntro}
        />
      )}

      <TopNav
        lang={lang}
        onChangeLang={setLang}
        activeScene={activeScene}
        onJumpToScene={jumpToScene}
        onReplayIntro={handleReplayIntro}
      />

      <GoldenTahiniRibbon reducedMotion={reducedMotion} isRtl={lang === 'ar'} />

      <main>
        <HeroSection
          lang={lang}
          reducedMotion={reducedMotion}
          onBeginJourney={() => jumpToScene('heritage')}
        />

        <Scene01Heritage lang={lang} reducedMotion={reducedMotion} />
        <Scene02Craft lang={lang} reducedMotion={reducedMotion} />

        <Suspense
          fallback={
            <div className="flex min-h-[35vh] items-center justify-center bg-[#1E130E] text-xs tracking-[0.28em] text-[#C3A064] uppercase">
              Al Ameen Ayesh · 1927
            </div>
          }
        >
          <Scene03Taste lang={lang} reducedMotion={reducedMotion} />
          <Scene04Beyond lang={lang} reducedMotion={reducedMotion} />
          <Scene05Finale lang={lang} onReplayIntro={handleReplayIntro} />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
