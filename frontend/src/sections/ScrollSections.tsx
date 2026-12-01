import { useEffect, useRef, useState } from 'react';
import { EditorialBlock, EditorialHeadline, EditorialBody, MetricCallout } from '../components/EditorialBlock';
import { MagneticLink, TagChip } from '../components/MagneticLink';
import { projects } from '../data/projects';
import { motion, useReducedMotion } from 'motion/react';

const STACK_TAGS = ['Python', 'CI/CD', 'Google Cloud', 'Firebase', 'FastAPI', 'Docker', 'LlamaIndex', 'XGBoost', 'OpenAI', 'React', 'TypeScript', 'JAVA',];

function RobotHeadBackground({ energized }: { energized: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-visible">
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        style={{
          left: 'clamp(190px, 46vw, 690px)',
          width: 'clamp(260px, 43vw, 590px)',
          opacity: 0.42,
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 76%)',
        }}
        animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
        transition={reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 480 520" fill="none" className="block h-auto w-full">
          <defs>
            <linearGradient id="robot-metal" x1="106" y1="98" x2="370" y2="408" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE0A3" stopOpacity=".94" />
              <stop offset=".42" stopColor="#FF9F32" stopOpacity=".8" />
              <stop offset="1" stopColor="#A84413" stopOpacity=".5" />
            </linearGradient>
            <linearGradient id="robot-shell" x1="145" y1="110" x2="342" y2="394" gradientUnits="userSpaceOnUse">
              <stop stopColor="#525762" />
              <stop offset=".22" stopColor="#30343D" />
              <stop offset=".62" stopColor="#171A21" />
              <stop offset="1" stopColor="#3B3E46" />
            </linearGradient>
            <linearGradient id="robot-glass" x1="165" y1="176" x2="329" y2="292" gradientUnits="userSpaceOnUse">
              <stop stopColor="#253642" />
              <stop offset=".48" stopColor="#101820" />
              <stop offset="1" stopColor="#080B10" />
            </linearGradient>
            <linearGradient id="robot-reflection" x1="154" y1="173" x2="322" y2="235" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DDF7FF" stopOpacity=".22" />
              <stop offset="1" stopColor="#DDF7FF" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="robot-eye" cx="0" cy="0" r="1" gradientTransform="translate(0 0) rotate(90) scale(34)">
              <stop stopColor="#FFF1CB" />
              <stop offset=".2" stopColor="#FFB84D" stopOpacity=".92" />
              <stop offset="1" stopColor="#FF8A00" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="robot-eye-red" cx="0" cy="0" r="1" gradientTransform="translate(0 0) rotate(90) scale(38)">
              <stop stopColor="#FFF5F5" />
              <stop offset=".18" stopColor="#FF3348" />
              <stop offset=".48" stopColor="#E50924" stopOpacity=".94" />
              <stop offset="1" stopColor="#D6001C" stopOpacity="0" />
            </radialGradient>
            <filter id="robot-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="robot-shadow" x="-30%" y="-25%" width="160%" height="170%">
              <feDropShadow dx="0" dy="14" stdDeviation="15" floodColor="#000000" floodOpacity=".55" />
            </filter>
          </defs>

          <motion.ellipse
            cx="240" cy="260" rx="205" ry="142"
            stroke={energized ? '#FF263F' : '#FF8A00'} strokeOpacity={energized ? '.72' : '.35'} strokeWidth="1"
            strokeDasharray="3 11"
            style={{ transformOrigin: '240px 260px' }}
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={reduceMotion ? undefined : { duration: 42, repeat: Infinity, ease: 'linear' }}
          />
          <ellipse cx="240" cy="260" rx="184" ry="194" stroke="#FFB84D" strokeOpacity=".14" strokeWidth="1" />

          {/* Ceramic antenna and recessed side sensor housings */}
          <path d="M240 91V65" stroke="#A8AFBA" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
          <path d="M240 90V68" stroke="url(#robot-metal)" strokeWidth="2" strokeLinecap="round" />
          <motion.circle
            cx="240" cy="51" r="12" fill="#1A2028" stroke="url(#robot-metal)" strokeWidth="2"
            animate={reduceMotion ? undefined : { opacity: [.55, 1, .55], scale: [1, 1.16, 1] }}
            transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="240" cy="51" r="4" fill="#FFB84D" filter="url(#robot-glow)" />
          <path d="M119 202h-28a10 10 0 0 0-10 10v75a10 10 0 0 0 10 10h29m242-95h28a10 10 0 0 1 10 10v75a10 10 0 0 1-10 10h-29" fill="#1A1D24" stroke="url(#robot-metal)" strokeWidth="3" />
          <path d="M92 222v55m296-55v55" stroke="#9EA6B2" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
          <circle cx="103" cy="193" r="3" fill="#FFB84D" /><circle cx="377" cy="193" r="3" fill="#FFB84D" />

          {/* Layered titanium shell */}
          <ellipse cx="240" cy="425" rx="101" ry="17" fill="#050609" fillOpacity=".5" filter="url(#robot-glow)" />
          <path
            d="M150 125c20-23 52-35 90-35s70 12 90 35l23 38c11 18 17 39 17 61v65c0 28-10 54-28 74l-29 31c-18 19-44 30-71 30h-4c-27 0-53-11-71-30l-29-31c-18-20-28-46-28-74v-65c0-22 6-43 17-61l23-38Z"
            fill="url(#robot-shell)" stroke="url(#robot-metal)" strokeWidth="2.5" filter="url(#robot-shadow)"
          />
          <path d="M152 159c14-22 42-44 88-47 45-3 76 17 91 39" stroke="#E6EAF0" strokeOpacity=".26" strokeWidth="2" />
          <path d="M133 192c-7 17-10 34-10 54v40c0 30 11 57 31 78l22 22" stroke="#AAB1BD" strokeOpacity=".24" strokeWidth="2" />
          <path d="M347 192c7 17 10 34 10 54v40c0 30-11 57-31 78l-22 22" stroke="#07090D" strokeOpacity=".75" strokeWidth="5" />
          <path d="M143 177l18-24m176 24-18-24" stroke="url(#robot-metal)" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />

          {/* Curved glass faceplate with reflected studio light */}
          <path d="M151 197c0-13 10-23 23-23h132c13 0 23 10 23 23v77c0 17-13 30-30 30H181c-17 0-30-13-30-30v-77Z" fill="url(#robot-glass)" stroke="#B5C2CE" strokeOpacity=".55" strokeWidth="1.6" />
          <path d="M158 198c0-9 7-16 16-16h132c8 0 15 6 16 14-34 14-66 21-99 21-24 0-45-5-65-13v-6Z" fill="url(#robot-reflection)" />
          <path d="M164 286c30 9 122 9 152-1" stroke="#8A98A6" strokeOpacity=".28" strokeWidth="1" />
          <path d="M169 190h19" stroke="#D8E4ED" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />

          <motion.g
            filter="url(#robot-glow)"
            animate={reduceMotion ? undefined : energized
              ? { opacity: [.72, 1, .76], scale: [1, 1.035, 1] }
              : { opacity: [.72, 1, .72], scale: 1 }}
            transition={reduceMotion ? undefined : { duration: energized ? 0.8 : 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="199" cy="236" r={energized ? 37 : 31} fill={energized ? 'url(#robot-eye-red)' : 'url(#robot-eye)'} opacity={energized ? '.9' : '.52'} />
            <circle cx="281" cy="236" r={energized ? 37 : 31} fill={energized ? 'url(#robot-eye-red)' : 'url(#robot-eye)'} opacity={energized ? '.9' : '.52'} />
            <path d="M180 237c10-13 26-13 38 0-12 13-28 13-38 0Zm82 0c12-13 28-13 38 0-12 13-28 13-38 0Z" fill={energized ? '#FF263F' : '#FFCC75'} />
            <path d="M186 237c7-8 17-8 25 0-8 8-18 8-25 0Zm82 0c8-8 18-8 25 0-7 8-17 8-25 0Z" fill={energized ? '#FFF0F1' : '#FFF4DB'} />
            {energized && <motion.path
              d="M174 237h132"
              stroke="#FF243D"
              strokeWidth="1.5"
              strokeDasharray="8 22"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -60], opacity: [.35, .9, .35] }}
              transition={reduceMotion ? undefined : { duration: 1.1, repeat: Infinity, ease: 'linear' }}
            />}
          </motion.g>
          <path d="M199 267h82" stroke="#9DA9B6" strokeOpacity=".22" strokeWidth="1" />
          <motion.path
            d="M218 277h44m-32 8h20"
            stroke="#79D9D2" strokeOpacity=".8" strokeWidth="2.5" strokeLinecap="round"
            animate={reduceMotion ? undefined : { opacity: [.42, .92, .42], scaleX: [1, .82, 1] }}
            transition={reduceMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Jaw vents, neck bearings and small service lights */}
          <path d="M178 321h18m-13 7h13m91-7h18m-13 7h13" stroke="#D3D9E1" strokeOpacity=".38" strokeWidth="2" strokeLinecap="round" />
          <circle cx="171" cy="318" r="3" fill="#FF8A00" /><circle cx="309" cy="318" r="3" fill="#35C7B5" />
          <path d="M195 392v20m90-20v20m-70 4h50" stroke="#AEB6C0" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" />
          <path d="M206 400h68v14h-68z" fill="#22262E" stroke="url(#robot-metal)" strokeOpacity=".72" strokeWidth="1.5" />
          <path d="M188 429c12-8 30-12 52-12s40 4 52 12" stroke="url(#robot-metal)" strokeOpacity=".6" strokeWidth="3" />
          <circle cx="77" cy="158" r="3" fill="#FFB84D" />
          <circle cx="402" cy="345" r="3" fill="#35C7B5" />
          <path d="M61 159h-20m378 185h20M337 89l13-13m-200 0 13 13" stroke="#FF8A00" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M101 365h31m216-210h31" stroke="#D6DCE5" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  );
}

