import { useMagnetic } from '../hooks/useMagnetic';

interface MagneticLinkProps {
  href: string;
  label: string;
  subLabel?: string;
  external?: boolean;
}

export function MagneticLink({ href, label, subLabel, external = false }: MagneticLinkProps) {
  const ref = useMagnetic<HTMLAnchorElement>(0.32);

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="group relative inline-flex items-center gap-4 cursor-pointer select-none"
      style={{ textDecoration: 'none' }}
    >
      {/* Hover background capsule */}
      <span
        className="absolute inset-0 -mx-5 -my-3 rounded-full transition-all duration-500 ease-out opacity-0 group-hover:opacity-100"
        style={{ backgroundColor: 'rgba(255,138,0,0.07)' }}
        aria-hidden="true"
      />

      {/* Arrow icon */}
      <span
        className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-400 ease-out shrink-0"
        style={{
          borderColor: 'rgba(26,26,26,0.2)',
          color: '#6E6D6B',
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="transition-transform duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
          style={{ stroke: 'currentColor' }}
        >
          <path d="M2 12L12 2M12 2H5M12 2V9" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>

      {/* Text */}
      <span className="relative z-10 flex flex-col">
        <span
          className="font-editorial font-medium transition-colors duration-300 group-hover:text-[#FF8A00]"
          style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.35rem)', color: '#F5F5F0', letterSpacing: '-0.01em' }}
        >
          {label}
        </span>
        {subLabel && (
          <span className="font-micro mt-0.5" style={{ fontSize: '10px', color: '#B8B8B8', letterSpacing: '0.16em' }}>
            {subLabel}
          </span>
        )}
      </span>

      {/* Animated underline */}
      <span
        className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: '#FF8A00', marginBottom: '-2px' }}
        aria-hidden="true"
      />
    </a>
  );
}

interface TagChipProps {
  label: string;
}

export function TagChip({ label }: TagChipProps) {
  return (
    <span
      className="font-micro inline-flex items-center px-3 py-1 rounded-full"
      style={{
        fontSize: '10px',
        letterSpacing: '0.16em',
        border: '1px solid rgba(255,255,255,0.14)',
        color: '#B8B8B8',
        backgroundColor: 'rgba(255,255,255,0.05)',
      }}
    >
      {label}
    </span>
  );
}

