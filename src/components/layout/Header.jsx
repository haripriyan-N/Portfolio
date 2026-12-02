import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, House, Github, Linkedin, X, Mail, FileText } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { siteConfig } from '../../config/site';

export default function Header({ isHidden = false }) {
  if (isHidden) return null;

  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const linkRefs = useRef({});
  const navRef = useRef(null);
  const [capsuleStyle, setCapsuleStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef(null);

  // Active section tracking — single reliable source of truth
  useEffect(() => {
    const sectionIds = ['home', 'about', 'impact', 'projects', 'skills', 'experience', 'contact'];

    let ticking = false;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      setIsScrolled(scrollY > 20);

      // Do not overwrite active section if smooth scrolling from a user click
      if (isClickScrollingRef.current) return;

      // 1. Boundary: Top of page is always 'home'
      if (scrollY < 90) {
        setActiveSection('home');
        return;
      }

      // 2. Boundary: Contact section active when scrolled into view or near document bottom
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const contactRect = contactEl.getBoundingClientRect();
        if (contactRect.top <= 200 || viewportHeight + scrollY >= documentHeight - 140) {
          setActiveSection('contact');
          return;
        }
      }

      // 3. Middle sections: find the section intersecting the 120px reading threshold
      const readingLine = 120;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= readingLine && rect.bottom > readingLine) {
          setActiveSection(id);
          return;
        }
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActiveSection();

    // Release click scroll lock if user manually touches or scrolls wheel
    const handleManualScrollInput = () => {
      isClickScrollingRef.current = false;
    };
    window.addEventListener('wheel', handleManualScrollInput, { passive: true });
    window.addEventListener('touchstart', handleManualScrollInput, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleManualScrollInput);
      window.removeEventListener('touchstart', handleManualScrollInput);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, []);

  // Update sliding active capsule position whenever activeSection or window size changes
  useEffect(() => {
    const updateCapsule = () => {
      const activeEl = linkRefs.current[activeSection];
      if (activeEl) {
        setCapsuleStyle({
          left: activeEl.offsetLeft,
          top: activeEl.offsetTop,
          width: activeEl.offsetWidth,
          height: activeEl.offsetHeight,
          opacity: 1,
        });
      } else {
        // When activeSection has no direct nav pill (e.g. 'contact', which is represented by Let's talk CTA), fade out capsule
        setCapsuleStyle((prev) => ({
          ...prev,
          opacity: 0,
        }));
      }
    };

    updateCapsule();
    const timer = setTimeout(updateCapsule, 40);
    const timer2 = setTimeout(updateCapsule, 150);
    window.addEventListener('resize', updateCapsule);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      window.removeEventListener('resize', updateCapsule);
    };
  }, [activeSection]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      isClickScrollingRef.current = true;
      setActiveSection(targetId);

      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = setTimeout(() => {
        isClickScrollingRef.current = false;
      }, 900);

      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: targetId === 'home' ? 0 : Math.max(0, offsetPosition),
        behavior: 'smooth',
      });
    }
  };

  const isContactActive = activeSection === 'contact';
  const xUrl = siteConfig.socials?.x || siteConfig.socials?.twitter || '';

  return (
    <header className="z-[999] relative">
      {/* Desktop Floating Pill Navbar (Screens >= 768px) */}
      <div className="fixed top-4 inset-x-0 z-[999] hidden md:flex justify-center pointer-events-none px-4 transition-all duration-300 animate-header-enter">
        <nav
          ref={navRef}
          className="relative pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-3.5 py-1.5 backdrop-blur-xl rounded-full max-w-full overflow-x-auto no-scrollbar transition-all duration-300 shadow-md"
          style={{
            background: 'var(--nav-bg)',
            border: '1px solid var(--border)',
            boxShadow: isScrolled
              ? '0 12px 36px rgba(0, 0, 0, 0.2)'
              : '0 6px 24px rgba(0, 0, 0, 0.1)',
            height: '50px',
            minHeight: '50px',
          }}
          aria-label="Main Navigation"
        >
          {/* Sliding Active Navigation Capsule — perfectly aligned to item boundaries */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 pointer-events-none rounded-full z-0"
            style={{
              transform: `translate3d(${capsuleStyle.left}px, ${capsuleStyle.top}px, 0)`,
              width: `${capsuleStyle.width}px`,
              height: `${capsuleStyle.height}px`,
              background: 'var(--surface-2)',
              border: '1px solid var(--border-strong)',
              opacity: capsuleStyle.opacity,
              transition:
                'transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1), width 300ms cubic-bezier(0.2, 0.8, 0.2, 1), height 300ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 200ms ease',
            }}
          />

          {siteConfig.navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.label}
                ref={(el) => {
                  linkRefs.current[sectionId] = el;
                }}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative z-10 px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-200 hover:opacity-95"
                style={{
                  color: isActive ? 'var(--text)' : 'var(--text-dim)',
                }}
              >
                {link.label}
              </a>
            );
          })}

          {/* Let's Talk CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className={`relative z-10 shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-200 ml-1 inline-flex items-center justify-center min-w-[85px] leading-normal ${
              isContactActive
                ? 'ring-2 ring-violet-500/80 shadow-[0_0_12px_rgba(167,139,250,0.35)]'
                : 'hover:scale-[1.02] active:scale-95'
            }`}
            style={{
              background: 'var(--text)',
              color: 'var(--bg)',
            }}
          >
            Let's talk
          </a>

          {/* Separator */}
          <span className="relative z-10 mx-0.5 h-4 w-px shrink-0" style={{ background: 'var(--border)' }} />

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="relative z-10 grid place-items-center w-8 h-8 rounded-full shrink-0 transition-all hover:scale-105 active:scale-95 cursor-pointer ml-0.5 bg-transparent"
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {theme === 'dark' ? (
              <Sun size={15} className="text-yellow-400" />
            ) : (
              <Moon size={15} className="text-slate-700" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Bottom Floating Navigation Dock (Screens < 768px only) */}
      <div
        className="fixed inset-x-3 z-[999] md:hidden flex justify-center pointer-events-none"
        style={{
          bottom: 'calc(0.875rem + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <nav
          aria-label="Mobile Navigation"
          className="pointer-events-auto flex items-center justify-center gap-1 min-[375px]:gap-1.5 min-[410px]:gap-2 px-2 py-1.5 min-[375px]:px-3 min-[375px]:py-2 rounded-full backdrop-blur-xl max-w-full overflow-x-auto no-scrollbar transition-all duration-300"
          style={{
            background: 'var(--nav-bg)',
            border: '1px solid var(--border-strong)',
            boxShadow:
              theme === 'dark'
                ? '0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)'
                : '0 10px 30px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* 1. Home */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label="Home"
            title="Home"
            className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{
              background: activeSection === 'home' ? 'var(--surface-2)' : 'transparent',
              border:
                activeSection === 'home'
                  ? '1px solid var(--border-strong)'
                  : '1px solid transparent',
              color: activeSection === 'home' ? 'var(--accent)' : 'var(--text-dim)',
            }}
          >
            <House className="w-[17px] h-[17px]" />
          </a>

          {/* 2. GitHub */}
          {siteConfig.socials?.github && (
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{ color: 'var(--text-dim)' }}
            >
              <Github className="w-[17px] h-[17px]" />
            </a>
          )}

          {/* 3. LinkedIn */}
          {siteConfig.socials?.linkedin && (
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{ color: 'var(--text-dim)' }}
            >
              <Linkedin className="w-[17px] h-[17px]" />
            </a>
          )}

          {/* 4. X (if configured) */}
          {xUrl && (
            <a
              href={xUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              title="X"
              className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{ color: 'var(--text-dim)' }}
            >
              <X className="w-[17px] h-[17px]" />
            </a>
          )}

          {/* 5. Email */}
          {siteConfig.socials?.email && (
            <a
              href={siteConfig.socials.email}
              aria-label="Email"
              title="Email"
              className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{ color: 'var(--text-dim)' }}
            >
              <Mail className="w-[17px] h-[17px]" />
            </a>
          )}

          {/* 6. Resume */}
          {siteConfig.resumeUrl && (
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              title="Resume"
              className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{ color: 'var(--text-dim)' }}
            >
              <FileText className="w-[17px] h-[17px]" />
            </a>
          )}

          {/* Subtle Vertical Divider */}
          <span
            aria-hidden="true"
            className="h-5 w-px shrink-0 mx-0.5"
            style={{ background: 'var(--border-strong)' }}
          />

          {/* 7. Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{ color: 'var(--text)' }}
          >
            {theme === 'dark' ? (
              <Sun className="w-[17px] h-[17px] text-yellow-400" />
            ) : (
              <Moon className="w-[17px] h-[17px] text-slate-700" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
