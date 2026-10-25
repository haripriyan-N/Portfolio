import React, { useEffect } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import ScrollProgress from './components/layout/ScrollProgress';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import RightScrollControls from './components/common/RightScrollControls';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Impact from './sections/Impact';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

export default function App() {
  // Global subtle ambient pointer-follow glow across the entire page
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mediaQuery.matches) return;

    let ticking = false;
    const handlePointerMove = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
          document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
          document.documentElement.style.setProperty('--cursor-opacity', '1');
          ticking = false;
        });
        ticking = true;
      }
    };

    const handlePointerLeave = () => {
      document.documentElement.style.setProperty('--cursor-opacity', '0');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  // Tasteful scroll-reveal animations for section headings and cards
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const elements = document.querySelectorAll('.reveal-on-scroll');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.08,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider>
      {/* Ambient Radial Background Glow */}
      <div className="bg-glow" aria-hidden="true" />

      {/* Subtle Noise Texture Overlay */}
      <div className="noise" aria-hidden="true" />

      {/* Global Soft Interactive Cursor Aura */}
      <div className="cursor-aura" aria-hidden="true" />

      {/* Top Scroll Reading Progress */}
      <ScrollProgress />

      {/* Floating Pill Sticky Navigation Header */}
      <Header />

      {/* Main Portfolio Sections */}
      <main className="mx-auto w-full max-w-[1240px] px-6 lg:px-10 relative z-10">
        <Hero />
        <About />
        <Impact />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Right Side Scroll Controls (Back to top with progress) */}
      <RightScrollControls />
    </ThemeProvider>
  );
}
