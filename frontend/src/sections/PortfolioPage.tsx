import { useRef, useState } from 'react';
import { useDarkMode } from '../hooks/useDarkMode';
import AIGreetingPopup from '../components/AIGreetingPopup';
import { ChristmasSnow } from '../components/ChristmasSnow';
import { StudioNav } from '../components/StudioNav';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { CharacterShowcase } from '../components/CharacterShowcase';
import { EdgeMetrics } from '../components/EdgeMetrics';
import { HeroSection, DispersionSection, AchievementsSection, FlowSection, ConvergenceSection } from '../sections/ScrollSections';
import { useScrollTimeline } from '../hooks/useScrollTimeline';
import { isDecemberSeason } from '../utils/season';

export function PortfolioPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const isDecember = isDecemberSeason();
  const [snowEnabled, setSnowEnabled] = useState<boolean>(() => {
    if (!isDecember) return false;
    try {
      return window.localStorage.getItem('tk98-holiday-snow') !== 'off';
    } catch {
      return true;
    }
  });

  const toggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('tk98-holiday-snow', next ? 'on' : 'off');
      } catch {
        // Ignore storage errors in restricted contexts.
      }
      return next;
    });
  };
  const { uiMetrics, scrollToStage, scrollToProgress } = useScrollTimeline(
    containerRef as React.RefObject<HTMLElement | null>
  );

  const scrollToAchievements = () => {
    const container = containerRef.current;
    const target = document.getElementById('achievements');
    if (!container || !target) return;

    const maxScroll = Math.max(1, container.scrollHeight - window.innerHeight);
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - 110;
    scrollToProgress(targetPosition / maxScroll);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{
        minHeight: '560vh',          // five viewport stages with spacing
        backgroundColor: 'var(--bg-studio)',
        color: 'var(--text-primary)',
      }}
    >
      <div className="ambient-background" aria-hidden="true" />
      <ChristmasSnow enabled={isDecember && snowEnabled} isDarkMode={isDarkMode} />
      {/* Welcome popup */}
      <AIGreetingPopup isDecember={isDecember} />

      {/* ── Fixed UI chrome (z-index: 40–50) ── */}
      <AnnouncementBar />
      <StudioNav
        stageIndex={uiMetrics.stageIndex}
        stageLabel={uiMetrics.stageLabel}
        onNavigate={scrollToStage}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleDarkMode}
        onNavigateAchievements={scrollToAchievements}
        isDecember={isDecember}
        snowEnabled={snowEnabled}
        onToggleSnow={toggleSnow}
      />

      <EdgeMetrics
        percent={uiMetrics.percent}
        stageIndex={uiMetrics.stageIndex}
        stageProgress={uiMetrics.stageProgress}
        coords={uiMetrics.coords}
        morphState={uiMetrics.morphState}
      />

      <CharacterShowcase stageIndex={uiMetrics.stageIndex} scrollVelocity={uiMetrics.velocity} />

      {/* ── Scrollable editorial sections (z-index: 10) ── */}
      <main
        className="relative"
        style={{ zIndex: 10 }}
      >
        {/* Stage 1: hero */}
        <HeroSection />

        {/* Breathing spacer between sections */}
        <div style={{ height: '12vh' }} aria-hidden="true" />

        {/* Stage 2: stack */}
        <DispersionSection />

        <div style={{ height: '12vh' }} aria-hidden="true" />

        {/* Stage 3: achievements after the stack */}
        <AchievementsSection />

        <div style={{ height: '12vh' }} aria-hidden="true" />

        {/* Stage 4: about */}
        <FlowSection />

        <div style={{ height: '12vh' }} aria-hidden="true" />

        {/* Stage 4: about */}
        <ConvergenceSection />

        {/* Footer */}
        <footer
          className="relative flex items-center justify-between px-14 md:px-20 lg:px-28 py-10"
          style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          zIndex: 10,
        }}
        >
          <span className="font-micro" style={{ fontSize: '10px', color: '#B8B8B8', letterSpacing: '0.16em' }}>
            © 2026 THILINA KUMARASIRI — TK98.
          </span>
          <div className="flex items-center gap-6">
            <span className="font-micro" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em' }}>
              · GSAP · LENIS · REACT · TYPESCRIPT
            </span>
            <div
              className="w-[5px] h-[5px] rounded-full"
              style={{ backgroundColor: '#FF8A00', boxShadow: '0 0 6px 2px rgba(255,138,0,0.4)' }}
            />
          </div>
        </footer>
      </main>
    </div>
  );
}

