import { useEffect, useRef, useState } from 'react';
import { Globe, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { Language, SceneId } from '../types/exhibition';
import { BRAND, NAV_LINKS, UI, t } from '../data/brandStory';
import { ambientSound } from '../utils/ambientSound';

interface TopNavProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeScene: SceneId;
  onJumpToScene: (id: SceneId) => void;
  onReplayIntro: () => void;
}

export function TopNav({
  lang,
  onChangeLang,
  activeScene,
  onJumpToScene,
  onReplayIntro,
}: TopNavProps) {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = () => {
    const next = ambientSound.toggle();
    setSoundEnabled(next);
  };

  // GPU-composited progress bar update without triggering React re-renders on scroll
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#C3A064]/20 bg-[#1E130E]/96">
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[2px] origin-start bg-gradient-to-r from-[#721F25] via-[#C3A064] to-[#EDE1CA]"
        style={{ transform: 'scaleX(0)', willChange: 'transform' }}
      />

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
        <button
          type="button"
          onClick={() => onJumpToScene('hero')}
          className="group flex shrink-0 items-center gap-3 text-start whitespace-nowrap"
        >
          <img
            src="/assets/logo-1927.webp"
            alt={t(BRAND.brandName, lang)}
            className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold tracking-wide text-[#EDE1CA]">
              {t(BRAND.brandName, lang)}
            </p>
            <p className="text-[10px] tracking-[0.22em] text-[#C3A064] uppercase">
              {lang === 'ar' ? 'نابلس · منذ 1927' : 'Nablus · Est. 1927'}
            </p>
          </div>
        </button>

        <nav
          aria-label="Brand Story Navigation"
          className="hidden items-center gap-1.5 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.id === activeScene;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToScene(item.id)}
                className={`whitespace-nowrap rounded-sm px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                  isActive
                    ? 'bg-[#721F25] text-[#EDE1CA] shadow-sm'
                    : 'text-[#EDE1CA]/75 hover:bg-[#C3A064]/12 hover:text-[#EDE1CA]'
                }`}
              >
                {t(item.label, lang)}
              </button>
            );
          })}
        </nav>

        <div className="min-w-0 md:hidden">
          <label htmlFor="mobile-scene-select" className="sr-only">
            Navigate story
          </label>
          <select
            id="mobile-scene-select"
            value={activeScene === 'hero' || activeScene === 'finale' ? 'heritage' : activeScene}
            onChange={(e) => onJumpToScene(e.target.value as SceneId)}
            className="max-w-[145px] truncate rounded-sm border border-[#C3A064]/35 bg-[#2B1B14] px-2.5 py-1.5 text-xs text-[#EDE1CA]"
          >
            {NAV_LINKS.map((item) => (
              <option key={item.id} value={item.id}>
                {t(item.label, lang)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-sm border border-[#C3A064]/30 bg-[#2B1B14]/80 p-0.5 text-[11px]"
          >
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#C3A064] sm:block" aria-hidden="true" />
            {(['ar', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                aria-pressed={lang === code}
                className={`whitespace-nowrap rounded-[2px] px-2.5 py-1 font-semibold uppercase transition ${
                  lang === code
                    ? 'bg-[#C3A064] text-[#1E130E]'
                    : 'text-[#EDE1CA]/75 hover:text-[#EDE1CA]'
                }`}
              >
                {code === 'ar' ? 'عربي' : 'EN'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundEnabled}
            title={t(soundEnabled ? UI.soundOn : UI.soundOff, lang)}
            aria-label={t(soundEnabled ? UI.soundOn : UI.soundOff, lang)}
            className={`inline-flex rounded-sm border p-1.5 transition ${
              soundEnabled
                ? 'border-[#C3A064] bg-[#C3A064]/20 text-[#C3A064]'
                : 'border-[#C3A064]/25 text-[#EDE1CA]/75 hover:border-[#C3A064] hover:text-[#EDE1CA]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            title={t(UI.replayIntro, lang)}
            aria-label={t(UI.replayIntro, lang)}
            className="inline-flex rounded-sm border border-[#C3A064]/25 p-1.5 text-[#EDE1CA]/75 transition hover:border-[#C3A064] hover:text-[#EDE1CA]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
