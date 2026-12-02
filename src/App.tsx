import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  LoadingScreen,
  Services,
  DigitalWorldCanvas,
  Hero,
  IdentityScene,
  SystemScene,
  ExperienceScene,
  EducationScene,
  ProjectsScene,
  CertificationScene,
  ContactScene,
  NavMenu,
  SectionTransition,
} from './components';
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })),
);
const ProjectDetailModal = lazy(() =>
  import('./components/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal })),
);
import { useLenis } from './hooks';
import type { Project } from './data';
import { MobilePortfolio, useIsMobile } from './mobile';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.dispatchEvent(
      new CustomEvent('lenis-scroll-to', {
        detail: { target: 0, immediate: true, duration: 0 },
      }),
    );
  }, [pathname]);

  return null;
}

function PortfolioHome({ onResumeClick }: { onResumeClick: () => void }) {
  const isMobile = useIsMobile(768);

  // ── project modal ────────────────────────────────────
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openProject = (project: Project) => {
    setSelectedProject(project);
  };

  return (
    <>
      {isMobile ? (
        /* ── Minimal Responsive Mobile Experience (No 3D Wall or Train) ── */
        <MobilePortfolio onResumeClick={onResumeClick} onProjectClick={openProject} />
      ) : (
        <>
          {/* ── Persistent Continuous Three.js Digital World ──── */}
          <DigitalWorldCanvas />

          {/* ── Main Cinematic Experiential Pipeline ──────────── */}
          <main className="relative z-10 w-full overflow-x-clip">
            {/* SCENE 01: HERO THEATRICAL STAGE */}
            <Hero onResumeClick={onResumeClick} onProjectClick={openProject} />

            <SectionTransition from="#F4F1EA" to="#ECE8DF" variant="ribbon-wave" />

            {/* SCENE 02: IDENTITY */}
            <IdentityScene />

            <SectionTransition from="#ECE8DF" to="#F4F1EA" variant="wave" />

            {/* SCENE 03: SYSTEM */}
            <SystemScene />

            <SectionTransition from="#F4F1EA" to="#ECE8DF" variant="curve" />

            {/* SCENE 04: EXPERIENCE */}
            <ExperienceScene />

            <SectionTransition from="#ECE8DF" to="#F4F1EA" variant="wave-alt" />

            {/* SCENE 05: EDUCATION */}
            <EducationScene />

            {/* SCENE 06: PROJECTS */}
            <ProjectsScene onProjectClick={openProject} />

            {/* SCENE 07: CERTIFICATION */}
            <CertificationScene />

            <SectionTransition
              from="#F4F1EA"
              to="#ECE8DF"
              variant="ribbon-wave"
              items={[
                'AVAILABLE FOR WORK',
                'FULL-STACK & SECURITY',
                'OPEN TO COLLABORATION',
                "LET'S BUILD SOMETHING REMARKABLE",
              ]}
            />

            {/* SCENE 08: CONTACT */}
            <ContactScene onResumeClick={onResumeClick} />
          </main>
        </>
      )}

      {/* ── Project Modal ─────────────────────────────────── */}
      <Suspense fallback={null}>
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </Suspense>
    </>
  );
}

