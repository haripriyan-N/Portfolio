import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Github, ExternalLink, Folder, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Projects() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    // Sub-pixel tolerance of 3px
    setCanScrollLeft(el.scrollLeft > 3);
    setCanScrollRight(maxScrollLeft > 3 && el.scrollLeft < maxScrollLeft - 3);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollButtons();

    const handleScroll = () => {
      updateScrollButtons();
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateScrollButtons, { passive: true });

    // Ensure buttons reflect state after layout / font settling
    const timer = setTimeout(updateScrollButtons, 300);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollButtons);
      clearTimeout(timer);
    };
  }, [updateScrollButtons]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector('.project-card');
    const scrollAmount = firstCard ? firstCard.offsetWidth + 20 : 360;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header with Reference Image 2 Heading & Carousel Navigation */}
      <div className="reveal-on-scroll mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div
            className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
            style={{ color: 'var(--accent)' }}
          >
            <span className="inline-block w-6 h-px" style={{ background: 'var(--accent)' }} />
            Projects
          </div>
          <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
            Crafted with{' '}
            <span className="font-serif-italic" style={{ color: 'var(--accent)' }}>
              precision
            </span>{' '}
            & modern code.
          </h2>
          <p className="mt-4 max-w-[580px] text-[15px] sm:text-[16px] leading-relaxed" style={{ color: 'var(--text-dim)' }}>
            Selected applications and systems built with a focus on clean architecture, responsive interfaces, and seamless APIs.
          </p>
        </div>

        {/* Carousel Navigation Arrow Controls */}
        <div className="flex items-center gap-2 flex-shrink-0 self-start md:self-end">
          <button
            type="button"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Previous projects"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl grid place-items-center transition-all duration-200 border disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:border-[var(--accent)] hover:enabled:text-[var(--accent)] hover:enabled:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Next projects"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl grid place-items-center transition-all duration-200 border disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:border-[var(--accent)] hover:enabled:text-[var(--accent)] hover:enabled:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal Projects Track */}
      <div
        ref={scrollRef}
        className="projects-track flex items-stretch gap-5 overflow-x-auto pb-4 pt-1 -mx-2 px-2 no-scrollbar scroll-smooth"
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {siteConfig.projects.map((project, index) => {
          const hasLiveUrl = Boolean(
            project.liveUrl && project.liveUrl.trim() !== '' && project.liveUrl !== '#'
          );
          const hasCaseStudy = Boolean(
            project.caseStudyUrl && project.caseStudyUrl.trim() !== '' && project.caseStudyUrl !== '#'
          );

          return (
            <div
              key={project.id}
              tabIndex={0}
              className={`project-card reveal-on-scroll reveal-delay-${(index % 3) + 1} group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl transition-all duration-200 border flex-shrink-0 w-[84vw] xs:w-[320px] sm:w-[340px] lg:w-[365px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`}
              style={{
                scrollSnapAlign: 'start',
                background: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div>
                {/* Top Metadata Row (Reference Image 1 structure) */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Small Folder/Project Icon in Accent Rounded Square */}
                    <div
                      className="w-8 h-8 rounded-lg grid place-items-center flex-shrink-0 text-white"
                      style={{
                        background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
                      }}
                      aria-hidden="true"
                    >
                      <Folder size={15} />
                    </div>

                    {/* Compact Project-Name Badge */}
                    <span
                      className="badge-pill font-mono text-[11px] px-2 py-0.5 rounded-md font-medium text-[var(--text-dim)] truncate max-w-[150px]"
                      title={project.badge || project.id}
                    >
                      {project.badge || project.id}
                    </span>
                  </div>

                  {/* Action Icon Buttons */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} source code on GitHub`}
                        className="w-8 h-8 rounded-lg grid place-items-center transition-all duration-200 border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        style={{
                          background: 'var(--surface-2)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <Github size={14} />
                      </a>
                    )}

                    {hasLiveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} live demonstration`}
                        className="w-8 h-8 rounded-lg grid place-items-center transition-all duration-200 border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        style={{
                          background: 'var(--surface-2)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] mb-2 text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p
                  className="text-[13px] sm:text-[13.5px] leading-relaxed mb-4"
                  style={{ color: 'var(--text-dim)' }}
                >
                  {project.description}
                </p>
              </div>

              {/* Bottom Area: Technology Pills & Divider */}
              <div>
                {/* Subtle dashed divider */}
                <div
                  className="border-t border-dashed my-3.5"
                  style={{ borderColor: 'var(--border)' }}
                  aria-hidden="true"
                />

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="badge-pill font-mono text-[11px] px-2.5 py-0.5 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Compact Bottom Link (only if valid destination exists) */}
                {hasCaseStudy && (
                  <div className="pt-2 mt-2 border-t border-dashed" style={{ borderColor: 'var(--border)' }}>
                    <a
                      href={project.caseStudyUrl}
                      className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium transition-colors duration-200 text-[var(--text-dim)] hover:text-[var(--accent)]"
                    >
                      Read the deep dive
                      <ArrowRight size={12} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
