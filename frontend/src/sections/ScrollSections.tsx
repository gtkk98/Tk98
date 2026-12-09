import { EditorialBlock, EditorialHeadline, EditorialBody, MetricCallout } from '../components/EditorialBlock';
import { MagneticLink, TagChip } from '../components/MagneticLink';
import { projects } from '../data/projects';
import { achievements } from '../data/achievements';
import { motion, useReducedMotion } from 'motion/react';

const STACK_TAGS = ['Python', 'CI/CD', 'Google Cloud', 'Firebase', 'FastAPI', 'Docker', 'LlamaIndex', 'XGBoost', 'OpenAI', 'React', 'TypeScript', 'JAVA',];

type MotifType = 'dispersion' | 'flow' | 'convergence' | 'robotics';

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
          {type === 'robotics' && (
            <>
              <motion.circle cx="280" cy="274" r="202" stroke="#FF8A00" strokeOpacity=".22" strokeWidth="1" strokeDasharray="3 12" style={{ transformOrigin: '280px 274px' }} animate={reduceMotion ? undefined : { rotate: 360 }} transition={reduceMotion ? undefined : { duration: 54, repeat: Infinity, ease: 'linear' }} />
              <motion.ellipse cx="280" cy="274" rx="150" ry="183" stroke="#FFB84D" strokeOpacity=".18" strokeWidth="1.2" strokeDasharray="22 14" style={{ transformOrigin: '280px 274px' }} animate={reduceMotion ? undefined : { rotate: -360 }} transition={reduceMotion ? undefined : { duration: 72, repeat: Infinity, ease: 'linear' }} />
              <path d="M199 224c0-45 36-81 81-81s81 36 81 81v48c0 45-36 81-81 81s-81-36-81-81v-48Z" stroke="#FFB84D" strokeOpacity=".6" strokeWidth="2" />
              <path d="M226 236c0-21 17-38 38-38h32c21 0 38 17 38 38v23c0 21-17 38-38 38h-32c-21 0-38-17-38-38v-23Z" stroke="#FF8A00" strokeOpacity=".5" strokeWidth="1.5" />
              <motion.rect x="245" y="244" width="24" height="8" rx="4" fill="#FFB84D" animate={reduceMotion ? undefined : { opacity: [0.4, 1, 0.4], scaleX: [0.78, 1, 0.78] }} transition={reduceMotion ? undefined : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }} />
              <motion.rect x="291" y="244" width="24" height="8" rx="4" fill="#FFB84D" animate={reduceMotion ? undefined : { opacity: [1, 0.4, 1], scaleX: [1, 0.78, 1] }} transition={reduceMotion ? undefined : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }} />
              <path d="M257 281h46m-23 73v30m-48 19c13-20 28-30 48-30s35 10 48 30m-118-6h140" stroke="#FF8A00" strokeOpacity=".38" strokeWidth="1.5" strokeLinecap="round" />
              {[{x:142,y:202},{x:418,y:202},{x:145,y:354},{x:415,y:354}].map((node,index) => (
                <motion.circle key={index} cx={node.x} cy={node.y} r="4" fill="#FFB84D" animate={reduceMotion ? undefined : { opacity: [0.22, 0.9, 0.22], scale: [0.8, 1.2, 0.8] }} transition={reduceMotion ? undefined : { duration: 2.8, delay: index * 0.3, repeat: Infinity, ease: 'easeInOut' }} />
              ))}
              <path d="M154 203h28m196 0h28M156 355h28m192 0h28" stroke="#FF8A00" strokeOpacity=".32" strokeWidth="1" strokeDasharray="3 5" />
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
  const reduceMotion = useReducedMotion() ?? false;
  const lineTransition = (delay: number) =>
    reduceMotion
      ? { duration: 0.01 }
      : { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="stage-1"
      className="hero-stage relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-[7vw] pr-8 lg:pr-[3vw]"
      style={{ paddingTop: '56px' }}
    >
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
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block"
                initial={reduceMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={lineTransition(0.06)}
              >
                Software Engineering
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block"
                initial={reduceMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={lineTransition(0.16)}
              >
                (Hons) Undergraduate
              </motion.span>
            </span>
            <span className="relative block overflow-hidden pb-[0.14em]">
              <motion.span
                className="inline-flex flex-wrap items-baseline gap-x-2"
                initial={reduceMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={lineTransition(0.28)}
              >
                <span className="hero-accent-shimmer font-semibold">
                  &amp; AI/ML Engineer | DevOps.
                </span>
                <motion.span
                  aria-hidden="true"
                  className="inline-block h-[0.16em] w-[0.16em] rounded-full bg-[#FF8A00] align-baseline"
                  style={{ boxShadow: '0 0 10px rgba(255, 138, 0, 0.7)' }}
                  animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
                  transition={reduceMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.span>
              <motion.span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full max-w-[340px] origin-left rounded-full"
                style={{
                  background: 'linear-gradient(90deg, rgba(255,138,0,0.85) 0%, rgba(255,184,77,0.35) 65%, transparent 100%)',
                }}
                initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={reduceMotion ? { duration: 0.01 } : { duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              />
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
            AI · ML · CI\CD · PYTHON · GOOGLE CLOUDE · DOCKER · PostgreSQL · Git
          </span>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" aria-label="Primary skills">
          {['AI', 'ML', 'CI/CD', 'Python', 'Google Cloud', 'Docker', 'PostgreSQL', 'Git'].map((skill) => (
            <span key={skill} className="hero-badge font-micro">{skill}</span>
          ))}
        </div>

        <div className="mb-10 max-w-[380px]">
          <EditorialBody>
            Building intelligent, human-centred software at the intersection of machine learning,
            elegant engineering, and refined visual experience.
          </EditorialBody>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap items-center gap-3">
          <a href="#stage-5" className="hero-cta-primary">
            View Featured Work <span aria-hidden="true">→</span>
          </a>
          <a href={`${import.meta.env.BASE_URL}Thilina_Kumarasiri_Resume.pdf`} className="hero-cta-secondary" download>
            Download Résumé <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="mt-5 flex items-center gap-5 font-micro text-[9px] tracking-[0.14em] text-[#B8B8B8]">
          <a className="hero-social-link" href="https://github.com/gtkk98" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a className="hero-social-link" href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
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
      <EditorialBlock stageCode="02 / STACK" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10">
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

/** Stage 3: Achievements and completed learning */
export function AchievementsSection() {
  const uniqueAchievements = achievements.filter((achievement, index, list) =>
    list.findIndex((item) => item.title === achievement.title && item.provider === achievement.provider && item.completed === achievement.completed) === index
  );

  return (
    <section id="stage-3" className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8">
      <SectionMotif type="robotics" />
      <EditorialBlock stageCode="03 / ACHIEVEMENTS" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10 w-full max-w-[900px]">
        <div id="achievements" className="mb-8 max-w-[640px] scroll-mt-28">
          <div className="font-micro mb-4 text-[9px] tracking-[0.18em] text-[#FF8A00]">COURSES / CREDENTIALS</div>
          <h2 className="font-editorial text-3xl font-medium text-[#F5F5F0] sm:text-4xl">Achievements</h2>
          <p className="mt-3 max-w-[540px] font-editorial text-sm leading-relaxed text-[#B8B8B8]">Completed courses and certifications that support my work across software engineering and AI.</p>
        </div>
        {uniqueAchievements.length > 0 ? (
          <div className="grid max-w-[760px] grid-cols-1 gap-3 sm:grid-cols-2">
            {uniqueAchievements.map((achievement) => (
              <article key={`${achievement.provider}-${achievement.title}-${achievement.completed}`} className="achievement-item">
                <div className="font-editorial font-medium text-[#F5F5F0]">{achievement.title}</div>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-micro text-[9px] tracking-[0.1em] text-[#B8B8B8]">
                  <span>{achievement.provider}</span><span aria-hidden="true">|</span><span>{achievement.completed}</span>
                </div>
                {achievement.credentialUrl && <a className="mt-3 inline-block font-micro text-[9px] tracking-[0.12em] text-[#FF8A00] hover:text-[#FFB84D]" href={achievement.credentialUrl} target="_blank" rel="noreferrer">VIEW CREDENTIAL</a>}
              </article>
            ))}
          </div>
        ) : (
          <div className="achievement-empty max-w-[520px]">
            <span aria-hidden="true" className="achievement-medal">+</span>
            <p className="font-editorial text-sm leading-relaxed text-[#B8B8B8]">Completed courses and certifications will appear here.</p>
          </div>
        )}
      </EditorialBlock>
    </section>
  );
}

/** Stage 4: Engineering philosophy and About */
export function FlowSection() {
  return (
    <section
      id="stage-4"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8"
    >
      <SectionMotif type="flow" />
      <EditorialBlock stageCode="04 / ABOUT" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10">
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

/** Stage 5: Featured projects and contact */
export function ConvergenceSection() {
  return (
    <section
      id="stage-5"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8"
    >
      <SectionMotif type="convergence" />
      <EditorialBlock stageCode="05 / PROJECTS" triggerStart="top 65%" triggerEnd="bottom 20%" className="relative z-10">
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
