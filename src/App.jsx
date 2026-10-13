import React from 'react';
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
import Publications from './sections/Publications';
import Contact from './sections/Contact';

export default function App() {
  return (
    <ThemeProvider>
      {/* Ambient Radial Background Glow */}
      <div className="bg-glow" aria-hidden="true" />

      {/* Subtle Noise Texture Overlay */}
      <div className="noise" aria-hidden="true" />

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
        <Publications />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Right Side Scroll Controls (Back to top with progress) */}
      <RightScrollControls />
    </ThemeProvider>
  );
}
