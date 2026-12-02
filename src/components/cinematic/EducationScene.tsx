/**
 * @component EducationScene
 * @description Scene 05: ACADEMIC RESEARCH — Educational Path & Foundations
 * Stylized in Warm Ivory (#F4F1EA) × Charcoal Ink (#141414) × Vermilion (#D93829).
 *
 * @author Nithin K R (https://github.com/NITHINKR06)
 * @license Attribution required
 */
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { portfolioData } from '../../data';

export function EducationScene() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="relative min-h-screen w-full bg-[#F4F1EA] text-[#141414] py-24 px-6 md:px-16 border-t border-[rgba(20,20,20,0.08)]"
    >
      {/* SECTION IDENTIFIER HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 max-w-6xl mx-auto">
        <div>
          <h2 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl tracking-tighter uppercase text-[#141414]">
            EDUCATIONAL <span className="text-[#D93829]">JOURNEY</span>.
          </h2>
        </div>
        <p className="font-mono text-xs sm:text-sm text-[#5E5A54] max-w-md">
          Advanced cybersecurity research, network protocol analysis, and computer science engineering foundations.
        </p>
      </div>

      {/* EDUCATION CARDS GRID */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {education.map((edu, index) => (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group relative border border-[rgba(20,20,20,0.1)] bg-white rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D93829]/60 hover:shadow-[0_14px_34px_rgba(20,20,20,0.08)] transition-all duration-300"
          >
            {/* Campus Background Image Banner */}
            {edu.image && (
              <div className="relative h-48 w-full overflow-hidden bg-[#ECE8DF] border-b border-[rgba(20,20,20,0.08)]">
                <img
                  src={edu.image}
                  alt={edu.institution}
                  className="w-full h-full object-cover object-center grayscale contrast-110 opacity-75 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700 ease-out"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md border border-[rgba(20,20,20,0.12)] rounded-full font-mono text-[11px] text-[#141414] flex items-center gap-1.5">
                  <Calendar size={12} className="text-[#D93829]" />
                  <span>{edu.period}</span>
                </div>
              </div>
            )}

            {/* Content Body */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#D93829] uppercase tracking-wider mb-2 font-semibold">
                  <GraduationCap size={14} className="text-[#D93829]" />
                  <span>{edu.degree}</span>
                </div>

                <h3 className="font-heading font-bold text-2xl text-[#141414] tracking-tight uppercase group-hover:text-[#D93829] transition-colors mb-4">
                  {edu.institution}
                </h3>

                <p className="font-mono text-xs text-[#5E5A54] leading-relaxed mb-6 border-l border-[rgba(20,20,20,0.14)] pl-3">
                  {edu.description}
                </p>
              </div>

              {/* Research & Discipline Highlights */}
              <div className="pt-4 border-t border-[rgba(20,20,20,0.08)] flex flex-wrap gap-2">
                {index === 0 ? (
                  <>
                    <span className="px-2.5 py-1 bg-[#F4F1EA] border border-[rgba(20,20,20,0.08)] rounded-md font-mono text-[10px] text-[#141414]/85">
                      Ethical Hacking
                    </span>
                    <span className="px-2.5 py-1 bg-[#F4F1EA] border border-[rgba(20,20,20,0.08)] rounded-md font-mono text-[10px] text-[#141414]/85">
                      Network Security
                    </span>
                    <span className="px-2.5 py-1 bg-[#F4F1EA] border border-[rgba(20,20,20,0.08)] rounded-md font-mono text-[10px] text-[#141414]/85">
                      Cryptographic Protocols
                    </span>
                  </>
                ) : (
                  <>
                    <span className="px-2.5 py-1 bg-[#F4F1EA] border border-[rgba(20,20,20,0.08)] rounded-md font-mono text-[10px] text-[#141414]/85">
                      Full Stack Systems
                    </span>
                    <span className="px-2.5 py-1 bg-[#F4F1EA] border border-[rgba(20,20,20,0.08)] rounded-md font-mono text-[10px] text-[#141414]/85">
                      Algorithms &amp; Data Structures
                    </span>
                    <span className="px-2.5 py-1 bg-[#F4F1EA] border border-[rgba(20,20,20,0.08)] rounded-md font-mono text-[10px] text-[#141414]/85">
                      Distributed Databases
                    </span>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
