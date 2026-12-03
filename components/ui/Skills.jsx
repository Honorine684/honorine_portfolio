'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import TechChips from '../canvas/TechChips';
import { useLanguage } from '@/context/LanguageContext';

import { SKILL_GROUPS } from '@/data/projects';

export default function Skills() {
  const { t, lang } = useLanguage();

  return (
    <section id="skills" className="py-24 w-full bg-transparent relative overflow-hidden min-h-screen">
      
      {/* Titre - HARMONISÉ */}
      <div className="text-center mb-8 relative z-10 px-4">
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white">
          {t.skills.title} <span className="text-brand-primary">{t.skills.title_highlight}</span>
        </h2>
        <p className="text-sm md:text-base text-slate-400 mt-4 max-w-2xl mx-auto">
          {t.skills.subtitle}
        </p>
      </div>

      {/* Zone 3D */}
      <div className="h-[500px] md:h-[600px] w-full cursor-grab active:cursor-grabbing relative z-0">
        <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
            <fog attach="fog" args={['#050505', 10, 30]} />
            <TechChips />
            <OrbitControls 
                enableZoom={false} 
                enablePan={false} 
                autoRotate
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 1.8} 
            />
        </Canvas>
      </div>

      {/* LISTE STATIQUE - HARMONISÉ */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8 relative z-10">
        <div className="text-center text-[10px] md:text-xs text-slate-500 font-mono mb-6">
            {t.skills.list_title}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((group, index) => (
                <motion.div
                    key={group.key}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className={`p-5 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm hover:border-brand-primary/40 transition ${group.key === 'mobile' ? 'border-brand-primary/40 lg:col-span-2' : ''}`}
                >
                    <h3 className="font-display text-sm font-bold text-brand-primary tracking-widest uppercase mb-3">
                        {group[lang].label}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {group[lang].items.map((skill) => (
                            <span
                                key={skill}
                                className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs md:text-sm font-medium text-slate-300 hover:border-brand-primary hover:text-brand-primary transition cursor-default"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
      </div>

    </section>
  );
}