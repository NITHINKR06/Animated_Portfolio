/**
 * @component CertificationScene
 * @description Scene 07: ACHIEVEMENTS & CREDENTIALS — Minimalist Swiss Editorial Certifications Grid
 * Concept: DIGITAL WORLD × EXPERIMENTAL EDITORIAL
 * Stylized in Obsidian × Burgundy × Champagne visual direction.
 *
 * Design & Interaction:
 * - Centered display heading with dynamic superscript count: Certifications (N)
 * - Clean underlined category tabs (ALL / CERTIFICATIONS / HACKATHONS) + Mode dropdown
 * - 3x3 paginated grid (9 items per page) with sibling focus-dimming on hover
 * - Minimal card surface: Title, corner arrow (↳), and concise Issuer · Date · Mode line
 * - Minimalist PREV / Page / NEXT pagination & full certificate inspection modal
 *
 * @author Nithin K R (https://github.com/NITHINKR06)
 * @license Attribution required
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  X,
  ChevronDown,
  CornerDownRight,
  ExternalLink,
} from 'lucide-react';
import { portfolioData } from '../../data';

type CertificationType = (typeof portfolioData.certifications)[number];
type CertCategory = 'all' | 'industry' | 'competition';
type ModeFilter = 'all' | 'ONLINE' | 'OFFLINE';

const ITEMS_PER_PAGE = 9;

function parseCertTime(dateStr?: string): number {
  if (!dateStr) return 0;
  const trimmed = dateStr.trim();
  if (/^\d{4}$/.test(trimmed)) {
    return new Date(`${trimmed}-01-01`).getTime();
  }
  const parsed = new Date(trimmed).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

function getMode(cert: CertificationType): 'ONLINE' | 'OFFLINE' {
  if (cert.location) {
    if (cert.location.toLowerCase().includes('online')) return 'ONLINE';
    if (cert.location.toLowerCase().includes('offline')) return 'OFFLINE';
  }
  const issuer = (cert.issuer || '').toLowerCase();
  const title = (cert.title || '').toLowerCase();
  if (
    issuer.includes('oracle') ||
    issuer.includes('microsoft') ||
    issuer.includes('nptel') ||
    issuer.includes('hashgraph') ||
    title.includes('online')
  ) {
    return 'ONLINE';
  }
  return 'OFFLINE';
}

function getTypeLabel(cert: CertificationType): string {
  const title = cert.title.toLowerCase();
  if (title.includes('hackathon') || title.includes('ctf')) return 'HACKATHON';
  if (title.includes('workshop')) return 'WORKSHOP';
  if (title.includes('course')) return 'COURSE';
  if (title.includes('tech fest')) return 'TECH FEST';
  if (cert.category === 'competition') return 'COMPETITION';
  return 'CERTIFICATION';
}

export function CertificationScene() {
  const [activeCategory, setActiveCategory] = useState<CertCategory>('all');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationType | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const allCerts = [...portfolioData.certifications].sort(
    (a, b) => parseCertTime(b.date) - parseCertTime(a.date),
  );

  const filteredCerts = allCerts.filter((cert) => {
    if (activeCategory === 'competition' && cert.category !== 'competition') return false;
    if (activeCategory === 'industry' && cert.category === 'competition') return false;
    if (modeFilter !== 'all' && getMode(cert) !== modeFilter) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filteredCerts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCerts = filteredCerts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const handleCategoryChange = (cat: CertCategory) => {
    setActiveCategory(cat);
    setCurrentPage(1);
    setHoveredKey(null);
  };

  const handleModeChange = (mode: ModeFilter) => {
    setModeFilter(mode);
    setModeMenuOpen(false);
    setCurrentPage(1);
    setHoveredKey(null);
  };

  // Close mode dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setModeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Modal Escape key and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        setModeMenuOpen(false);
      }
    };
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certification"
      className="relative min-h-screen w-full bg-[#08090B] text-[#F0EAE3] py-24 px-6 md:px-16 border-t border-[rgba(214,185,154,0.12)] flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* CENTERED DISPLAY HEADING WITH SUPERSCRIPT COUNT */}
        <div className="text-center mb-14">
          <h2 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#F0EAE3] inline-flex items-start justify-center">
            <span>Certifications</span>
            <sup className="ml-1.5 mt-1 text-base sm:text-xl font-bold text-[#D6B99A] tracking-normal">
              ({filteredCerts.length})
            </sup>
          </h2>
        </div>

        {/* MINIMALIST FILTER BAR (UNDERLINED TABS + DROPDOWN) */}
        <div className="max-w-3xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] sm:text-xs tracking-widest uppercase">
          {/* Category Tabs */}
          <div className="flex items-center gap-6 sm:gap-8">
            {(
              [
                { id: 'all', label: 'ALL' },
                { id: 'industry', label: 'CERTIFICATIONS' },
                { id: 'competition', label: 'HACKATHONS' },
              ] as { id: CertCategory; label: string }[]
            ).map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`pb-1 transition-colors border-b ${
                    isActive
                      ? 'text-[#F0EAE3] font-semibold border-[#F0EAE3]'
                      : 'text-[#969099] hover:text-[#F0EAE3] border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Mode Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setModeMenuOpen((prev) => !prev)}
              className={`pb-1 flex items-center gap-1.5 transition-colors border-b ${
                modeFilter !== 'all'
                  ? 'text-[#D6B99A] font-semibold border-[#D6B99A]'
                  : 'text-[#F0EAE3] hover:text-[#D6B99A] border-transparent'
              }`}
              aria-expanded={modeMenuOpen}
              aria-haspopup="listbox"
            >
              <span>{modeFilter === 'all' ? 'MODE' : modeFilter}</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${modeMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {modeMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  role="listbox"
                  className="absolute right-0 mt-2 w-36 bg-[#151116] border border-[rgba(214,185,154,0.18)] rounded-lg shadow-2xl py-1 z-30"
                >
                  {(
                    [
                      { id: 'all', label: 'All Modes' },
                      { id: 'ONLINE', label: 'Online' },
                      { id: 'OFFLINE', label: 'Offline' },
                    ] as { id: ModeFilter; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="option"
                      aria-selected={modeFilter === opt.id}
                      onClick={() => handleModeChange(opt.id)}
                      className={`w-full text-left px-3.5 py-2 text-[11px] font-mono tracking-wider uppercase transition-colors ${
                        modeFilter === opt.id
                          ? 'text-[#D6B99A] bg-[#5A1832]/40 font-semibold'
                          : 'text-[#969099] hover:text-[#F0EAE3] hover:bg-white/[0.03]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3x3 GRID WITH HOVER-FOCUS DIMMING */}
        <div
          onMouseLeave={() => setHoveredKey(null)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5"
        >
          {paginatedCerts.map((cert, index) => {
            const cardKey = `${cert.title}-${index}`;
            const isHovered = hoveredKey === cardKey;
            const isDimmed = hoveredKey !== null && !isHovered;
            const mode = getMode(cert);

            return (
              <button
                key={cardKey}
                type="button"
                onClick={() => setSelectedCert(cert)}
                onMouseEnter={() => setHoveredKey(cardKey)}
                className={`text-left rounded-lg px-6 py-7 flex flex-col justify-between min-h-[124px] transition-all duration-200 ease-out cursor-pointer border ${
                  isHovered
                    ? 'bg-[#1D1720] border-[#873653]/65 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
                    : isDimmed
                      ? 'bg-transparent border-transparent opacity-40'
                      : 'bg-[#151116] border-[rgba(214,185,154,0.08)]'
                }`}
              >
                {/* Title + Corner Arrow */}
                <div className="flex items-start justify-between gap-4 w-full">
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-[#F0EAE3] tracking-tight leading-snug line-clamp-2">
                    {cert.title}
                  </h3>
                  <CornerDownRight
                    size={14}
                    className={`flex-shrink-0 mt-1 transition-colors duration-200 ${
                      isHovered ? 'text-[#D6B99A]' : 'text-[#969099]'
                    }`}
                  />
                </div>

                {/* Single Clean Metadata Line */}
                <p className="font-mono text-xs text-[#969099] truncate w-full mt-3">
                  {cert.issuer} · {cert.date} · {mode === 'ONLINE' ? 'Online' : 'Offline'}
                </p>
              </button>
            );
          })}
        </div>

        {/* MINIMALIST BOTTOM PAGINATION */}
        <div className="mt-12 flex items-center justify-center gap-10 sm:gap-14 font-mono text-xs tracking-widest uppercase">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setCurrentPage((p) => Math.max(1, p - 1));
              setHoveredKey(null);
            }}
            className={`transition-colors ${
              safePage <= 1
                ? 'text-[#969099]/35 cursor-default'
                : 'text-[#F0EAE3] hover:text-[#D6B99A] cursor-pointer'
            }`}
          >
            PREV
          </button>

          <span className="text-[#F0EAE3] font-semibold">
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setCurrentPage((p) => Math.min(totalPages, p + 1));
              setHoveredKey(null);
            }}
            className={`transition-colors ${
              safePage >= totalPages
                ? 'text-[#969099]/35 cursor-default'
                : 'text-[#F0EAE3] hover:text-[#D6B99A] cursor-pointer'
            }`}
          >
            NEXT
          </button>
        </div>
      </div>

      {/* FULL CREDENTIAL DETAIL MODAL (On-Click View) */}
      <AnimatePresence>
        {selectedCert && (
          <div
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#151116] border border-[#873653]/60 shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-2xl p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="absolute top-5 right-5 text-[#969099] hover:text-[#F0EAE3] p-1.5 border border-[rgba(214,185,154,0.1)] hover:border-[#873653] rounded-lg transition-colors"
                aria-label="Close credential details"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="border-b border-[rgba(214,185,154,0.12)] pb-4 mb-6 pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs">
                  <span className="text-[#D6B99A] uppercase tracking-wider font-semibold">
                    {getTypeLabel(selectedCert)}
                  </span>
                  <span className="text-[#969099]">•</span>
                  <span className="text-[#873653] font-semibold">
                    {getMode(selectedCert)}
                  </span>
                </div>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#F0EAE3] uppercase tracking-tight">
                  {selectedCert.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-[#D6B99A] mt-1">
                  Issued by {selectedCert.issuer}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-3 font-mono text-xs text-[#969099]">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#873653]" />
                    <span>{selectedCert.date}</span>
                  </div>
                  {selectedCert.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#873653]" />
                      <span>{selectedCert.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Certificate Image Preview */}
              {selectedCert.image && (
                <div className="mb-6 rounded-xl overflow-hidden border border-[rgba(214,185,154,0.15)] bg-black/60 flex items-center justify-center p-2">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="max-h-[380px] w-auto object-contain"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Description */}
              {selectedCert.description &&
                selectedCert.description.some((d: string) => d.trim().length > 0) && (
                  <div className="space-y-2 mb-6 font-mono text-xs sm:text-sm text-[#969099] leading-relaxed">
                    {selectedCert.description.map((desc: string, i: number) =>
                      desc.trim() ? (
                        <p key={i} className="border-l border-[rgba(214,185,154,0.15)] pl-3">
                          {desc}
                        </p>
                      ) : null,
                    )}
                  </div>
                )}

              {/* Competencies / Skills */}
              {selectedCert.skills &&
                selectedCert.skills.length > 0 &&
                selectedCert.skills.some((s) => s.trim().length > 0) && (
                  <div className="pt-4 border-t border-[rgba(214,185,154,0.12)]">
                    <div className="font-mono text-xs text-[#D6B99A] uppercase tracking-wider mb-3">
                      Validated Competencies
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills
                        .filter((s) => s.trim().length > 0)
                        .map((skill: string, i: number) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-white/[0.04] border border-[rgba(214,185,154,0.15)] rounded-lg font-mono text-xs text-[#F0EAE3]"
                          >
                            {skill}
                          </span>
                        ))}
                    </div>
                  </div>
                )}

              {/* Credential Link */}
              {(selectedCert.verificationUrl || selectedCert.link) && (
                <div className="pt-4 mt-4 border-t border-[rgba(214,185,154,0.12)]">
                  <a
                    href={selectedCert.verificationUrl || selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#D6B99A] hover:text-[#F0EAE3] transition-colors"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
