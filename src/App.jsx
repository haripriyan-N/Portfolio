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
  // Global subtle cursor-follow spotlight on desktop devices
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    let ticking = false;
    const handlePointerMove = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
          document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <ThemeProvider>
      {/* Ambient Radial Background Glow */}
      <div className="bg-glow" aria-hidden="true" />

      {/* Subtle Noise Texture Overlay */}
      <div className="noise" aria-hidden="true" />

      {/* Global Cursor Follow Spotlight */}
      <div className="cursor-spotlight" aria-hidden="true" />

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
