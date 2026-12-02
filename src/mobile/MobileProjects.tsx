import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ChevronRight,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { Project } from '../data';

interface MobileProjectsProps {
  onProjectClick?: (project: Project) => void;
}

export function MobileProjects({ onProjectClick }: MobileProjectsProps) {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<'all' | 'high'>('all');
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    filter === 'high' ? projects.filter((p) => p.priority === 'high') : projects;

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleFilterChange = (newFilter: 'all' | 'high') => {
    setFilter(newFilter);
    setVisibleCount(4);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, filteredProjects.length));
  };

  return (
    <section
      id="projects"
      className="relative w-full bg-[#F4F1EA] text-[#141414] py-16 px-4 border-t border-[rgba(20,20,20,0.08)]"
    >
      {/* Section Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#D93829] animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#5E5A54]">
            SYSTEM 06 · DEPLOYMENTS
          </span>
        </div>
        <div className="flex items-end justify-between">
          <h2 className="font-heading font-black text-3xl tracking-tight uppercase text-[#141414]">
            FEATURED <span className="text-[#D93829]">PROJECTS</span>.
          </h2>
        </div>
        <p className="font-mono text-xs text-[#5E5A54] mt-2 leading-relaxed">
          Production systems, security analyzers, and high-concurrency microservices.
        </p>
      </div>

      {/* Filter Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => handleFilterChange('all')}
          className={`mobile-touch-target px-4 py-1.5 rounded-full text-xs font-mono border transition-all ${
            filter === 'all'
              ? 'bg-[#D93829] text-white border-[#D93829]'
              : 'bg-white text-[#5E5A54] border-[rgba(20,20,20,0.12)]'
          }`}
        >
          All ({projects.length})
        </button>
        <button
          type="button"
          onClick={() => handleFilterChange('high')}
          className={`mobile-touch-target px-4 py-1.5 rounded-full text-xs font-mono border transition-all ${
            filter === 'high'
              ? 'bg-[#D93829] text-white border-[#D93829]'
              : 'bg-white text-[#5E5A54] border-[rgba(20,20,20,0.12)]'
          }`}
        >
          Flagship Only
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {visibleProjects.map((project, index) => {
          const hasImage = project.thumbnail && !failedImages[project.id];

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: (index % 4) * 0.06 }}
              className="mobile-card overflow-hidden bg-white border border-[rgba(20,20,20,0.1)] rounded-2xl shadow-sm"
            >
              {/* Optional Thumbnail Image */}
              {hasImage && (
                <div className="relative w-full h-44 bg-[#ECE8DF] overflow-hidden border-b border-[rgba(20,20,20,0.08)]">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                    onError={() => {
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }));
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" />
                  {project.priority === 'high' && (
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md font-mono text-[10px] uppercase font-bold tracking-wider bg-[#D93829] text-white">
                      Flagship
                    </span>
                  )}
                </div>
              )}

              <div className="p-5">
                {/* Status & Category */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D93829]" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#5E5A54]">
                    {project.status || 'Active'}
                  </span>
                  {!hasImage && project.priority === 'high' && (
                    <span className="ml-auto px-2 py-0.5 rounded font-mono text-[10px] uppercase bg-[#D93829]/10 text-[#D93829] border border-[#D93829]/30">
                      Flagship
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="font-heading font-bold text-xl text-[#141414] leading-snug mb-2.5">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="font-mono text-xs text-[#5E5A54] line-clamp-3 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md font-mono text-[10px] bg-[#F4F1EA] text-[#141414]/85 border border-[rgba(20,20,20,0.08)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="px-1.5 py-0.5 rounded-md font-mono text-[10px] text-[#5E5A54]">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-[rgba(20,20,20,0.08)]">
                  {onProjectClick && (
                    <button
                      type="button"
                      onClick={() => onProjectClick(project)}
                      className="mobile-touch-target flex-1 py-2 px-3 rounded-xl font-mono text-xs font-semibold bg-[#D93829] text-white border border-[#D93829] flex items-center justify-center gap-1.5 active:bg-[#B52B1E]"
                    >
                      <span>Read Specs</span>
                      <ChevronRight size={14} />
                    </button>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mobile-touch-target px-3.5 py-2 rounded-xl font-mono text-xs bg-[#F4F1EA] text-[#141414] border border-[rgba(20,20,20,0.12)] flex items-center justify-center gap-1.5"
                      aria-label="View Source Code"
                    >
                      <Github size={15} />
                      <span>Code</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mobile-touch-target px-3 py-2 rounded-xl font-mono text-xs bg-[#F4F1EA] text-[#D93829] border border-[rgba(20,20,20,0.12)] flex items-center justify-center"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Clean Centered 3-Dots Button */}
      {hasMore && (
        <div className="flex justify-center mt-8 mb-2">
          <button
            type="button"
            onClick={handleLoadMore}
            className="px-7 py-2 rounded-full border border-[rgba(20,20,20,0.18)] bg-white text-[#141414] text-sm tracking-[0.3em] font-mono hover:border-[#D93829] active:scale-95 transition-all shadow-sm"
            aria-label="Load more projects"
          >
            •••
          </button>
        </div>
      )}
    </section>
  );
}
