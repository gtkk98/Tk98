import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import kitsune from '../assets/Cyberpunk Halo Samurai Warrior.png';
import oniSamurai from '../assets/Cyberpunk Oni Samurai Warrior with sword.png';
import achievementRobot from '../assets/Cyberpunk Samurai Warrior with Glowing Katana.png';
import cyberneticSamurai from '../assets/Cyberpunk Samurai in Meditation Pose.png';
import armoredSamurai from '../assets/cyber_samurai_full_character_transparent.png';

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
  const reduceMotion = useReducedMotion();
  const previousStage = useRef(stageIndex);
  const direction = stageIndex >= previousStage.current ? 1 : -1;
  previousStage.current = stageIndex;

  const characterIndex = Math.max(0, Math.min(characters.length - 1, stageIndex));
  const character = characters[characterIndex];
  const speed = Math.min(1, Math.abs(scrollVelocity) / 120);
  const transitionContext = { direction, blur: 8 + speed * 10 };
  const duration = 0.72 - speed * 0.28;

  return (
    <div className="character-showcase" aria-label={character.alt} role="img">
      <motion.div
        aria-hidden="true"
        className="character-showcase-glow"
        animate={reduceMotion ? { opacity: 0.3 } : { opacity: [0.2, 0.38, 0.2], scale: [0.96, 1.04, 0.96] }}
        transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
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
      <div aria-hidden="true" className="character-showcase-caption">{character.label}</div>
    </div>
  );
}
