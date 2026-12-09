import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import kitsune from '../assets/Cyberpunk Halo Samurai Warrior.png';
import oniSamurai from '../assets/Cyberpunk Oni Samurai Warrior with sword.png';
import achievementRobot from '../assets/Cyberpunk Samurai Warrior with Glowing Katana.png';
import cyberneticSamurai from '../assets/Cyberpunk Samurai in Meditation Pose.png';
import armoredSamurai from '../assets/Neon Cyberpunk Tiger Samurai Warrior.png';

const characters = [
  {
    src: kitsune,
    alt: 'Cyber-kitsune with silver hair, mechanical fox ears, a glowing halo, and a katana',
    label: '01 / HERO | CYBER-KITSUNE',
    width: 1024,
    height: 1536,
  },
  {
    src: oniSamurai,
    alt: 'Cyberpunk Oni samurai in black and silver armor holding a glowing orange sword',
    label: '02 / STACK | ONI SAMURAI',
    width: 1080,
    height: 1456,
  },
  {
    src: achievementRobot,
    alt: 'Blue-haired robotic guardian with an amber halo and ornate gold armor',
    label: '03 / ACHIEVEMENTS | ROBOTIC GUARDIAN',
    width: 900,
    height: 1748,
  },
  {
    src: cyberneticSamurai,
    alt: 'Cybernetic samurai in black and amber robes holding a katana',
    label: '04 / ABOUT | CYBERNETIC SAMURAI',
    width: 941,
    height: 1672,
  },
  {
    src: armoredSamurai,
    alt: 'Armored cyber samurai with glowing orange visor and back-mounted katana',
    label: '05 / PROJECTS | ARMORED SAMURAI',
    width: 1024,
    height: 1536,
  },
];

type TransitionContext = { direction: number; blur: number };

const characterVariants: Variants = {
  enter: ({ direction, blur }: TransitionContext) => ({
    opacity: 0,
    y: direction > 0 ? 76 : -76,
    scale: 0.97,
    filter: `blur(${blur}px)`,
  }),
  center: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: ({ direction, blur }: TransitionContext) => ({
    opacity: 0,
    y: direction > 0 ? -76 : 76,
    scale: 0.985,
    filter: `blur(${blur}px)`,
  }),
};

