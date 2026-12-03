import React, { useState, useRef, useLayoutEffect, lazy, Suspense } from "react";
import {
  Github,
  ExternalLink,
  Folder,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "../config/site";

const ProjectModal = lazy(() => import("../components/common/ProjectModal"));

export default function Projects({ onSelectProject }) {
  const [selectedProjectLocal, setSelectedProjectLocal] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef(null);
  const cardRefs = useRef({});
  const pendingAnchorRef = useRef(null);

  const allProjects = siteConfig.projects || [];
  const visibleProjects = isExpanded ? allProjects : allProjects.slice(0, 3);
  const totalVisible = visibleProjects.length;

  useLayoutEffect(() => {
    if (!pendingAnchorRef.current) return;

    const { id, desiredTop } = pendingAnchorRef.current;
    pendingAnchorRef.current = null;

    const anchorEl = cardRefs.current[id];
    if (!anchorEl) return;

    const restore = () => {
      const currentRect = anchorEl.getBoundingClientRect();
      const delta = currentRect.top - desiredTop;
      if (Math.abs(delta) > 1) {
        const htmlEl = document.documentElement;
        const prevBehavior = htmlEl.style.scrollBehavior;
        htmlEl.style.scrollBehavior = "auto";
        window.scrollBy({ top: delta, behavior: "instant" });
        htmlEl.style.scrollBehavior = prevBehavior;
      }
    };

    // 1. Immediate synchronous adjustment before browser paints
    restore();

    // 2. Double-check on next animation frame to eliminate any subpixel/settling drift
    requestAnimationFrame(restore);
  }, [isExpanded]);

  const handleCardClick = (project, e) => {
    // If target is inside an external anchor link, don't open modal
    if (e.target.closest("a")) return;

    const triggerEl = cardRefs.current[project.id];
    if (onSelectProject) {
      onSelectProject(project, triggerEl);
    } else {
      setSelectedProjectLocal(project);
    }
  };

  const handleKeyDown = (project, e) => {
    // Allow keyboard activation on nested anchor links without opening the card modal
    if (e.target.closest("a")) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const triggerEl = cardRefs.current[project.id];
      if (onSelectProject) {
        onSelectProject(project, triggerEl);
      } else {
        setSelectedProjectLocal(project);
      }
    }
  };

  const handleToggleExpand = (e) => {
    if (isExpanded) {
      if (e?.currentTarget?.blur) {
        e.currentTarget.blur();
      }

      const card4 = cardRefs.current[allProjects[4]?.id];
      const card3 = cardRefs.current[allProjects[3]?.id];
      const card2 = cardRefs.current[allProjects[2]?.id];
      const card1 = cardRefs.current[allProjects[1]?.id];
      const card0 = cardRefs.current[allProjects[0]?.id];

      const rect4 = card4?.getBoundingClientRect();
      const rect3 = card3?.getBoundingClientRect();
      const rect2 = card2?.getBoundingClientRect();
      const rect1 = card1?.getBoundingClientRect();
      const rect0 = card0?.getBoundingClientRect();

      // Check whether user is viewing an extra project (card 4 or 5) or the bottom toggle button
      const isViewingExtra =
        (rect4 && rect4.top <= 280) || (rect3 && rect3.top <= 250);

      if (isViewingExtra) {
        // Fallback anchor is Card 2 (Prompt Collection) at its sticky resting top
        const stickyTop = card2
          ? parseFloat(window.getComputedStyle(card2).top) || 132
          : 132;
        pendingAnchorRef.current = {
          id: allProjects[2]?.id,
          desiredTop: stickyTop,
        };
      } else {
        // User is viewing one of the first three projects: preserve its exact current viewport position
        if (rect2 && rect2.top <= 200) {
          pendingAnchorRef.current = {
            id: allProjects[2]?.id,
            desiredTop: rect2.top,
          };
        } else if (rect1 && rect1.top <= 160) {
          pendingAnchorRef.current = {
            id: allProjects[1]?.id,
            desiredTop: rect1.top,
          };
        } else {
          pendingAnchorRef.current = {
            id: allProjects[0]?.id,
            desiredTop: rect0 ? rect0.top : 84,
          };
        }
      }

      setIsExpanded(false);
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 scroll-mt-28"
      style={{ overflowAnchor: "none" }}
    >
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
          Explore selected full-stack systems and user interfaces, presented in
          a stacked showcase.
        </p>
      </div>

      {/* 2. Vertically Stacked Sticky Project Cards Sequence */}
      <div
        ref={containerRef}
        className="relative flex flex-col max-w-[920px] mx-auto w-full"
        style={{ overflowAnchor: "none" }}
      >
        {visibleProjects.map((project, index) => {
          const hasGithub = Boolean(
            project.githubUrl &&
            project.githubUrl.trim() !== "" &&
            project.githubUrl !== "#",
          );
          const hasLive = Boolean(
            project.liveUrl &&
            project.liveUrl.trim() !== "" &&
            project.liveUrl !== "#",
          );

          const isLast = index === totalVisible - 1;
          const highlights =
            project.highlights || project.features?.slice(0, 2) || [];

          return (
            <div
              key={project.id}
              ref={(el) => (cardRefs.current[project.id] = el)}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              onClick={(e) => handleCardClick(project, e)}
              onKeyDown={(e) => handleKeyDown(project, e)}
              className="sticky project-card spotlight-card group flex flex-col justify-between p-6 sm:p-7 md:p-8 rounded-2xl border cursor-pointer select-none transition-all duration-300 motion-reduce:transition-none min-h-[460px] sm:min-h-[440px] md:min-h-[430px]"
              style={{
                top: `calc(5.25rem + ${index * 24}px)`,
                zIndex: 10 + index,
                marginBottom: isLast ? "2rem" : "56px",
                background: "var(--surface)",
                borderColor: "var(--border-strong)",
                // boxShadow:
                //   "0 -4px 20px -2px rgba(0, 0, 0, 0.16), 0 16px 36px -8px rgba(0, 0, 0, 0.32)",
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
                      className="project-name-badge badge-pill font-mono text-[11px] sm:text-[11.5px] px-2.5 py-1 rounded-md font-semibold truncate cursor-pointer"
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
                        className="tooltip-trigger w-8 h-8 sm:w-9 sm:h-9 rounded-xl grid place-items-center transition-all duration-200 border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        style={{
                          background: "var(--surface-2)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <Github size={15} />
                        <span
                          role="tooltip"
                          className={`tooltip-bubble ${hasLive ? "tooltip-bubble--top" : "tooltip-bubble--top-right"}`}
                        >
                          View Source Code
                        </span>
                      </a>
                    )}

                    {hasLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={project.liveAriaLabel || `${project.title} live demonstration`}
                        className="tooltip-trigger w-8 h-8 sm:w-9 sm:h-9 rounded-xl grid place-items-center transition-all duration-200 border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        style={{
                          background: "var(--surface-2)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <ExternalLink size={15} />
                        <span role="tooltip" className="tooltip-bubble tooltip-bubble--top-right">
                          Visit Live Website
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Main Content Area: Shared 2-Column Responsive Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center mb-4">
                  {/* Text Column (Always md:col-span-7) */}
                  <div className="md:col-span-7 flex flex-col justify-center min-w-0">
                    <h3 className="project-title text-[19px] sm:text-[21px] md:text-[22px] font-bold tracking-tight leading-snug mb-2 cursor-pointer transition-colors duration-200">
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

                  {/* Preview Image / Visual Area (Always md:col-span-5) */}
                  <div className="md:col-span-5 flex items-center justify-center">
                    <div
                      className="w-full relative overflow-hidden rounded-xl border shadow-sm aspect-[16/10] bg-[var(--surface-2)] group-hover:shadow-md transition-all duration-300 max-h-[190px]"
                      style={{ borderColor: "var(--border)" }}
                    >
                      {project.image ? (
                        <>
                          <img
                            src={project.image}
                            srcSet={project.imageSrcSet}
                            sizes={project.imageSizes}
                            alt={`${project.title} — web application preview`}
                            width={640}
                            height={400}
                            className={`w-full h-full ${
                              project.imageFit === "contain"
                                ? "object-contain"
                                : "object-cover"
                            } object-top transition-transform duration-500 group-hover:scale-105`}
                            loading="lazy"
                            decoding="async"
                          />
                          <div
                            className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <div
                          className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-5 text-center select-none"
                          aria-hidden="true"
                        >
                          <div
                            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl grid place-items-center mb-2 sm:mb-2.5 text-white shadow-sm opacity-90 transition-transform duration-300 group-hover:scale-105"
                            style={{
                              background:
                                "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                            }}
                          >
                            <Folder size={17} />
                          </div>
                          <span className="font-mono text-[11px] sm:text-[11.5px] font-semibold text-[var(--text)] tracking-tight truncate max-w-[90%]">
                            {project.badge || project.title}
                          </span>
                          <span className="font-mono text-[10px] sm:text-[10.5px] text-[var(--text-mute)] mt-0.5 opacity-80">
                            Architecture & Details
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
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
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] sm:text-[12px] font-semibold transition-colors duration-200 text-[var(--accent)] group-hover:underline">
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
            <span>
              {isExpanded
                ? "Show Less"
                : `View All Projects (${allProjects.length})`}
            </span>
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
      {!onSelectProject && Boolean(selectedProjectLocal) && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProjectLocal}
            isOpen={Boolean(selectedProjectLocal)}
            onClose={() => setSelectedProjectLocal(null)}
            triggerEl={
              selectedProjectLocal
                ? cardRefs.current[selectedProjectLocal.id]
                : null
            }
          />
        </Suspense>
      )}
    </section>
  );
}
