import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sun,
  Moon,
  House,
  UserRound,
  ChartNoAxesColumnIncreasing,
  FolderKanban,
  Wrench,
  BriefcaseBusiness,
  Mail,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { siteConfig } from '../../config/site';

const MOBILE_NAV_ICONS = {
  home: House,
  about: UserRound,
  impact: ChartNoAxesColumnIncreasing,
  projects: FolderKanban,
  skills: Wrench,
  experience: BriefcaseBusiness,
};

const SECTION_IDS = ['home', 'about', 'impact', 'projects', 'skills', 'experience', 'contact'];

export default function Header({ isHidden = false, hasHandledInitialHashRef = null }) {
  if (isHidden) return null;

  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const linkRefs = useRef({});
  const mobileLinkRefs = useRef({});
  const navRef = useRef(null);
  const mobileNavRef = useRef(null);
  const localInitialHashRef = useRef(false);
  const initialHashHandledRef = hasHandledInitialHashRef || localInitialHashRef;
  const [capsuleStyle, setCapsuleStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const [mobileCapsuleStyle, setMobileCapsuleStyle] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });
  const [hoveredMobileId, setHoveredMobileId] = useState(null);
  const [mobileHoverState, setMobileHoverState] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    centerX: 0,
    visible: false,
    glide: false,
    label: '',
  });

  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef(null);

  const scrollToSection = useCallback((targetId, { instant = false } = {}) => {
    const element = document.getElementById(targetId);
    if (!element) return false;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const behavior = instant || prefersReducedMotion ? 'instant' : 'smooth';

    isClickScrollingRef.current = true;
    setActiveSection(targetId);

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(
      () => {
        isClickScrollingRef.current = false;
      },
      behavior === 'instant' ? 60 : 900,
    );

    const headerOffset = 70;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: targetId === 'home' ? 0 : Math.max(0, offsetPosition),
      behavior,
    });

    return true;
  }, []);

  // Active section tracking — single reliable source of truth
  useEffect(() => {
    let ticking = false;
    let initialScrollRafId = null;
    let sectionObserver = null;
    let popStateHandledInTask = false;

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
      for (const id of SECTION_IDS) {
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

    const handlePopState = (e) => {
      if (e?.state?.projectModal) return;
      popStateHandledInTask = true;
      Promise.resolve().then(() => {
        popStateHandledInTask = false;
      });
      const targetId = window.location.hash.replace(/^#/, '') || 'home';
      if (SECTION_IDS.includes(targetId)) {
        scrollToSection(targetId);
      }
    };

    const handleHashChange = () => {
      if (popStateHandledInTask || window.history.state?.projectModal) return;
      const targetId = window.location.hash.replace(/^#/, '');
      if (SECTION_IDS.includes(targetId)) {
        scrollToSection(targetId);
      }
    };

    const rawInitialId = window.location.hash.replace(/^#/, '');
    const shouldScrollInitialHash =
      !initialHashHandledRef.current &&
      !window.history.state?.projectModal &&
      SECTION_IDS.includes(rawInitialId);

    if (shouldScrollInitialHash) {
      isClickScrollingRef.current = true;
      setActiveSection(rawInitialId);

      const attemptInitialHashScroll = () => {
        if (initialHashHandledRef.current) return true;
        if (scrollToSection(rawInitialId, { instant: true })) {
          initialHashHandledRef.current = true;
          return true;
        }
        return false;
      };

      initialScrollRafId = window.requestAnimationFrame(() => {
        if (!attemptInitialHashScroll()) {
          sectionObserver = new MutationObserver(() => {
            if (attemptInitialHashScroll()) {
              sectionObserver?.disconnect();
              sectionObserver = null;
            }
          });
          sectionObserver.observe(document.body, {
            childList: true,
            subtree: true,
          });
        }
      });
    } else if (!initialHashHandledRef.current) {
      initialHashHandledRef.current = true;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    updateActiveSection();

    // Release click scroll lock if user manually touches or scrolls wheel
    const handleManualScrollInput = () => {
      isClickScrollingRef.current = false;
    };
    window.addEventListener('wheel', handleManualScrollInput, { passive: true });
    window.addEventListener('touchstart', handleManualScrollInput, { passive: true });

    return () => {
      if (initialScrollRafId !== null) window.cancelAnimationFrame(initialScrollRafId);
      sectionObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('wheel', handleManualScrollInput);
      window.removeEventListener('touchstart', handleManualScrollInput);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [scrollToSection, initialHashHandledRef]);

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
      const activeMobileEl = mobileLinkRefs.current[activeSection];
      if (activeMobileEl && activeMobileEl.offsetWidth > 0) {
        setMobileCapsuleStyle({
          left: activeMobileEl.offsetLeft,
          top: activeMobileEl.offsetTop,
          width: activeMobileEl.offsetWidth,
          height: activeMobileEl.offsetHeight,
          opacity: 1,
        });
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

  const updateMobileHoverHighlight = (sectionId, label) => {
    const el = mobileLinkRefs.current[sectionId];
    const navEl = mobileNavRef.current;
    if (!el || !navEl || el.offsetWidth === 0) return;

    const navWidth = navEl.clientWidth;
    const rawCenterX = el.offsetLeft + el.offsetWidth / 2 - navEl.scrollLeft;
    const minInset = Math.min(34, navWidth / 2);
    const clampedCenterX = Math.max(minInset, Math.min(navWidth - minInset, rawCenterX));

    setHoveredMobileId(sectionId);
    setMobileHoverState((prev) => ({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      centerX: clampedCenterX,
      visible: true,
      glide: prev.visible,
      label,
    }));
  };

  const clearMobileHoverHighlight = () => {
    setHoveredMobileId(null);
    setMobileHoverState((prev) => ({
      ...prev,
      visible: false,
    }));
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace(/^#/, '');
    if (scrollToSection(targetId)) {
      const targetHash = `#${targetId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ section: targetId, inAppNav: true }, '', targetHash);
      }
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

      {/* Mobile Top-Right Theme Toggle (Screens < 768px only) */}
      <div className="fixed top-3 right-3 z-[999] md:hidden">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="grid place-items-center w-9 h-9 rounded-full backdrop-blur-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          style={{
            background: 'transparent',
            border: '1px solid var(--border-strong)',
            color: 'var(--text)',
          }}
        >
          {theme === 'dark' ? (
            <Sun className="w-[17px] h-[17px] text-yellow-400" />
          ) : (
            <Moon className="w-[17px] h-[17px] text-slate-700" />
          )}
        </button>
      </div>

      {/* Mobile Bottom Floating Navigation Dock — 7 Section Icons (Screens < 768px only) */}
      <div
        className="fixed inset-x-0 z-[999] md:hidden flex justify-center pointer-events-none animate-mobile-dock-enter"
        style={{
          bottom: 'calc(0.875rem + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <div className="relative pointer-events-auto w-[84%] min-[375px]:w-[82%] sm:w-[80%] max-w-[460px]">
          <div
            id="mobile-dock-tooltip"
            role="tooltip"
            aria-hidden={!mobileHoverState.visible}
            className={`mobile-dock-tooltip ${mobileHoverState.visible ? 'is-visible' : ''}`}
            style={{
              transform: `translate3d(${mobileHoverState.centerX}px, 0, 0) translateX(-50%)`,
              transition: mobileHoverState.glide
                ? 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
            }}
          >
            <span className="mobile-dock-tooltip-inner">{mobileHoverState.label}</span>
          </div>

          <nav
            ref={mobileNavRef}
            aria-label="Mobile Navigation"
            onPointerLeave={clearMobileHoverHighlight}
            className="relative w-full h-[62px] min-[375px]:h-[64px] min-[430px]:h-[66px] flex items-center justify-between px-2.5 min-[375px]:px-3 min-[430px]:px-3.5 py-1.5 rounded-full backdrop-blur-xl overflow-x-auto no-scrollbar transition-all duration-300"
            style={{
              background: 'var(--nav-bg)',
              border: '1px solid var(--border-strong)',
              boxShadow:
                theme === 'dark'
                  ? '0 10px 28px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)'
                  : '0 8px 24px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.05)',
            }}
          >
            {/* Sliding Active Indicator Pill with Top-Only Animated Accent Line */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 pointer-events-none rounded-full z-0 overflow-hidden"
              style={{
                transform: `translate3d(${mobileCapsuleStyle.left}px, ${mobileCapsuleStyle.top}px, 0)`,
                width: `${mobileCapsuleStyle.width}px`,
                height: `${mobileCapsuleStyle.height}px`,
                background: 'var(--surface-2)',
                border: '1px solid var(--border-strong)',
                opacity: mobileCapsuleStyle.opacity,
                transition:
                  'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), width 360ms cubic-bezier(0.22, 1, 0.36, 1), height 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
              }}
            >
              <span key={activeSection} className="mobile-dock-top-line" />
            </span>

            {/* Smooth Circular Hover / Focus Highlight */}
            <span
              aria-hidden="true"
              className="mobile-dock-hover-pill absolute left-0 top-0 pointer-events-none rounded-full z-0"
              style={{
                transform: `translate3d(${mobileHoverState.left}px, ${mobileHoverState.top}px, 0)`,
                width: `${mobileHoverState.width}px`,
                height: `${mobileHoverState.height}px`,
                background: 'var(--mobile-dock-hover)',
                opacity: mobileHoverState.visible ? 1 : 0,
                transition: mobileHoverState.glide
                  ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1), height 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
                  : 'opacity 180ms ease',
              }}
            />

            {siteConfig.navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const Icon = MOBILE_NAV_ICONS[sectionId] || House;
              const isActive = activeSection === sectionId;
              const isHovered = hoveredMobileId === sectionId;

              return (
                <a
                  key={link.label}
                  ref={(el) => {
                    mobileLinkRefs.current[sectionId] = el;
                  }}
                  href={link.href}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') {
                      updateMobileHoverHighlight(sectionId, link.label);
                    }
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches?.(':focus-visible')) {
                      updateMobileHoverHighlight(sectionId, link.label);
                    }
                  }}
                  onBlur={clearMobileHoverHighlight}
                  onClick={(e) => {
                    clearMobileHoverHighlight();
                    handleNavClick(e, link.href);
                  }}
                  aria-label={link.label}
                  aria-describedby={isHovered && mobileHoverState.visible ? 'mobile-dock-tooltip' : undefined}
                  className="relative z-10 grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 min-[430px]:w-10 min-[430px]:h-10 rounded-full shrink-0 transition-colors duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  style={{
                    color: isActive ? 'var(--accent)' : isHovered ? 'var(--text)' : 'var(--text-dim)',
                  }}
                >
                  <Icon className="w-[17px] h-[17px] min-[375px]:w-[18px] min-[375px]:h-[18px]" />
                </a>
              );
            })}

            {/* 7. Contact (Let's talk) */}
            <a
              ref={(el) => {
                mobileLinkRefs.current.contact = el;
              }}
              href="#contact"
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') {
                  updateMobileHoverHighlight('contact', 'Contact');
                }
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches?.(':focus-visible')) {
                  updateMobileHoverHighlight('contact', 'Contact');
                }
              }}
              onBlur={clearMobileHoverHighlight}
              onClick={(e) => {
                clearMobileHoverHighlight();
                handleNavClick(e, '#contact');
              }}
              aria-label="Contact"
              aria-describedby={
                hoveredMobileId === 'contact' && mobileHoverState.visible ? 'mobile-dock-tooltip' : undefined
              }
              className="relative z-10 grid place-items-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 min-[430px]:w-10 min-[430px]:h-10 rounded-full shrink-0 transition-colors duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                color: isContactActive
                  ? 'var(--accent)'
                  : hoveredMobileId === 'contact'
                    ? 'var(--text)'
                    : 'var(--text-dim)',
              }}
            >
              <Mail className="w-[17px] h-[17px] min-[375px]:w-[18px] min-[375px]:h-[18px]" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
