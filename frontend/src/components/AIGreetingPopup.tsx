import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FaTimes } from 'react-icons/fa';
import { isDecemberSeason } from '../utils/season';

function GreetingRobot({ reduceMotion, isDecember }: { reduceMotion: boolean; isDecember: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 72 72"
      fill="none"
      className="h-14 w-14 shrink-0"
      aria-hidden="true"
      animate={reduceMotion ? undefined : { y: [0, -3, 0], rotate: [0, 2, 0] }}
      transition={reduceMotion ? undefined : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {isDecember ? (
        <g>
          <path d="M21 17c3-9 13-13 24-9 4 1.4 7 4.2 8 7.8L21 17Z" fill="#B91C1C" stroke="#FFB84D" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="19" y="15" width="34" height="5" rx="2.5" fill="#F5F5F0" />
          <circle cx="53.5" cy="14.5" r="3.2" fill="#F5F5F0" />
        </g>
      ) : (
        <>
          <path d="M36 12V7" stroke="#FFB84D" strokeWidth="3" strokeLinecap="round" />
          <motion.circle
            cx="36" cy="6" r="3.5" fill="#FF8A00"
            animate={reduceMotion ? undefined : { opacity: [.5, 1, .5], scale: [1, 1.25, 1] }}
            transition={reduceMotion ? undefined : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}
      <path d="M17 25c0-6.1 4.9-11 11-11h16c6.1 0 11 4.9 11 11v22c0 6.1-4.9 11-11 11H28c-6.1 0-11-4.9-11-11V25Z" fill="#151519" stroke="#FF8A00" strokeWidth="2.5" />
      <path d="M17 31h-5v12h5m38-12h5v12h-5" stroke="#FFB84D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="23" y="27" width="26" height="18" rx="7" fill="#0A0A0C" stroke="#FFB84D" strokeOpacity=".38" />
      <motion.g
        animate={reduceMotion ? undefined : { opacity: [.65, 1, .65] }}
        transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="31" cy="35" r="3" fill="#FFB84D" />
        <circle cx="41" cy="35" r="3" fill="#FFB84D" />
      </motion.g>
      <motion.path
        d="M31 40h10"
        stroke="#FF8A00" strokeWidth="2" strokeLinecap="round"
        animate={reduceMotion ? undefined : { scaleX: [1, .65, 1] }}
        transition={reduceMotion ? undefined : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M29 59v5m14-5v5m-10 0h6" stroke="#FFB84D" strokeWidth="2.5" strokeLinecap="round" />
    </motion.svg>
  );
}

export default function AIGreetingPopup({ isDecember = isDecemberSeason() }: { isDecember?: boolean }) {
  const [isOpen, setIsOpen] = useState(true);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            key="welcome-popup"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: .97 }}
            transition={{ duration: .32, ease: 'easeOut' }}
            aria-label="Welcome message from Tk98"
            className="fixed bottom-5 right-5 z-[60] w-[min(21rem,calc(100vw-2.5rem))] rounded-2xl border border-[#FF8A00]/25 bg-[#101014]/95 p-4 text-white shadow-2xl shadow-black/50 backdrop-blur-xl sm:bottom-7 sm:right-7"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-xl border border-[#FF8A00]/20 bg-[#FF8A00]/10 p-1.5">
                <GreetingRobot reduceMotion={reduceMotion} isDecember={isDecember} />
              </div>
              <div className="min-w-0 flex-1 pt-1">
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-sm font-semibold tracking-wide">Tk98 AI Guide</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[.12em] text-emerald-300">
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      animate={reduceMotion ? undefined : { opacity: [.5, 1, .5] }}
                      transition={reduceMotion ? undefined : { duration: 1.8, repeat: Infinity }}
                    />
                    Online
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-white/75">
                  {isDecember
                    ? 'Season’s greetings! Welcome — explore Thilina’s projects, skills, and experience. Happy Holidays!'
                    : 'Hey, welcome! Explore Thilina’s projects, skills, and experience. Enjoy your visit.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Dismiss welcome message"
                className="-mr-1 -mt-1 rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="welcome-button"
            type="button"
            aria-label="Show welcome message"
            initial={{ opacity: 0, scale: .8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={reduceMotion ? undefined : { scale: 1.06 }}
            whileTap={reduceMotion ? undefined : { scale: .96 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-5 right-5 z-[60] flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF8A00]/35 bg-[#101014]/95 text-[#FFB84D] shadow-xl shadow-black/40 backdrop-blur-xl sm:bottom-7 sm:right-7"
          >
            <GreetingRobot reduceMotion={reduceMotion} isDecember={isDecember} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
