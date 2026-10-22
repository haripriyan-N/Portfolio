import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { siteConfig } from '../../config/site';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['home', 'about', 'impact', 'projects', 'skills', 'experience', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -40% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
    }
  };

  return (
    <header className="z-[999] relative">
      {/* Desktop Floating Pill Navbar (Screens >= 768px) */}
      <div className="fixed top-4 inset-x-0 z-[999] hidden md:flex justify-center pointer-events-none px-4 transition-all duration-300">
        <nav
          className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 backdrop-blur-xl rounded-full max-w-full overflow-x-auto no-scrollbar transition-all duration-300 shadow-md"
          style={{
            background: 'var(--nav-bg)',
            border: '1px solid var(--border)',
            boxShadow: isScrolled
              ? '0 12px 36px rgba(0, 0, 0, 0.2)'
              : '0 6px 24px rgba(0, 0, 0, 0.1)',
            height: '46px',
            minHeight: '46px',
          }}
          aria-label="Main Navigation"
        >
          {siteConfig.navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors hover:opacity-95"
                style={{
                  color: isActive ? 'var(--text)' : 'var(--text-dim)',
                }}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 -z-10 rounded-full transition-all duration-200"
                    style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                  />
                )}
                {link.label}
              </a>
            );
          })}

          {/* Let's Talk CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-semibold transition-transform hover:scale-[1.02] active:scale-95 ml-1 inline-flex items-center justify-center min-w-[85px] leading-normal"
            style={{
              background: 'var(--text)',
              color: 'var(--bg)',
            }}
          >
            Let's talk
          </a>

          {/* Separator */}
          <span className="mx-0.5 h-4 w-px shrink-0" style={{ background: 'var(--border)' }} />

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid place-items-center w-8 h-8 rounded-full shrink-0 transition-all hover:scale-105 active:scale-95 cursor-pointer ml-0.5"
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
      <div className="fixed top-3 inset-x-3 z-[999] md:hidden flex items-center justify-between">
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
              className="w-full block py-3.5 rounded-xl text-center text-[15px] font-semibold transition-transform active:scale-95"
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
