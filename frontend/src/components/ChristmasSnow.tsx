import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  depth: number;
  isWarmSpark: boolean;
}

interface ChristmasSnowProps {
  enabled: boolean;
  isDarkMode: boolean;
}

function createFlake(width: number, height: number, randomY = true): Snowflake {
  const depth = Math.random(); // 0 = far, 1 = near
  const isWarmSpark = Math.random() < 0.14;
  const radius = isWarmSpark
    ? 1.4 + depth * 2.1
    : 0.9 + depth * 2.5;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12 - Math.random() * 40,
    radius,
    speedY: 16 + depth * 36,
    driftX: (Math.random() - 0.5) * 10,
    swayAmp: 8 + depth * 18,
    swayFreq: 0.35 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    opacity: isWarmSpark ? 0.22 + depth * 0.32 : 0.22 + depth * 0.52,
    depth,
    isWarmSpark,
  };
}

export function ChristmasSnow({ enabled, isDarkMode }: ChristmasSnowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef(isDarkMode);
  darkRef.current = isDarkMode;

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getFlakeCount = (w: number) => {
      if (w < 640) return 46;
      if (w < 1200) return 72;
      return 96;
    };

    let flakes: Snowflake[] = [];
    let pointerWind = 0;
    let targetWind = 0;

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(width, height, true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    setupCanvas();

    const drawFrame = (dt: number, elapsed: number) => {
      ctx.clearRect(0, 0, width, height);
      const dark = darkRef.current;

      pointerWind += (targetWind - pointerWind) * Math.min(1, dt * 2.5);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!prefersReducedMotion) {
          const sway = Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp;
          f.y += f.speedY * dt;
          f.x += (f.driftX + pointerWind * (0.4 + f.depth * 0.9) + sway * 0.35) * dt;

          if (f.y > height + 16) {
            flakes[i] = createFlake(width, height, false);
            continue;
          }
          if (f.x > width + 20) f.x = -16;
          if (f.x < -20) f.x = width + 16;
        }

        const alpha = f.opacity;

        if (f.isWarmSpark) {
          // Subtle warm amber-gold holiday glint matching #FF8A00 / #FFB84D
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 2.4);
          if (dark) {
            grad.addColorStop(0, `rgba(255, 198, 108, ${alpha})`);
            grad.addColorStop(0.5, `rgba(255, 138, 0, ${alpha * 0.45})`);
            grad.addColorStop(1, 'rgba(255, 138, 0, 0)');
          } else {
            grad.addColorStop(0, `rgba(217, 119, 6, ${alpha * 0.78})`);
            grad.addColorStop(0.5, `rgba(255, 138, 0, ${alpha * 0.3})`);
            grad.addColorStop(1, 'rgba(255, 138, 0, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (f.depth > 0.72) {
          // Near bokeh snowflake with soft frost halo
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 2);
          if (dark) {
            grad.addColorStop(0, `rgba(245, 245, 240, ${alpha})`);
            grad.addColorStop(0.55, `rgba(225, 232, 245, ${alpha * 0.35})`);
            grad.addColorStop(1, 'rgba(225, 232, 245, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.95, alpha * 1.35)})`);
            grad.addColorStop(0.6, `rgba(120, 124, 138, ${alpha * 0.28})`);
            grad.addColorStop(1, 'rgba(120, 124, 138, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Crisp distant snow particle
          ctx.fillStyle = dark
            ? `rgba(245, 245, 240, ${alpha})`
            : `rgba(255, 255, 255, ${Math.min(0.92, alpha * 1.4)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();

          if (!dark) {
            ctx.strokeStyle = `rgba(81, 79, 88, ${alpha * 0.22})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    // Draw once immediately for reduced-motion or initial paint
    drawFrame(0, 0);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      if (document.visibilityState === 'visible') {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        elapsed += dt;
        drawFrame(dt, elapsed);
      }
      lastTime = now;
      rafId = window.requestAnimationFrame(tick);
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const normalized = (e.clientX / Math.max(1, width)) * 2 - 1;
      targetWind = normalized * 18;
    };

    const handleResize = () => {
      setupCanvas();
      if (prefersReducedMotion) drawFrame(0, 0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15]"
    />
  );
}
