import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollState {
  /** Normalized global scroll progress [0, 1] */
  progress: number;
  /** Current stage index (0..3) */
  stageIndex: number;
  /** Normalized progress within the current stage [0, 1] */
  stageProgress: number;
  /** Scroll velocity from Lenis */
  velocity: number;
  /** Normalized pointer X [-1, 1] */
  mouseX: number;
  /** Normalized pointer Y [-1, 1] */
  mouseY: number;
}

export interface UIMetrics {
  progress: number;
  percent: number;
  stageIndex: number;
  stageProgress: number;
  stageLabel: string;
  morphState: string;
  coords: { x: string; y: string; z: string };
}

export const STAGE_METADATA = [
  {
    index: 0,
    code: '01',
    label: 'FORM / SCULPTURE',
    morphState: 'ALABASTER_BUST',
    range: [0, 0.25] as const,
  },
  {
    index: 1,
    code: '02',
    label: 'DISPERSION / LATTICE',
    morphState: 'PARTICLE_SPHERE',
    range: [0.25, 0.5] as const,
  },
  {
    index: 2,
    code: '03',
    label: 'FLOW / CONDUIT',
    morphState: 'OPTICAL_SPLINES',
    range: [0.5, 0.75] as const,
  },
  {
    index: 3,
    code: '04',
    label: 'CONVERGENCE / RING',
    morphState: 'COILED_TORUS',
    range: [0.75, 1.0] as const,
  },
] as const;

export function getStageFromProgress(progress: number): {
  stageIndex: number;
  stageProgress: number;
} {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped < 0.25) return { stageIndex: 0, stageProgress: clamped / 0.25 };
  if (clamped < 0.5)  return { stageIndex: 1, stageProgress: (clamped - 0.25) / 0.25 };
  if (clamped < 0.75) return { stageIndex: 2, stageProgress: (clamped - 0.5) / 0.25 };
  return { stageIndex: 3, stageProgress: (clamped - 0.75) / 0.25 };
}

function formatCoords(progress: number, mouseX: number, mouseY: number) {
  const theta = progress * Math.PI * 2;
  const x = (Math.sin(theta) * 1.42 + mouseX * 0.25).toFixed(2);
  const y = (Math.cos(theta * 0.5) * 0.88 + mouseY * 0.18).toFixed(2);
  const z = (Math.cos(theta) * 2.15).toFixed(2);
  return { x, y, z };
}

export function useScrollTimeline(containerRef: React.RefObject<HTMLElement | null>) {
  const scrollStateRef = useRef<ScrollState>({
    progress: 0,
    stageIndex: 0,
    stageProgress: 0,
    velocity: 0,
    mouseX: 0,
    mouseY: 0,
  });

  const lenisRef = useRef<InstanceType<typeof Lenis> | null>(null);

  const [uiMetrics, setUiMetrics] = useState<UIMetrics>({
    progress: 0,
    percent: 0,
    stageIndex: 0,
    stageProgress: 0,
    stageLabel: STAGE_METADATA[0].label,
    morphState: STAGE_METADATA[0].morphState,
    coords: { x: '0.00', y: '0.88', z: '2.15' },
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.2 : 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let lastUiUpdate = 0;

    const updateMetrics = (progress: number, velocity: number) => {
      const { stageIndex, stageProgress } = getStageFromProgress(progress);
      scrollStateRef.current.progress = progress;
      scrollStateRef.current.stageIndex = stageIndex;
      scrollStateRef.current.stageProgress = stageProgress;
      scrollStateRef.current.velocity = velocity;

      const now = performance.now();
      if (now - lastUiUpdate > 32 || progress <= 0.001 || progress >= 0.999) {
        lastUiUpdate = now;
        const meta = STAGE_METADATA[stageIndex];
        setUiMetrics({
          progress,
          percent: Math.round(progress * 100),
          stageIndex,
          stageProgress,
          stageLabel: meta.label,
          morphState: meta.morphState,
          coords: formatCoords(
            progress,
            scrollStateRef.current.mouseX,
            scrollStateRef.current.mouseY
          ),
        });
      }
    };

    const handleLenisScroll = () => {
      ScrollTrigger.update();
      scrollStateRef.current.velocity = lenis.velocity ?? 0;
    };

    lenis.on('scroll', handleLenisScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        updateMetrics(self.progress, lenis.velocity ?? 0);
      },
    });

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      scrollStateRef.current.mouseX = nx;
      scrollStateRef.current.mouseY = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      trigger.kill();
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [containerRef]);

  const scrollToStage = useCallback(
    (stageIndex: number) => {
      const container = containerRef.current;
      const lenis = lenisRef.current;
      if (!container || !lenis) return;

      const stageTargets = [0, 0.34, 0.62, 0.94];
      const clampedIndex = Math.max(0, Math.min(3, stageIndex));
      const maxScroll = Math.max(1, container.scrollHeight - window.innerHeight);
      const targetY = stageTargets[clampedIndex] * maxScroll;

      lenis.scrollTo(targetY, {
        duration: 1.4,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
    },
    [containerRef]
  );

  const scrollToProgress = useCallback(
    (progress: number) => {
      const container = containerRef.current;
      const lenis = lenisRef.current;
      if (!container || !lenis) return;

      const maxScroll = Math.max(1, container.scrollHeight - window.innerHeight);
      lenis.scrollTo(Math.max(0, Math.min(1, progress)) * maxScroll, {
        duration: 1.2,
      });
    },
    [containerRef]
  );

  return {
    scrollStateRef,
    uiMetrics,
    scrollToStage,
    scrollToProgress,
  };
}
