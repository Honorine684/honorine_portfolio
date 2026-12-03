import Image from 'next/image';

// ---------- Écrans simplifiés (repris de la maquette) ----------
function Rows({ n, light }) {
  return (
    <div className="rows">
      {Array.from({ length: n }, (_, i) => (
        <div className="r" key={i}>
          <i style={{ background: light ? '#d9d6cf' : '#232733' }} />
          <div><b /><em /></div>
        </div>
      ))}
    </div>
  );
}

export function WebScreen({ project }) {
  return (
    <div className="feed">
      <div className="ui">
        <div className="uh"><i style={{ background: project.color }} />{project.name.toUpperCase()}</div>
        <div className="hb" style={{ background: `linear-gradient(120deg, ${project.color}, #1b1e27)`, height: 110 }}><s /></div>
        <div className="cols">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
        <Rows n={4} />
        <div className="cols">{Array.from({ length: 3 }, (_, i) => <i key={i} />)}</div>
      </div>
    </div>
  );
}

export function MobileScreen({ project, light }) {
  return (
    <div className="feed" style={{ animationDelay: '-3s' }}>
      <div className={`ui ${light ? 'light' : ''}`} style={{ paddingTop: 22, minHeight: '200%' }}>
        <div className="uh" style={{ color: light ? '#15171c' : '#eef0f4' }}>
          <i style={{ background: project.color }} />
          {project.name.split(' ')[0].toUpperCase()}
        </div>
        <div className="hb" style={{ background: `linear-gradient(140deg, ${project.color}, ${light ? '#cfcac0' : '#1b1e27'})` }}><s /></div>
        <Rows n={7} light={light} />
      </div>
    </div>
  );
}

// ---------- Vraie capture ----------
export function Shot({ src, alt, sizes, priority }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="shot" priority={priority} />;
}

// ---------- Appareils ----------
export function Laptop({ url, children, label }) {
  return (
    <div className="laptop">
      <div className="lscreen">
        <div className="bbar"><i /><i /><i /><u>{url}</u></div>
        <div className="scr web">{children}</div>
      </div>
      <div className="lbase" />
      {label && <span className="vlab" style={{ left: 0 }}>{label}</span>}
    </div>
  );
}

export function Phone({ children }) {
  return <div className="phone">{children}</div>;
}