type MotifType = 'dispersion' | 'flow' | 'convergence';

function AiWorkflowChart() {
  return (
    <figure className="ai-chart-card" aria-labelledby="ai-chart-title">
      <figcaption className="mb-3 flex items-start justify-between gap-4">
        <div>
          <div className="font-micro mb-1 text-[9px] tracking-[0.18em] text-[#FF8A00]">AI / ML SYSTEM FLOW</div>
          <h3 id="ai-chart-title" className="font-editorial text-sm font-medium text-[#F5F5F0]">From data to production</h3>
        </div>
        <span className="font-micro pt-1 text-[8px] tracking-[0.12em] text-[#B8B8B8]">WORKFLOW</span>
      </figcaption>
      <svg viewBox="0 0 440 145" role="img" aria-label="Illustrative AI and machine learning workflow connecting data, training, evaluation, and deployment">
        <defs>
          <linearGradient id="ai-flow-gradient" x1="16" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF8A00" stopOpacity=".2" />
            <stop offset=".52" stopColor="#FF8A00" />
            <stop offset="1" stopColor="#35C7B5" />
          </linearGradient>
        </defs>
        {[32, 65, 98, 131].map((y) => <path key={y} d={`M16 ${y}H424`} className="ai-chart-grid" />)}
        <path d="M24 112 C72 106 77 85 130 88 S197 60 238 67 S310 42 352 48 S397 27 416 24" fill="none" stroke="url(#ai-flow-gradient)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="620" className="ai-chart-line" />
        {[
          { x: 24, y: 112 }, { x: 130, y: 88 }, { x: 238, y: 67 }, { x: 352, y: 48 }, { x: 416, y: 24 },
        ].map(({ x, y }) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="7" className="ai-chart-node-halo" />
            <circle cx={x} cy={y} r="3" className="ai-chart-node" />
          </g>
        ))}
      </svg>
      <div className="mt-1 grid grid-cols-4 gap-1 font-micro text-[8px] tracking-[0.08em] text-[#B8B8B8]">
        <span>DATA</span><span>TRAIN</span><span>EVALUATE</span><span className="text-right">DEPLOY</span>
      </div>
      <p className="mt-3 font-editorial text-[11px] leading-relaxed text-[#B8B8B8]">An illustrative view of the stages behind a production ML system.</p>
    </figure>
  );
}

