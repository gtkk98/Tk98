import cyborgImage from '../assets/Cyberpunk Halo Samurai Warrior.png';
import { EditorialBlock, EditorialHeadline, EditorialBody, MetricCallout } from '../components/EditorialBlock';
import { MagneticLink, TagChip } from '../components/MagneticLink';
import { projects } from '../data/projects';
import { achievements } from '../data/achievements';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';

const STACK_TAGS = ['Python', 'CI/CD', 'Google Cloud', 'Firebase', 'FastAPI', 'Docker', 'LlamaIndex', 'XGBoost', 'OpenAI', 'React', 'TypeScript', 'JAVA',];

function CyborgCharacter({ pointerX, pointerY }: { pointerX: MotionValue<number>; pointerY: MotionValue<number> }) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(useTransform(pointerX, [-1, 1], [-9, 9]), { stiffness: 70, damping: 22, mass: 0.5 });
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-2.4, 2.4]), { stiffness: 70, damping: 22, mass: 0.5 });
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [1.8, -1.8]), { stiffness: 70, damping: 22, mass: 0.5 });
  const particles = [
    { left: '9%', top: '32%', delay: 0.2, distance: 15 },
    { left: '88%', top: '24%', delay: 1.1, distance: 20 },
    { left: '14%', top: '66%', delay: 2.2, distance: 12 },
    { left: '83%', top: '73%', delay: 0.8, distance: 18 },
    { left: '72%', top: '12%', delay: 1.7, distance: 13 },
  ];

  return (
    <div className="hero-character-layer pointer-events-none absolute inset-0 z-0 overflow-visible">
      <motion.div
        className="cyborg-character"
        style={{
          x: reduceMotion ? 0 : x,
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformPerspective: 900,
        }}
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: [0, -7, 0], rotate: [0, 0.15, 0] }}
        transition={reduceMotion ? undefined : {
          opacity: { duration: 0.8, delay: 0.15, ease: 'easeOut' },
          y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <motion.span
          aria-hidden="true"
          className="hero-character-glow absolute left-1/2 top-[46%]"
          animate={reduceMotion ? undefined : { opacity: [0.3, 0.48, 0.3], scale: [0.94, 1.06, 0.94] }}
          transition={reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <img
          src={cyborgImage}
          alt="Illustrated cyberpunk samurai with silver armor, orange-lit details, and a glowing halo"
          className="relative z-[1] block h-full w-full object-contain object-center"
          draggable={false}
          width={1024}
          height={1536}
          fetchPriority="high"
          decoding="async"
        />
        {!reduceMotion && particles.map((particle, index) => (
          <motion.span
            key={index}
            className="cyborg-particle"
            aria-hidden="true"
            style={{ left: particle.left, top: particle.top }}
            animate={{ y: [0, -particle.distance, 0], opacity: [0.12, 0.72, 0.12], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 5.5 + index * 0.6, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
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
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="stage-1"
      className="hero-stage relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-[7vw] pr-8 lg:pr-[3vw]"
      style={{ paddingTop: '56px' }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch') {
          pointerX.set(0);
          pointerY.set(0);
        }
      }}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2)));
        pointerY.set(Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2)));
      }}
    >
      <CyborgCharacter pointerX={pointerX} pointerY={pointerY} />
      <EditorialBlock stageCode="01 / FORM" className="hero-intro relative z-10 max-w-[640px] md:max-w-[44vw] xl:max-w-[600px]">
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
      <aside id="achievements" className="achievements-panel" aria-labelledby="achievements-title">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="font-micro mb-2 text-[9px] tracking-[0.18em] text-[#FF8A00]">COURSES / CREDENTIALS</div>
            <h2 id="achievements-title" className="font-editorial text-2xl font-medium text-[#F5F5F0]">Achievements</h2>
          </div>
          <span className="achievement-count font-micro mt-1 rounded-full px-2.5 py-1 text-[9px] text-[#B8B8B8]">{String(achievements.length).padStart(2, '0')}</span>
        </div>

        {achievements.length > 0 ? (
          <div className="flex flex-col gap-3">
            {achievements.map((achievement) => (
              <article key={`${achievement.provider}-${achievement.title}`} className="achievement-item">
                <div className="font-editorial font-medium text-[#F5F5F0]">{achievement.title}</div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-micro text-[9px] tracking-[0.1em] text-[#B8B8B8]">
                  <span>{achievement.provider}</span><span aria-hidden="true">·</span><span>{achievement.completed}</span>
                </div>
                {achievement.credentialUrl && (
                  <a className="mt-2 inline-block font-micro text-[9px] tracking-[0.12em] text-[#FF8A00] hover:text-[#FFB84D]" href={achievement.credentialUrl} target="_blank" rel="noreferrer">
                    VIEW CREDENTIAL ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="achievement-empty">
            <span aria-hidden="true" className="achievement-medal">✳</span>
            <p className="font-editorial text-sm leading-relaxed text-[#B8B8B8]">Completed courses and certifications will appear here.</p>
          </div>
        )}
      </aside>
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
