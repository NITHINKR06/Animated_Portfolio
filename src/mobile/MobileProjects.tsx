import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Layers, ChevronDown } from 'lucide-react';
import { portfolioData, type Project } from '../data';
import { BinderProjectPlate } from '../components/cinematic/projects/ProjectBinderPlates';
import { getBinderMeta } from '../components/cinematic/projects/binderMeta';
import '../components/cinematic/projects/binder.css';

interface MobileProjectsProps {
  onProjectClick: (project: Project) => void;
}

export function MobileProjects({ onProjectClick }: MobileProjectsProps) {
  const { projects } = portfolioData;
  const flagshipProjects = projects.slice(0, 6);
  const [viewMode, setViewMode] = useState<'dossier' | 'all'>('dossier');
  const [activeIdx, setActiveIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeProject = flagshipProjects[activeIdx] || flagshipProjects[0];
  const activeMeta = getBinderMeta(activeProject.id, activeIdx);
  const visibleProjects = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  return (
    <section
      id="projects"
      className="relative w-full bg-[#ECE8DF] text-[#141414] py-16 px-4"
    >
      {/* Section Header */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#D93829] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#5E5A54]">
              CASE DOSSIER · 01–06
            </span>
          </div>
          <h2
            className="font-black text-4xl tracking-tight uppercase text-[#141414] leading-[0.88]"
            style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
          >
            SHIPPED <span className="text-[#D93829]">SYSTEMS</span>.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setViewMode((m) => (m === 'dossier' ? 'all' : 'dossier'))}
          className="mobile-touch-target px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider border border-[rgba(20,20,20,0.16)] bg-white text-[#141414] flex items-center gap-1.5"
        >
          <Layers size={12} className="text-[#D93829]" />
          <span>{viewMode === 'dossier' ? `All (${projects.length})` : 'Dossier'}</span>
        </button>
      </div>

      {viewMode === 'dossier' ? (
        <div>
          {/* Binder Tab Switcher */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none mobile-horizontal-scroll">
            {flagshipProjects.map((proj, idx) => {
              const meta = getBinderMeta(proj.id, idx);
              const isActive = idx === activeIdx;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-t-xl rounded-b-md font-mono text-xs transition-all border ${
                    isActive
                      ? 'bg-[#F4F0E7] text-[#141414] border-[rgba(20,20,20,0.2)] font-bold shadow-sm'
                      : 'bg-white/55 text-[#5E5A54] border-[rgba(20,20,20,0.08)]'
                  }`}
                >
                  <span className="text-[#D93829] mr-1.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {meta.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Cotton Paper Dossier Page */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.id}
              initial={{ opacity: 0, rotateY: -8, x: 10 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 8, x: -10 }}
              transition={{ duration: 0.25 }}
              className="relative rounded-2xl bg-[#F4F0E7] border border-[rgba(20,20,20,0.14)] shadow-[0_14px_34px_rgba(20,20,20,0.1)] p-5 pl-8 overflow-hidden"
            >
              {/* Punched spine holes on left edge */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-6 bottom-6 flex flex-col justify-between pointer-events-none"
              >
                {[0, 1, 2, 3, 4, 5].map((hole) => (
                  <span
                    key={hole}
                    className="w-2.5 h-2.5 rounded-full bg-[#ECE8DF] border border-[rgba(20,20,20,0.18)] shadow-inner"
                  />
                ))}
              </div>

              {/* Visual Plate */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[rgba(20,20,20,0.12)] bg-[#EAE5DA] mb-3" style={{ containerType: 'inline-size', ['--k' as string]: 'calc(100cqw / 956)' }}>
                <BinderProjectPlate id={activeProject.id} />
              </div>

              <p className="font-mono text-[10px] text-[#5E5A54] mb-4">
                {activeMeta.figureCaption}
              </p>

              {/* Title + KPI */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3
                  className="font-black uppercase text-2xl text-[#141414] leading-[0.92]"
                  style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
                >
                  {activeMeta.shortTitle}
                </h3>
                <div className="flex-shrink-0 text-right">
                  <div
                    className="font-black text-2xl leading-none text-[#D93829]"
                    style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
                  >
                    {activeMeta.kpi}
                  </div>
                </div>
              </div>

              <p className="font-mono text-[11px] text-[#5E5A54] mb-4 leading-relaxed">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {activeProject.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-full font-mono text-[10px] bg-white/80 text-[#141414] border border-[rgba(20,20,20,0.1)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[rgba(20,20,20,0.1)]">
                <button
                  type="button"
                  onClick={() => onProjectClick(activeProject)}
                  className="mobile-touch-target inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-[#F4F1EA] font-mono text-xs font-semibold"
                >
                  <span className="text-[#D93829]">→</span>
                  <span>Inspect Case</span>
                </button>

                <div className="flex items-center gap-2">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live site for ${activeProject.title}`}
                      className="mobile-touch-target w-9 h-9 rounded-full bg-white border border-[rgba(20,20,20,0.14)] text-[#141414]"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub for ${activeProject.title}`}
                      className="mobile-touch-target w-9 h-9 rounded-full bg-white border border-[rgba(20,20,20,0.14)] text-[#141414]"
                    >
                      <Github size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      ) : (
        /* Full 21-Project Progressive List */
        <div className="space-y-4">
          {visibleProjects.map((project) => {
            const hasImage = project.thumbnail && !failedImages[project.id];
            return (
              <article
                key={project.id}
                className="mobile-card overflow-hidden bg-white border border-[rgba(20,20,20,0.1)] rounded-2xl shadow-sm p-5"
              >
                {hasImage && (
                  <div className="relative w-full h-36 bg-[#ECE8DF] rounded-xl overflow-hidden mb-3">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                    />
                  </div>
                )}
                <h3 className="font-heading font-bold text-lg text-[#141414] mb-1.5">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#5E5A54] line-clamp-2 mb-3">
                  {project.description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-[rgba(20,20,20,0.08)]">
                  <button
                    type="button"
                    onClick={() => onProjectClick(project)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#D93829]"
                  >
                    <span>Inspect Case</span>
                    <ArrowUpRight size={13} />
                  </button>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5E5A54] hover:text-[#141414]"
                      >
                        <Github size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D93829]"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 4, projects.length))}
              className="w-full py-3 rounded-xl border border-[rgba(20,20,20,0.16)] bg-white font-mono text-xs uppercase tracking-wider text-[#141414] flex items-center justify-center gap-2"
            >
              <span>Load More ({projects.length - visibleCount} remaining)</span>
              <ChevronDown size={14} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
