/**
 * @component SystemScene
 * @description Scene 03: SYSTEM — Clean Technical Skills Showcase
 * Concept: DIGITAL WORLD × EXPERIMENTAL EDITORIAL
 * Stylized in Obsidian × Burgundy × Champagne visual direction.
 *
 * @author Nithin K R (https://github.com/NITHINKR06)
 * @license Attribution required
 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Cloud, Wrench, Shield, Cpu, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data';

const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Frontend: Code2,
  Backend: Server,
  DevOps: Cloud,
  Tools: Wrench,
  Security: Shield,
};

const DARK_LOGOS = new Set(['Express.js', 'Vercel', 'GitHub', 'Framer Motion', 'TryHackMe']);

export function SystemScene() {
  const { skills } = portfolioData;
  const categories = ['ALL', ...skills.map((s) => s.category)];
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const visibleSkills =
    activeCategory === 'ALL'
      ? skills.flatMap((group) =>
          group.items.map((item) => ({ ...item, category: group.category })),
        )
      : (skills.find((g) => g.category === activeCategory)?.items || []).map((item) => ({
          ...item,
          category: activeCategory,
        }));

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full bg-[#08090B] text-[#F0EAE3] py-24 px-6 md:px-16 border-t border-[rgba(214,185,154,0.12)] flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl tracking-tighter uppercase text-[#F0EAE3]">
              TECHNICAL <span className="text-[#873653]">SKILLS</span>.
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#969099] max-w-xl mt-3">
              Core languages, frameworks, infrastructure, and security tools used across production systems.
            </p>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="flex flex-wrap gap-1.5 border border-[rgba(214,185,154,0.12)] bg-[#151116]/90 p-1.5 font-mono text-xs">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const Icon = categoryIcons[cat] || Cpu;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 transition-colors uppercase flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#5A1832] border border-[#873653] text-[#F0EAE3] font-bold shadow-[0_0_12px_rgba(135,54,83,0.35)]'
                      : 'text-[#969099] hover:text-[#F0EAE3] border border-transparent'
                  }`}
                >
                  {cat !== 'ALL' && (
                    <Icon
                      size={12}
                      className={isActive ? 'text-[#D6B99A]' : 'text-[#873653]'}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CLEAN SKILLS GRID */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {visibleSkills.map((skill) => {
              const needsInvert = DARK_LOGOS.has(skill.name);
              return (
                <a
                  key={`${skill.category}-${skill.name}`}
                  href={skill.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative border border-[rgba(214,185,154,0.12)] bg-[#151116] rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-[#873653] hover:bg-[#1a141c] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(135,54,83,0.2)] transition-all duration-200"
                >
                  <ArrowUpRight
                    size={12}
                    className="absolute top-3 right-3 text-[#969099]/40 group-hover:text-[#D6B99A] transition-colors"
                  />

                  <div className="w-10 h-10 flex items-center justify-center">
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      loading="lazy"
                      decoding="async"
                      className={`w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-110 ${
                        needsInvert ? 'brightness-0 invert opacity-90' : ''
                      }`}
                    />
                  </div>

                  <div className="text-center">
                    <span className="font-mono text-xs font-medium text-[#F0EAE3] group-hover:text-[#D6B99A] transition-colors block">
                      {skill.name}
                    </span>
                    {activeCategory === 'ALL' && (
                      <span className="font-mono text-[10px] text-[#969099]/70 uppercase tracking-wider block mt-0.5">
                        {skill.category}
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
