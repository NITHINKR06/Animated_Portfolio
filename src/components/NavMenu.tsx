/**
 * @component NavMenu
 * @description Floating "You're here" pill + sxlvx.de-inspired full-screen editorial menu
 * with scaled page preview card, 2-bar morph toggle, and cross-fading visual preview.
 *
 * @author Nithin K R (https://github.com/NITHINKR06)
 * @license Attribution required
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bird } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

/* ───────────── config ───────────── */
const ACCENT = '#D93829';
const EMAIL = 'nithinpoojari717@gmail.com';
const LOCATION_LABEL = 'Nithin K R · Karnataka, IN';
const DOMAIN = 'nithinkr.vercel.app';

type Item = {
  label: string;
  href: string; // '#section-id' or '/route'
  isRoute?: boolean;
  image: string;
};

const ITEMS: Item[] = [
  { label: 'Start', href: '#home', image: '/nav/home.webp' },
  { label: 'About', href: '#about', image: '/nav/about.webp' },
  { label: 'Skills', href: '#skills', image: '/nav/skills.webp' },
  { label: 'Experience', href: '#experience', image: '/nav/experience.webp' },
  { label: 'Projects', href: '#projects', image: '/nav/projects.webp' },
  { label: 'Services', href: '/services', isRoute: true, image: '/nav/services.webp' },
  { label: 'Contact', href: '#contact', image: '/nav/contact.webp' },
];

const SECTION_TO_LABEL: Record<string, string> = {
  home: 'Start',
  about: 'About',
  skills: 'Skills',
  experience: 'Experience',
  education: 'Experience',
  projects: 'Projects',
  certification: 'Projects',
  contact: 'Contact',
};
const SECTION_IDS = Object.keys(SECTION_TO_LABEL);

const EASE = [0.76, 0, 0.24, 1] as const;
const ENTER_EASE = [0.16, 1, 0.3, 1] as const;

interface NavMenuProps {
  onResumeClick?: () => void;
}

