'use client';
import { useEffect, useRef } from 'react';

// Fond étoilé en canvas, halo qui suit la souris et barre de progression du scroll
export default function Background() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const barRef = useRef(null);

  // Étoiles
  useEffect(() => {
    const cv = canvasRef.current;
    const cx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let raf = 0;

    const size = () => {
      const dpr = window.devicePixelRatio || 1;
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      stars = Array.from({ length: Math.min(220, Math.round(window.innerWidth / 6)) }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height,
        r: Math.random() * 1.3 * dpr,
        v: Math.random() * 0.25 + 0.05,
        a: Math.random() * Math.PI * 2,
      }));
    };
    const paint = (animate) => {
      cx.clearRect(0, 0, cv.width, cv.height);
      for (const s of stars) {
        if (animate) {
          s.y += s.v;
          if (s.y > cv.height) s.y = 0;
          s.a += 0.02;
        }
        cx.globalAlpha = 0.35 + Math.sin(s.a) * 0.3;
        cx.fillStyle = s.r > 1.1 ? '#5EE6A0' : '#cfd6e4';
        cx.fillRect(s.x, s.y, s.r, s.r);
      }
    };
    const loop = () => {
      paint(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (still) paint(false);
      else if (!document.hidden) loop();
    };
    const onResize = () => { size(); start(); };

    size();
    start();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', start);
    };
  }, []);

  // Barre de progression
  useEffect(() => {
    const bar = barRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? d.scrollTop / max : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Halo qui suit la souris
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const glow = glowRef.current;
    const move = (e) => { glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`; };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="stars" aria-hidden="true" />
      <div ref={glowRef} className="glow" aria-hidden="true" />
      <div ref={barRef} className="progress" aria-hidden="true" />
    </>
  );
}
