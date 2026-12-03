"use client";
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Smartphone, Globe, Eye, X, Apple, Play, CheckCircle2 } from "lucide-react";
import { useLanguage } from '@/context/LanguageContext';
import { FEATURED_PROJECT, PROJECTS, OTHER_PROJECTS } from '@/data/projects';

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" };

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function initialsOf(title) {
  return title
    .replace(/\.[a-z]+$/i, '')
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

// --- VISUEL DE REMPLACEMENT (quand aucune capture n'est fournie) ---
function ProjectPlaceholder({ title, icon: Icon = Globe }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-primary/20 via-[#0d1512] to-black">
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <span className="relative font-display text-3xl font-black text-brand-primary/90 tracking-wider">
        {initialsOf(title)}
      </span>
      <span className="relative flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
        <Icon size={12} />
        {title}
      </span>
    </div>
  );
}

// --- MODALE (LIGHTBOX) ---
function ImageModal({ image, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
    >
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="absolute top-6 right-6 p-3 bg-white/10 rounded-full text-white hover:bg-white hover:text-black transition-colors z-50"
      >
        <X size={24} />
      </button>
      <div className="relative w-full max-w-5xl h-[85vh]">
        <Image
          src={image}
          alt="Aperçu du projet"
          fill
          className="object-contain"
          sizes="100vw"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    </motion.div>
  );
}

function Tags({ tags }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-[10px] md:text-[11px] font-mono text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded border border-brand-primary/20"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

// --- BOUTON STORE ---
function StoreButton({ href, icon: Icon, small, label }) {
  return (
    <a
      href={href}
      {...EXTERNAL}
      className="inline-flex items-center gap-3 px-4 py-2.5 bg-black border border-white/25 rounded-xl text-white hover:border-brand-primary hover:shadow-[0_0_15px_rgba(0,229,153,0.3)] transition min-w-[170px]"
    >
      <Icon size={24} className="shrink-0" />
      <span className="flex flex-col leading-tight text-left">
        <span className="text-[10px] text-slate-400">{small}</span>
        <span className="text-sm font-bold">{label}</span>
      </span>
    </a>
  );
}

// --- APPLICATION PUBLIÉE (carte mise en avant) ---
function FeaturedProject({ lang, t, onOpenImage }) {
  const p = FEATURED_PROJECT;
  const txt = p[lang];

  return (
    <motion.article
      {...fadeIn}
      transition={{ duration: 0.5 }}
      className="relative mb-12 rounded-2xl border border-brand-primary/40 bg-gradient-to-br from-brand-primary/10 via-white/[0.03] to-transparent overflow-hidden shadow-[0_0_40px_rgba(0,229,153,0.08)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {/* Visuel */}
        <div className={`relative overflow-hidden md:h-auto md:min-h-[340px] ${p.image ? 'h-80' : 'h-44'}`}>
          {p.image ? (
            <div className="absolute inset-0 flex items-center justify-center p-6 bg-gradient-to-br from-brand-primary/20 via-[#0d1512] to-black">
              <button
                type="button"
                onClick={() => onOpenImage(p.image)}
                aria-label={t.projects.zoom}
                title={t.projects.zoom}
                className="relative h-full max-h-[420px] aspect-[9/19] rounded-[1.6rem] border-[5px] border-neutral-800 overflow-hidden shadow-[0_0_40px_rgba(0,229,153,0.25)] cursor-zoom-in hover:scale-[1.02] transition-transform"
              >
                <Image src={p.image} alt={`${p.title} : capture de l'application`} fill className="object-cover object-top" sizes="240px" />
              </button>
            </div>
          ) : (
            <ProjectPlaceholder title={p.title} icon={Smartphone} />
          )}
        </div>

        {/* Contenu */}
        <div className="p-5 md:p-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-brand-primary text-black text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-full tracking-wider">
              <Smartphone size={12} />
              {t.projects.featured_label}
            </span>
            <span className="text-[11px] md:text-xs font-mono text-slate-400">
              {txt.category} · {p.year}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white">{p.title}</h3>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">{txt.desc}</p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {txt.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs md:text-sm text-slate-300">
                <CheckCircle2 size={16} className="text-brand-primary shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <Tags tags={p.tags} />

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <StoreButton href={p.appStore} icon={Apple} small={t.projects.app_store_small} label="App Store" />
            <StoreButton href={p.playStore} icon={Play} small={t.projects.play_store_small} label="Google Play" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// --- CARTE PROJET ---
function ProjectCard({ project, lang, t, index, onOpenImage }) {
  const txt = project[lang];

  return (
    <motion.article
      {...fadeIn}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-brand-primary/50 transition-all duration-300 flex flex-col h-full hover:shadow-[0_0_20px_rgba(0,229,153,0.15)] hover:-translate-y-1"
    >
      {/* VISUEL */}
      <div className={`relative w-full overflow-hidden shrink-0 ${project.image ? 'h-44' : 'h-32 sm:h-44'}`}>
        {project.image && project.imageType === 'mobile' ? (
          <div className="absolute inset-0 flex justify-center bg-gradient-to-br from-brand-primary/20 via-[#0d1512] to-black">
            <button
              type="button"
              onClick={() => onOpenImage(project.image)}
              aria-label={t.projects.zoom}
              title={t.projects.zoom}
              className="absolute top-5 w-[130px] aspect-[9/19] rounded-[1.2rem] border-4 border-neutral-800 overflow-hidden shadow-[0_0_30px_rgba(0,229,153,0.25)] cursor-zoom-in transition-transform duration-500 group-hover:-translate-y-2"
            >
              <Image src={project.image} alt={project.title} fill className="object-cover object-top" sizes="130px" />
            </button>
          </div>
        ) : project.image ? (
          <>
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <button
              type="button"
              onClick={() => onOpenImage(project.image)}
              aria-label={t.projects.zoom}
              title={t.projects.zoom}
              className="absolute bottom-2 right-2 z-20 p-2 bg-black/80 text-white rounded-full border border-white/20 hover:bg-brand-primary hover:text-black transition"
            >
              <Eye size={16} />
            </button>
          </>
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}
        <div className="absolute top-2 left-2 z-20 bg-black/80 backdrop-blur-sm border border-white/10 px-2 py-1 rounded text-[10px] font-bold text-brand-primary uppercase tracking-wider">
          {txt.category}
        </div>
      </div>

      {/* CONTENU */}
      <div className="p-4 flex flex-col flex-grow gap-3 bg-[#0a0a0a]">
        <h3 className="text-base md:text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{txt.desc}</p>
        <div className="mt-auto pt-3 border-t border-white/5 flex flex-col gap-3">
          <Tags tags={project.tags} />
          {project.offline ? (
            <span className="inline-flex items-center gap-1.5 text-xs md:text-sm text-slate-500">
              <Globe size={14} />
              {t.projects.offline}
            </span>
          ) : (
            <a
              href={project.link}
              {...EXTERNAL}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-white hover:text-brand-primary transition w-fit"
            >
              <ExternalLink size={14} />
              {t.projects.visit}
              <span className="font-mono font-normal text-slate-500">{domainOf(project.link)}</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// --- SECTION PRINCIPALE ---
export default function Projects() {
  const { t, lang } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <section id="projets" className="py-20 w-full bg-transparent relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          <motion.div {...fadeIn} transition={{ duration: 0.5 }} className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
                {t.projects.title} <span className="text-brand-primary">{t.projects.title_highlight}</span>
              </h2>
              <div className="h-1 w-16 bg-brand-primary mt-2 rounded-full" />
            </div>
            <p className="text-slate-500 text-xs md:text-sm font-mono md:text-right">
              {t.projects.subtitle}
            </p>
          </motion.div>

          <FeaturedProject lang={lang} t={t} onOpenImage={setSelectedImage} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                lang={lang}
                t={t}
                index={index}
                onOpenImage={setSelectedImage}
              />
            ))}
          </div>

          {/* AUTRES PROJETS */}
          <motion.div {...fadeIn} transition={{ duration: 0.5 }} className="mt-16">
            <h3 className="text-lg md:text-xl font-bold font-display text-white">
              {t.projects.other_title}
            </h3>
            <p className="text-slate-500 text-xs md:text-sm mt-1 mb-5">{t.projects.other_subtitle}</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {OTHER_PROJECTS.map((p) => (
                <li key={p.title} className="flex flex-col gap-2 p-4 bg-white/[0.03] border border-white/10 rounded-lg">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold text-white text-sm">{p.title}</span>
                    {p.link ? (
                      <a
                        href={p.link}
                        {...EXTERNAL}
                        className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-brand-primary transition shrink-0"
                      >
                        <ExternalLink size={12} />
                        {t.projects.visit}
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-600 shrink-0">{t.projects.no_link}</span>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs">{p[lang].desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <span key={tag} className="text-[10px] text-slate-500 font-mono bg-white/5 px-2 py-0.5 rounded border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="text-center mt-12">
            <a
              href="https://github.com/Honorine684"
              {...EXTERNAL}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:bg-brand-primary hover:text-black hover:border-brand-primary text-white rounded-lg font-bold transition-all duration-300 group text-sm"
            >
              <Github size={18} className="group-hover:rotate-12 transition-transform" />
              {t.projects.btn_github}
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
