import React, { useRef, useState, useEffect } from 'react';
import { siteConfig } from '../config/site';

/**
 * Company Logo with graceful fallback
 * Displays /Company.jpeg for Techcess Infotech Solutions with crisp sizing and error handling
 */
function CompanyLogo() {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 grid place-items-center bg-white border shadow-sm"
      style={{
        borderColor: 'var(--border)',
      }}
    >
      {!hasError ? (
        <img
          src="/Company.jpeg"
          alt="Techcess Infotech Solutions logo"
          onError={() => setHasError(true)}
          className="w-full h-full object-contain p-1"
          loading="lazy"
        />
      ) : (
        <div
          className="w-full h-full grid place-items-center font-mono text-xs font-bold"
          style={{
            background: 'linear-gradient(135deg, #1f143d 0%, #120a26 100%)',
            color: '#a78bfa',
          }}
        >
          TS
        </div>
      )}
    </div>
  );
}

/**
 * Experience Card Component
 */
function ExperienceCard({ exp }) {
  return (
    <div
      tabIndex={0}
      className="experience-card group relative rounded-2xl p-6 sm:p-7 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      style={{
        background: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Card Header: Company Logo, Company Name, Role & Period Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <CompanyLogo />
          <div className="min-w-0">
            <div
              className="text-[13px] font-mono uppercase tracking-wider font-semibold truncate"
              style={{ color: 'var(--accent)' }}
            >
              {exp.company}
            </div>
            <h3 className="text-[18px] sm:text-[19px] font-semibold text-[var(--text)] tracking-[-0.015em] transition-colors duration-200 group-hover:text-[var(--accent)]">
              {exp.role}
            </h3>
          </div>
        </div>

        {/* Period Badge */}
        <div className="badge-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-mono flex-shrink-0 self-start sm:self-auto font-medium">
          <span>{exp.period}</span>
          {exp.isCurrent && (
            <span
              className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse"
              title="Current Position"
              aria-label="Current Position"
            />
          )}
        </div>
      </div>

      {/* Description */}
      <p
        className="text-[13.5px] sm:text-[14px] leading-relaxed mb-5"
        style={{ color: 'var(--text-dim)' }}
      >
        {exp.description}
      </p>

      {/* Technology Badges */}
      {exp.tags && exp.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          {exp.tags.map((tech, techIdx) => (
            <span
              key={techIdx}
              className="badge-pill font-mono text-[11px] px-2.5 py-0.5 rounded-full font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const [lineProgress, setLineProgress] = useState(0);
  const [activeMarker0, setActiveMarker0] = useState(false);
  const [activeMarker1, setActiveMarker1] = useState(false);

  // Progressive scroll-linked timeline reveal
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setLineProgress(100);
      setActiveMarker0(true);
      setActiveMarker1(true);
      return;
    }

    let ticking = false;

    const updateProgress = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start revealing line as section enters 75% of viewport
      const triggerPoint = windowHeight * 0.75;
      const scrollPosition = triggerPoint - rect.top;
      const totalHeight = rect.height;

      const progress = Math.min(Math.max((scrollPosition / totalHeight) * 100, 0), 100);
      setLineProgress(progress);

      // Thresholds for activating markers
      setActiveMarker0(progress > 15);
      setActiveMarker1(progress > 60);

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const experiences = siteConfig.experience || [];
  const entry0 = experiences[0];
  const entry1 = experiences[1];

  return (
    <section id="experience" ref={sectionRef} className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="reveal-on-scroll mb-14 sm:mb-20">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent)' }}
        >
          <span className="inline-block w-6 h-px" style={{ background: 'var(--accent)' }} />
          Experience
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Where I've{' '}
          <span className="font-serif-italic" style={{ color: 'var(--accent)' }}>
            grown
          </span>{' '}
          as a developer.
        </h2>
      </div>

      {/* Timeline Section Container */}
      <div className="relative">
        {/* DESKTOP CENTRAL VERTICAL TIMELINE LINE (hidden on mobile/tablet) */}
        <div
          className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-[2px] rounded-full pointer-events-none"
          style={{ background: 'var(--border)' }}
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-6 w-[2px] rounded-full pointer-events-none transition-[height] duration-200 ease-out"
          style={{
            background: 'linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 65%, var(--accent) 100%)',
            height: `${lineProgress}%`,
            maxHeight: 'calc(100% - 48px)',
          }}
          aria-hidden="true"
        />

        {/* MOBILE/TABLET LEFT VERTICAL TIMELINE LINE (hidden on desktop) */}
        <div
          className="lg:hidden absolute left-4 sm:left-6 top-6 bottom-6 w-[2px] rounded-full pointer-events-none"
          style={{ background: 'var(--border)' }}
          aria-hidden="true"
        />
        <div
          className="lg:hidden absolute left-4 sm:left-6 top-6 w-[2px] rounded-full pointer-events-none transition-[height] duration-200 ease-out"
          style={{
            background: 'linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 65%, var(--accent) 100%)',
            height: `${lineProgress}%`,
            maxHeight: 'calc(100% - 48px)',
          }}
          aria-hidden="true"
        />

        {/* ============================================================== */}
        {/* ENTRY 1: Full Stack Developer (Current Role)                   */}
        {/* ============================================================== */}
        {entry0 && (
          <div className="relative mb-12 sm:mb-16 lg:mb-20">
            {/* Desktop Layout (Alternating Left) */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left Column: Experience Card */}
              <div className="pr-4">
                <div className="reveal-on-scroll reveal-delay-1">
                  <ExperienceCard exp={entry0} />
                </div>
              </div>

              {/* Center Timeline Node Marker & Connector */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex items-center justify-center z-10 pointer-events-none"
                aria-hidden="true"
              >
                {/* Horizontal Connector to Left Card */}
                <div
                  className="absolute right-full top-1/2 -translate-y-1/2 w-8 h-px border-t border-dashed transition-colors duration-300"
                  style={{ borderColor: activeMarker0 ? 'var(--accent)' : 'var(--border)' }}
                />

                {/* Circular Marker Node */}
                <div
                  className="w-5 h-5 rounded-full border-2 grid place-items-center transition-all duration-300"
                  style={{
                    background: 'var(--surface)',
                    borderColor: activeMarker0 ? 'var(--accent)' : 'var(--border)',
                    boxShadow: activeMarker0 ? '0 0 12px rgba(124, 58, 237, 0.45)' : 'none',
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full transition-colors duration-300"
                    style={{
                      background: activeMarker0 ? 'var(--accent)' : 'var(--border)',
                    }}
                  />
                </div>
              </div>

              {/* Right Column: Balanced Period Milestone Badge */}
              <div className="pl-4">
                <div
                  className="inline-flex items-center gap-3 font-mono text-[13px] font-medium transition-colors duration-300"
                  style={{ color: activeMarker0 ? 'var(--accent)' : 'var(--text-dim)' }}
                >
                  <span className="w-8 h-px bg-[var(--border)]" />
                  <span>Present Role · Techcess Infotech</span>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Single-Column Layout (Left aligned line, cards on right) */}
            <div className="lg:hidden relative pl-10 sm:pl-16">
              {/* Mobile Timeline Node Marker */}
              <div
                className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-10 flex items-center pointer-events-none"
                aria-hidden="true"
              >
                <div
                  className="w-4 h-4 rounded-full border-2 grid place-items-center transition-all duration-300"
                  style={{
                    background: 'var(--surface)',
                    borderColor: activeMarker0 ? 'var(--accent)' : 'var(--border)',
                    boxShadow: activeMarker0 ? '0 0 10px rgba(124, 58, 237, 0.4)' : 'none',
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                    style={{
                      background: activeMarker0 ? 'var(--accent)' : 'var(--border)',
                    }}
                  />
                </div>

                {/* Horizontal Connector Arm into Card */}
                <div
                  className="w-4 sm:w-6 h-px border-t border-dashed"
                  style={{ borderColor: activeMarker0 ? 'var(--accent)' : 'var(--border)' }}
                />
              </div>

              <div className="reveal-on-scroll reveal-delay-1">
                <ExperienceCard exp={entry0} />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ENTRY 2: Full Stack Developer Intern (Earlier Role)            */}
        {/* ============================================================== */}
        {entry1 && (
          <div className="relative">
            {/* Desktop Layout (Alternating Right) */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left Column: Balanced Period Milestone Badge */}
              <div className="pr-4 flex justify-end">
                <div
                  className="inline-flex items-center gap-3 font-mono text-[13px] font-medium transition-colors duration-300"
                  style={{ color: activeMarker1 ? 'var(--accent)' : 'var(--text-dim)' }}
                >
                  <span>Internship · Techcess Infotech</span>
                  <span className="w-8 h-px bg-[var(--border)]" />
                </div>
              </div>

              {/* Center Timeline Node Marker & Connector */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex items-center justify-center z-10 pointer-events-none"
                aria-hidden="true"
              >
                {/* Circular Marker Node */}
                <div
                  className="w-5 h-5 rounded-full border-2 grid place-items-center transition-all duration-300"
                  style={{
                    background: 'var(--surface)',
                    borderColor: activeMarker1 ? 'var(--accent)' : 'var(--border)',
                    boxShadow: activeMarker1 ? '0 0 12px rgba(124, 58, 237, 0.45)' : 'none',
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full transition-colors duration-300"
                    style={{
                      background: activeMarker1 ? 'var(--accent)' : 'var(--border)',
                    }}
                  />
                </div>

                {/* Horizontal Connector to Right Card */}
                <div
                  className="absolute left-full top-1/2 -translate-y-1/2 w-8 h-px border-t border-dashed transition-colors duration-300"
                  style={{ borderColor: activeMarker1 ? 'var(--accent)' : 'var(--border)' }}
                />
              </div>

              {/* Right Column: Experience Card */}
              <div className="pl-4">
                <div className="reveal-on-scroll reveal-delay-2">
                  <ExperienceCard exp={entry1} />
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Single-Column Layout (Left aligned line, cards on right) */}
            <div className="lg:hidden relative pl-10 sm:pl-16">
              {/* Mobile Timeline Node Marker */}
              <div
                className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-10 flex items-center pointer-events-none"
                aria-hidden="true"
              >
                <div
                  className="w-4 h-4 rounded-full border-2 grid place-items-center transition-all duration-300"
                  style={{
                    background: 'var(--surface)',
                    borderColor: activeMarker1 ? 'var(--accent)' : 'var(--border)',
                    boxShadow: activeMarker1 ? '0 0 10px rgba(124, 58, 237, 0.4)' : 'none',
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                    style={{
                      background: activeMarker1 ? 'var(--accent)' : 'var(--border)',
                    }}
                  />
                </div>

                {/* Horizontal Connector Arm into Card */}
                <div
                  className="w-4 sm:w-6 h-px border-t border-dashed"
                  style={{ borderColor: activeMarker1 ? 'var(--accent)' : 'var(--border)' }}
                />
              </div>

              <div className="reveal-on-scroll reveal-delay-2">
                <ExperienceCard exp={entry1} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
