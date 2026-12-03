'use client';
import { useLanguage } from '@/context/LanguageContext';
import { CONTACT, CV_URL } from '@/data/projects';

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' };

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="band">
      <div className="wrap">
        <div className="cbox rv">
          <span className="tag"><span className="dot" />{t.contact.tag}</span>
          <h2>{t.contact.title[0]}<br /><em>{t.contact.title[1]}</em></h2>
          <div className="cinfo">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <span>{t.contact.location}</span>
          </div>
          <div className="cta">
            <a className="btn p" href={CONTACT.github} {...EXTERNAL}>GitHub</a>
            <a className="btn g" href={CONTACT.linkedin} {...EXTERNAL}>LinkedIn</a>
            <a className="btn g" href={CV_URL} {...EXTERNAL}>{t.contact.cv}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© 2026 Honorine GABIAM</span>
        <span>{t.footer.made}</span>
      </div>
    </footer>
  );
}
