/**
 * @component ProjectsScene
 * @description Scene 06: SHIPPED SYSTEMS — Interactive 3D Engineering Dossier Ring-Binder
 * Stylized in Warm Ivory (#F4F1EA) × Warm Parchment (#ECE8DF) × Charcoal Ink (#141414) × Vermilion (#D93829).
 *
 * Features:
 * - Brushed metallic front cover with die-cut window & 6 split 3D metal rings
 * - Frosted translucent vellum dividers with clickable right-edge index tabs
 * - Dual-face cotton paper project spreads (Visual + Details / Engineering Impact KPI)
 * - Smooth scroll-scrubbed, drag-to-flip, tab-jump, and full 21-project archive drawer
 */
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { portfolioData } from '../../data';
import type { Project } from '../../data';
import { SectionTransition } from '../SectionTransition';
import { ProjectBinder } from './projects/ProjectBinder';
import { TerminalArchivePanel } from './train/TerminalArchivePanel';

interface ProjectsSceneProps {
  onProjectClick: (project: Project) => void;
}

export function ProjectsScene({ onProjectClick }: ProjectsSceneProps) {
  const allProjects = portfolioData.projects;
  const [showTerminalArchive, setShowTerminalArchive] = useState<boolean>(false);

  const handleSkipToCertifications = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent('lenis-scroll-to', {
        detail: { target: '#certification', duration: 1.4 },
      }),
    );
    const certEl = document.getElementById('certification');
    if (certEl) {
      certEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <section
      id="projects"
      className="relative w-full bg-[#ECE8DF] text-[#141414]"
    >
      {/* Seamless organic ribbon transition from Education (#F4F1EA) into Projects (#ECE8DF) */}
      <SectionTransition
        from="#F4F1EA"
        to="#ECE8DF"
        variant="ribbon-wave"
        items={[
          'SHIPPED SYSTEMS',
          'SECURITY PLATFORMS',
          'DISTRIBUTED ARCHITECTURES',
        ]}
      />

      {/* Section Intro Header */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 pt-16 md:pt-24 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D93829] block mb-2">
            CASE DOSSIER // 01 – 06
          </span>
          <h2
            className="font-black text-5xl sm:text-7xl md:text-8xl tracking-[-0.02em] uppercase text-[#141414] leading-[0.86]"
            style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
          >
            SHIPPED <span className="text-[#D93829]">SYSTEMS</span>.
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#5E5A54] max-w-xl mt-4 leading-relaxed">
            Production platforms, security engines, and distributed tools—scroll or drag to flip
            through the dossier, or jump straight to any tab.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTerminalArchive((prev) => !prev)}
          className="self-start md:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[rgba(20,20,20,0.16)] bg-white/85 hover:bg-[#141414] hover:text-[#F4F1EA] text-[#141414] font-mono text-xs uppercase tracking-wider transition-colors"
        >
          <Layers size={14} className="text-[#D93829]" />
          <span>{showTerminalArchive ? 'Back to 3D Binder' : `All Projects (${allProjects.length})`}</span>
        </button>
      </div>

      {/* Main Content: 3D Ring-Binder Showcase OR Full Searchable 21-Project Archive */}
      <AnimatePresence mode="wait">
        {showTerminalArchive ? (
          <motion.div
            key="terminal-archive"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="w-full py-12 px-4 sm:px-8 lg:px-12"
          >
            <TerminalArchivePanel
              projects={allProjects}
              onProjectClick={onProjectClick}
              onReturnToTrain={() => setShowTerminalArchive(false)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="ring-binder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ProjectBinder
              projects={allProjects}
              allCount={allProjects.length}
              onProjectClick={onProjectClick}
              onOpenArchive={() => setShowTerminalArchive(true)}
              onSkipSection={handleSkipToCertifications}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Seamless organic wave transition out into Certification (#F4F1EA) */}
      <SectionTransition from="#ECE8DF" to="#F4F1EA" variant="wave" />
    </section>
  );
}
