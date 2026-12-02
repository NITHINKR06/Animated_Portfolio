import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  FolderGit2,
  Mail,
  Menu,
  X,
  FileText,
  Sparkles,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface MobileNavProps {
  onResumeClick?: () => void;
}

const navItems = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: User },
  { label: 'Skills', href: '#skills', icon: Cpu },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Education', href: '#education', icon: GraduationCap },
  { label: 'Projects', href: '#projects', icon: FolderGit2 },
  { label: 'Certs', href: '#certification', icon: Award },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export function MobileNav({ onResumeClick }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const lastScrollY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  const isOnServicesPage = location.pathname === '/services';

  // Smart show/hide on scroll & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Only hide/show when menu is closed
      if (!isOpen) {
        if (currentScrollY > lastScrollY.current && currentScrollY > 140) {
          // Scrolling down -> hide pill to maximize reading space
          setIsVisible(false);
        } else {
          // Scrolling up or paused -> reveal pill
          setIsVisible(true);
        }
      }
      lastScrollY.current = currentScrollY;

      // Active section calculation
      const sectionIds = [
        'home',
        'about',
        'skills',
        'experience',
        'education',
        'projects',
        'certification',
        'contact',
      ];
      const scrollPos = currentScrollY + window.innerHeight * 0.35;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  const handleClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setIsVisible(true);

    if (isOnServicesPage) {
      // Cross-page navigation: Save pending target and navigate to /
      sessionStorage.setItem('pendingScrollTarget', href);
      navigate('/');
      return;
    }

    // Smooth scroll after menu collapse begins
    setTimeout(() => {
      if (href === '#home' || href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = href.startsWith('#') ? href.slice(1) : href;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <>
      {/* Tap-outside backdrop when open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Floating Navigation Pill / Expanded Menu */}
      <div className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 z-50">
        <motion.div
          className="relative flex items-center justify-center"
          animate={{
            y: isVisible || isOpen ? 0 : 90,
            opacity: isVisible || isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <motion.div
            animate={
              isOpen
                ? { width: '316px', height: 'auto', borderRadius: '22px' }
                : { width: '54px', height: '54px', borderRadius: '27px' }
            }
            className="bg-white/95 backdrop-blur-2xl border border-[rgba(20,20,20,0.14)] overflow-hidden shadow-[0_12px_36px_rgba(20,20,20,0.14)] transition-all duration-300 ease-out"
          >
            {isOpen ? (
              <div className="p-4 flex flex-col gap-3">
                {/* 3-Column Navigation Grid with Anchor Tags */}
                <div className="grid grid-cols-3 gap-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = !isOnServicesPage && activeSection === item.href.slice(1);
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleClick(e, item.href)}
                        className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all active:scale-95 text-center select-none ${
                          isActive
                            ? 'bg-[#D93829] border-[#D93829] text-white shadow-sm'
                            : 'bg-[#F4F1EA] border-[rgba(20,20,20,0.08)] text-[#5E5A54] hover:text-[#141414]'
                        }`}
                      >
                        <Icon size={18} />
                        <span className="text-[10px] font-mono tracking-wider uppercase">
                          {item.label}
                        </span>
                      </a>
                    );
                  })}
                </div>

                {/* Quick Actions Row */}
                <div className="flex items-center gap-2 pt-2 border-t border-[rgba(20,20,20,0.08)]">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      navigate(isOnServicesPage ? '/' : '/services');
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[rgba(20,20,20,0.14)] bg-[#F4F1EA] font-mono text-xs text-[#141414] active:scale-95 transition-all"
                  >
                    <Sparkles size={13} className="text-[#D93829]" />
                    <span>{isOnServicesPage ? 'PORTFOLIO' : 'SERVICES'}</span>
                  </button>

                  {onResumeClick && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onResumeClick();
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[#D93829] bg-[#D93829] font-mono text-xs text-white active:scale-95 transition-all"
                    >
                      <FileText size={13} />
                      <span>RESUME</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg border border-[rgba(20,20,20,0.12)] text-[#5E5A54] hover:text-[#141414] active:scale-95 transition-all"
                    aria-label="Close menu"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="w-full h-full flex items-center justify-center text-[#141414] hover:text-[#D93829] active:scale-90 transition-all"
                aria-label="Open Navigation Menu"
              >
                <Menu size={22} />
              </button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
