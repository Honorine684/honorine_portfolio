'use client';
import { useEffect, useState } from 'react';

// true si l'utilisateur a activé "réduire les animations"
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

// Inclinaison 3D d'un ensemble d'appareils au survol (souris uniquement, jamais en mouvement réduit)
export function useTilt(stageRef, rigRef) {
  useEffect(() => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!stage || !rig) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e) => {
      const b = stage.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      rig.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    };
    const leave = () => { rig.style.transform = ''; };
    stage.addEventListener('mousemove', move);
    stage.addEventListener('mouseleave', leave);
    return () => {
      stage.removeEventListener('mousemove', move);
      stage.removeEventListener('mouseleave', leave);
    };
  }, [stageRef, rigRef]);
}

// Ajoute la classe "in" aux éléments .rv quand ils entrent dans l'écran
export function useRevealAll() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.rv:not(.in)')];
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
