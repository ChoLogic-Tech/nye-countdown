import { useEffect, useRef, useCallback } from 'react';

export default function CelebrationYouTubeAudio({ videoId, shouldPlay, soundEnabled }) {
  const containerId = 'yt-celebration-audio-player';
  const playerRef = useRef(null);
  const readyRef = useRef(false);

  const sync = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    try {
      if (soundEnabled) {
        player.unMute();
        player.setVolume(20);
      } else {
        player.mute();
      }
      if (shouldPlay) player.playVideo();
      else player.pauseVideo();
    } catch {}
  }, [shouldPlay, soundEnabled]);

  useEffect(() => {
    const mountPlayer = () => {
      if (!window.YT?.Player || playerRef.current) return;
      playerRef.current = new window.YT.Player(containerId, {
        height: '1',
        width: '1',
        videoId,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: videoId, rel: 0, modestbranding: 1 },
        events: {
          onReady: () => {
            readyRef.current = true;
            sync();
          },
        },
      });
    };

    if (window.YT?.Player) {
      mountPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        mountPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
    }

    return () => {
      playerRef.current?.destroy?.();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, [videoId, sync]);

  useEffect(() => {
    sync();
  }, [sync]);

  return (
    <div className="fixed bottom-2 right-2 w-1 h-1 opacity-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div id={containerId} />
    </div>
  );
}