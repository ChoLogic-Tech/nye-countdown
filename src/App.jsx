import { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, Clock } from 'lucide-react';
import { YT_ID, BACKGROUND_CONFIG, BANNER } from './config/countdownConfig';
import { getManilaParts, getManilaNewYearTs } from './utils/manilaTime';
import useFireworkSound from './hooks/useFireworkSound';
import CelebrationYouTubeAudio from './components/CelebrationYouTubeAudio';
import FireworksCanvas from './components/FireworksCanvas';
import CountdownUnit from './components/CountdownUnit';
import FinalSecondsCountdown from './components/FinalSecondsCountdown';
import HenannCelebrationShowcase from './components/HenannCelebrationShowcase';
import CelebrationVideoBackground from './components/CelebrationVideoBackground';

export default function App() {
  const [now, setNow] = useState(() => Date.now());
  const [previewCelebration] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const [soundEnabled] = useState(false);
  const [revealPhoto] = useState(true);
  const [transitionPulse, setTransitionPulse] = useState(false);
  const [testTimeOffsetMs, setTestTimeOffsetMs] = useState(0);

  const prevCelebratingRef = useRef(false);
  const { playFireworkBurst } = useFireworkSound(soundEnabled);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const effectiveNow = new Date(now + testTimeOffsetMs);
  const manila = getManilaParts(effectiveNow);
  const targetYear = manila.year + 1;
  const targetTs = getManilaNewYearTs(targetYear);
  const diffMs = Math.max(0, targetTs - effectiveNow.getTime());

  const jumpToBeforeMidnight = useCallback((secondsBefore) => {
    const currentWallClock = Date.now();
    const baseManila = getManilaParts(new Date(currentWallClock));
    const nextMidnight = getManilaNewYearTs(baseManila.year + 1);
    const desiredEffectiveMs = nextMidnight - secondsBefore * 1000;
    setHasCelebrated(false);
    setTestTimeOffsetMs(desiredEffectiveMs - currentWallClock);
    setNow(currentWallClock);
  }, []);

  const resetToLive = useCallback(() => {
    setHasCelebrated(false);
    setTestTimeOffsetMs(0);
    setNow(Date.now());
  }, []);

  const isNewYearDayInManila = manila.month === 1 && manila.day === 1;
  const countdownFinished = !isNewYearDayInManila && diffMs === 0;
  const isCelebrating = previewCelebration || isNewYearDayInManila || countdownFinished || hasCelebrated;

  useEffect(() => {
    if (previewCelebration || isNewYearDayInManila || countdownFinished) {
      setHasCelebrated(true);
    }
  }, [previewCelebration, isNewYearDayInManila, countdownFinished]);

  useEffect(() => {
    if (isCelebrating && !prevCelebratingRef.current) {
      setTransitionPulse(true);
      const t = setTimeout(() => setTransitionPulse(false), 1100);
      prevCelebratingRef.current = true;
      return () => clearTimeout(t);
    }
    if (!isCelebrating) {
      prevCelebratingRef.current = false;
      setTransitionPulse(false);
    }
  }, [isCelebrating]);

  const totalSec = Math.ceil(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const isFinalTenSeconds = !isCelebrating && totalSec > 0 && totalSec <= 10;
  const isFinalMinute = days === 0 && hours === 0 && minutes === 0 && seconds > 0;

  const displayYear = isNewYearDayInManila && !previewCelebration ? manila.year : targetYear;
  const isPhotoRevealed = revealPhoto && !isCelebrating;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#060D1A] text-[#FFFDF7] selection:bg-cyan-300 selection:text-slate-950 flex flex-col justify-between">
      <CelebrationYouTubeAudio videoId={YT_ID} shouldPlay={isCelebrating} soundEnabled={soundEnabled} />

      {/* 1. Base photo background */}
      <div
        className={`fixed inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 ease-out pointer-events-none z-0 ${
          isCelebrating
            ? 'opacity-35 scale-105 brightness-75 contrast-105'
            : isPhotoRevealed
            ? 'opacity-100 scale-100 brightness-95 contrast-105'
            : 'opacity-100 scale-105 brightness-70 contrast-105'
        }`}
        style={{ backgroundImage: `url("${BACKGROUND_CONFIG.basePhotoUrl}")` }}
        aria-hidden="true"
      />

      {/* 2. Celebration fireworks video background */}
      <CelebrationVideoBackground
        src={BACKGROUND_CONFIG.celebrationVideoUrl}
        active={isCelebrating}
        opacity={BACKGROUND_CONFIG.celebrationVideoOpacity ?? 0.78}
        blendMode={BACKGROUND_CONFIG.celebrationVideoBlendMode ?? 'screen'}
      />

      {/* 3. Overlay image */}
      <div
        className="fixed inset-0 bg-center bg-no-repeat transition-opacity duration-700 pointer-events-none z-0"
        style={{
          backgroundImage: `url("${BACKGROUND_CONFIG.overlayUrl}")`,
          backgroundSize: BACKGROUND_CONFIG.backgroundSize,
          opacity: isCelebrating
            ? Math.min(BACKGROUND_CONFIG.overlayOpacity, 0.65)
            : isPhotoRevealed
            ? BACKGROUND_CONFIG.overlayOpacity
            : Math.min(1, BACKGROUND_CONFIG.overlayOpacity + 0.1),
          mixBlendMode: BACKGROUND_CONFIG.blendMode,
        }}
        aria-hidden="true"
      />

      {/* 4. Subtle readability gradient scrim */}
      <div
        className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-700 ${
          isPhotoRevealed ? 'opacity-45' : 'opacity-65'
        }`}
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 13, 26, 0.35) 0%, rgba(6, 13, 26, 0.25) 50%, rgba(6, 13, 26, 0.55) 100%)',
        }}
      />

      {/* 5. Celebration transition pulse */}
      <div
        className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000 ease-out ${
          transitionPulse ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.28) 0%, rgba(253, 230, 138, 0.14) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <FireworksCanvas isCelebrating={isCelebrating} isPreview={previewCelebration} onExplode={playFireworkBurst} />

      <header
        className={`relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-2 flex items-start justify-end ${
          isCelebrating ? 'min-h-[60px]' : 'min-h-[165px] sm:min-h-[200px] md:min-h-[220px]'
        }`}
      >
        {!isCelebrating && (
          <div className="absolute left-1/2 -translate-x-1/2 top-5 flex items-center justify-center pointer-events-none">
            <img
              src={BACKGROUND_CONFIG.logoUrl}
              alt="HPM Logo"
              className="w-[22rem] sm:w-[30rem] md:w-[36rem] h-36 sm:h-44 md:h-52 object-contain drop-shadow-lg"
            />
          </div>
        )}

        <div className="relative z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-950/80 border border-white/15 backdrop-blur-xl text-xs">
          <Clock className="w-3.5 h-3.5 text-cyan-300" />
          <button
            type="button"
            onClick={() => jumpToBeforeMidnight(10)}
            className="px-2 py-0.5 rounded-full hover:bg-white/10 text-[#FFFDF7] font-semibold cursor-pointer"
          >
            -10s
          </button>
          <button
            type="button"
            onClick={() => jumpToBeforeMidnight(60)}
            className="px-2 py-0.5 rounded-full hover:bg-white/10 text-[#FFFDF7] font-semibold cursor-pointer"
          >
            -1m
          </button>
          {(testTimeOffsetMs !== 0 || hasCelebrated) && (
            <button
              type="button"
              onClick={resetToLive}
              className="px-2 py-0.5 rounded-full bg-cyan-300/20 text-cyan-200 font-semibold cursor-pointer"
            >
              Live
            </button>
          )}
        </div>
      </header>

      <main
        className={`relative z-20 flex-1 flex flex-col items-center px-4 sm:px-6 pb-8 text-center w-full ${
          isCelebrating ? 'justify-center py-6' : 'justify-start pt-1 sm:pt-2'
        }`}
      >
        {!isCelebrating && (
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 mt-15 mb-0 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-[#FFFDF7] text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-lg ${
              isFinalTenSeconds ? 'mt- 5 mb-3' : 'mb-4'
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>
              Philippines New Year Countdown · <span className="text-[#FDE68A] font-extrabold">{displayYear}</span>
            </span>
          </div>
        )}

        {!isFinalTenSeconds && !isCelebrating && (
          <div className="w-full mt-10 mb-5 sm:mb-6 flex flex-col items-center justify-center">
            <h1 className="whitespace-nowrap text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] text-[#FFFDF7] [text-shadow:0_4px_24px_rgba(0,0,0,0.95),0_0_32px_rgba(6,13,26,0.9)]">
              {BANNER.countdownTitle}
            </h1>
            <p className="mt-2 sm:mt-3 text-base sm:text-xl text-[#FFFDF7] font-semibold max-w-2xl mx-auto text-center leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,1),0_0_20px_rgba(6,13,26,0.95)]">
              {BANNER.subtitle}
            </p>
          </div>
        )}

        <div className="relative w-full mt-8 items-start justify-center min-h-[210px]">
          {/* 4-column countdown (above 10 seconds) */}
          <div
            className={`w-full transition-all duration-500 ease-out ${
              isCelebrating || isFinalTenSeconds
                ? 'opacity-0 scale-95 -translate-y-3 pointer-events-none absolute inset-0'
                : 'opacity-100 scale-100 translate-y-0'
            }`}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, max-content)',
                justifyContent: 'center',
                gap: '24px',
                width: '100%',
                margin: '0 auto',
              }}
            >
              <CountdownUnit value={days} label="Days" isUrgent={false} />
              <CountdownUnit value={hours} label="Hours" isUrgent={false} />
              <CountdownUnit value={minutes} label="Minutes" isUrgent={false} />
              <CountdownUnit value={seconds} label="Seconds" isUrgent={isFinalMinute} />
            </div>
          </div>

          <div
            className={`w-full flex items-start justify-center transition-all duration-300 ease-out ${
              isFinalTenSeconds
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-95 translate-y-3 pointer-events-none absolute inset-0'
            }`}
          >
            <FinalSecondsCountdown seconds={totalSec} />
          </div>

          <div
            className={`relative z-20 w-full flex items-center justify-center transition-all duration-700 ease-out ${
              isCelebrating
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-95 translate-y-4 pointer-events-none absolute inset-0'
            }`}
          >
            <HenannCelebrationShowcase
              year={displayYear}
              logoUrl={BACKGROUND_CONFIG.logoURL}
              active={isCelebrating}
            />
          </div>
        </div>
      </main>
    </div>
  );
}