function MenuStage({ children }: { children: React.ReactNode }) {
  const [stageState, setStageState] = useState<'closed' | 'entering' | 'open' | 'closing'>('closed');
  const [snap, setSnap] = useState({ scrollY: 0, vh: 800 });
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const clearPending = () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const onToggle = (event: Event) => {
      const detail = (event as CustomEvent<{ open: boolean; immediate?: boolean }>).detail;
      clearPending();

      if (detail.open) {
        const reduced =
          typeof window !== 'undefined' &&
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const scrollY = window.scrollY;
        const vh = window.innerHeight || 800;
        setSnap({ scrollY, vh });

        if (reduced) {
          setStageState('open');
          return;
        }

        setStageState('entering');
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = window.requestAnimationFrame(() => {
            setStageState('open');
          });
        });
        return;
      }

      if (detail.immediate) {
        setStageState('closed');
        return;
      }

      setStageState((prev) => {
        if (prev === 'closed') return 'closed';
        timerRef.current = window.setTimeout(() => {
          setStageState('closed');
        }, 850);
        return 'closing';
      });
    };

    window.addEventListener('nav-menu-toggle', onToggle);
    return () => {
      clearPending();
      window.removeEventListener('nav-menu-toggle', onToggle);
    };
  }, []);

  const isActive = stageState !== 'closed';
  const clipInset = `inset(${snap.scrollY}px 0px max(0px, calc(100% - ${snap.scrollY + snap.vh}px)) 0px round ${
    stageState === 'open' ? '62px' : '0px'
  })`;

  const stageStyle: React.CSSProperties | undefined = isActive
    ? {
        position: 'relative',
        zIndex: 55,
        backgroundColor: '#F4F1EA',
        transformOrigin: `50% ${snap.scrollY}px`,
        transform:
          stageState === 'open'
            ? 'translate3d(0px, 22px, 0px) scale(0.42)'
            : 'translate3d(0px, 0px, 0px) scale(1)',
        clipPath: clipInset,
        transition:
          stageState === 'entering'
            ? 'none'
            : 'transform 0.85s cubic-bezier(0.76, 0, 0.24, 1), clip-path 0.85s cubic-bezier(0.76, 0, 0.24, 1)',
        cursor: stageState === 'open' ? 'pointer' : undefined,
      }
    : undefined;

  return (
    <div
      style={stageStyle}
      onClick={() => {
        if (stageState === 'open') {
          window.dispatchEvent(new CustomEvent('nav-menu-request-close'));
        }
      }}
    >
      <div className={stageState === 'open' ? 'pointer-events-none select-none' : undefined}>
        {children}
      </div>
    </div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasValidToken, setHasValidToken] = useState<boolean>(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isOnResumePage = location.pathname === '/resume';
  const isMobile = useIsMobile(768);

  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(isOnResumePage);
  const openResume = () => {
    setIsResumeOpen(true);
    if (!isOnResumePage && !isMobile) navigate('/resume');
  };
  const closeResume = () => {
    setIsResumeOpen(false);
    if (isOnResumePage && !isMobile) navigate('/');
  };

  useLenis();

  useEffect(() => {
    const existing = localStorage.getItem('portfolioToken');
    if (existing) {
      setHasValidToken(true);
      setIsLoading(false);
    }
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleLoadingComplete = () => {
    const token = `portfolio_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('portfolioToken', token);
    setHasValidToken(true);
    setTimeout(() => setIsLoading(false), 50);
  };

  return (
    <>
      {hasValidToken && (
        <div className="relative">
          <ScrollToTop />
          <NavMenu onResumeClick={openResume} />
          <MenuStage>
            <Routes>
              <Route path="/" element={<PortfolioHome onResumeClick={openResume} />} />
              <Route path="/resume" element={<PortfolioHome onResumeClick={openResume} />} />
              <Route path="/services" element={<Services />} />
            </Routes>
          </MenuStage>
          <Suspense fallback={null}>
            <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
          </Suspense>
        </div>
      )}
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loading" onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      {/* ── Portfolio attribution watermark — required by LICENSE ──────────── */}
      {/* Author: Nithin K R | https://github.com/NITHINKR06/Animated_Portfolio */}
      <span
        aria-hidden="true"
        data-portfolio-author="Nithin K R"
        data-portfolio-github="NITHINKR06"
        data-portfolio-origin="https://github.com/NITHINKR06/Animated_Portfolio"
        data-portfolio-license="Attribution required"
        style={{
          display: 'none',
          visibility: 'hidden',
          position: 'absolute',
          pointerEvents: 'none',
        }}
      />
      {/* ───────────────────────────────────────────────────────────────────── */}
    </>
  );
}

export { App };
