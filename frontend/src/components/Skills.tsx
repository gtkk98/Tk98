import { motion } from "motion/react";
import type { ReactNode } from "react";
import { FaReact, FaPython, FaGoogle, FaFire, FaJava, FaRobot } from "react-icons/fa";
import { SiTailwindcss, SiFastapi, SiTypescript, SiJavascript, SiSpringboot, SiPandas, SiNumpy, SiOpenai } from "react-icons/si";

type Skill = {
  name: string;
  icon: ReactNode;
  hero?: boolean;
  wide?: boolean;
  offset?: string;
};

type CategoryConfig = {
  title: string;
  glow: string;
  border: string;
  particleColor: string;
  skills: Skill[];
  layout?: "hero-stack" | "stack" | "stagger";
};

const categories: CategoryConfig[] = [
  {
    title: "AI / Machine Learning",
    glow: "shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    border: "from-pink-500 via-fuchsia-500 to-cyan-400",
    particleColor: "bg-fuchsia-100/70",
    layout: "stack",
    skills: [
      { name: "AI Chat Bot", icon: <FaRobot className="text-cyan-400" /> },
      { name: "LLM Integration", icon: <SiOpenai className="text-emerald-400" /> },
    ],
  },
  {
    title: "Cloud Computing",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.1)]",
    border: "from-blue-500 via-fuchsia-500 to-indigo-500",
    particleColor: "bg-blue-100/70",
    layout: "stack",
    skills: [
      { name: "Google Cloud", icon: <FaGoogle className="text-blue-400" /> },
      { name: "Firebase", icon: <FaFire className="text-orange-500" />, offset: "mt-2" },
    ],
  },
  {
    title: "Frontend",
    glow: "shadow-[0_0_30px_rgba(59,130,246,0.2)]",
    border: "from-blue-500 to-cyan-400",
    particleColor: "bg-cyan-100/70",
    layout: "stagger",
    skills: [
      { name: "React", icon: <FaReact className="text-blue-400" />},
      { name: "TailwindCSS 4+", icon: <SiTailwindcss className="text-teal-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    ],
  },
  {
    title: "Python",
    glow: "shadow-[0_0_25px_rgba(45,212,191,0.15)]",
    border: "from-teal-400 to-cyan-500",
    particleColor: "bg-teal-400/70",
    layout: "stagger",
    skills: [
      { name: "Python", icon: <FaPython className="text-yellow-400" />, hero: true },
      { name: "FastAPI", icon: <SiFastapi className="text-teal-400" /> },
      { name: "Pandas", icon: <SiPandas className="text-teal-500" /> },
      { name: "NumPy", icon: <SiNumpy className="text-teal-500" /> },
    ],
  },
  {
    title: "Java",
    glow: "shadow-[0_0_25px_rgba(45,212,191,0.15)]",
    border: "from-teal-400 to-cyan-500",
    particleColor: "bg-teal-400/70",
    layout: "stagger",
    skills: [
      { name: "Java", icon: <FaJava className="text-red-500" />, hero: true},
      { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" />,},
    ],
  },
];

function ParticleDust({ color, seed = 0 }: { color: string; seed?: number }) {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: 10 + (i % 6) * 14,
    delay: i * 0.35 + seed * 0.15,
    size: 2 + (i % 3),
    duration: 4 + (i % 4),
  }));

  return (
    <div className="pointer-events-none absolute -bottom-4 -left-6 h-48 w-48 overflow-visible">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute rounded-full blur-[1px] ${color}`}
          style={{ width: p.size, height: p.size, left: `${p.x}%` }}
          initial={{ opacity: 0, y: 80, scale: 0 }}
          animate={{
            opacity: [0, 0.9, 0],
            y: [80, -20, -60],
            scale: [0, 1, 0.4],
            x: [0, (p.id % 2 === 0 ? 12 : -12), (p.id % 2 === 0 ? 24 : -24)],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

function SkillCard({ skill, glow }: { skill: Skill; glow: string }) {
  if (skill.hero) {
    return (
      <div className={`group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900/60 px-6 py-10 backdrop-blur-xl transition-transform duration-300 hover:scale-[1.02] ${glow}`}>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="relative text-7xl drop-shadow-[0_0_12px_rgba(59,130,246,0.3)]">{skill.icon}</span>
        <span className="relative mt-4 text-lg font-semibold text-slate-100">{skill.name}</span>
      </div>
    );
  }

  return (
    <div
      className={`group relative flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/55 px-4 py-3 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-slate-800/60 ${glow} ${skill.wide ? "w-full" : ""} ${skill.offset ?? ""}`}
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/[0.03] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="relative text-2xl">{skill.icon}</span>
      <span className="relative font-medium text-slate-200">{skill.name}</span>
    </div>
  );
}

function CategoryBox({ category, index }: { category: CategoryConfig; index: number }) {
  const heroSkill = category.skills.find((s) => s.hero);
  const otherSkills = category.skills.filter((s) => !s.hero);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
      className="relative"
    >
      <h3 className="mb-4 text-center text-lg font-semibold tracking-wide text-white">{category.title}</h3>

      <div className={`relative rounded-3xl p-[1px] ${category.glow}`}>
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${category.border} opacity-80 blur-sm`} />
        <div className="relative rounded-3xl border border-white/10 bg-slate-950/70 p-5 backdrop-blur-2xl">
          {category.layout === "hero-stack" && heroSkill && (
            <div className="space-y-3">
              <SkillCard skill={heroSkill} glow={category.glow} />
              <div className="grid grid-cols-1 gap-3">
                {otherSkills.map((skill) => (
                  <SkillCard key={`${skill.name}-${skill.wide}`} skill={skill} glow={category.glow} />
                ))}
              </div>
            </div>
          )}

          {category.layout === "stack" && (
            <div className="space-y-3">
              {category.skills.map((skill, i) => (
                <SkillCard key={`${skill.name}-${i}`} skill={skill} glow={category.glow} />
              ))}
            </div>
          )}

          {category.layout === "stagger" && (
            <div className="relative">
              {heroSkill && (
                <div className="relative z-20 mb-2">
                  <SkillCard skill={heroSkill} glow={category.glow} />
                </div>
              )}
              <div className="relative z-10 space-y-2">
                {otherSkills.map((skill, i) => (
                  <div key={`${skill.name}-${i}`} className={`relative ${skill.offset ?? ""}`}>
                    {skill.name === "FastAPI" && i === 0 && (
                      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                        <div className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                      </div>
                    )}
                    <SkillCard skill={skill} glow={category.glow} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <ParticleDust color={category.particleColor} seed={index} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ai, cloud, frontend, python, java] = categories;

  return (
    <section id="skills" className="skills-section relative overflow-hidden py-24 px-20">
      <div className="pointer-events-none absolute inset-0 skills-hex-bg opacity-30" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400/90">
            My Technical Arsenal
          </p>
          <h2 className="text-5xl font-bold tracking-tight text-white md:text-6xl">SKILLS</h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-12 lg:col-span-3">
            <CategoryBox category={ai} index={0} />
            <CategoryBox category={cloud} index={1} />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-12">
            <CategoryBox category={python} index={3} />
          </div>

           <div className="lg:col-span-5 flex flex-col gap-12">
            <CategoryBox category={frontend} index={2} />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-12">
            <CategoryBox category={java} index={3} />
          </div>

        </div>
      </div>
    </section>
  );
}