export function CharacterShowcase({ stageIndex, scrollVelocity }: { stageIndex: number; scrollVelocity: number }) {
  const reduceMotion = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const previousStage = useRef(stageIndex);
  const direction = stageIndex >= previousStage.current ? 1 : -1;
  previousStage.current = stageIndex;

  const [isInteracting, setIsInteracting] = useState(false);
  const [pointerSpot, setPointerSpot] = useState({ x: 50, y: 45 });

  useEffect(() => {
    let touchTimeout = 0;

    const updateFromCoords = (clientX: number, clientY: number, isTouch = false) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Focus on the central 72% horizontal silhouette zone so edge text doesn't falsely trigger
      const padX = rect.width * 0.14;
      const inside =
        clientX >= rect.left + padX &&
        clientX <= rect.right - padX &&
        clientY >= rect.top &&
        clientY <= rect.bottom;

      if (inside) {
        const px = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const py = ((clientY - rect.top) / Math.max(1, rect.height)) * 100;
        setPointerSpot({ x: px, y: py });
        setIsInteracting(true);
        if (isTouch) {
          window.clearTimeout(touchTimeout);
          touchTimeout = window.setTimeout(() => setIsInteracting(false), 1100);
        }
      } else if (!isTouch) {
        setIsInteracting(false);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateFromCoords(e.clientX, e.clientY, e.pointerType === 'touch');
    };

    const handlePointerDown = (e: PointerEvent) => {
      updateFromCoords(e.clientX, e.clientY, e.pointerType === 'touch');
    };

    const handlePointerLeave = () => setIsInteracting(false);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.clearTimeout(touchTimeout);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const characterIndex = Math.max(0, Math.min(characters.length - 1, stageIndex));
  const character = characters[characterIndex];
  const speed = Math.min(1, Math.abs(scrollVelocity) / 120);
  const transitionContext = { direction, blur: 8 + speed * 10 };
  const duration = 0.72 - speed * 0.28;

  return (
    <div
      ref={containerRef}
      className={`character-showcase ${isInteracting ? 'is-glowing' : ''}`}
      aria-label={character.alt}
      role="img"
    >
      {/* Ambient core glow */}
      <motion.div
        aria-hidden="true"
        className="character-showcase-glow"
        animate={
          reduceMotion
            ? { opacity: isInteracting ? 0.5 : 0.3 }
            : isInteracting
              ? { opacity: 0.62, scale: 1.08 }
              : { opacity: [0.22, 0.42, 0.22], scale: [0.96, 1.05, 0.96] }
        }
        transition={
          isInteracting
            ? { duration: 0.35, ease: 'easeOut' }
            : reduceMotion
              ? undefined
              : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Cursor / touch reactive spotlight aura */}
      <div
        aria-hidden="true"
        className="character-showcase-spotlight"
        style={{
          opacity: isInteracting ? 1 : 0,
          background: `radial-gradient(circle 220px at ${pointerSpot.x}% ${pointerSpot.y}%, rgba(255, 184, 77, 0.34) 0%, rgba(255, 138, 0, 0.16) 42%, transparent 74%)`,
        }}
      />

      {/* Clean glowing orbital rings & animated framing lines behind character */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 720"
        fill="none"
        className="character-showcase-lines"
      >
        <defs>
          <filter id="char-line-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="char-vert-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF8A00" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFB84D" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF8A00" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer glowing orbital arc */}
        <motion.circle
          cx="300"
          cy="340"
          r="218"
          stroke="#FF8A00"
          strokeOpacity={isInteracting ? 0.55 : 0.28}
          strokeWidth={isInteracting ? 1.6 : 1.2}
          strokeDasharray="110 38 18 38"
          filter="url(#char-line-glow)"
          style={{ transformOrigin: '300px 340px' }}
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={reduceMotion ? undefined : { duration: 48, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner counter-rotating precision dashed halo */}
        <motion.circle
          cx="300"
          cy="340"
          r="174"
          stroke="#FFB84D"
          strokeOpacity={isInteracting ? 0.42 : 0.2}
          strokeWidth="1"
          strokeDasharray="4 14"
          style={{ transformOrigin: '300px 340px' }}
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={reduceMotion ? undefined : { duration: 64, repeat: Infinity, ease: 'linear' }}
        />

        {/* Vertical telemetry line with traveling glowing node */}
        <line
          x1="496"
          y1="140"
          x2="496"
          y2="540"
          stroke="url(#char-vert-grad)"
          strokeWidth="1"
        />
        <motion.circle
          cx="496"
          r="2.6"
          fill="#FFB84D"
          filter="url(#char-line-glow)"
          initial={{ cy: 170, opacity: 0.35 }}
          animate={
            reduceMotion
              ? { cy: 340, opacity: 0.7 }
              : { cy: [170, 510, 170], opacity: [0.35, 0.95, 0.35] }
          }
          transition={reduceMotion ? undefined : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Subtle corner framing ticks */}
        <path d="M108 148h26M108 148v26" stroke="#FFB84D" strokeOpacity={isInteracting ? 0.65 : 0.35} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M492 148h-26M492 148v26" stroke="#FFB84D" strokeOpacity={isInteracting ? 0.65 : 0.35} strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {/* Character image with smooth entrance & cursor/touch glow */}
      <AnimatePresence initial={false} mode="sync" custom={transitionContext}>
        <motion.img
          key={characterIndex}
          custom={transitionContext}
          variants={characterVariants}
          initial={reduceMotion ? false : 'enter'}
          animate="center"
          exit={reduceMotion ? undefined : 'exit'}
          transition={reduceMotion ? { duration: 0 } : { duration, ease: [0.22, 0.61, 0.36, 1] }}
          className="character-showcase-image"
          src={character.src}
          alt={character.alt}
          width={character.width}
          height={character.height}
          loading={characterIndex === 0 ? 'eager' : 'lazy'}
          fetchPriority={characterIndex === 0 ? 'high' : 'auto'}
          decoding="async"
          draggable={false}
        />
      </AnimatePresence>

      {/* Animated glowing horizon beam line at character base */}
      <div aria-hidden="true" className="character-showcase-beam-wrap">
        <motion.div
          key={`beam-${characterIndex}`}
          className="character-showcase-beam"
          initial={reduceMotion ? false : { scaleX: 0.15, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {!reduceMotion && (
            <motion.span
              className="character-showcase-beam-pulse"
              animate={{ x: ['-20%', '120%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.1 }}
            />
          )}
        </motion.div>
      </div>

      {/* Caption with glowing indicator dot */}
      <motion.div
        key={`caption-${characterIndex}`}
        aria-hidden="true"
        className="character-showcase-caption"
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.15 }}
      >
        <span className="character-showcase-caption-dot" />
        <span>{character.label}</span>
      </motion.div>
    </div>
  );
}
