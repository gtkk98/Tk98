import { useTypingEffect } from '../hooks/useTypingEffect';
import AnimatedSection from './AnimatedSection';

export default function Hero() {
  // Pass in the roles you want to type out
  const typedText = useTypingEffect([
    "Full Stack Developer",
    "AI Enthusiast",
    "React & Python Expert"
  ]);

  return (
    <AnimatedSection>
      <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center text-center px-4">
        
        {/* Small intro badge */}
        <div className="mb-4 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold tracking-wide">
          Available for new opportunities
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 ">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Thilina Kumarasiri</span>
        </h1>

        {/* Typing Effect Subheadline */}
        <h2 className="text-2xl md:text-4xl font-medium text-slate-600 dark:text-slate-400 mb-8 h-10">
          I build solutions as a <span className="text-slate-900 dark:text-slate-100 font-semibold">{typedText}</span>
          <span className="animate-pulse">|</span> {/* Blinking cursor */}
        </h2>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Primary Action */}
          <a 
            href="#projects" 
            className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-lg shadow-blue-500/30"
          >
            View My Work
          </a>

          {/* Download Resume Button */}
          {/* NOTE: Ensure you place a 'resume.pdf' file inside your frontend/public/ folder! */}
          <a 
            href="/G. G. Thilina Kumarasiri - OUSL Undergraduate.pdf" 
            download="G. G. Thilina Kumarasiri - OUSL Undergraduate.pdf"
            className="px-8 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-medium transition-colors"
          >
            Download Resume
          </a>
        </div>
      </section>
    </AnimatedSection>
  );
}