import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { siteConfig } from '../../config/site';

export default function Header({ isHidden = false }) {
  if (isHidden) return null;

  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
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
            className="relative z-10 grid place-items-center w-8 h-8 rounded-full shrink-0 transition-all hover:scale-105 active:scale-95 cursor-pointer ml-0.5"
            style={{
              background: 'var(--surface)',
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

      {/* Mobile Top Navbar (Screens < 768px) */}
      <div className="fixed top-3 inset-x-3 z-[999] md:hidden flex items-center justify-between animate-header-enter">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="px-3.5 py-2 rounded-full text-[13px] font-semibold backdrop-blur-xl flex items-center gap-2"
          style={{
            background: 'var(--nav-bg)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          }}
        >
          <span className="status-dot" />
          <span>{siteConfig.shortName}</span>
        </a>

        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid place-items-center w-9 h-9 rounded-full backdrop-blur-xl transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'var(--nav-bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {theme === 'dark' ? (
              <Sun size={16} className="text-yellow-400" />
            ) : (
              <Moon size={16} className="text-slate-700" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="grid place-items-center w-9 h-9 rounded-full backdrop-blur-xl transition-all active:scale-95"
            style={{
              background: 'var(--nav-bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay / Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[998] md:hidden backdrop-blur-2xl p-6 pt-20 flex flex-col justify-between"
          style={{
            background: 'var(--bg)',
            backgroundColor: theme === 'dark' ? 'rgba(10, 10, 15, 0.95)' : 'rgba(250, 250, 250, 0.95)',
          }}
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {siteConfig.navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-3 rounded-2xl text-[16px] font-medium transition-colors flex items-center justify-between"
                  style={{
                    color: isActive ? 'var(--text)' : 'var(--text-dim)',
                    background: isActive ? 'var(--surface-2)' : 'transparent',
                    border: isActive ? '1px solid var(--border)' : '1px solid transparent',
                  }}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="status-dot" />}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className={`w-full block py-3.5 rounded-xl text-center text-[15px] font-semibold transition-all active:scale-95 ${
                isContactActive ? 'ring-2 ring-violet-500/80 shadow-md' : ''
              }`}
              style={{
                background: 'var(--text)',
                color: 'var(--bg)',
              }}
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
