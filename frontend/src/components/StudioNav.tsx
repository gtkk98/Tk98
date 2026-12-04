interface StudioNavProps {
  stageIndex: number;
  stageLabel: string;
  onNavigate: (index: number) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onNavigateAchievements: () => void;
}

const NAV_LINKS: { label: string; stage: number; desktopOnly?: boolean }[] = [
  { label: 'Work', stage: 4 },
  { label: 'Stack', stage: 1 },
  { label: 'About', stage: 3 },
  { label: 'Achievements', stage: 2, desktopOnly: true },
  { label: 'Contact', stage: 4 },
];

export function StudioNav({ stageIndex, stageLabel, onNavigate, isDarkMode, onToggleTheme, onNavigateAchievements }: StudioNavProps) {
  return (
    <nav
      className="fixed top-[34px] left-0 right-0 z-50 flex items-center justify-between px-7 md:px-12 h-[56px]"
      style={{
        borderBottom: '1px solid var(--nav-border)',
        backdropFilter: 'blur(12px) saturate(120%)',
        backgroundColor: 'var(--nav-bg)',
      }}
    >
      {/* Brand mark */}
      <button
        onClick={() => onNavigate(0)}
        className="font-micro text-[#F5F5F0] tracking-[0.22em] hover:text-[#FF8A00] transition-colors duration-200 cursor-pointer"
        aria-label="Return to top"
      >
        TK98.
      </button>

      {/* Stage indicator — center */}
      <div className="hidden md:flex items-center gap-1.5">
        <span className="font-micro text-[#B8B8B8]" style={{ fontSize: '10px' }}>
          {stageLabel}
        </span>
        <div className="flex gap-[5px] ml-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              onClick={() => onNavigate(i)}
              className="w-[18px] h-[2px] rounded-sm transition-all duration-500 cursor-pointer"
              style={{
                backgroundColor: i === stageIndex ? '#FF8A00' : 'rgba(255,255,255,0.18)',
                transform: i === stageIndex ? 'scaleX(1.4)' : 'scaleX(1)',
              }}
              aria-label={`Go to stage ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Nav links */}
      <div className="flex items-center gap-3 sm:gap-5 md:gap-8">
        {NAV_LINKS.map(({ label, stage, desktopOnly = false }) => (
          <button
            key={label}
            onClick={() => label === 'Achievements' ? onNavigateAchievements() : onNavigate(stage)}
            className={`${desktopOnly ? 'hidden xl:block ' : ''}font-micro text-[#B8B8B8] hover:text-[#F5F5F0] transition-colors duration-200 cursor-pointer`}
            style={{ fontSize: '11px', letterSpacing: '0.16em' }}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-current/15 text-[#B8B8B8] transition-colors hover:text-[#FF8A00]"
        >
          {isDarkMode ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="4" /><path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.4 15.4A8.5 8.5 0 0 1 8.6 3.6 8.5 8.5 0 1 0 20.4 15.4Z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}

