import React, { useState, useRef } from 'react';
import { Github, ExternalLink, Folder, ArrowRight, ArrowDown, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/site';
import ProjectModal from '../components/common/ProjectModal';

export default function Projects({ onSelectProject }) {
  const [selectedProjectLocal, setSelectedProjectLocal] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRefs = useRef({});

  const allProjects = siteConfig.projects || [];
  const visibleProjects = isExpanded ? allProjects : allProjects.slice(0, 3);
  const totalVisible = visibleProjects.length;

  const handleCardClick = (project, e) => {
    // If target is inside an external anchor link, don't open modal
    if (e.target.closest('a')) return;

    const triggerEl = cardRefs.current[project.id];
    if (onSelectProject) {
      onSelectProject(project, triggerEl);
    } else {
      setSelectedProjectLocal(project);
    }
  };

  const handleKeyDown = (project, e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const triggerEl = cardRefs.current[project.id];
      if (onSelectProject) {
        onSelectProject(project, triggerEl);
      } else {
        setSelectedProjectLocal(project);
      }
    }
  };

  const handleToggleExpand = () => {
    if (isExpanded) {
      // Find the 3rd card (Prompt Collection)
      const thirdCardEl = cardRefs.current[allProjects[2]?.id];
      if (thirdCardEl) {
        const thirdRect = thirdCardEl.getBoundingClientRect();
        // Check if the user has scrolled down into project 4, 5, or the bottom toggle button
        // (i.e. card 3 has scrolled above the top of the viewport)
        if (thirdRect.bottom < 120) {
          const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
          const targetY = currentScrollY + thirdRect.top - 100;
          setIsExpanded(false);
          requestAnimationFrame(() => {
            window.scrollTo({
              top: Math.max(0, targetY),
              behavior: 'smooth',
            });
          });
          return;
        }
      }
      // If user is currently viewing project 1, 2, or 3, collapse without moving scroll position
      setIsExpanded(false);
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-28">
      {/* 1. Projects Section Header (Strictly left-aligned to match Impact and About sections) */}
      <div className="reveal-on-scroll mb-10 sm:mb-14">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: "var(--accent)" }}
        >
          <span
            className="inline-block w-6 h-px"
            style={{ background: "var(--accent)" }}
          />
          Projects
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Things I've{" "}
          <span
            className="font-serif-italic"
            style={{ color: "var(--accent)" }}
          >
            built
          </span>
          .
        </h2>
        <p
          className="mt-4 max-w-[580px] text-[16px] leading-relaxed"
          style={{ color: "var(--text-dim)" }}
        >
          Explore selected full-stack systems and user interfaces, presented in a stacked showcase.
        </p>
      </div>

      {/* 2. Vertically Stacked Sticky Project Cards Sequence */}
      <div className="relative flex flex-col max-w-[920px] mx-auto w-full">
        {visibleProjects.map((project, index) => {
          const hasGithub = Boolean(
            project.githubUrl &&
            project.githubUrl.trim() !== '' &&
            project.githubUrl !== '#'
          );
          const hasLive = Boolean(
            project.liveUrl &&
            project.liveUrl.trim() !== '' &&
            project.liveUrl !== '#'
          );

          const isLast = index === totalVisible - 1;
          const highlights = project.highlights || project.features?.slice(0, 2) || [];

          return (
            <div
              key={project.id}
              ref={(el) => (cardRefs.current[project.id] = el)}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              onClick={(e) => handleCardClick(project, e)}
              onKeyDown={(e) => handleKeyDown(project, e)}
              className="sticky project-card group flex flex-col justify-between p-6 sm:p-7 md:p-8 rounded-2xl border cursor-pointer select-none transition-all duration-300 motion-reduce:transition-none"
              style={{
                top: `calc(5.25rem + ${index * 24}px)`,
                zIndex: 10 + index,
                marginBottom: isLast ? '2rem' : '56px',
                background: "var(--surface)",
                borderColor: "var(--border-strong)",
                boxShadow:
                  "0 -4px 20px -2px rgba(0, 0, 0, 0.16), 0 16px 36px -8px rgba(0, 0, 0, 0.32)",
              }}
            >
              <div>
                {/* Top Metadata Header */}
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Folder Icon in Accent Square */}
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl grid place-items-center flex-shrink-0 text-white shadow-md"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                      }}
                      aria-hidden="true"
                    >
                      <Folder size={17} />
                    </div>

                    {/* Project-Name Badge */}
                    <span
                      className="badge-pill font-mono text-[11px] sm:text-[11.5px] px-2.5 py-1 rounded-md font-semibold text-[var(--text-dim)] truncate"
                      title={project.badge || project.title}
                    >
                      {project.badge || project.title}
                    </span>

                    {/* Stage indicator label */}
                    <span className="font-mono text-[11px] text-[var(--text-mute)] hidden sm:inline">
                      · 0{index + 1} of 0{totalVisible}
                    </span>
                  </div>

                  {/* Action Icon Buttons */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {hasGithub && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} source code on GitHub`}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl grid place-items-center transition-all duration-200 border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        style={{
                          background: "var(--surface-2)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <Github size={15} />
                      </a>
                    )}

                    {hasLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} live demonstration`}
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl grid place-items-center transition-all duration-200 border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        style={{
                          background: "var(--surface-2)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Main Content Area (Balanced 2-column on desktop when image exists) */}
                {project.image ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center mb-4">
                    {/* Text Column */}
                    <div className="md:col-span-7 flex flex-col justify-center min-w-0">
                      <h3 className="text-[19px] sm:text-[21px] md:text-[22px] font-bold tracking-tight text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)] leading-snug mb-2">
                        {project.title}
                      </h3>
                      <p className="text-[13px] sm:text-[13.5px] md:text-[14px] leading-relaxed text-[var(--text-dim)] mb-3">
                        {project.description}
                      </p>

                      {/* Exactly Two Key Highlights */}
                      {highlights.length > 0 && (
                        <ul
                          className="space-y-1.5"
                          aria-label={`Key highlights for ${project.title}`}
                        >
                          {highlights.slice(0, 2).map((highlight, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-2 text-[12px] sm:text-[12.5px] leading-snug text-[var(--text-dim)]"
                            >
                              <CheckCircle2
                                size={13}
                                className="shrink-0 mt-0.5 text-[var(--accent)]"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Image Preview Column */}
                    <div className="md:col-span-5 flex items-center justify-center">
                      <div
                        className="w-full relative overflow-hidden rounded-xl border shadow-sm aspect-[16/10] bg-[var(--surface-2)] group-hover:shadow-md transition-all duration-300 max-h-[190px]"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-4">
                    <h3 className="text-[19px] sm:text-[21px] md:text-[22px] font-bold tracking-tight text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)] leading-snug mb-2">
                      {project.title}
                    </h3>
                    <p className="text-[13px] sm:text-[13.5px] md:text-[14px] leading-relaxed text-[var(--text-dim)] max-w-[760px] mb-3">
                      {project.description}
                    </p>

                    {/* Exactly Two Key Highlights */}
                    {highlights.length > 0 && (
                      <ul
                        className="space-y-1.5 max-w-[760px]"
                        aria-label={`Key highlights for ${project.title}`}
                      >
                        {highlights.slice(0, 2).map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2 text-[12px] sm:text-[12.5px] leading-snug text-[var(--text-dim)]"
                          >
                            <CheckCircle2
                              size={13}
                              className="shrink-0 mt-0.5 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Area: Technology Pills & Divider */}
              <div className="mt-auto pt-1">
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="badge-pill font-mono text-[10.5px] sm:text-[11px] px-2.5 py-0.5 sm:py-1 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Subtle Dashed Divider */}
                <div
                  className="border-t border-dashed my-3"
                  style={{ borderColor: "var(--border)" }}
                  aria-hidden="true"
                />

                {/* Deep Dive Action Link */}
                <div className="pt-0.5 flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[11.5px] sm:text-[12px] font-semibold transition-colors duration-200 text-[var(--accent)] group-hover:underline"
                  >
                    Read the deep dive
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>

                  <span className="text-[11px] font-mono text-[var(--text-mute)] opacity-70 hidden sm:inline">
                    Click anywhere on card to open details
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. View All Projects / Show Less Button */}
      {allProjects.length > 3 && (
        <div className="flex justify-center pt-8 pb-4">
          <button
            type="button"
            onClick={handleToggleExpand}
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[13px] font-semibold border transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-sm hover:shadow-md"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border-strong)",
              color: "var(--text)",
            }}
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? "Show Less" : `View All Projects (${allProjects.length})`}</span>
            <ArrowDown
              size={15}
              className={`transition-transform duration-300 ${
                isExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
              }`}
              style={{ color: "var(--accent)" }}
            />
          </button>
        </div>
      )}

      {/* Fallback Project Modal when not handled by App root */}
      {!onSelectProject && (
        <ProjectModal
          project={selectedProjectLocal}
          isOpen={Boolean(selectedProjectLocal)}
          onClose={() => setSelectedProjectLocal(null)}
          triggerEl={selectedProjectLocal ? cardRefs.current[selectedProjectLocal.id] : null}
        />
      )}
    </section>
  );
}
