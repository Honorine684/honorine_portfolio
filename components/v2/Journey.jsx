'use client';
import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { STEPS } from '@/data/projects';

// Pipeline verticale : la ligne se remplit au scroll et chaque étape s'allume
export default function Journey() {
  const { t, lang } = useLanguage();
  const pipeRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    const pipe = pipeRef.current;
    const fill = fillRef.current;
    const steps = [...pipe.querySelectorAll('.step')];
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = pipe.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      fill.style.height = `${Math.max(0, Math.min(r.height - 12, mid - r.top))}px`;
      steps.forEach((s) => s.classList.toggle('on', s.getBoundingClientRect().top < mid));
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
  }, [lang]);

  return (
    <section id="parcours" className="band">
      <div className="wrap">
        <div className="rv">
          <h2>{t.journey.title[0]} <em>{t.journey.title[1]}</em></h2>
          <span className="uline" />
        </div>
        <div className="pipe" ref={pipeRef}>
          <div className="track" />
          <div className="fill" ref={fillRef} />
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {STEPS.map((s) => (
              <li className="step" key={s.color} style={{ '--c': s.color }}>
                <span className="n" />
                <div className="d">{s[lang].date}</div>
                <h3>{s[lang].title}</h3>
                <p>{s[lang].desc}</p>
              </li>
            ))}
          </ol>
          <span className="ready rv">{t.journey.ready}</span>
        </div>
      </div>
    </section>
  );
}
