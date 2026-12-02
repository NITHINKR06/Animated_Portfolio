import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ChevronsDown, ExternalLink, Github, Layers } from 'lucide-react';
import { animate, motion } from 'framer-motion';
import type { Project } from '../../../data';
import { BinderProjectPlate } from './ProjectBinderPlates';
import { getBinderMeta } from './binderMeta';
import type { BinderProjectMeta } from './binderMeta';
import './binder.css';

interface ProjectBinderProps {
  projects: Project[];
  allCount: number;
  onProjectClick: (project: Project) => void;
  onOpenArchive: () => void;
  onSkipSection: () => void;
}

/* ── timeline (scroll units) ─────────────────────────────────────────────
   0 .. 1.4     cover opens, first vellum turns
   1.4 + i*1.1  "stop" for project i (page i is on the right)
   after last   archive plate shows briefly, then back cover swings shut
                and the closed binder settles before scrolling down          */
const TOTAL_UNITS = 9.55;
const STOP_OFFSET = 1.4;
const STOP_STEP = 1.1;
const SHEET_Z = 2; // depth between sheets, in --k units (keeps the stack deterministic)

function clamp(v: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, v));
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function windowEase(t: number, start: number, end: number): number {
  return easeInOutCubic(clamp((t - start) / (end - start)));
}

/* y positions (in --k units, from the top of the sheet box) of the six rings */
const RING_Y = [208, 344, 480, 928, 1064, 1200];

