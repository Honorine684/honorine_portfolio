'use client';
import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { DOMAINS, TECHS } from '@/data/projects';

// Positions fixes (spirale) : identiques au serveur et au client
const POS = TECHS.map((_, i) => {
  const a = i * 2.399;
  const r = 120 + ((i * 73) % 5) * 55;
  return [Math.round(Math.cos(a) * r * 1.5), ((i * 37) % 7 - 3) * 48, Math.round(Math.sin(a) * r)];
});

export default function Stack() {
  const { t, lang } = useLanguage();
  const spaceRef = useRef(null);
  const cloudRef = useRef(null);

  // Le nuage de technos réagit à la souris
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sp = spaceRef.current;
    const cl = cloudRef.current;
    const move = (e) => {
      const b = sp.getBoundingClientRect();
      cl.style.marginLeft = `${((e.clientX - b.left) / b.width - 0.5) * -60}px`;
      cl.style.marginTop = `${((e.clientY - b.top) / b.height - 0.5) * -40}px`;
    };
    sp.addEventListener('mousemove', move);
    return () => sp.removeEventListener('mousemove', move);
  }, []);

  return (
    <section id="stack" className="band stack-band">
      <div className="wrap rv center">
        <span className="tag">{t.stack.tag}</span>
        <h2 style={{ marginTop: 12 }}>{t.stack.title[0]} <em>{t.stack.title[1]}</em></h2>
        <p>{t.stack.intro}</p>
      </div>

      <div
        className="space"
        ref={spaceRef}
        role="img"
        aria-label={`${t.stack.label} : ${TECHS.map(([n]) => n).join(', ')}`}
      >
        <div className="cloud" ref={cloudRef}>
          {TECHS.map(([name, color], i) => (
            <div
              key={name}
              className="tk"
              style={{
                '--c': color,
                '--dl': `${-(i % 5)}s`,
                transform: `translate(-50%,-50%) translate3d(${POS[i][0]}px,${POS[i][1]}px,${POS[i][2]}px)`,
              }}
            >
              <span>{name}</span>
            </div>
          ))}
        </div>
        <div className="floor" />
      </div>

      <div className="wrap">
        <p className="kick">{t.stack.domains}</p>
        <div className="doms">
          {DOMAINS.map((d) => (
            <div className="dom rv" key={d.fr[0]}>
              <h3>{d[lang][0]}</h3>
              <p>{d[lang][1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
