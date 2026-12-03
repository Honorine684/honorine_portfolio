'use client';
import { useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { PROJECTS } from '@/data/projects';
import { Laptop, MobileScreen, Phone, Shot, WebScreen } from './Devices';
import { useTilt } from './motion';

const FILTERS = ['all', 'mobile', 'web', 'saas'];
const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' };

function ProjectRow({ project: p, shots, index, hidden }) {
  const { t, lang } = useLanguage();
  const txt = p[lang];
  const stageRef = useRef(null);
  const rigRef = useRef(null);
  useTilt(stageRef, rigRef);

  return (
    <article className={`proj rv${index % 2 ? ' alt' : ''}`} hidden={hidden}>
      <div className="pstage" ref={stageRef}>
        <div className="rig" ref={rigRef}>
          <Laptop url={p.url} label={t.projects.desktop}>
            {shots.desktop
              ? <Shot src={shots.desktop} alt={`${p.name} : ${t.projects.desktop.toLowerCase()}`} sizes="(max-width: 900px) 90vw, 45vw" />
              : <WebScreen project={p} />}
          </Laptop>
          <Phone>
            <div className={`scr ${p.app ? 'light' : 'dark'}`}>
              {shots.mobile
                ? <Shot src={shots.mobile} alt={`${p.name} : ${(p.app ? t.projects.app : t.projects.mobile).toLowerCase()}`} sizes="180px" />
                : <MobileScreen project={p} light={p.app} />}
            </div>
          </Phone>
          <span className="vlab" style={{ right: 0 }}>{p.app ? t.projects.app : t.projects.mobile}</span>
        </div>
      </div>

      <div>
        <span className="pk" style={{ color: p.color }}>{txt.kicker}</span>
        <h3>{p.name}</h3>
        <p>{txt.desc}</p>
        <div className="tech">{p.tech.map((x) => <span key={x}>{x}</span>)}</div>
        <div className="links">
          {p.links.map((l, j) => (
            <a key={l.href} className={`btn ${j ? 'g' : 'p'}`} href={l.href} {...EXTERNAL}>{l[lang]} ↗</a>
          ))}
          {p.offline && <span className="off">{t.projects.offline}</span>}
          {p.paused && <span className="off">{t.projects.paused}</span>}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ captures }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const missing = PROJECTS.some((p) => !p.offline && !p.paused && (!captures[p.slug]?.desktop || !captures[p.slug]?.mobile));

  const choose = (f) => {
    setFilter(f);
    // les projets réaffichés par un filtre apparaissent sans attendre le scroll
    document.querySelectorAll('.proj.rv').forEach((el) => el.classList.add('in'));
  };

  return (
    <section id="projets" className="band projects-band">
      <div className="wrap">
        <div className="head rv">
          <div>
            <span className="tag">{t.projects.tag}</span>
            <h2 style={{ marginTop: 12 }}>{t.projects.title[0]} <em>{t.projects.title[1]}</em></h2>
            <span className="uline" />
          </div>
          <p>{t.projects.intro}</p>
        </div>

        <div className="filters rv" role="group" aria-label={t.projects.filtersLabel}>
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)}>{t.projects.filters[f]}</button>
          ))}
        </div>

        <div>
          {PROJECTS.map((p, i) => (
            <ProjectRow
              key={p.slug}
              project={p}
              shots={captures[p.slug] || {}}
              index={i}
              hidden={filter !== 'all' && !p.cat.includes(filter)}
            />
          ))}
        </div>

        {missing && <p className="note">{t.projects.simplified}</p>}
      </div>
    </section>
  );
}
