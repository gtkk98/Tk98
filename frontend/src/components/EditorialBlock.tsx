import { useRef, useEffect, type ReactNode, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface EditorialBlockProps {
  children: ReactNode;
  triggerStart?: string;
  triggerEnd?: string;
  className?: string;
  xAlign?: 'left' | 'center';
  stageCode?: string;
}

/**
 * Wraps editorial text so it fades + translates in/out as the viewport scrolls over it.
 */
export function EditorialBlock({
  children,
  triggerStart = 'top 72%',
  triggerEnd = 'bottom 25%',
  className = '',
  xAlign = 'left',
  stageCode,
}: EditorialBlockProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Set initial hidden state
    gsap.set(el, { autoAlpha: 0, y: 32 });

    const enterAnim = gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      paused: true,
    });

    const exitAnim = gsap.to(el, {
      autoAlpha: 0,
      y: -24,
      duration: 0.65,
      ease: 'power2.in',
      paused: true,
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: triggerStart,
      end: triggerEnd,
      onEnter: () => { exitAnim.pause(0); enterAnim.restart(); },
      onLeave: () => exitAnim.restart(),
      onEnterBack: () => { exitAnim.pause(0); enterAnim.restart(); },
      onLeaveBack: () => { enterAnim.pause(0); gsap.set(el, { autoAlpha: 0, y: 32 }); },
    });

    return () => {
      trigger.kill();
      enterAnim.kill();
      exitAnim.kill();
    };
  }, [triggerStart, triggerEnd]);

  return (
    <div
      ref={ref}
      className={`${xAlign === 'left' ? '' : 'mx-auto'} ${className}`}
      style={{ willChange: 'transform, opacity' }}
    >
      {stageCode && (
        <div
          className="font-micro mb-4 flex items-center gap-3"
          style={{ color: '#FF8A00', fontSize: '11px', letterSpacing: '0.22em' }}
        >
          <span
            className="inline-block w-8 h-[1px]"
            style={{ backgroundColor: '#FF8A00' }}
          />
          {stageCode}
        </div>
      )}
      {children}
    </div>
  );
}

/** Headline with tight letter-spacing and optional gradient accent */
export function EditorialHeadline({
  children,
  className = '',
  accent = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  accent?: boolean;
  style?: CSSProperties;
}) {
  return (
    <h1
      className={`font-editorial font-medium leading-[1.06] tracking-tight ${className}`}
      style={{
        color: accent ? undefined : '#F5F5F0',
        backgroundImage: accent
          ? 'linear-gradient(135deg, #F5F5F0 0%, #B8B8B8 55%, #FF8A00 100%)'
          : undefined,
        WebkitBackgroundClip: accent ? 'text' : undefined,
        WebkitTextFillColor: accent ? 'transparent' : undefined,
        backgroundClip: accent ? 'text' : undefined,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

/** Secondary body / statement text */
export function EditorialBody({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p
      className={`font-editorial font-light leading-[1.68] ${className}`}
      style={{ color: '#B8B8B8', ...style }}
    >
      {children}
    </p>
  );
}

/** Large metric / stat callout */
export function MetricCallout({
  value,
  label,
  unit = '',
}: {
  value: string;
  label: string;
  unit?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div
        className="font-editorial font-medium tabular-nums"
        style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 1, color: '#F5F5F0', letterSpacing: '-0.03em' }}
      >
        {value}
        {unit && (
          <span
            className="font-micro ml-1"
            style={{ fontSize: 'clamp(0.75rem, 1.8vw, 1.1rem)', color: '#FF8A00', verticalAlign: 'super', letterSpacing: '0.12em' }}
          >
            {unit}
          </span>
        )}
      </div>
      <div className="font-micro" style={{ color: '#6E6D6B', letterSpacing: '0.18em', fontSize: '11px' }}>
        {label}
      </div>
    </div>
  );
}