function RingSvg({ y, id, front }: { y: number; id: string; front: boolean }) {
  return (
    <svg
      className="rbk-ring"
      viewBox="0 0 240 70"
      style={{ top: `calc(${y} * var(--k))` }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfaf6" />
          <stop offset="0.38" stopColor="#bdbab2" />
          <stop offset="0.62" stopColor="#6d6a63" />
          <stop offset="1" stopColor="#e4e1d9" />
        </linearGradient>
        <radialGradient id={`${id}-g`} cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#d9d6ce" />
          <stop offset="1" stopColor="#a8a59d" />
        </radialGradient>
      </defs>
      {front ? (
        <>
          <ellipse cx="120" cy="35" rx="98" ry="22" fill="none" stroke="rgba(20,20,20,0.22)" strokeWidth="13" transform="translate(0 4)" />
          <ellipse cx="120" cy="35" rx="98" ry="22" fill="none" stroke={`url(#${id}-m)`} strokeWidth="11" />
          <ellipse cx="120" cy="33" rx="98" ry="22" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.6" strokeDasharray="120 400" strokeDashoffset="-20" />
          <circle cx="22" cy="35" r="13" fill={`url(#${id}-g)`} stroke="rgba(20,20,20,0.3)" strokeWidth="1.5" />
          <circle cx="218" cy="35" r="13" fill={`url(#${id}-g)`} stroke="rgba(20,20,20,0.3)" strokeWidth="1.5" />
        </>
      ) : (
        <ellipse cx="120" cy="35" rx="97" ry="22" fill="none" stroke="#5a5750" strokeWidth="7" />
      )}
    </svg>
  );
}

function useMedia(query: string): boolean {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** Counts a KPI like "12+", "2,380", "<40ms", "10m" up from 0 when `play` turns true. Non-numeric KPIs render as-is. */
function KpiCount({ value, play }: { value: string; play: boolean }) {
  const m = value.match(/^([<>~≈+]?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!m) return;
    const target = parseFloat(m[2].replace(/,/g, ''));
    if (!play) {
      setShown(0);
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShown(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.3,
      delay: 0.35,
      ease: 'easeOut',
      onUpdate: (v) => setShown(v),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play, value]);

  if (!m) return <>{value}</>;
  const decimals = (m[2].split('.')[1] ?? '').length;
  const text = m[2].includes(',') ? Math.round(shown).toLocaleString('en-US') : shown.toFixed(decimals);
  return (
    <>
      {m[1]}
      {text}
      {m[3]}
    </>
  );
}

/** Phone layout: the 3D binder is unreadable at 360px, so show a stack of paper cards that pile up as you scroll. */
function MobileDossier({
  projects,
  metas,
  allCount,
  onProjectClick,
  onOpenArchive,
}: {
  projects: Project[];
  metas: BinderProjectMeta[];
  allCount: number;
  onProjectClick: (project: Project) => void;
  onOpenArchive: () => void;
}) {
  return (
    <div className="px-4 pb-20 pt-6">
      <div className="space-y-5">
        {projects.map((project, idx) => {
          const meta = metas[idx];
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40, rotate: idx % 2 ? 1.4 : -1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="sticky rounded-3xl border border-[rgba(20,20,20,0.12)] bg-[#F4F0E7] p-4 shadow-[0_18px_40px_-18px_rgba(20,20,20,0.4)]"
              style={{ top: 72 + idx * 10 }}
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="font-bold text-[#D93829]">CASE {String(idx + 1).padStart(2, '0')}</span>
                <span className="text-[#5E5A54]">{meta.tabLabel}</span>
              </div>

              <div className="rbk-card">
                <figure className="rbk-im">
                  <BinderProjectPlate id={project.id} />
                </figure>
              </div>

              <h3
                className="mt-4 font-black uppercase leading-[0.9] tracking-[-0.02em] text-[#141414]"
                style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: '2rem' }}
              >
                {meta.shortTitle}
              </h3>
              <p className="mt-1.5 font-mono text-[11px] text-[#5E5A54]">{meta.category}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[rgba(20,20,20,0.14)] bg-white/70 px-2.5 py-0.5 font-mono text-[10px] text-[#141414]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-end justify-between gap-3 border-t border-[rgba(20,20,20,0.12)] pt-3">
                <div>
                  <div
                    className="font-black uppercase leading-[0.85] text-[#D93829]"
                    style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: '2.6rem' }}
                  >
                    {meta.kpi}
                  </div>
                  <p className="mt-1 max-w-[24ch] font-mono text-[10px] leading-snug text-[#5E5A54]">{meta.kpiLabel}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live site for ${project.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(20,20,20,0.2)] bg-white/70 text-[#141414]"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open GitHub repository for ${project.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(20,20,20,0.2)] bg-white/70 text-[#141414]"
                    >
                      <Github size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onProjectClick(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 font-mono text-[11px] font-semibold text-[#F4F1EA] active:bg-[#D93829]"
                  >
                    <ArrowUpRight size={13} className="text-[#D93829]" />
                    Inspect
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onOpenArchive}
        className="mx-auto mt-8 flex items-center gap-2 rounded-full bg-[#141414] px-5 py-3 font-mono text-xs font-semibold text-[#F4F1EA] active:bg-[#D93829]"
      >
        <Layers size={14} className="text-[#D93829]" />
        Open Full Archive ({allCount})
      </button>
    </div>
  );
}

export function ProjectBinder({
  projects,
  allCount,
  onProjectClick,
  onOpenArchive,
  onSkipSection,
}: ProjectBinderProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const sheetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerRaf = useRef(0);
  const isMobile = useMedia('(max-width: 767px)');

  const flagshipProjects = useMemo(() => projects.slice(0, 6), [projects]);
  const metas = useMemo(
    () => flagshipProjects.map((p, idx) => getBinderMeta(p.id, idx)),
    [flagshipProjects],
  );
  const N = flagshipProjects.length;
  const sheetCount = 2 * N + 2; // cover + (vellum + paper) * N + archive page

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [binderState, setBinderState] = useState<'closed' | 'open' | 'finished'>('closed');

  const animRef = useRef({
    currentT: 0,
    targetT: 0,
    lastActive: -1,
    lastState: '' as string,
    isDragging: false,
    dragStartX: 0,
    dragMoved: false,
  });

  const scrollToUnit = useCallback((targetUnit: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
    const u = clamp(targetUnit / TOTAL_UNITS);
    const targetY = runwayTop + u * scrollable;

    window.dispatchEvent(
      new CustomEvent('lenis-scroll-to', {
        detail: { target: targetY, duration: 1.25 },
      }),
    );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  const jumpToProject = useCallback(
    (index: number) => {
      const clampedIdx = clamp(index, 0, N - 1);
      scrollToUnit(STOP_OFFSET + clampedIdx * STOP_STEP);
    },
    [N, scrollToUnit],
  );

  const lastTurnEnd = STOP_OFFSET + (N - 1) * STOP_STEP + 0.05 + 0.78;
  const closeTurnStart = lastTurnEnd + 0.22; // ~7.95
  const closeTurnEnd = closeTurnStart + 0.92; // ~8.87

  /* when each sheet turns: [0]=cover, [1+2i]=vellum, [2+2i]=paper, [last]=back cover closing */
  const sheetWindows = useMemo(() => {
    const windows: { start: number; end: number }[] = [];
    windows.push({ start: 0.08, end: 0.96 });
    for (let i = 0; i < N; i++) {
      const vStart = i === 0 ? 0.54 : STOP_OFFSET + (i - 1) * STOP_STEP + 0.3;
      const vEnd = i === 0 ? 1.32 : STOP_OFFSET + i * STOP_STEP - 0.04;
      windows.push({ start: vStart, end: vEnd });
      const pStart = STOP_OFFSET + i * STOP_STEP + 0.05;
      windows.push({ start: pStart, end: pStart + 0.78 });
    }
    windows.push({ start: closeTurnStart, end: closeTurnEnd });
    return windows;
  }, [N, closeTurnStart, closeTurnEnd]);

  useEffect(() => {
    if (isMobile) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const computeTargetFromScroll = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      const scrolled = clamp(-rect.top / scrollable);
      animRef.current.targetT = scrolled * TOTAL_UNITS;
    };

    const applyPose = (t: number) => {
      const open = windowEase(t, 0.05, 0.92);
      const close = windowEase(t, closeTurnStart + 0.06, closeTurnEnd + 0.14);

      const frame = frameRef.current;
      if (frame) {
        // closed start: right cover centered & tilted (-23%, -9deg);
        // closed end: left stack centered & tilted (+23%, +9deg)
        frame.style.setProperty('--sh', `${(-23 * (1 - open) + 23 * close).toFixed(2)}%`);
        frame.style.setProperty('--sc', (0.84 + 0.16 * open - 0.16 * close).toFixed(4));
        frame.style.setProperty('--rot', `${(-9 * (1 - open) + 9 * close).toFixed(2)}deg`);
      }
      if (stageRef.current) {
        stageRef.current.style.setProperty('--rx', `${(18 - 10 * open + 10 * close).toFixed(2)}deg`);
        const leftShadow = windowEase(t, 0.72, 0.98);
        const rightShadow = 1 - windowEase(t, closeTurnStart, closeTurnStart + 0.28);
        stageRef.current.style.setProperty('--lo', leftShadow.toFixed(3));
        stageRef.current.style.setProperty('--ro', rightShadow.toFixed(3));
      }
      if (clipRef.current) {
        const clipFadeOut = 1 - windowEase(t, lastTurnEnd - 0.1, closeTurnStart + 0.08);
        clipRef.current.style.opacity = (clamp(open * 1.5) * clipFadeOut).toFixed(3);
      }
      if (progressBarRef.current) {
        const p = clamp((t - STOP_OFFSET) / Math.max(0.01, (N - 1) * STOP_STEP));
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      for (let i = 0; i < sheetWindows.length; i++) {
        const el = sheetRefs.current[i];
        if (!el) continue;
        const win = sheetWindows[i];
        const u = windowEase(t, win.start, win.end);
        const deg = -180 * u;
        const flipped = deg <= -90;
        const swinging = deg < -1.5 && deg > -178.5;
        const peak = swinging ? 1 - Math.abs(deg + 90) / 90 : 0;

        // depth order: right stack = earlier on top, left stack = later on top; a turning sheet rides above both
        const baseZ = flipped ? (i + 1) * SHEET_Z : (sheetCount - i) * SHEET_Z;
        const z = baseZ;
        el.style.transform = `translateZ(calc(var(--k) * ${z.toFixed(2)})) rotateY(${deg.toFixed(2)}deg)`;
        el.style.setProperty('--sw', peak.toFixed(3));
        el.classList.toggle('is-f', flipped);
      }

      const rawIdx = Math.round((t - STOP_OFFSET) / STOP_STEP);
      const nextIdx = Math.max(0, Math.min(N - 1, rawIdx));
      if (nextIdx !== animRef.current.lastActive) {
        animRef.current.lastActive = nextIdx;
        setActiveIndex(nextIdx);
      }

      const nextState: 'closed' | 'open' | 'finished' =
        t < 0.75 ? 'closed' : t > closeTurnEnd - 0.08 ? 'finished' : 'open';
      if (nextState !== animRef.current.lastState) {
        animRef.current.lastState = nextState;
        setBinderState(nextState);
      }
    };

    const tick = () => {
      computeTargetFromScroll();
      const st = animRef.current;
      if (prefersReduced) {
        st.currentT = st.targetT;
      } else {
        st.currentT += (st.targetT - st.currentT) * 0.16;
        if (Math.abs(st.targetT - st.currentT) < 0.001) st.currentT = st.targetT;
      }
      applyPose(st.currentT);
      rafId = window.requestAnimationFrame(tick);
    };

    computeTargetFromScroll();
    animRef.current.currentT = animRef.current.targetT;
    applyPose(animRef.current.currentT);
    rafId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(rafId);
  }, [N, sheetWindows, sheetCount, lastTurnEnd, closeTurnStart, closeTurnEnd, isMobile]);

  // arrow keys flip pages while the binder is pinned
  useEffect(() => {
    if (isMobile) return;
    const onKey = (e: KeyboardEvent) => {
      const runway = runwayRef.current;
      if (!runway) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const rect = runway.getBoundingClientRect();
      if (rect.top > 0 || rect.bottom < window.innerHeight) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (binderState === 'closed') {
          jumpToProject(0);
        } else if (activeIndex < N - 1) {
          jumpToProject(activeIndex + 1);
        } else {
          scrollToUnit(closeTurnEnd + 0.15);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (binderState === 'finished') {
          jumpToProject(N - 1);
        } else {
          jumpToProject(activeIndex - 1);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, binderState, closeTurnEnd, isMobile, jumpToProject, N, scrollToUnit]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    animRef.current.isDragging = true;
    animRef.current.dragStartX = e.clientX;
    animRef.current.dragMoved = false;
    frameRef.current?.classList.add('is-drag');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // metal sheen + a few degrees of parallax follow the cursor (one update per frame)
    const frame = frameRef.current;
    if (frame && !pointerRaf.current && e.pointerType === 'mouse') {
      const cx = e.clientX;
      const cy = e.clientY;
      pointerRaf.current = window.requestAnimationFrame(() => {
        pointerRaf.current = 0;
        const r = frame.getBoundingClientRect();
        const nx = clamp((cx - r.left) / r.width);
        const ny = clamp((cy - r.top) / r.height);
        frame.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        frame.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
        stageRef.current?.style.setProperty('--ry', `${((nx - 0.5) * 5).toFixed(2)}deg`);
        stageRef.current?.style.setProperty('--py', `${((0.5 - ny) * 3).toFixed(2)}deg`);
      });
    }
    if (!animRef.current.isDragging) return;
    const dx = e.clientX - animRef.current.dragStartX;
    if (Math.abs(dx) > 4) animRef.current.dragMoved = true;
    animRef.current.dragStartX = e.clientX;
    window.scrollBy({ top: -dx * 3.2, behavior: 'instant' as ScrollBehavior });
  };

  const handlePointerUp = () => {
    animRef.current.isDragging = false;
    frameRef.current?.classList.remove('is-drag');
  };

  const handlePointerLeave = () => {
    handlePointerUp();
    stageRef.current?.style.setProperty('--ry', '0deg');
    stageRef.current?.style.setProperty('--py', '0deg');
  };

  if (isMobile) {
    return (
      <MobileDossier
        projects={flagshipProjects}
        metas={metas}
        allCount={allCount}
        onProjectClick={onProjectClick}
        onOpenArchive={onOpenArchive}
      />
    );
  }

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <div ref={runwayRef} className="rbk" style={{ height: `calc(${TOTAL_UNITS + 0.4} * 62svh + 100svh)` }}>
      <div className="rbk-stick">
        {/* HUD */}
        <div className="z-30 mx-auto mb-3 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-2 md:mb-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E5A54]">
            {binderState === 'closed'
              ? 'SCROLL OR DRAG TO OPEN DOSSIER'
              : binderState === 'finished'
                ? 'DOSSIER COMPLETE'
                : `CASE ${pad2(activeIndex + 1)} // ${metas[activeIndex]?.tabLabel.toUpperCase()}`}
          </span>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenArchive}
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(20,20,20,0.14)] bg-white/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
            >
              <Layers size={12} className="text-[#D93829]" />
              <span>All ({allCount})</span>
            </button>

            <div className="hidden items-center gap-2 font-mono text-xs text-[#141414] sm:flex">
              <button
                type="button"
                aria-label="Previous project page"
                onClick={() => (binderState === 'finished' ? jumpToProject(N - 1) : jumpToProject(activeIndex - 1))}
                disabled={binderState === 'open' && activeIndex === 0}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(20,20,20,0.16)] bg-white/80 transition-colors hover:border-[#D93829] hover:text-[#D93829] disabled:opacity-35"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="font-semibold tabular-nums">{pad2(activeIndex + 1)}</span>
              <div className="relative h-[2px] w-16 overflow-hidden rounded-full bg-[rgba(20,20,20,0.15)] md:w-24">
                <div ref={progressBarRef} className="absolute inset-0 origin-left bg-[#D93829]" style={{ transform: 'scaleX(0)' }} />
              </div>
              <span className="tabular-nums text-[#5E5A54]">{pad2(N)}</span>
              <button
                type="button"
                aria-label="Next project page"
                onClick={() => {
                  if (binderState === 'closed') jumpToProject(0);
                  else if (activeIndex < N - 1) jumpToProject(activeIndex + 1);
                  else scrollToUnit(closeTurnEnd + 0.15);
                }}
                disabled={binderState === 'finished'}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(20,20,20,0.16)] bg-white/80 transition-colors hover:border-[#D93829] hover:text-[#D93829] disabled:opacity-35"
              >
                <ChevronRight size={14} />
              </button>
            </div>

            <button
              type="button"
              aria-label="Skip projects binder"
              title="Jump to Certifications"
              onClick={onSkipSection}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(20,20,20,0.2)] bg-[#141414] text-[#F4F1EA] transition-colors hover:border-[#D93829] hover:bg-[#D93829]"
            >
              <ChevronsDown size={14} />
            </button>
          </div>
        </div>

        {/* binder */}
        <div
          ref={frameRef}
          className="rbk-frame"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
        >
          <div className="rbk-persp">
            <div ref={stageRef} className="rbk-stage">
              <div className="rbk-floor rbk-floor-r" />
              <div className="rbk-floor rbk-floor-l" />

              {/* rings: back arc sits under every sheet */}
              <div className="rbk-rings rbk-rings-back" aria-hidden="true">
                {RING_Y.map((y, i) => (
                  <RingSvg key={y} y={y} id={`rb${i}`} front={false} />
                ))}
              </div>

              {/* SHEET 0 — brushed-metal front cover; its back is the inside cover with the case index */}
              <div
                ref={(el) => {
                  sheetRefs.current[0] = el;
                }}
                className="rbk-sh rbk-plate"
              >
                <span className="rbk-ss" />
                <div className="rbk-face rf1">
                  <div className="rbk-metal rbk-cv-front absolute inset-0" />
                  <div className="rbk-cv-rim" />
                  <div className="rbk-cv-label">ENGINEERING DOSSIER · VOL. 01</div>
                  <div className="rbk-cv-brand">NKR.</div>
                </div>

                <div className="rbk-face rb2 rbk-metal">
                  <div className="rbk-ix">
                    <div>
                      <div className="mb-[calc(18*var(--k))] font-mono text-[calc(22*var(--k))] uppercase tracking-[0.18em] text-[#5E5A54]">
                        DOSSIER INDEX // SELECT CASE
                      </div>
                      <h3
                        className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#141414]"
                        style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: 'calc(84 * var(--k))' }}
                      >
                        SHIPPED SYSTEMS
                      </h3>
                    </div>

                    <div className="my-auto space-y-[calc(14*var(--k))]">
                      {flagshipProjects.map((proj, idx) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => jumpToProject(idx)}
                          className={`flex w-full items-center justify-between rounded-[calc(12*var(--k))] border px-[calc(22*var(--k))] py-[calc(16*var(--k))] text-left transition-colors ${
                            activeIndex === idx && binderState !== 'closed'
                              ? 'border-[#141414] bg-[#141414] text-[#F4F1EA]'
                              : 'border-[rgba(20,20,20,0.12)] bg-white/45 text-[#141414] hover:bg-white/80'
                          }`}
                        >
                          <div className="flex items-center gap-[calc(18*var(--k))]">
                            <span className="font-mono text-[calc(22*var(--k))] font-bold text-[#D93829]">{pad2(idx + 1)}</span>
                            <span
                              className="font-bold uppercase tracking-tight"
                              style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: 'calc(40 * var(--k))' }}
                            >
                              {metas[idx].tabLabel}
                            </span>
                          </div>
                          <ArrowUpRight className="h-[calc(26*var(--k))] w-[calc(26*var(--k))] opacity-70" />
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-[rgba(20,20,20,0.15)] pt-[calc(18*var(--k))]">
                      <span className="font-mono text-[calc(20*var(--k))] text-[#5E5A54]">
                        {N} FLAGSHIP CASES · {allCount} TOTAL BUILDS
                      </span>
                      <button
                        type="button"
                        onClick={onOpenArchive}
                        className="font-mono text-[calc(20*var(--k))] font-bold uppercase tracking-wider text-[#D93829] hover:underline"
                      >
                        BROWSE ARCHIVE →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* SHEETS 1..2N — frosted vellum divider + cotton paper project page */}
              {flagshipProjects.map((project, idx) => {
                const meta = metas[idx];
                const vi = 1 + idx * 2;
                const pi = 2 + idx * 2;
                return (
                  <React.Fragment key={project.id}>
                    <div
                      ref={(el) => {
                        sheetRefs.current[vi] = el;
                      }}
                      className="rbk-sh rbk-paper rbk-vellum"
                    >
                      <span className="rbk-ss" />
                      <div className="rbk-face rf1 rbk-vl rbk-holes">
                        <div className="rbk-vl-wm">
                          <span>{meta.watermark}</span>
                        </div>
                      </div>
                      <div className="rbk-face rb2 rbk-vl rbk-holes-left">
                        <div className="rbk-vl-wm">
                          <span>{meta.watermark}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => jumpToProject(idx)}
                        style={{ top: `calc(${90 + idx * 170} * var(--k))` }}
                        className="rbk-tab"
                        aria-label={`Jump to ${meta.tabLabel}`}
                      >
                        <span>{meta.tabLabel}</span>
                      </button>
                    </div>

                    <div
                      ref={(el) => {
                        sheetRefs.current[pi] = el;
                      }}
                      className="rbk-sh rbk-paper"
                    >
                      <span className="rbk-ss" />
                      {/* right page */}
                      <div className="rbk-face rf1 rbk-pp rbk-holes">
                        <div className="absolute inset-0 flex flex-col pl-[calc(96*var(--k))] pr-[calc(54*var(--k))] pb-[calc(44*var(--k))]">
                          <figure className="rbk-im shrink-0" style={{ height: 'calc(830 * var(--k))', flex: '0 0 auto' }}>
                            <BinderProjectPlate id={project.id} />
                          </figure>
                          <figcaption className="mt-[calc(16*var(--k))] font-mono text-[calc(19*var(--k))] leading-snug text-[#5E5A54]">
                            {meta.figureCaption}
                          </figcaption>

                          <div className="mt-auto">
                            <h3
                              className="font-black uppercase leading-[0.9] tracking-[-0.02em] text-[#141414]"
                              style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: 'calc(84 * var(--k))' }}
                            >
                              {meta.shortTitle}
                            </h3>
                            <p className="mt-[calc(10*var(--k))] font-mono text-[calc(21*var(--k))] text-[#5E5A54]">{meta.category}</p>

                            <div className="mt-[calc(18*var(--k))] flex items-center justify-between gap-[calc(16*var(--k))]">
                              <div className="flex items-center gap-[calc(12*var(--k))]">
                                <button
                                  type="button"
                                  onClick={() => onProjectClick(project)}
                                  className="inline-flex items-center gap-[calc(12*var(--k))] rounded-full bg-[#141414] px-[calc(34*var(--k))] py-[calc(17*var(--k))] font-mono text-[calc(22*var(--k))] font-semibold tracking-wide text-[#F4F1EA] transition-colors hover:bg-[#D93829]"
                                >
                                  <span className="text-[#D93829]">→</span>
                                  <span>Inspect Case</span>
                                </button>
                                {project.liveUrl && (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open live site for ${project.title}`}
                                    className="flex h-[calc(58*var(--k))] w-[calc(58*var(--k))] items-center justify-center rounded-full border border-[rgba(20,20,20,0.2)] bg-white/70 text-[#141414] transition-colors hover:border-[#D93829] hover:text-[#D93829]"
                                  >
                                    <ExternalLink className="h-[calc(24*var(--k))] w-[calc(24*var(--k))]" />
                                  </a>
                                )}
                                {project.githubUrl && (
                                  <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open GitHub repository for ${project.title}`}
                                    className="flex h-[calc(58*var(--k))] w-[calc(58*var(--k))] items-center justify-center rounded-full border border-[rgba(20,20,20,0.2)] bg-white/70 text-[#141414] transition-colors hover:border-[#141414]"
                                  >
                                    <Github className="h-[calc(24*var(--k))] w-[calc(24*var(--k))]" />
                                  </a>
                                )}
                              </div>
                              <span className="font-mono text-[calc(26*var(--k))] font-semibold tabular-nums text-[#5E5A54]">{pad2(idx + 1)}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* left page (back of the sheet): impact quote + KPI */}
                      <div className="rbk-face rb2 rbk-pp rbk-pp-back rbk-holes-left">
                        <div className="absolute inset-0 flex flex-col justify-between p-[calc(64*var(--k))] pr-[calc(100*var(--k))]">
                          <div>
                            <div className="mb-[calc(20*var(--k))] font-mono text-[calc(20*var(--k))] uppercase tracking-[0.18em] text-[#D93829]">
                              CASE {pad2(idx + 1)} // ENGINEERING IMPACT
                            </div>
                            <p
                              className="font-black uppercase leading-[0.9] tracking-[-0.02em] text-[#141414]"
                              style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: 'calc(96 * var(--k))' }}
                            >
                              {meta.quote}
                            </p>
                          </div>

                          <div>
                            <div
                              className="font-black uppercase leading-[0.82] tracking-[-0.03em] text-[#141414]"
                              style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: 'calc(230 * var(--k))' }}
                            >
                              <KpiCount value={meta.kpi} play={activeIndex > idx || binderState === 'finished'} />
                            </div>
                            <p className="mt-[calc(18*var(--k))] max-w-[34ch] font-mono text-[calc(23*var(--k))] leading-relaxed text-[#5E5A54]">
                              {meta.kpiLabel}
                            </p>
                          </div>

                          <div className="flex items-center justify-between border-t border-[rgba(20,20,20,0.16)] pt-[calc(20*var(--k))] font-mono text-[calc(20*var(--k))] uppercase tracking-[0.14em] text-[#5E5A54]">
                            <span>{meta.tabLabel}</span>
                            <span>NITHIN KR</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}

              {/* LAST SHEET — brushed-metal back cover; sits under right pages, then swings shut onto left stack */}
              <div
                ref={(el) => {
                  sheetRefs.current[sheetCount - 1] = el;
                }}
                className="rbk-sh rbk-plate"
              >
                <span className="rbk-ss" />
                <div className="rbk-face rf1 rbk-metal">
                  <div className="flex h-full flex-col justify-between p-[calc(74*var(--k))] pl-[calc(94*var(--k))] text-[#141414]">
                    <span className="font-mono text-[calc(21*var(--k))] uppercase tracking-[0.18em] text-[rgba(20,20,20,0.52)]">
                      END OF FLAGSHIP SELECTION
                    </span>
                    <div>
                      <p
                        className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#141414]"
                        style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif", fontSize: 'calc(108 * var(--k))' }}
                      >
                        WANT TO INSPECT ALL {allCount} BUILDS?
                      </p>
                      <button
                        type="button"
                        onClick={onOpenArchive}
                        className="mt-[calc(32*var(--k))] inline-flex items-center gap-[calc(14*var(--k))] rounded-full bg-[#141414] px-[calc(38*var(--k))] py-[calc(20*var(--k))] font-mono text-[calc(22*var(--k))] font-semibold text-[#F4F1EA] transition-colors hover:bg-[#D93829]"
                      >
                        <Layers className="h-[calc(24*var(--k))] w-[calc(24*var(--k))] text-[#D93829]" />
                        <span>Open Full Archive ({allCount})</span>
                      </button>
                    </div>
                    <span className="font-mono text-[calc(20*var(--k))] text-[rgba(20,20,20,0.55)]">
                      NITHIN K R // PORTFOLIO ARCHIVE
                    </span>
                  </div>
                </div>
                <div className="rbk-face rb2 rbk-metal">
                  <div className="rbk-cv-label" style={{ left: 'auto', right: 'calc(58 * var(--k))' }}>
                    NITHIN K R · ENGINEERING ARCHIVE
                  </div>
                  <div className="rbk-cv-brand" style={{ right: 'auto', left: 'calc(58 * var(--k))' }}>
                    NKR.
                  </div>
                </div>
              </div>

              {/* rings: front arc + grommets sit above every sheet */}
              <div className="rbk-rings rbk-rings-front" aria-hidden="true">
                {RING_Y.map((y, i) => (
                  <RingSvg key={y} y={y} id={`rf${i}`} front />
                ))}
              </div>

              <div ref={clipRef} className="rbk-clip" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}