export function NavMenu({ onResumeClick }: NavMenuProps) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState('home');
  const [hovered, setHovered] = useState<string | null>(null);
  const [btnHovered, setBtnHovered] = useState(false);
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onServices = pathname === '/services';

  /* ── track active viewport section ── */
  useEffect(() => {
    if (onServices) return;
    const onScroll = () => {
      if (document.body.dataset.menu === 'open') return;
      const pos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && pos >= el.offsetTop) {
          setSection(SECTION_IDS[i]);
          return;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onServices]);

  const currentLabel = onServices ? 'Services' : (SECTION_TO_LABEL[section] ?? 'Start');
  const activeLabel = hovered ?? currentLabel;
  const activeItem = useMemo(
    () => ITEMS.find((i) => i.label === activeLabel) ?? ITEMS[0],
    [activeLabel],
  );

  const emitToggle = useCallback((nextOpen: boolean, immediate = false) => {
    document.body.dataset.menu = nextOpen ? 'open' : 'closed';
    window.dispatchEvent(
      new CustomEvent('nav-menu-toggle', { detail: { open: nextOpen, immediate } }),
    );
  }, []);

  /* ── lock page scroll, Esc to close, listen for stage card click ── */
  useEffect(() => {
    emitToggle(open);
    if (!open) return;

    const prevOverflow = document.documentElement.style.overflow;
    const prevBg = document.body.style.backgroundColor;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.backgroundColor = '#0C0C0B';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onRequestClose = () => setOpen(false);

    window.addEventListener('keydown', onKey);
    window.addEventListener('nav-menu-request-close', onRequestClose);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.body.style.backgroundColor = prevBg;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('nav-menu-request-close', onRequestClose);
    };
  }, [open, emitToggle]);

  const scrollTo = (target: string | number) => {
    window.dispatchEvent(new CustomEvent('lenis-scroll-to', { detail: { target } }));
  };

  const handleHomeBadgeClick = () => {
    setHovered(null);
    if (open) {
      emitToggle(false, true);
      setOpen(false);
    }
    setTimeout(() => {
      if (onServices) {
        navigate('/');
        return;
      }
      scrollTo(0);
    }, 60);
  };

  const go = useCallback(
    (item: Item) => {
      emitToggle(false, true);
      setOpen(false);
      setHovered(null);
      setTimeout(() => {
        if (item.isRoute) {
          if (pathname === item.href) scrollTo(0);
          else navigate(item.href);
          return;
        }
        if (onServices) {
          navigate('/');
          setTimeout(() => scrollTo(item.href), 300);
          return;
        }
        scrollTo(item.href);
      }, 90);
    },
    [emitToggle, navigate, onServices, pathname],
  );

  const servicesItem = ITEMS.find((i) => i.isRoute) ?? ITEMS[5];

  return (
    <>
      {/* ═════════ FULL-SCREEN EDITORIAL SHEET (sits behind scaled stage) ═════════ */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
            className="fixed inset-0 z-[48] overflow-y-auto bg-[#0C0C0B] text-[#F2F0EC]"
          >
            {/* Offset below the 0.42 scaled page preview card */}
            <div className="mx-auto w-[min(1120px,calc(100%-32px))] pb-32 pt-[calc(22px+42vh+20px)] md:w-[min(1120px,calc(100%-48px))]">
              {/* top bar */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : 0.28, duration: reduced ? 0 : 0.7, ease: ENTER_EASE }}
                className="flex items-center justify-between border-b border-[#F2F0EC]/15 pb-[10px] text-[13px] text-[#F2F0EC]/55"
              >
                <span>(Menu)</span>
                <span>{LOCATION_LABEL}</span>
              </motion.div>

              <div className="mt-[22px] grid items-center gap-[clamp(24px,4vw,64px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                {/* left: numbered uppercase condensed list */}
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduced ? 0 : 0.34, duration: reduced ? 0 : 0.75, ease: ENTER_EASE }}
                >
                  <ul className="flex flex-col" onMouseLeave={() => setHovered(null)}>
                    {ITEMS.map((item, i) => {
                      const isActive = item.label === activeLabel;
                      const isCurrent = item.label === currentLabel;
                      return (
                        <li key={item.label}>
                          <button
                            type="button"
                            onClick={() => go(item)}
                            onMouseEnter={() => setHovered(item.label)}
                            onFocus={() => setHovered(item.label)}
                            className={`group flex items-start gap-3 text-left transition-all duration-300 ease-out ${
                              isActive
                                ? 'translate-x-[10px] opacity-100'
                                : 'translate-x-0 opacity-30'
                            }`}
                          >
                            <span className="mt-[0.45em] w-6 text-[12px] font-medium leading-none tabular-nums opacity-60">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="flex items-center font-['Anton'] text-[clamp(28px,4.7vh,58px)] uppercase leading-[0.95] text-[#F2F0EC]">
                              {item.label}
                              {isCurrent && (
                                <span
                                  aria-hidden="true"
                                  className="ml-3 inline-block h-[0.15em] w-[0.15em] rounded-full"
                                  style={{ background: ACCENT }}
                                />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {/* quick link chips */}
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduced ? 0 : 0.44, duration: reduced ? 0 : 0.75, ease: ENTER_EASE }}
                    className="mt-6 flex flex-wrap gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => go(servicesItem)}
                      className="inline-flex min-h-[38px] items-center rounded-full border border-[#F2F0EC]/22 px-[14px] text-[14px] text-[#F2F0EC] transition-colors duration-200 hover:bg-[#F2F0EC] hover:text-[#141413]"
                    >
                      All services
                    </button>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="inline-flex min-h-[38px] items-center rounded-full border border-[#F2F0EC]/22 px-[14px] text-[14px] text-[#F2F0EC] transition-colors duration-200 hover:bg-[#F2F0EC] hover:text-[#141413]"
                    >
                      {EMAIL}
                    </a>
                    {onResumeClick && (
                      <button
                        type="button"
                        onClick={() => {
                          emitToggle(false, true);
                          setOpen(false);
                          onResumeClick();
                        }}
                        className="inline-flex min-h-[38px] items-center rounded-full border border-[#F2F0EC]/22 px-[14px] text-[14px] text-[#F2F0EC] transition-colors duration-200 hover:bg-[#F2F0EC] hover:text-[#141413]"
                      >
                        Resume
                      </button>
                    )}
                  </motion.div>
                </motion.div>

                {/* right: 16:10 cross-fading preview container */}
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduced ? 0 : 0.38, duration: reduced ? 0 : 0.8, ease: ENTER_EASE }}
                  className="relative hidden aspect-[16/10] w-full max-w-[472px] justify-self-end overflow-hidden rounded-[14px] bg-[#1d1d1b] md:block"
                >
                  <div className="absolute inset-0 grid place-items-center font-['Anton'] text-5xl uppercase tracking-wide text-[#F2F0EC]/10 select-none">
                    {activeItem.label}
                  </div>
                  <AnimatePresence>
                    <motion.img
                      key={activeItem.label}
                      src={activeItem.image}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.style.opacity = '0';
                      }}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.55, ease: ENTER_EASE }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <span className="absolute bottom-3 left-3 z-[2] rounded-full bg-[#0C0C0B]/60 px-[11px] py-[7px] text-[12px] leading-none text-[#F2F0EC] backdrop-blur-md">
                    {DOMAIN}
                    {activeItem.href.startsWith('/') ? activeItem.href : ''}
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═════════ FLOATING BOTTOM PILL (.sxm-dock) ═════════ */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(18px,env(safe-area-inset-bottom,0px))] z-[70] flex justify-center px-3">
        <motion.div
          initial={reduced ? false : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.65, delay: 0.2, ease: ENTER_EASE }}
          className="pointer-events-auto flex max-w-full items-center gap-2.5 rounded-full bg-[#141413] p-2 text-[#F2F0EC] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] ring-1 ring-[#F2F0EC]/15 sm:gap-3"
        >
          {/* logo home badge */}
          <button
            type="button"
            onClick={handleHomeBadgeClick}
            aria-label="Scroll to top"
            className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#262624] text-[#F2F0EC] transition-colors duration-200 hover:bg-[#3A3936] sm:h-[56px] sm:w-[56px]"
          >
            <motion.span
              animate={{ rotate: open ? -12 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="grid place-items-center"
            >
              <Bird size={24} strokeWidth={1.75} />
            </motion.span>
          </button>

          {/* "You're here" + active section */}
          <div className="min-w-[132px] max-w-[240px] pl-1 pr-3 leading-[1.25] sm:min-w-[152px]">
            <div className="text-[11px] tracking-[0.02em] text-[#F2F0EC]/55 sm:text-[12px]">
              You&apos;re here
            </div>
            <div className="relative h-[20px] overflow-hidden text-[15px] font-medium text-[#F2F0EC] sm:text-[16px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentLabel}
                  initial={reduced ? false : { y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduced ? undefined : { y: -6, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                  className="block truncate"
                >
                  {currentLabel}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Menu / Close pill button with 2-bar -> X morph */}
          <motion.button
            type="button"
            onClick={() => setOpen((o) => !o)}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            aria-expanded={open}
            aria-controls="site-menu"
            whileTap={reduced ? undefined : { scale: 0.96 }}
            className="flex h-[52px] items-center gap-[12px] rounded-full pl-[20px] pr-[24px] text-[15px] font-medium leading-none transition-colors duration-200 sm:h-[56px] sm:pl-[22px] sm:pr-[26px] sm:text-[16px]"
            style={{
              backgroundColor: btnHovered ? ACCENT : '#F2F0EC',
              color: btnHovered ? '#FFFFFF' : '#141413',
            }}
          >
            <span aria-hidden="true" className="relative block h-[11px] w-[18px] shrink-0">
              <span
                className="absolute left-0 block h-[1.8px] w-full bg-current transition-all duration-[450ms]"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)',
                  top: open ? '4.6px' : '0px',
                  transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              />
              <span
                className="absolute left-0 block h-[1.8px] w-full bg-current transition-all duration-[450ms]"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)',
                  top: open ? '4.6px' : '9.2px',
                  transform: open ? 'rotate(-45deg)' : 'rotate(0deg)',
                }}
              />
            </span>
            <span>{open ? 'Close' : 'Menu'}</span>
          </motion.button>
        </motion.div>
      </div>
    </>
  );
}
