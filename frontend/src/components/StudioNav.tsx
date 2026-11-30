interface StudioNavProps {
  stageIndex: number;
  stageLabel: string;
  onNavigate: (index: number) => void;
}

const NAV_LINKS = [
  { label: 'Work', stage: 3 },
  { label: 'Stack', stage: 1 },
  { label: 'About', stage: 2 },
  { label: 'Contact', stage: 3 },
] as const;

export function StudioNav({ stageIndex, stageLabel, onNavigate }: StudioNavProps) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-7 md:px-12 h-[56px]"
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px) saturate(120%)',
        backgroundColor: 'rgba(10, 10, 12, 0.72)',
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
          {[0, 1, 2, 3].map((i) => (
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
      <div className="flex items-center gap-6 md:gap-8">
        {NAV_LINKS.map(({ label, stage }) => (
          <button
            key={label}
            onClick={() => onNavigate(stage)}
            className="font-micro text-[#B8B8B8] hover:text-[#F5F5F0] transition-colors duration-200 cursor-pointer"
            style={{ fontSize: '11px', letterSpacing: '0.16em' }}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

