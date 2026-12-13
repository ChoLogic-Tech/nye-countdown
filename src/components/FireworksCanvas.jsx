import { useEffect, useRef } from 'react';
import { MAX_PARTICLES, PALETTE } from '../config/countdownConfig';

export default function FireworksCanvas({ isCelebrating = false, isPreview = false, onExplode = null }) {
  const canvasRef = useRef(null);
  const explodeRef = useRef(onExplode);

  useEffect(() => {
    explodeRef.current = onExplode;
  }, [onExplode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const particles = [];
    const rockets = [];

    const spawnParticle = (p) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      particles.push(p);
    };

    const explodeRocket = (r) => {
      const count = isPreview ? 48 : isCelebrating ? 38 : 24;
      const altColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      explodeRef.current?.({
        bigBurst: isCelebrating,
        pan: Math.max(-1, Math.min(1, (r.x / width) * 2 - 1)),
        altitude: Math.max(0, Math.min(1, 1 - r.y / height)),
      });

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = Math.random() * (isCelebrating ? 6 : 4.2) + 1.4;
        spawnParticle({
          x: r.x,
          y: r.y,
          px: r.x,
          py: r.y,
          color: i % 3 === 0 ? altColor : r.color,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 1.6 + 1.1,
          decay: Math.random() * 0.015 + 0.015,
          alpha: 1,
        });
      }
    };

    const launchAt = (x, y) => {
      const maxActiveRockets = isPreview ? 14 : 6;
      if (rockets.length < maxActiveRockets) {
        rockets.push({
          x,
          y: height,
          targetY: y,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          vx: (Math.random() - 0.5) * 2,
          vy: -(Math.random() * 3.2 + 9.2),
        });
      }
    };

    const onClick = (e) => launchAt(e.clientX, e.clientY);
    window.addEventListener('click', onClick);

    let rafId;
    let lastLaunch = 0;

    const frame = (ts) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      const launchInterval = isPreview ? 180 : isCelebrating ? 700 : 2600;
      if (ts - lastLaunch > launchInterval) {
        const bursts = isPreview ? 3 : 1;
        for (let b = 0; b < bursts; b++) {
          launchAt(
            Math.random() * width * 0.84 + width * 0.08,
            Math.random() * height * 0.44 + height * 0.08
          );
        }
        lastLaunch = ts;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;

        if (r.vy >= -1.2 || r.y <= r.targetY) {
          explodeRocket(r);
          rockets.splice(i, 1);
        } else {
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = '#FEF3C7';
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;
        p.vx *= 0.97;
        p.vy = p.vy * 0.97 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('click', onClick);
    };
  }, [isCelebrating, isPreview]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" aria-hidden="true" />;
}