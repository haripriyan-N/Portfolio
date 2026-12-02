import React, { useRef, useState, useEffect } from "react";
import { siteConfig } from "../config/site";

/**
 * Company Logo with graceful fallback
 * Displays /Company.jpeg for Techcess Infotech Solutions with crisp sizing and error handling
 */
function CompanyLogo({
  src = "/Company.jpeg",
  alt = "Techcess Infotech Solutions logo",
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden flex-shrink-0 grid place-items-center bg-white border shadow-sm"
      style={{
        borderColor: "var(--border)",
      }}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className="w-full h-full object-contain p-0.5"
          loading="lazy"
        />
      ) : (
        <div
          className="w-full h-full grid place-items-center font-mono text-xs font-bold"
          style={{
            background: "linear-gradient(135deg, #1f143d 0%, #120a26 100%)",
            color: "#a78bfa",
          }}
        >
          TS
        </div>
      )}
    </div>
  );
}

/**
 * Interactive Timeline Marker Component
 * Responds to hover and focus with a refined violet/blue glow and outer ring without shifting layout
 */
function TimelineMarker({ isActive, label, markerRef, isMobile = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isHighlighted = isHovered || isFocused;
  const showActive = isActive || isHighlighted;

  const sizeClass = isMobile ? "w-4 h-4" : "w-5 h-5";
  const dotSizeClass = isMobile ? "w-1.5 h-1.5" : "w-2 h-2";

  return (
    <button
      ref={markerRef}
      type="button"
      tabIndex={0}
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className={`${sizeClass} rounded-full border-2 grid place-items-center transition-all duration-300 cursor-pointer pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]`}
      style={{
        background: "var(--surface)",
        borderColor: showActive ? "var(--accent)" : "var(--border-strong)",
        boxShadow: isHighlighted
          ? "0 0 0 4px rgba(124, 58, 237, 0.22), 0 0 14px rgba(99, 102, 241, 0.4)"
          : isActive
            ? "0 0 0 3.5px rgba(124, 58, 237, 0.22), 0 0 12px rgba(124, 58, 237, 0.45)"
            : "0 0 0 2px var(--surface), 0 1px 3px rgba(0, 0, 0, 0.1)",
        transform: isHighlighted
          ? "scale(1.15)"
          : isActive
            ? "scale(1.08)"
            : "scale(1)",
      }}
    >
      <div
        className={`${dotSizeClass} rounded-full transition-all duration-300`}
        style={{
          background: showActive
            ? "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)"
            : "var(--text-mute)",
          transform: isHighlighted
            ? "scale(1.2)"
            : isActive
              ? "scale(1.1)"
              : "scale(1)",
          boxShadow: showActive ? "0 0 6px rgba(167, 139, 250, 0.6)" : "none",
        }}
      />
    </button>
  );
}

/**
 * Experience Card Component
 * Matches the second reference image:
 * - Company logo on the left, full company name beside it, date badge aligned to the right.
 * - Role title placed directly below on ONE SINGLE LINE without wrapping.
 * - Compact, comfortable padding and balanced spacing without oversized empty vertical height.
 * - Horizontal divider with all technology pills on one single row.
 */
function ExperienceCard({ exp, isActive = false, onHoverChange = null }) {
  return (
    <div
      tabIndex={0}
      onMouseEnter={() => onHoverChange && onHoverChange(true)}
      onMouseLeave={() => onHoverChange && onHoverChange(false)}
      className={`experience-card spotlight-card group relative rounded-2xl p-5 sm:p-6 border overflow-hidden transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] w-full ${
        isActive ? "is-active-card" : ""
      }`}
      style={{
        background: "var(--surface)",
      }}
    >
      {/* Card Content (Relative z-10 so spotlight is strictly behind content) */}
      <div className="relative z-10">
        {/* Top Header Row: Logo + Full Company Name on left; Date Badge moves below on narrow mobile and stays right-aligned on sm+ */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 mb-2.5 sm:mb-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <CompanyLogo src={exp.logo} alt={`${exp.company} logo`} />
            <div
              className="text-[12.5px] sm:text-[13px] font-mono uppercase tracking-wider font-semibold leading-snug break-words"
              style={{ color: "var(--accent)" }}
            >
              {exp.company}
            </div>
          </div>

          {/* Date Badge aligned below company details on mobile, right-aligned on sm+ */}
          <div
            className={`badge-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-[11.5px] font-mono shrink-0 self-start sm:self-auto font-medium whitespace-nowrap transition-all duration-300 ${
              isActive ? "border-[var(--accent)] shadow-sm" : ""
            }`}
            style={
              isActive
                ? {
                    borderColor: "var(--accent)",
                    backgroundColor: "var(--surface-2)",
                    boxShadow: "0 0 10px rgba(124, 58, 237, 0.12)",
                  }
                : {
                    borderColor: "var(--border-strong)",
                  }
            }
          >
            <span
              className={isActive ? "font-semibold" : ""}
              style={{ color: isActive ? "var(--accent)" : "var(--text-dim)" }}
            >
              {exp.period}
            </span>
            {exp.isCurrent && (
              <span
                className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse shrink-0"
                title="Current Position"
                aria-label="Current Position"
              />
            )}
          </div>
        </div>

        {/* Role Title placed directly below company name */}
        <h3
          className={`text-[18px] sm:text-[19px] lg:text-[20px] font-semibold tracking-[-0.015em] transition-colors duration-200 group-hover:text-[var(--accent)] leading-snug mb-3 sm:whitespace-nowrap ${
            isActive ? "text-[var(--accent)]" : "text-[var(--text)]"
          }`}
        >
          {exp.role}
        </h3>

        {/* Description: comfortable line-height and readable font size */}
        <p
          className="text-[13px] sm:text-[13.5px] leading-relaxed mb-4"
          style={{ color: "var(--text-dim)" }}
        >
          {exp.description}
        </p>

        {/* Divider and Technology Pills: single row layout */}
        {exp.tags && exp.tags.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-1.5 pt-3.5 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            {exp.tags.map((tech, techIdx) => (
              <span
                key={techIdx}
                className="badge-pill font-mono text-[10.5px] sm:text-[11px] px-2.5 py-0.5 rounded-full font-medium whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const entry0Ref = useRef(null);
  const entry1Ref = useRef(null);
  const marker0DesktopRef = useRef(null);
  const marker1DesktopRef = useRef(null);
  const marker0MobileRef = useRef(null);
  const marker1MobileRef = useRef(null);

  const [lineProgress, setLineProgress] = useState(0);
  const [activeExperienceIndex, setActiveExperienceIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Progressive scroll-linked timeline reveal and active experience tracking
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReducedMotion = mediaQuery.matches;

    let ticking = false;

    const updateExperienceState = () => {
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!container || !section) return;

      const windowHeight = window.innerHeight;
      const rect = container.getBoundingClientRect();
      const isDesktop =
        typeof window !== "undefined" ? window.innerWidth >= 1024 : true;

      // Shared Activation Line: reading focal point where the timeline line travels
      const activationLine = windowHeight * 0.58;

      const m0El =
        (isDesktop ? marker0DesktopRef.current : marker0MobileRef.current) ||
        marker0DesktopRef.current ||
        marker0MobileRef.current;
      const m1El =
        (isDesktop ? marker1DesktopRef.current : marker1MobileRef.current) ||
        marker1DesktopRef.current ||
        marker1MobileRef.current;

      const m0Rect = m0El ? m0El.getBoundingClientRect() : null;
      const m1Rect = m1El ? m1El.getBoundingClientRect() : null;

      // Center position of each marker relative to viewport
      const m0Center = m0Rect ? m0Rect.top + m0Rect.height / 2 : null;
      const m1Center = m1Rect ? m1Rect.top + m1Rect.height / 2 : null;

      // Continuous Timeline Progress: fills along the full vertical track from top-6 (24px) to bottom-6 (24px)
      if (isReducedMotion) {
        setLineProgress(100);
      } else {
        const lineStart = rect.top + 24;
        const lineEnd = rect.bottom - 24;
        const totalLineHeight = Math.max(lineEnd - lineStart, 1);
        const currentScrollPx = activationLine - lineStart;
        let progress = 0;
        if (currentScrollPx > 0) {
          progress = Math.min((currentScrollPx / totalLineHeight) * 100, 100);
        }
        setLineProgress(progress);
      }

      // Active Experience Determination: activate IMMEDIATELY when marker center reaches activationLine
      const isPastSection = rect.bottom < 60;
      const isBeforeSection = m0Center === null || m0Center > activationLine;

      let nextActiveIndex = null;

      if (!isBeforeSection && !isPastSection) {
        if (m1Center !== null && m1Center <= activationLine) {
          // Marker 1 center has reached or crossed the activation line
          nextActiveIndex = 1;
        } else if (m0Center !== null && m0Center <= activationLine) {
          // Marker 0 center has reached or crossed the activation line
          nextActiveIndex = 0;
        }
      }

      setActiveExperienceIndex(nextActiveIndex);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateExperienceState);
        ticking = true;
      }
    };

    // Calculate initial state
    updateExperienceState();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const experiences = siteConfig.experience || [];
  const entry0 = experiences[0];
  const entry1 = experiences[1];

  const isEntry0Active = activeExperienceIndex === 0;
  const isEntry1Active = activeExperienceIndex === 1;

  const isEntry0Highlighted = isEntry0Active || hoveredIndex === 0;
  const isEntry1Highlighted = isEntry1Active || hoveredIndex === 1;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-16 sm:py-24 scroll-mt-28"
    >
      {/* Section Header */}
      <div className="reveal-on-scroll mb-14 sm:mb-20">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: "var(--accent)" }}
        >
          <span
            className="inline-block w-6 h-px"
            style={{ background: "var(--accent)" }}
          />
          Experience
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Where I've{" "}
          <span
            className="font-serif-italic"
            style={{ color: "var(--accent)" }}
          >
            grown
          </span>{" "}
          as a developer.
        </h2>
      </div>

      {/* Timeline Section Container */}
      <div ref={containerRef} className="relative">
        {/* DESKTOP CENTRAL VERTICAL TIMELINE LINE (hidden on mobile/tablet) */}
        <div
          className="timeline-track hidden lg:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-[2px] rounded-full pointer-events-none"
          style={{ background: "var(--border-strong)" }}
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-6 w-[2px] rounded-full pointer-events-none transition-[height] duration-200 ease-out"
          style={{
            background:
              "linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 65%, var(--accent) 100%)",
            height: `${lineProgress}%`,
            maxHeight: "calc(100% - 48px)",
          }}
          aria-hidden="true"
        />

        {/* MOBILE/TABLET LEFT VERTICAL TIMELINE LINE (hidden on desktop) */}
        <div
          className="timeline-track lg:hidden absolute left-4 sm:left-6 -translate-x-1/2 top-6 bottom-6 w-[2px] rounded-full pointer-events-none"
          style={{ background: "var(--border-strong)" }}
          aria-hidden="true"
        />
        <div
          className="lg:hidden absolute left-4 sm:left-6 -translate-x-1/2 top-6 w-[2px] rounded-full pointer-events-none transition-[height] duration-200 ease-out"
          style={{
            background:
              "linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 65%, var(--accent) 100%)",
            height: `${lineProgress}%`,
            maxHeight: "calc(100% - 48px)",
          }}
          aria-hidden="true"
        />

        {/* ============================================================== */}
        {/* ENTRY 1: Full Stack Developer (Current Role)                   */}
        {/* ============================================================== */}
        {entry0 && (
          <div ref={entry0Ref} className="relative mb-12 sm:mb-16 lg:mb-20">
            {/* Desktop Layout (Alternating Left) */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left Column: Experience Card */}
              <div className="pr-4 w-full">
                <div
                  className={`w-full reveal-on-scroll ${
                    isEntry0Highlighted
                      ? "is-revealed !opacity-100 !transform-none !transition-none"
                      : "reveal-delay-1"
                  }`}
                >
                  <ExperienceCard
                    exp={entry0}
                    isActive={isEntry0Highlighted}
                    onHoverChange={(hovering) =>
                      setHoveredIndex(hovering ? 0 : null)
                    }
                  />
                </div>
              </div>

              {/* Center Timeline Node Marker & Connector */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex items-center justify-center z-10">
                {/* Horizontal Connector to Left Card */}
                <div
                  className="absolute right-full top-1/2 -translate-y-1/2 w-8 h-px border-t border-dashed transition-colors duration-300 pointer-events-none"
                  style={{
                    borderColor: isEntry0Highlighted
                      ? "var(--accent)"
                      : "var(--border-strong)",
                  }}
                />

                {/* Interactive Circular Marker Node */}
                <TimelineMarker
                  markerRef={marker0DesktopRef}
                  isActive={isEntry0Highlighted}
                  label={`Milestone: ${entry0.role} at ${entry0.company}`}
                />
              </div>

              {/* Right Column: Balanced Period Milestone Badge */}
              <div className="pl-4">
                <div
                  className="inline-flex items-center gap-3 font-mono text-[13px] font-medium transition-colors duration-300"
                  style={{
                    color: isEntry0Highlighted
                      ? "var(--accent)"
                      : "var(--text-dim)",
                  }}
                >
                  <span
                    className="w-8 h-px transition-colors duration-300"
                    style={{
                      background: isEntry0Highlighted
                        ? "var(--accent)"
                        : "var(--border-strong)",
                    }}
                  />
                  <span className={isEntry0Highlighted ? "font-semibold" : ""}>
                    Present Role · Techcess Infotech
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Single-Column Layout (Left aligned line, cards on right) */}
            <div className="lg:hidden relative pl-10 sm:pl-16">
              {/* Mobile Timeline Node Marker — centered on the exact left-4 sm:left-6 vertical line axis */}
              <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-10 flex items-center justify-center">
                <TimelineMarker
                  markerRef={marker0MobileRef}
                  isActive={isEntry0Highlighted}
                  isMobile={true}
                  label={`Milestone: ${entry0.role} at ${entry0.company}`}
                />

                {/* Horizontal Connector Arm from Marker Right Edge to Card Left Edge */}
                <div
                  className="absolute left-full top-1/2 -translate-y-1/2 w-4 sm:w-8 h-px border-t border-dashed pointer-events-none transition-colors duration-300"
                  style={{
                    borderColor: isEntry0Highlighted
                      ? "var(--accent)"
                      : "var(--border-strong)",
                  }}
                />
              </div>

              <div
                className={`w-full reveal-on-scroll ${
                  isEntry0Highlighted
                    ? "is-revealed !opacity-100 !transform-none !transition-none"
                    : "reveal-delay-1"
                }`}
              >
                <ExperienceCard
                  exp={entry0}
                  isActive={isEntry0Highlighted}
                  onHoverChange={(hovering) =>
                    setHoveredIndex(hovering ? 0 : null)
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ENTRY 2: Full Stack Developer Intern (Earlier Role)            */}
        {/* ============================================================== */}
        {entry1 && (
          <div ref={entry1Ref} className="relative">
            {/* Desktop Layout (Alternating Right) */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left Column: Balanced Period Milestone Badge */}
              <div className="pr-4 flex justify-end">
                <div
                  className="inline-flex items-center gap-3 font-mono text-[13px] font-medium transition-colors duration-300"
                  style={{
                    color: isEntry1Highlighted
                      ? "var(--accent)"
                      : "var(--text-dim)",
                  }}
                >
                  <span className={isEntry1Highlighted ? "font-semibold" : ""}>
                    Internship · Techcess Infotech
                  </span>
                  <span
                    className="w-8 h-px transition-colors duration-300"
                    style={{
                      background: isEntry1Highlighted
                        ? "var(--accent)"
                        : "var(--border-strong)",
                    }}
                  />
                </div>
              </div>

              {/* Center Timeline Node Marker & Connector */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex items-center justify-center z-10">
                {/* Interactive Circular Marker Node */}
                <TimelineMarker
                  markerRef={marker1DesktopRef}
                  isActive={isEntry1Highlighted}
                  label={`Milestone: ${entry1.role} at ${entry1.company}`}
                />

                {/* Horizontal Connector to Right Card */}
                <div
                  className="absolute left-full top-1/2 -translate-y-1/2 w-8 h-px border-t border-dashed transition-colors duration-300 pointer-events-none"
                  style={{
                    borderColor: isEntry1Highlighted
                      ? "var(--accent)"
                      : "var(--border-strong)",
                  }}
                />
              </div>

              {/* Right Column: Experience Card */}
              <div className="pl-4 w-full">
                <div
                  className={`w-full reveal-on-scroll ${
                    isEntry1Highlighted
                      ? "is-revealed !opacity-100 !transform-none !transition-none"
                      : "reveal-delay-2"
                  }`}
                >
                  <ExperienceCard
                    exp={entry1}
                    isActive={isEntry1Highlighted}
                    onHoverChange={(hovering) =>
                      setHoveredIndex(hovering ? 1 : null)
                    }
                  />
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Single-Column Layout (Left aligned line, cards on right) */}
            <div className="lg:hidden relative pl-10 sm:pl-16">
              {/* Mobile Timeline Node Marker — centered on the exact left-4 sm:left-6 vertical line axis */}
              <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-10 flex items-center justify-center">
                <TimelineMarker
                  markerRef={marker1MobileRef}
                  isActive={isEntry1Highlighted}
                  isMobile={true}
                  label={`Milestone: ${entry1.role} at ${entry1.company}`}
                />

                {/* Horizontal Connector Arm from Marker Right Edge to Card Left Edge */}
                <div
                  className="absolute left-full top-1/2 -translate-y-1/2 w-4 sm:w-8 h-px border-t border-dashed pointer-events-none transition-colors duration-300"
                  style={{
                    borderColor: isEntry1Highlighted
                      ? "var(--accent)"
                      : "var(--border-strong)",
                  }}
                />
              </div>

              <div
                className={`w-full reveal-on-scroll ${
                  isEntry1Highlighted
                    ? "is-revealed !opacity-100 !transform-none !transition-none"
                    : "reveal-delay-2"
                }`}
              >
                <ExperienceCard
                  exp={entry1}
                  isActive={isEntry1Highlighted}
                  onHoverChange={(hovering) =>
                    setHoveredIndex(hovering ? 1 : null)
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
