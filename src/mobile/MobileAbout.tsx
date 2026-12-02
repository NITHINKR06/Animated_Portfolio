import React, { useEffect, useRef } from 'react';

interface DisciplineItem {
  key: string;
  lines: string[];
  dotOnLineIndex?: number;
}

const DISCIPLINES: DisciplineItem[] = [
  { key: 'engineering', lines: ['ENGINEERING'], dotOnLineIndex: 0 },
  { key: 'cybersecurity', lines: ['CYBERSECURITY'] },
  { key: 'architecture', lines: ['SYSTEM', 'ARCHITECTURE'] },
  { key: 'fullstack', lines: ['FULL-STACK WEB'] },
  { key: 'cloud', lines: ['CLOUD & DEVOPS'] },
  { key: 'anomaly', lines: ['ANOMALY', 'DETECTION'] },
];

const FOCUS_BOTTOM = 0.6;
const FADE_END = 0.92;

export function MobileAbout() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      itemRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = '1';
        el.style.filter = 'blur(0px)';
      });
      return;
    }

    let rafId = 0;

    const updateFocus = () => {
      rafId = 0;
      const vh = window.innerHeight || 700;

      for (let i = 0; i < itemRefs.current.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const centerNorm = (rect.top + rect.height * 0.5) / vh;

        if (centerNorm <= FOCUS_BOTTOM) {
          el.style.opacity = '1';
          el.style.filter = 'blur(0px)';
        } else {
          const raw = (centerNorm - FOCUS_BOTTOM) / (FADE_END - FOCUS_BOTTOM);
          const t = Math.min(1, Math.max(0, raw));
          const eased = t * t * (3 - 2 * t);
          el.style.opacity = (1 - eased * 0.88).toFixed(3);
          el.style.filter = `blur(${(eased * 4).toFixed(2)}px)`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFocus);
      }
    };

    updateFocus();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="relative w-full bg-[#F4F1EA] text-[#141414] py-20 px-6 border-t border-[rgba(20,20,20,0.08)]"
    >
      <div className="max-w-xl mx-auto flex flex-col gap-12">
        <div>
          <h2
            className="font-black text-[38px] sm:text-[46px] leading-[0.94] tracking-[-0.02em] uppercase text-[#D93829]"
            style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
          >
            I&apos;M YOUR ENGINEER TO GET SH*T DONE
          </h2>

          <p className="mt-4 text-[15px] sm:text-base leading-[1.45] text-[#141414] font-body font-normal">
            i&apos;ve built full-stack web apps from scratch and torn systems apart to fix security
            flaws. i&apos;ve engineered real-time platforms, ML anomaly detectors, and hardened cloud
            networks. name it, i&apos;ve shipped it. if not, i&apos;ll figure it out. whenever,
            wherever, i don&apos;t ship mediocre.
          </p>

          <a
            href="#contact"
            onClick={scrollToContact}
            className="inline-block mt-6 font-mono text-xs sm:text-[13px] tracking-[0.14em] uppercase text-[#D93829]"
          >
            [ PUT ME TO WORK ]
          </a>
        </div>

        <div
          className="flex flex-col items-start gap-1 select-none"
          style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
        >
          {DISCIPLINES.map((item, idx) => (
            <div
              key={item.key}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="flex flex-col items-start font-black text-[64px] sm:text-[82px] leading-[0.83] tracking-[-0.015em] uppercase text-[#141414] will-change-[opacity,filter]"
            >
              {item.lines.map((line, lineIdx) => (
                <span key={line} className="block">
                  {item.dotOnLineIndex === lineIdx ? (
                    <span>
                      ENGINEER
                      <span className="relative inline-block">
                        I
                        <span
                          aria-hidden="true"
                          className="absolute -top-[0.06em] left-1/2 -translate-x-1/2 w-[0.095em] h-[0.095em] rounded-full bg-[#D93829]"
                        />
                      </span>
                      NG
                    </span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
