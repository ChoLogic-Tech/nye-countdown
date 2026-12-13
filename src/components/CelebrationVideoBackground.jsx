import { useEffect, useRef } from 'react';

export default function CelebrationVideoBackground({
  src,
  active,
  opacity = 0.78,
  blendMode = 'screen',
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (active) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active, src]);

  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden transition-opacity duration-700 ease-out"
      style={{
        opacity: active ? opacity : 0,
        mixBlendMode: blendMode,
      }}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src={BACKGROUND_CONFIG.celebrationVideoUrl}
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover brightness-105 contrast-110"
      />
    </div>
  );
}