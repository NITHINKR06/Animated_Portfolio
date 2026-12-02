/**
 * @component SystemScene
 * @description Scene 03: SYSTEM — Clean Technical Skills Showcase
 * Stylized in Warm Ivory (#F4F1EA) × Charcoal Ink (#141414) × Vermilion (#D93829).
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
      className="relative min-h-screen w-full bg-[#F4F1EA] text-[#141414] py-24 px-6 md:px-16 border-t border-[rgba(20,20,20,0.08)] flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl tracking-tighter uppercase text-[#141414]">
              TECHNICAL <span className="text-[#D93829]">SKILLS</span>.
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#5E5A54] max-w-xl mt-3">
              Core languages, frameworks, infrastructure, and security tools used across production systems.
            </p>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="flex flex-wrap gap-1.5 border border-[rgba(20,20,20,0.12)] bg-white p-1.5 font-mono text-xs rounded-lg">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const Icon = categoryIcons[cat] || Cpu;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-md transition-colors uppercase flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#D93829] text-white font-bold shadow-sm'
                      : 'text-[#5E5A54] hover:text-[#141414]'
                  }`}
                >
                  {cat !== 'ALL' && (
                    <Icon
                      size={12}
                      className={isActive ? 'text-white' : 'text-[#D93829]'}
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
            {visibleSkills.map((skill) => (
              <a
                key={`${skill.category}-${skill.name}`}
                href={skill.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative border border-[rgba(20,20,20,0.08)] bg-white rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-[#D93829]/50 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,20,20,0.08)] transition-all duration-200"
              >
                <ArrowUpRight
                  size={12}
                  className="absolute top-3 right-3 text-[#5E5A54]/40 group-hover:text-[#D93829] transition-colors"
                />

                <div className="w-10 h-10 flex items-center justify-center">
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    loading="lazy"
                    decoding="async"
                    className="w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-110"
                  />
                </div>

                <div className="text-center">
                  <span className="font-mono text-xs font-medium text-[#141414] group-hover:text-[#D93829] transition-colors block">
                    {skill.name}
                  </span>
                  {activeCategory === 'ALL' && (
                    <span className="font-mono text-[10px] text-[#5E5A54]/80 uppercase tracking-wider block mt-0.5">
                      {skill.category}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
