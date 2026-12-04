import { motion } from 'motion/react';
interface EdgeMetricsProps {
  percent: number;
  stageIndex: number;
  stageProgress: number;
  coords: { x: string; y: string; z: string };
  morphState: string;
}

export function EdgeMetrics({ percent, stageIndex, stageProgress, coords, morphState }: EdgeMetricsProps) {
  const progressBarH = Math.round(stageProgress * 100);

  return (
    <>
      {/* Left edge — scroll percentage */}
      <div
        className="fixed left-5 md:left-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3 select-none pointer-events-none"
        aria-hidden="true"
      >
        {/* Vertical progress track */}
        <div
          className="w-[1px] relative overflow-hidden rounded-full"
          style={{ height: '90px', backgroundColor: 'rgba(26,26,26,0.12)' }}
        >
          <div
            className="w-full absolute bottom-0 transition-all duration-300 ease-out rounded-full"
            style={{ height: `${progressBarH}%`, backgroundColor: '#FF8A00' }}
          />
        </div>

        {/* Percentage */}
        <span
          className="font-micro rotate-180"
          style={{
            writingMode: 'vertical-rl',
            fontSize: '10px',
            letterSpacing: '0.18em',
            color: '#6E6D6B',
          }}
        >
          {String(percent).padStart(3, '0')}%
        </span>

        {/* Stage dot */}
        <div
          className="w-[5px] h-[5px] rounded-full"
          style={{
            backgroundColor: '#FF8A00',
            boxShadow: '0 0 8px 2px rgba(255,138,0,0.55)',
            opacity: 0.72 + stageProgress * 0.28,
          }}
        />
      </div>

      {/* Active section labels */}
      <div
        className="section-label-rail fixed left-[34px] top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 pointer-events-none xl:flex"
        aria-hidden="true"
      >
        {['01/HERO', '02/STACK', '03/ACHV', '04/ABOUT', '05/WORK'].map((label, index) => (
          <motion.span
            key={label}
            className="font-micro whitespace-nowrap"
            animate={{
              opacity: index === stageIndex ? 1 : 0.32,
              x: index === stageIndex ? 3 : 0,
              color: index === stageIndex ? '#FFB84D' : '#6E6D6D',
            }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{ fontSize: '8px', letterSpacing: '0.08em' }}
          >
            {label}
          </motion.span>
        ))}
      </div>

      {/* Right edge — coordinate readout + morph state */}
      <div
        className="fixed right-5 md:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-2 select-none pointer-events-none"
        aria-hidden="true"
      >
        <div className="flex flex-col gap-1" style={{ opacity: 0.6 }}>
          {(['x', 'y', 'z'] as const).map((axis) => (
            <div key={axis} className="flex items-center gap-2">
              <span className="font-micro" style={{ fontSize: '9px', color: '#FF8A00', letterSpacing: '0.12em' }}>
                {axis.toUpperCase()}
              </span>
              <span className="font-micro tabular-nums" style={{ fontSize: '9px', color: '#6E6D6B', letterSpacing: '0.08em' }}>
                {coords[axis]}
              </span>
            </div>
          ))}
        </div>

        <div
          className="font-micro mt-2 text-right"
          style={{
            fontSize: '9px',
            color: '#6E6D6B',
            letterSpacing: '0.14em',
            writingMode: 'vertical-rl',
            opacity: 0.5,
          }}
        >
          {morphState}
        </div>

        <div
          className="font-micro"
          style={{ fontSize: '9px', color: 'rgba(26,26,26,0.35)', letterSpacing: '0.1em' }}
        >
          STAGE {stageIndex + 1}/4
        </div>
      </div>
    </>
  );
}

