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

const FOCUS_BOTTOM = 0.49;
const FADE_END = 0.84;

function renderEngineeringWithDot() {
  return (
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
  );
}

export function IdentityScene() {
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
      const vh = window.innerHeight || 800;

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
          const opacity = 1 - eased * 0.9;
          const blur = eased * 4.5;

          el.style.opacity = opacity.toFixed(3);
          el.style.filter = `blur(${blur.toFixed(2)}px)`;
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
    window.dispatchEvent(
      new CustomEvent('lenis-scroll-to', {
        detail: { target: '#contact' },
      }),
    );
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="relative w-full bg-[#F4F1EA] text-[#141414] border-t border-[rgba(20,20,20,0.08)] px-6 md:px-12 lg:pl-24 lg:pr-12"
    >
      <div className="max-w-[1520px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
        {/* Left Column: Sticky Vertically Centered Statement & CTA */}
        <div className="md:col-span-6 md:sticky md:top-0 md:h-screen flex flex-col justify-center items-start md:items-end md:text-right pt-24 md:pt-0">
          <h2
            className="font-black uppercase text-[#D93829] leading-[0.94] tracking-[-0.02em] lg:whitespace-nowrap"
            style={{
              fontFamily: "'Big Shoulders Display', Impact, sans-serif",
              fontSize: 'clamp(2.25rem, 3.45vw, 3.9rem)',
            }}
          >
            I&apos;M YOUR ENGINEER TO GET SH*T DONE
          </h2>

          <p className="mt-5 max-w-[560px] text-[15px] md:text-[17px] lg:text-[19px] leading-[1.42] text-[#141414] font-body font-normal">
            i&apos;ve built full-stack web apps from scratch and torn systems apart to fix security
            flaws. i&apos;ve engineered real-time platforms, ML anomaly detectors, and hardened cloud
            networks. name it, i&apos;ve shipped it. if not, i&apos;ll figure it out. whenever,
            wherever, i don&apos;t ship mediocre.
          </p>

          <a
            href="#contact"
            onClick={scrollToContact}
            className="mt-7 font-mono text-xs md:text-[13.5px] lg:text-[14px] tracking-[0.14em] uppercase text-[#D93829] hover:text-[#141414] transition-colors"
          >
            [ PUT ME TO WORK ]
          </a>
        </div>

        {/* Right Column: Monumental Scroll-Driven Condensed Discipline Stack */}
        <div
          className="md:col-span-6 flex flex-col items-start gap-1 md:gap-1.5 pt-4 pb-24 md:pt-[58vh] md:pb-[65vh] select-none"
          style={{ fontFamily: "'Big Shoulders Display', Impact, sans-serif" }}
        >
          {DISCIPLINES.map((item, idx) => (
            <div
              key={item.key}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="flex flex-col items-start font-black leading-[0.83] tracking-[-0.015em] uppercase text-[#141414] will-change-[opacity,filter]"
              style={{ fontSize: 'clamp(3.75rem, 7.6vw, 7.75rem)' }}
            >
              {item.lines.map((line, lineIdx) => (
                <span key={line} className="block">
                  {item.dotOnLineIndex === lineIdx ? renderEngineeringWithDot() : line}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
