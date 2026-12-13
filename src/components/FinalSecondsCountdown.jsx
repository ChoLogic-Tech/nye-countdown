import '../styles/celebrationAnimations.css';

export default function FinalSecondsCountdown({ seconds }) {
  const isCritical = seconds <= 3;

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-sm mx-auto py-2">
      <div
        key={`wave-${seconds}`}
        className={`absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border-2 pointer-events-none ${
          isCritical ? 'border-amber-300/80' : 'border-cyan-300/65'
        }`}
        style={{ animation: 'shockwave 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      />

      <div
        className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full blur-2xl pointer-events-none transition-colors duration-300"
        style={{
          background: isCritical
            ? 'radial-gradient(circle, rgba(251,191,36,0.42) 0%, rgba(251,113,133,0.22) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(34,211,238,0.38) 0%, rgba(0,245,212,0.16) 55%, transparent 75%)',
        }}
      />

      <div
        key={`card-${seconds}`}
        className="relative w-44 h-52 sm:w-52 sm:h-60 md:w-56 md:h-64 rounded-[2rem] p-[2.5px] overflow-hidden shadow-[0_25px_75px_rgba(0,0,0,0.9)]"
        style={{ animation: 'finalBeat 0.48s cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <div
          className="absolute -inset-[60%] pointer-events-none"
          style={{
            background: isCritical
              ? 'conic-gradient(from 0deg, #FDE68A, #FB7185, #22D3EE, #FBBF24, #FDE68A)'
              : 'conic-gradient(from 0deg, #22D3EE, #00F5D4, #FDE68A, #38BDF8, #22D3EE)',
            animation: 'ringSpin 2.6s linear infinite',
          }}
        />

        <div
          className="relative w-full h-full rounded-[calc(2rem-2.5px)] flex flex-col items-center justify-center backdrop-blur-2xl overflow-hidden"
          style={{
            background: isCritical
              ? 'radial-gradient(circle at 50% 25%, rgba(251, 191, 36, 0.24) 0%, rgba(15, 23, 42, 0.86) 55%, rgba(6, 13, 26, 0.94) 100%)'
              : 'radial-gradient(circle at 50% 25%, rgba(34, 211, 238, 0.22) 0%, rgba(15, 23, 42, 0.84) 55%, rgba(6, 13, 26, 0.92) 100%)',
          }}
        >
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
          <span
            className={`font-mono text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter select-none ${
              isCritical ? 'text-[#FDE68A]' : 'text-[#FFFDF7]'
            }`}
            style={{
              textShadow: isCritical
                ? '0 0 28px rgba(251, 191, 36, 0.85), 0 6px 24px rgba(0, 0, 0, 0.95)'
                : '0 0 24px rgba(34, 211, 238, 0.65), 0 6px 24px rgba(0, 0, 0, 0.95)',
            }}
          >
            {seconds}
          </span>
          <span
            className={`mt-2 text-[11px] sm:text-xs font-black uppercase tracking-[0.28em] ${
              isCritical ? 'text-amber-200 animate-pulse' : 'text-cyan-200'
            }`}
          >
            {isCritical ? 'Get Ready!' : 'Seconds Left'}
          </span>
        </div>
      </div>
    </div>
  );
}