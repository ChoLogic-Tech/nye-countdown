import { useRef, useCallback } from 'react';

export default function useFireworkSound(soundEnabled) {
  const audioCtxRef = useRef(null);

  const getAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playFireworkBurst = useCallback(
    ({ bigBurst = false, pan = 0, altitude = 0.6 } = {}, forcePlay = false) => {
      if (!soundEnabled && !forcePlay) return;
      try {
        const ctx = getAudioCtx();
        const t0 = ctx.currentTime + (forcePlay ? 0 : 0.03 + altitude * 0.04);
        const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        if (panner) {
          panner.pan.setValueAtTime(pan * 0.8, t0);
          panner.connect(ctx.destination);
        }
        const dest = panner || ctx.destination;

        // Low-end thump
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(bigBurst ? 110 : 135, t0);
        osc.frequency.exponentialRampToValueAtTime(34, t0 + (bigBurst ? 0.5 : 0.35));

        gain.gain.setValueAtTime(bigBurst ? 0.22 : 0.14, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (bigBurst ? 0.52 : 0.38));

        osc.connect(gain);
        gain.connect(dest);
        osc.start(t0);
        osc.stop(t0 + (bigBurst ? 0.54 : 0.4));

        // High-frequency crackle burst
        const dur = bigBurst ? 0.22 : 0.14;
        const len = Math.floor(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
        }

        const src = ctx.createBufferSource();
        src.buffer = buf;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(bigBurst ? 1600 : 1900, t0);
        filter.Q.setValueAtTime(1.2, t0);

        const cGain = ctx.createGain();
        cGain.gain.setValueAtTime(bigBurst ? 0.11 : 0.065, t0);
        cGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        src.connect(filter);
        filter.connect(cGain);
        cGain.connect(dest);
        src.start(t0);
        src.stop(t0 + dur);
      } catch {}
    },
    [soundEnabled, getAudioCtx]
  );

  return { playFireworkBurst };
}