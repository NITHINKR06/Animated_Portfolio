/**
 * @component MobileNav
 * @description Floating Mobile Navigation Bubble
 * Stylized in Obsidian × Burgundy × Champagne visual direction.
 *
 * @author Nithin K R (https://github.com/NITHINKR06)
 * @license Attribution required
 */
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
import { useState, useEffect } from 'react';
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
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();
  const location = useLocation();

  const isOnServicesPage = location.pathname === '/services';

  useEffect(() => {
    const onScroll = () => {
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
      const scrollPos = window.scrollY + window.innerHeight * 0.4;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsOpen(false);
    if (isOnServicesPage) {
      navigate('/');
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent('lenis-scroll-to', {
            detail: { target: href },
          }),
        );
      }, 300);
      return;
    }

    window.dispatchEvent(
      new CustomEvent('lenis-scroll-to', {
        detail: { target: href },
      }),
    );
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
      >
        <motion.div
          animate={
            isOpen
              ? { width: '310px', height: 'auto', borderRadius: '20px' }
              : { width: '54px', height: '54px', borderRadius: '27px' }
          }
          className="bg-white/95 backdrop-blur-2xl border border-[rgba(20,20,20,0.14)] overflow-hidden shadow-[0_12px_36px_rgba(20,20,20,0.14)] transition-all duration-300 ease-out"
        >
          {isOpen ? (
            <div className="p-4 flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleClick(item.href)}
                      className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-colors ${
                        isActive
                          ? 'bg-[#D93829] border-[#D93829] text-white'
                          : 'bg-[#F4F1EA] border-[rgba(20,20,20,0.08)] text-[#5E5A54] hover:text-[#141414]'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-[10px] font-mono tracking-wider uppercase">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions Row */}
              <div className="flex items-center gap-2 pt-2 border-t border-[rgba(20,20,20,0.08)]">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    navigate(isOnServicesPage ? '/' : '/services');
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[rgba(20,20,20,0.14)] bg-[#F4F1EA] font-mono text-xs text-[#141414]"
                >
                  <Sparkles size={13} className="text-[#D93829]" />
                  <span>{isOnServicesPage ? 'PORTFOLIO' : 'SERVICES'}</span>
                </button>

                {onResumeClick && (
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onResumeClick();
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[#D93829] bg-[#D93829] font-mono text-xs text-white"
                  >
                    <FileText size={13} />
                    <span>RESUME</span>
                  </button>
                )}

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg border border-[rgba(20,20,20,0.12)] text-[#5E5A54] hover:text-[#141414]"
                  aria-label="Close menu"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsOpen(true)}
              className="w-full h-full flex items-center justify-center text-[#141414] hover:text-[#D93829] transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu size={22} />
            </button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
