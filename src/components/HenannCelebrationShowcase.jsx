import '../styles/celebrationAnimations.css';

const SPARKLES = [
  { top: '10%', left: '16%', size: 6, delay: '0s', dur: '2.1s' },
  { top: '22%', right: '14%', size: 8, delay: '0.4s', dur: '2.4s' },
  { top: '48%', left: '10%', size: 7, delay: '0.8s', dur: '1.9s' },
  { top: '44%', right: '12%', size: 6, delay: '0.2s', dur: '2.6s' },
  { bottom: '18%', left: '22%', size: 5, delay: '1.1s', dur: '2.2s' },
  { bottom: '20%', right: '20%', size: 7, delay: '0.6s', dur: '2.0s' },
  { top: '8%', right: '34%', size: 5, delay: '1.3s', dur: '2.5s' },
  { bottom: '12%', left: '42%', size: 6, delay: '0.9s', dur: '2.3s' },
];

export default function HenannCelebrationShowcase({ year, logoUrl, active }) {
  return (
    <div className="relative w-full mt-5 max-w-4xl mx-auto flex flex-col items-center justify-center py-2 px-2 select-none">
      <div
        className="absolute w-96 h-96 sm:w-[32rem] sm:h-[32rem] rounded-full blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(250, 204, 21, 0.32) 0%, rgba(245, 158, 11, 0.14) 50%, transparent 75%)',
        }}
      />

      {active &&
        SPARKLES.map((sp, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#FDE68A] pointer-events-none"
            style={{
              top: sp.top,
              left: sp.left,
              right: sp.right,
              bottom: sp.bottom,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
              boxShadow: '0 0 12px rgba(253, 230, 138, 0.95), 0 0 22px rgba(251, 191, 36, 0.7)',
              animation: `sparkleTwinkle ${sp.dur} ease-in-out ${sp.delay} infinite`,
            }}
          />
        ))}

      <div
        key={active ? `hny-script-${year}` : 'hny-script-idle'}
        className="relative z-10"
        style={
          active
            ? { animation: 'scriptPop 0.75s cubic-bezier(0.22, 1, 0.36, 1) both' }
            : undefined
        }
      >
        <div style={active ? { animation: 'floatSlow 3.4s ease-in-out 0.8s infinite' } : undefined}>
          <span
            className="block text-5xl sm:text-7xl md:text-8xl text-[#FFFDF7] px-4"
            style={{
              fontFamily: '"Brush Script MT", "Lucida Handwriting", "Segoe Script", cursive',
              fontWeight: 700,
              fontSize: '8em',
              letterSpacing: '0.02em',
              textShadow:
                '0 5px 22px rgba(0, 0, 0, 0.98), 0 0 34px rgba(253, 224, 71, 0.35)',
            }}
          >
            Happy New Year
          </span>
        </div>
      </div>

      <div
        key={active ? `hny-year-${year}` : 'hny-year-idle'}
        className="relative z-10 mt-1 sm:mt-2"
        style={
          active
            ? { animation: 'yearReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both' }
            : undefined
        }
      >
        <div
          className="relative inline-block"
          style={active ? { animation: 'floatSlow 3.4s ease-in-out 1s infinite' } : undefined}
        >
          <span
            aria-hidden="true"
            className="block font-black italic tracking-tight text-7xl sm:text-9xl md:text-[8.5rem] leading-none select-none"
            style={{
              color: '#090D16',
              transform: 'translate(6px, 8px)',
              textShadow: '0 12px 30px rgba(0, 0, 0, 0.98)',
            }}
          >
            {year}
          </span>

          <span
            className="absolute inset-0 block font-black italic tracking-tight text-7xl sm:text-9xl md:text-[8.5rem] leading-none bg-clip-text text-transparent"
            style={{
              backgroundImage:
                'linear-gradient(110deg, #D97706 0%, #FDE047 28%, #FFFBEB 50%, #FBBF24 72%, #B45309 100%)',
              backgroundSize: '220% 100%',
              WebkitTextStroke: '2.5px rgba(24, 24, 27, 0.88)',
              filter: 'drop-shadow(0 0 22px rgba(250, 204, 21, 0.5))',
              animation: active ? 'goldShimmer 2.8s linear infinite' : undefined,
            }}
          >
            {year}
          </span>
        </div>
      </div>

      <div
        key={active ? `hny-from-${year}` : 'hny-from-idle'}
        className="relative z-10 mt-4 sm:mt-6 flex flex-col items-center"
        style={
          active
            ? { animation: 'fromFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both' }
            : undefined
        }
      >
        <span
          className="text-base sm:text-xl md:text-2xl font-black uppercase tracking-[0.26em] text-[#FFFDF7]"
          style={{
            textShadow: '0 3px 16px rgba(0, 0, 0, 0.98), 0 0 22px rgba(0, 0, 0, 0.95)',
          }}
        >
          FROM
        </span>

        <div
          className="mt-3 sm:mt-4"
          style={active ? { animation: 'floatSlow 3.8s ease-in-out 1.1s infinite' } : undefined}
        >
          <img
            src={logoUrl}
            alt="Henann Palm Beach Resort Boracay"
            className="h-28 sm:h-36 md:h-44 w-auto object-contain mx-auto drop-shadow-[0_10px_28px_rgba(0,0,0,0.95)]"
          />
        </div>
      </div>
    </div>
  );
}