import { EditorialBlock, EditorialHeadline, EditorialBody, MetricCallout } from '../components/EditorialBlock';
import { MagneticLink, TagChip } from '../components/MagneticLink';
import { projects } from '../data/projects';
import { motion, useReducedMotion } from 'motion/react';

const STACK_TAGS = ['Python', 'Google Cloud', 'Firebase', 'FastAPI', 'Docker', 'LlamaIndex', 'XGBoost', 'OpenAI', 'React', 'TypeScript', 'JAVA',];

function RobotHeadBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-visible">
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        style={{
          left: 'clamp(190px, 46vw, 690px)',
          width: 'clamp(220px, 39vw, 520px)',
          opacity: 0.28,
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 76%)',
        }}
        animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
        transition={reduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 480 520" fill="none" className="block h-auto w-full">
          <defs>
            <linearGradient id="robot-metal" x1="110" y1="100" x2="370" y2="420" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFB84D" stopOpacity=".78" />
              <stop offset="1" stopColor="#FF8A00" stopOpacity=".2" />
            </linearGradient>
            <radialGradient id="robot-eye" cx="0" cy="0" r="1" gradientTransform="translate(0 0) rotate(90) scale(28)">
              <stop stopColor="#FFB84D" />
              <stop offset="1" stopColor="#FF8A00" stopOpacity="0" />
            </radialGradient>
            <filter id="robot-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <motion.ellipse
            cx="240" cy="260" rx="205" ry="142"
            stroke="#FF8A00" strokeOpacity=".35" strokeWidth="1"
            strokeDasharray="3 11"
            style={{ transformOrigin: '240px 260px' }}
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={reduceMotion ? undefined : { duration: 42, repeat: Infinity, ease: 'linear' }}
          />
          <ellipse cx="240" cy="260" rx="184" ry="194" stroke="#FFB84D" strokeOpacity=".14" strokeWidth="1" />

          {/* Antenna and side audio sensors */}
          <path d="M240 91V63" stroke="url(#robot-metal)" strokeWidth="5" strokeLinecap="round" />
          <motion.circle
            cx="240" cy="51" r="11" fill="#FF8A00" fillOpacity=".18" stroke="#FFB84D" strokeWidth="2"
            animate={reduceMotion ? undefined : { opacity: [.55, 1, .55], scale: [1, 1.16, 1] }}
            transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M114 208H82v89h32M366 208h32v89h-32" stroke="url(#robot-metal)" strokeWidth="8" strokeLinejoin="round" />
          <path d="M91 226v52m298-52v52" stroke="#FF8A00" strokeOpacity=".58" strokeWidth="3" strokeLinecap="round" />

          {/* Sculpted head shell */}
          <path
            d="M150 125c20-23 52-35 90-35s70 12 90 35l23 38c11 18 17 39 17 61v65c0 28-10 54-28 74l-29 31c-18 19-44 30-71 30h-4c-27 0-53-11-71-30l-29-31c-18-20-28-46-28-74v-65c0-22 6-43 17-61l23-38Z"
            fill="#0A0A0C" fillOpacity=".72" stroke="url(#robot-metal)" strokeWidth="3"
          />
          <path d="M164 148c17-17 43-26 76-26s59 9 76 26" stroke="#FFB84D" strokeOpacity=".45" strokeWidth="2" />

          {/* Face display */}
          <path d="M150 191c0-14 11-25 25-25h130c14 0 25 11 25 25v88c0 14-11 25-25 25H175c-14 0-25-11-25-25v-88Z" fill="#101014" stroke="#FF8A00" strokeOpacity=".38" strokeWidth="2" />
          <path d="M167 207h146" stroke="#FFB84D" strokeOpacity=".12" strokeWidth="1" />

          <motion.g
            filter="url(#robot-glow)"
            animate={reduceMotion ? undefined : { opacity: [.72, 1, .72] }}
            transition={reduceMotion ? undefined : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="198" cy="237" r="30" fill="url(#robot-eye)" opacity=".4" />
            <circle cx="282" cy="237" r="30" fill="url(#robot-eye)" opacity=".4" />
            <path d="M185 237c8-11 18-11 26 0-8 11-18 11-26 0Zm84 0c8-11 18-11 26 0-8 11-18 11-26 0Z" fill="#FFB84D" />
          </motion.g>
          <path d="M201 264h78" stroke="#FF8A00" strokeOpacity=".4" strokeWidth="1" />
          <motion.path
            d="M210 276h60m-48 9h36"
            stroke="#FFB84D" strokeOpacity=".72" strokeWidth="3" strokeLinecap="round"
            animate={reduceMotion ? undefined : { opacity: [.42, .92, .42], scaleX: [1, .82, 1] }}
            transition={reduceMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Neck and floating interface marks */}
          <path d="M195 391v24m90-24v24m-70 1h50" stroke="url(#robot-metal)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="77" cy="158" r="4" fill="#FFB84D" />
          <circle cx="402" cy="345" r="4" fill="#FF8A00" />
          <path d="M61 159h-20m378 185h20M337 89l13-13m-200 0 13 13" stroke="#FF8A00" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M101 365h31m216-210h31" stroke="#FFB84D" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  );
}

type MotifType = 'dispersion' | 'flow' | 'convergence';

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
  return (
    <section
      id="stage-1"
      className="relative min-h-screen flex flex-col justify-center pl-14 md:pl-20 lg:pl-28 pr-8 max-w-[640px]"
      style={{ paddingTop: '56px' }}
    >
      <RobotHeadBackground />
      <EditorialBlock stageCode="01 / FORM" className="relative z-10">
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
            AI · ML · PYTHON · GOOGLE CLOUDE · DOCKER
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
            href={`${import.meta.env.BASE_URL}G. G. Thilina Kumarasiri - OUSL Undergraduate copy.pdf`}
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
          <MagneticLink href="mailto:your_email@example.com" label="Send a Message" subLabel="DIRECT EMAIL" />
          <MagneticLink href="https://github.com/gtkk98" label="GitHub" subLabel="@GTKK98" external />
          <MagneticLink href="https://linkedin.com" label="LinkedIn" subLabel="THILINA KUMARASIRI" external />
        </div>
      </EditorialBlock>
    </section>
  );
}
