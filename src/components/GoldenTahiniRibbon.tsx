import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GoldenTahiniRibbonProps {
  reducedMotion: boolean;
  isRtl: boolean;
}

export function GoldenTahiniRibbon({ reducedMotion, isRtl }: GoldenTahiniRibbonProps) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const dropletRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    const droplet = dropletRef.current;
    if (!path) return;

    const totalLen = path.getTotalLength();

    if (reducedMotion) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      if (droplet) droplet.style.opacity = '0';
      return;
    }

    path.style.strokeDasharray = `${totalLen}`;
    path.style.strokeDashoffset = `${totalLen}`;
    let lastP = -1;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          if (Math.abs(p - lastP) < 0.0008 && p > 0.01 && p < 0.99) return;
          lastP = p;
          path.style.strokeDashoffset = `${totalLen * (1 - p)}`;
          if (droplet) {
            const pt = path.getPointAtLength(totalLen * p);
            droplet.setAttribute('cx', `${pt.x}`);
            droplet.setAttribute('cy', `${pt.y}`);
            droplet.style.opacity = p > 0.01 && p < 0.99 ? '1' : '0';
          }
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-y-0 z-20 hidden w-12 lg:block ${
        isRtl ? 'right-2' : 'left-2'
      }`}
    >
      <svg
        viewBox="0 0 48 1000"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="tahini-ribbon-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EDE1CA" stopOpacity="0.85" />
            <stop offset="22%" stopColor="#C3A064" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#D8B87E" stopOpacity="0.95" />
            <stop offset="82%" stopColor="#C3A064" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#721F25" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <path
          d="M 24 0 C 36 90, 12 180, 24 270 C 36 360, 12 450, 24 540 C 36 630, 12 720, 24 810 C 34 895, 16 950, 24 1000"
          fill="none"
          stroke="#C3A064"
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />

        <path
          ref={pathRef}
          d="M 24 0 C 36 90, 12 180, 24 270 C 36 360, 12 450, 24 540 C 36 630, 12 720, 24 810 C 34 895, 16 950, 24 1000"
          fill="none"
          stroke="url(#tahini-ribbon-grad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          style={{ willChange: 'stroke-dashoffset' }}
        />

        <circle
          ref={dropletRef}
          cx="24"
          cy="0"
          r="4.2"
          fill="#EDE1CA"
          stroke="#C3A064"
          strokeWidth="1.8"
          style={{ opacity: 0 }}
        />
      </svg>
    </div>
  );
}
