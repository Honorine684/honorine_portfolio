'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CV_URL, PROJECTS, STATS } from '@/data/projects';
import { Laptop, MobileScreen, Phone, Shot, WebScreen } from './Devices';
import { useTilt } from './motion';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Chiffre qui compte jusqu'à sa valeur quand il devient visible
function Counter({ n, suffix }) {
  const ref = useRef(null);
  const [text, setText] = useState(`${n}${suffix}`);

  useIsoLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setText('0');
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        setText(`${Math.round(n * (1 - Math.pow(1 - k, 3)))}${k === 1 ? suffix : ''}`);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n, suffix]);

  return <b ref={ref}>{text}</b>;
}

const CHIPS = [
  { label: 'Flutter', color: '#5EE6A0', style: { left: '-4%', top: '2%' } },
  { label: 'Next.js', color: '#60A5FA', style: { right: '4%', top: '6%', animationDelay: '1s' } },
  { label: 'Laravel', color: '#FB7185', style: { left: '6%', bottom: '4%', animationDelay: '2s' } },
  { label: 'NestJS', color: '#FACC15', style: { right: '28%', bottom: '-2%', animationDelay: '1.5s' } },
];

export default function Hero({ captures }) {
  const { t, lang } = useLanguage();
  const stageRef = useRef(null);
  const rigRef = useRef(null);
  useTilt(stageRef, rigRef);

  const p = PROJECTS[0];
  const shots = captures[p.slug] || {};
  // Le téléphone alterne thème clair et sombre : vraies captures si les deux existent, sinon écrans simplifiés
  const realPhone = shots.mobile && shots.mobileDark;

  return (
    <section className="wrap hero">
      <div>
        <span className="tag"><span className="dot" />{t.hero.status}</span>
        <h1 key={lang}>
          {t.hero.title.map(([w, accent], i) => (
            <span key={i}>
              <span className={`w${accent ? ' a' : ''}`} style={{ animationDelay: `${0.15 + i * 0.06}s` }}>{w}</span>{' '}
            </span>
          ))}
        </h1>
        <p className="lead">{t.hero.lead}</p>
        <div className="cta">
          <a className="btn p" href="#projets">{t.hero.work}</a>
          <a className="btn g" href={CV_URL} target="_blank" rel="noopener noreferrer">{t.hero.cv}</a>
        </div>
        <div className="stats">
          {STATS.map((s) => (
            <div key={s.n}><Counter n={s.n} suffix={s.suffix} /><span>{s[lang]}</span></div>
          ))}
        </div>
      </div>

      <div className="stage" ref={stageRef} aria-hidden="true">
        <div className="rig" ref={rigRef}>
          <Laptop url={p.url}>
            {shots.desktop ? <Shot src={shots.desktop} alt="" sizes="(max-width: 900px) 90vw, 45vw" priority /> : <WebScreen project={p} />}
          </Laptop>
          <Phone>
            {realPhone ? (
              <>
                <div className="scr light"><Shot src={shots.mobile} alt="" sizes="200px" priority /></div>
                <div className="scr dark swap"><Shot src={shots.mobileDark} alt="" sizes="200px" /></div>
              </>
            ) : (
              <>
                <div className="scr light"><MobileScreen project={p} light /></div>
                <div className="scr dark swap"><MobileScreen project={p} /></div>
              </>
            )}
          </Phone>
          {CHIPS.map((c) => (
            <span key={c.label} className="chip" style={{ ...c.style, color: c.color }}>{c.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
