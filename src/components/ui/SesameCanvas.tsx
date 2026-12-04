import { useEffect, useRef } from 'react';

interface SesameCanvasProps {
  count?: number;
  converge?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

interface SeedParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  alpha: number;
  hue: string;
}

const PALETTE = ['#C3A064', '#D8B87E', '#EDE1CA', '#A88246'];

export function SesameCanvas({
  count = 30,
  converge = false,
  reducedMotion = false,
  className = '',
}: SesameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = canvas.offsetWidth || window.innerWidth;
    let height = canvas.offsetHeight || window.innerHeight;

    const sizeCanvas = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCanvas();

    const safeCount = Math.min(count, window.innerWidth < 768 ? 16 : count);
    const seeds: SeedParticle[] = Array.from({ length: safeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.14 - Math.random() * 0.32,
      size: 2.3 + Math.random() * 3.1,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.012,
      alpha: 0.28 + Math.random() * 0.5,
      hue: PALETTE[idx % PALETTE.length],
    }));

    const drawSeed = (s: SeedParticle) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.moveTo(0, -s.size);
      ctx.bezierCurveTo(s.size * 0.65, -s.size * 0.2, s.size * 0.55, s.size * 0.75, 0, s.size);
      ctx.bezierCurveTo(-s.size * 0.55, s.size * 0.75, -s.size * 0.65, -s.size * 0.2, 0, -s.size);
      ctx.fill();
      ctx.restore();
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);
      seeds.forEach(drawSeed);
      return;
    }

    let isVisible = true;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.48;

      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        if (converge) {
          s.vx += (cx - s.x) * 0.000045;
          s.vy += (cy - s.y) * 0.000045;
          s.vx *= 0.975;
          s.vy *= 0.975;
        }
        if (pointer.active) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 4 && distSq < 14400) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 120) * 0.24;
            s.vx += (dx / dist) * force - (dy / dist) * force * 0.35;
            s.vy += (dy / dist) * force + (dx / dist) * force * 0.35;
          }
        }
        s.vx = Math.max(-1.6, Math.min(1.6, s.vx * 0.992));
        s.vy = Math.max(-1.6, Math.min(1.2, s.vy * 0.994 - 0.0018));
        s.x += s.vx;
        s.y += s.vy;
        s.angle += s.spin;

        if (!converge) {
          if (s.y < -16) {
            s.y = height + 14;
            s.x = Math.random() * width;
          }
          if (s.x < -16) s.x = width + 14;
          if (s.x > width + 16) s.x = -14;
        }
        drawSeed(s);
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', sizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', sizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [count, converge, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