function GithubContributions() {
  return (
    <div className="github-contributions mt-8 max-w-[540px] rounded-xl border border-white/10 px-4 py-3 backdrop-blur-sm sm:px-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-micro text-[9px] tracking-[0.18em] text-[#B8B8B8]">GITHUB CONTRIBUTIONS</span>
        <a
          href="https://github.com/gtkk98"
          target="_blank"
          rel="noreferrer"
          className="font-micro text-[9px] tracking-[0.12em] text-[#FF8A00] transition-colors hover:text-[#FFB84D]"
        >
          @GTKK98 ↗
        </a>
      </div>
      <a href="https://github.com/gtkk98" target="_blank" rel="noreferrer" aria-label="View gtkk98's GitHub contribution activity">
        <img
          className="block h-auto w-full"
          src="https://ghchart.rshah.org/FF8A00/gtkk98"
          alt="GitHub contribution chart for gtkk98 over the last year"
          loading="lazy"
          decoding="async"
        />
      </a>
      <p className="mt-2 font-editorial text-[10px] text-[#B8B8B8]">Public contribution activity · last 12 months</p>
    </div>
  );
}

function SectionMotif({ type }: { type: MotifType }) {
  const reduceMotion = useReducedMotion();
  const particles = Array.from({ length: 30 }, (_, index) => {
    const angle = index * 2.399;
    const radius = 64 + ((index * 43) % 150);
    return {
      x: 280 + Math.cos(angle) * radius,
      y: 280 + Math.sin(angle) * radius,
      delay: (index % 10) * 0.17,
      duration: 3.4 + (index % 5) * 0.45,
      size: 1.8 + (index % 3) * 0.75,
    };
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        style={{
          right: 'clamp(-40px, 4vw, 72px)',
          width: 'clamp(250px, 42vw, 580px)',
          opacity: 0.27,
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 76%)',
        }}
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 560 560" fill="none" className="block h-auto w-full">
          {type === 'dispersion' && (
            <>
              <circle cx="280" cy="280" r="62" fill="#FF8A00" fillOpacity=".05" />
              <circle cx="280" cy="280" r="108" stroke="#FF8A00" strokeOpacity=".22" strokeDasharray="2 9" />
              <motion.circle
                cx="280" cy="280" r="152" stroke="#FFB84D" strokeOpacity=".28" strokeDasharray="5 12"
                style={{ transformOrigin: '280px 280px' }}
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={reduceMotion ? undefined : { duration: 50, repeat: Infinity, ease: 'linear' }}
              />
              {particles.map((particle, index) => (
                <motion.circle
                  key={index}
                  cx={reduceMotion ? particle.x : 280}
                  cy={reduceMotion ? particle.y : 280}
                  r={particle.size}
                  fill={index % 4 === 0 ? '#FFB84D' : '#FF8A00'}
                  animate={reduceMotion ? undefined : {
                    cx: [280, particle.x, 280],
                    cy: [280, particle.y, 280],
                    opacity: [0.12, 0.9, 0.12],
                  }}
                  transition={reduceMotion ? undefined : {
                    duration: particle.duration,
                    delay: particle.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </>
          )}

          {type === 'flow' && (
            <>
              <circle cx="280" cy="280" r="204" stroke="#FF8A00" strokeOpacity=".13" strokeDasharray="2 12" />
              <motion.path
                d="M42 316C112 128 177 120 250 278s125 173 268-32"
                stroke="#FF8A00" strokeOpacity=".72" strokeWidth="2" strokeDasharray="22 16" strokeLinecap="round"
                animate={reduceMotion ? undefined : { strokeDashoffset: [0, -304] }}
                transition={reduceMotion ? undefined : { duration: 12, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M54 222c88 201 146 241 220 79s130-176 230-14"
                stroke="#FFB84D" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="18 22" strokeLinecap="round"
                animate={reduceMotion ? undefined : { strokeDashoffset: [0, 320] }}
                transition={reduceMotion ? undefined : { duration: 15, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M92 432c42-129 86-286 185-283s138 113 191 4"
                stroke="#FF8A00" strokeOpacity=".38" strokeWidth="1" strokeDasharray="7 13" strokeLinecap="round"
                animate={reduceMotion ? undefined : { strokeDashoffset: [0, -200] }}
                transition={reduceMotion ? undefined : { duration: 10, repeat: Infinity, ease: 'linear' }}
              />
              {!reduceMotion && (
                <motion.circle
                  cx="0" cy="0" r="5" fill="#FFB84D" filter={`url(#motif-glow-${type})`}
                  animate={{ cx: [50, 500], cy: [300, 280, 250] }}
                  transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                />
              )}
            </>
          )}

          {type === 'convergence' && (
            <>
              {[0, 1, 2, 3].map((ring) => (
                <motion.ellipse
                  key={ring}
                  cx="280" cy="280"
                  rx={72 + ring * 37} ry={48 + ring * 48}
                  stroke={ring % 2 === 0 ? '#FF8A00' : '#FFB84D'}
                  strokeOpacity={0.46 - ring * 0.07}
                  strokeWidth="1.5"
                  strokeDasharray={ring % 2 === 0 ? '3 8' : '28 12'}
                  style={{ transformOrigin: '280px 280px' }}
                  animate={reduceMotion ? undefined : { rotate: ring % 2 === 0 ? 360 : -360 }}
                  transition={reduceMotion ? undefined : { duration: 28 + ring * 8, repeat: Infinity, ease: 'linear' }}
                />
              ))}
              <path d="M74 122 260 260m226-138L300 260M74 438l186-138m226 138L300 300" stroke="#FF8A00" strokeOpacity=".32" strokeWidth="1" strokeDasharray="4 8" />
              <motion.circle
                cx="280" cy="280" r="23" fill="#FF8A00" fillOpacity=".1" stroke="#FFB84D" strokeOpacity=".72" strokeWidth="1.5"
                animate={reduceMotion ? undefined : { scale: [0.85, 1.12, 0.85], opacity: [0.55, 1, 0.55] }}
                transition={reduceMotion ? undefined : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle cx="280" cy="280" r="6" fill="#FFB84D" />
            </>
          )}
          <defs>
            <filter id={`motif-glow-${type}`} x="-300%" y="-300%" width="700%" height="700%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
}

/** Stage 1 — Hero Form (0–25% scroll) */
export function HeroSection() {
  const [robotEnergized, setRobotEnergized] = useState(false);
  const touchResetRef = useRef<number | undefined>(undefined);

  useEffect(() => () => {
    if (touchResetRef.current !== undefined) window.clearTimeout(touchResetRef.current);
  }, []);

  return (
    <section
      id="stage-1"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8"
      style={{ paddingTop: '56px' }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') setRobotEnergized(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch') setRobotEnergized(false);
      }}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch') {
          setRobotEnergized(true);
          if (touchResetRef.current !== undefined) window.clearTimeout(touchResetRef.current);
          touchResetRef.current = window.setTimeout(() => setRobotEnergized(false), 1800);
        }
      }}
    >
      <RobotHeadBackground energized={robotEnergized} />
      <EditorialBlock stageCode="01 / FORM" className="relative z-10 max-w-[640px]">
        {/* Pre-title label */}
        <div className="font-micro mb-6" style={{ fontSize: '11px', letterSpacing: '0.22em', color: '#6E6D6B' }}>
          AVAILABLE FOR OPPORTUNITIES — 2026
        </div>

        {/* Main headline */}
        <div
          className="mb-5 w-full"
          style={{ fontSize: 'clamp(1.65rem, 3.2vw, 3.1rem)', lineHeight: 1.08 }}
        >
          <EditorialHeadline accent>
            Software Engineering<br />
            (Hons) Undergraduate<br />
            <span style={{ color: '#FF8A00', WebkitTextFillColor: '#FF8A00' }}>
              &amp; AI/ML Engineer.
            </span>
          </EditorialHeadline>
        </div>

        {/* Name + subtitle */}
        <div className="mb-6">
          <span
            className="font-editorial font-medium"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', color: '#F5F5F0', letterSpacing: '-0.01em' }}
          >
            Thilina Kumarasiri
          </span>
          <span className="font-micro ml-3" style={{ fontSize: '10px', color: '#6E6D6B', letterSpacing: '0.14em' }}>
            AI · ML · CI\CD · PYTHON · GOOGLE CLOUDE · DOCKER
          </span>
        </div>

        <div className="mb-10 max-w-[380px]">
          <EditorialBody>
            Building intelligent, human-centred software at the intersection of machine learning,
            elegant engineering, and refined visual experience.
          </EditorialBody>
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-5">
          <MagneticLink href="#stage-4" label="View Featured Work" subLabel="4 AI-POWERED PROJECTS" />
          <MagneticLink
            href={`${import.meta.env.BASE_URL}Thilina_Kumarasiri_Resume.pdf`}
            label="Download Résumé" 
            subLabel="PDF — OUSL UNDERGRADUATE"
          />
        </div>

        {/* Scroll cue */}
        <div
          className="absolute bottom-10 left-14 md:left-20 lg:left-28 flex flex-col items-center gap-2 animate-scroll-cue"
          aria-hidden="true"
        >
          <svg width="1" height="40" viewBox="0 0 1 40">
            <line x1="0.5" y1="0" x2="0.5" y2="40" stroke="rgba(26,26,26,0.25)" strokeWidth="1" />
          </svg>
          <span className="font-micro" style={{ fontSize: '9px', letterSpacing: '0.22em', color: '#6E6D6B' }}>
            SCROLL
          </span>
        </div>
      </EditorialBlock>
      <GithubContributions />
    </section>
  );
}

/** Stage 2 — Particle Dispersion (25–50% scroll) */
export function DispersionSection() {
  return (
    <section
      id="stage-2"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8"
    >
      <SectionMotif type="dispersion" />
      <EditorialBlock stageCode="02 / DISPERSION" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10">
        <div style={{ maxWidth: '520px', fontSize: 'clamp(1.8rem, 4.5vw, 3.8rem)' }} className="mb-10">
          <EditorialHeadline>
            Turning complexity<br />into clarity.
          </EditorialHeadline>
        </div>

        {/* Metric grid */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 mb-12 max-w-[480px]">
          <MetricCallout value="4" unit="×" label="AI PROJECTS SHIPPED" />
          <MetricCallout value="40" unit="%" label="RESPONSE-TIME REDUCTION" />
          {/* <MetricCallout value="6400" unit="+" label="SHADER PARTICLES LIVE" /> */}
          <MetricCallout value="12" unit="mo" label="PRODUCTION EXPERIENCE" />
        </div>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2 max-w-[500px]">
          {STACK_TAGS.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </div>
      </EditorialBlock>
      <AiWorkflowChart />
    </section>
  );
}

/** Stage 3 — Fiber Optic Splines (50–75% scroll) */
export function FlowSection() {
  return (
    <section
      id="stage-3"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8"
    >
      <SectionMotif type="flow" />
      <EditorialBlock stageCode="03 / FLOW" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10">
        <div className="font-micro mb-5" style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#6E6D6B' }}>
          ENGINEERING PHILOSOPHY
        </div>

        <div style={{ maxWidth: '540px', fontSize: 'clamp(1.8rem, 4.2vw, 3.5rem)' }} className="mb-7">
          <EditorialHeadline>
            Systems that{' '}
            <span style={{ color: '#FF8A00' }}>think</span>,
            <br />
            interfaces that{' '}
            <span style={{ fontStyle: 'italic' }}>breathe</span>.
          </EditorialHeadline>
        </div>

        <div className="mb-10 max-w-[400px]">
          <EditorialBody>
            I architect production-grade machine learning pipelines and 
            pair them with high-precision interfaces — from predictive
             maintenance models and RAG agents to real-time visual systems 
             like the one you're scrolling through right now.
          </EditorialBody>
        </div>

        {/* Process steps */}
       <div className="flex flex-col gap-4 max-w-[380px]">
          {[
            ['01', 'Data Engineering & Feature Pipelines'],
            ['02', 'ML Modeling & RAG Architecture'],
            ['03', 'FastAPI & React Interface Integration'],
            ['04', 'CI/CD & Containerized MLOps'],
          ].map(([num, label]) => (
            <div key={num} className="flex items-center gap-4">
              <span className="font-micro shrink-0" style={{ fontSize: '10px', color: '#FF8A00', letterSpacing: '0.14em' }}>
                {num}
              </span>
              <div className="flex-1 h-[1px]" style={{ backgroundColor: 'rgba(26,26,26,0.1)' }} />
              <span className="font-micro" style={{ fontSize: '10px', color: '#6E6D6B', letterSpacing: '0.12em' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </EditorialBlock>
    </section>
  );
}

/** Stage 4 — Coiled Torus / Contact (75–100% scroll) */
export function ConvergenceSection() {
  return (
    <section
      id="stage-4"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8"
    >
      <SectionMotif type="convergence" />
      <EditorialBlock stageCode="04 / CONVERGENCE" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10">
        <div className="font-micro mb-5" style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#6E6D6B' }}>
          FEATURED PROJECTS
        </div>

        <div style={{ maxWidth: '500px', fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }} className="mb-10">
          <EditorialHeadline>
            Where ideas<br />converge.
          </EditorialHeadline>
        </div>

        {/* Featured project links */}
        <div className="flex flex-col gap-6 mb-12 max-w-[480px]">
          {projects.slice(0, 4).map((p) => (
            <MagneticLink
              key={p.id}
              href={p.github}
              label={p.title}
              subLabel={p.tags.slice(0, 2).join(' · ').toUpperCase()}
              external
            />
          ))}
        </div>

        {/* Divider */}
        <div className="w-16 h-[1px] mb-8" style={{ backgroundColor: 'rgba(26,26,26,0.14)' }} />

        {/* Contact CTA */}
        <div className="flex flex-col gap-2 mb-6">
          <span className="font-micro" style={{ fontSize: '11px', color: '#6E6D6B', letterSpacing: '0.18em' }}>
            LET'S WORK TOGETHER
          </span>
          <div style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)' }}>
            <EditorialHeadline>
              Open to new<br />
              <span style={{ color: '#FF8A00' }}>projects &amp; roles.</span>
            </EditorialHeadline>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <MagneticLink href="mailto:gihanthilina1997@gmail.com" label="Send a Message" subLabel="DIRECT EMAIL" />
          <MagneticLink href="https://github.com/gtkk98" label="GitHub" subLabel="@GTKK98" external />
          <MagneticLink href="https://linkedin.com" label="LinkedIn" subLabel="THILINA KUMARASIRI" external />
        </div>
      </EditorialBlock>
    </section>
  );
}
