'use client';
import { useLanguage } from '@/context/LanguageContext';

export default function Header() {
  const { t, toggleLang } = useLanguage();
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href="#top">HONORINE<b>.</b></a>
        <nav className="site-nav">
          <a href="#projets">{t.nav.projects}</a>
          <a href="#parcours">{t.nav.journey}</a>
          <a href="#stack" className="hidem">{t.nav.stack}</a>
          <a href="#contact" className="hidem">{t.nav.contact}</a>
          <button type="button" className="lang" onClick={toggleLang} aria-label={t.nav.langLabel}>{t.nav.lang}</button>
          <a className="btn p sm" href="#contact">{t.nav.cta}</a>
        </nav>
      </div>
    </header>
  );
}
