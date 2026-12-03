import React, { useState, useRef, lazy, Suspense } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileText,
} from "lucide-react";
import { siteConfig } from "../config/site";
import hariPortrait360 from "../assets/hari-360.webp";
import hariPortrait540 from "../assets/hari-540.webp";
import hariPortrait from "../assets/hari.webp";

const HERO_PORTRAIT_SIZES = "(max-width: 407px) calc(100vw - 48px), 358px";

const ResumeModal = lazy(() => import("../components/common/ResumeModal"));

export default function Hero({ onOpenResume }) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);
  const resumeButtonRef = useRef(null);

  const handleResumeClick = () => {
    if (onOpenResume) {
      onOpenResume(resumeButtonRef);
    } else {
      setIsResumeOpen(true);
    }
  };

  return (
    <section
      id="home"
      className="min-h-0 md:min-h-[calc(100vh-80px)] flex items-start md:items-center pt-6 md:pt-28 pb-12 md:pb-16 scroll-mt-[100rem]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-0 md:gap-12 lg:gap-16 items-center w-full">
        {/* Left Column: Headline, Bio & Actions (contents on mobile for exact vertical ordering) */}
        <div className="contents md:flex md:flex-col md:items-start">
          {/* Availability Indicator (transparent on mobile, badge-pill on tablet/desktop) */}
          <div
            className="order-1 md:order-none justify-self-start hero-enter badge-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11.5px] tracking-wide font-medium !bg-transparent md:!bg-[var(--badge-bg)] !shadow-none md:!shadow-[var(--badge-shadow)]"
            aria-label="Availability Status: Available for new opportunities"
          >
            <span
              className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_#10b981] animate-pulse duration-[3000ms]"
              aria-hidden="true"
            />
            <span style={{ color: "var(--text-dim)" }}>
              Available for new opportunities
            </span>
          </div>

          {/* Hero Headline */}
          <h1 className="order-2 md:order-none mt-7 text-[clamp(36px,4.8vw,80px)] leading-[1.06] tracking-[-0.035em] font-bold">
            Building{" "}
            <span className="font-serif-italic text-gradient">
              modern web applications
            </span>{" "}
            from frontend to backend.
          </h1>

          {/* Hero Introduction */}
          <p
            className="order-4 md:order-none hero-enter hero-delay-2 mt-6 text-[16px] sm:text-[17px] leading-relaxed max-w-[640px]"
            style={{ color: "var(--text-dim)" }}
          >
            I'm{" "}
            <strong className="font-semibold text-[var(--text)]">
              Haripriyan
            </strong>
            , a{" "}
            <strong className="font-semibold text-[var(--text)]">
              Full Stack Developer Intern at Techcess Infotech Solutions
            </strong>
            , building modern web applications from{" "}
            <strong className="font-semibold text-[var(--text)]">
              responsive React interfaces to backend APIs and database
              integrations
            </strong>
            . I focus on clean code, practical problem-solving, and creating
            seamless digital experiences while continuously expanding my skills
            across the full stack.
          </p>

          {/* Action Buttons */}
          <div className="order-5 md:order-none hero-enter hero-delay-3 mt-8 flex flex-wrap gap-3.5 items-center relative">
            {/* Primary: Get in Touch */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                background: "var(--text)",
                color: "var(--bg)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.12)",
              }}
            >
              Get in touch
              <ArrowRight
                size={16}
                className="opacity-75 transition-transform group-hover:translate-x-1"
              />
            </a>

            {/* Secondary: View Resume */}
            <button
              ref={resumeButtonRef}
              type="button"
              onClick={handleResumeClick}
              aria-describedby="hero-resume-tooltip"
              className="tooltip-trigger group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                background: "transparent",
                border: "1px solid var(--border-strong)",
                color: "var(--text)",
              }}
              aria-label="View Resume"
            >
              <FileText
                size={16}
                className="opacity-75 transition-transform group-hover:scale-105"
              />
              <span>View Resume</span>
              <span
                id="hero-resume-tooltip"
                role="tooltip"
                className="tooltip-bubble tooltip-bubble--top"
              >
                View Resume
              </span>
            </button>
          </div>

          {/* Social Links */}
          <div className="order-6 md:order-none hero-enter hero-delay-4 mt-9 flex items-center gap-3">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              aria-describedby="hero-github-tooltip"
              className="tooltip-trigger grid place-items-center w-[42px] h-[42px] rounded-xl text-[18px] bg-transparent border border-[var(--border-strong)] text-[var(--text-dim)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text)] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Github size={18} />
              <span
                id="hero-github-tooltip"
                role="tooltip"
                className="tooltip-bubble tooltip-bubble--top"
              >
                GitHub
              </span>
            </a>

            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              aria-describedby="hero-linkedin-tooltip"
              className="tooltip-trigger grid place-items-center w-[42px] h-[42px] rounded-xl text-[18px] bg-transparent border border-[var(--border-strong)] text-[var(--text-dim)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text)] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Linkedin size={18} />
              <span
                id="hero-linkedin-tooltip"
                role="tooltip"
                className="tooltip-bubble tooltip-bubble--top"
              >
                LinkedIn
              </span>
            </a>

            <a
              href={siteConfig.socials.email}
              aria-label="Send email"
              aria-describedby="hero-email-tooltip"
              className="tooltip-trigger grid place-items-center w-[42px] h-[42px] rounded-xl text-[18px] bg-transparent border border-[var(--border-strong)] text-[var(--text-dim)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text)] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Mail size={18} />
              <span
                id="hero-email-tooltip"
                role="tooltip"
                className="tooltip-bubble tooltip-bubble--top"
              >
                Send Email
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Portrait Card with Subtle Color Reveal & Floating Badges */}
        <div className="order-3 md:order-none mt-8 md:mt-0 portrait-card relative justify-self-center lg:justify-self-end w-full max-w-[360px] aspect-square">
          {/* Badge A — Role (Upper area) */}
          <div className="hero-enter hero-delay-3 absolute z-20 -top-3.5 -right-3 pointer-events-none">
            <div
              onMouseEnter={() => setIsPhotoHovered(false)}
              className="badge-pill animate-float-badge-a px-3.5 py-2 rounded-xl font-mono text-[11.5px] font-medium flex items-center gap-2 pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.5)]" />
              <span>Full Stack Developer</span>
            </div>
          </div>

          {/* Badge B — Location (Left side) */}
          <div className="hero-enter hero-delay-4 absolute z-20 top-28 -left-5 sm:-left-7 pointer-events-none">
            <div
              onMouseEnter={() => setIsPhotoHovered(false)}
              className="badge-pill animate-float-badge-b inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-[11.5px] font-medium whitespace-nowrap pointer-events-auto"
            >
              <MapPin
                size={15}
                className="shrink-0 text-violet-500 dark:text-violet-400"
                aria-hidden="true"
              />
              <span className="leading-none">Madurai, India</span>
            </div>
          </div>

          {/* Main Visual Display Frame / Portrait Card (Completely stationary) */}
          <div
            className="absolute inset-0 rounded-[28px] overflow-hidden"
            style={{
              background: "var(--portrait-gradient)",
              border: "1px solid var(--border-strong)",
              boxShadow: "var(--portrait-shadow)",
            }}
          >
            {/* Real Portrait Image with graceful fallback */}
            {!imageError ? (
              <img
                src={siteConfig.portraitImage || hariPortrait}
                srcSet={
                  siteConfig.portraitSrcSet ||
                  `${hariPortrait360} 360w, ${hariPortrait540} 540w, ${hariPortrait} 720w`
                }
                sizes={siteConfig.portraitSizes || HERO_PORTRAIT_SIZES}
                alt={`${siteConfig.name} N — Full Stack Developer`}
                width={360}
                height={360}
                fetchPriority="high"
                decoding="sync"
                onError={() => setImageError(true)}
                onMouseEnter={() => setIsPhotoHovered(true)}
                onMouseLeave={() => setIsPhotoHovered(false)}
                className={`portrait-photo absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-auto ${
                  isPhotoHovered ? "is-revealed" : ""
                }`}
              />
            ) : (
              /* Fallback if image fails to load */
              <div
                className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center"
                style={{ background: "var(--surface-2)" }}
              >
                <div
                  className="w-20 h-20 rounded-2xl grid place-items-center mb-3 shadow-inner"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                    color: "#ffffff",
                  }}
                >
                  <span className="font-serif-italic text-[32px] font-bold">
                    HP
                  </span>
                </div>
                <div className="text-[17px] font-semibold text-[var(--text)]">
                  Haripriyan
                </div>
                <div className="text-[12px] font-mono text-[var(--accent)] mt-0.5">
                  Full Stack Developer Intern
                </div>
              </div>
            )}

            {/* Subtle Art-Directed Color Shade Overlay (reveals natural photograph on hover) */}
            <div
              className={`portrait-shade ${isPhotoHovered ? "is-revealed" : ""}`}
              aria-hidden="true"
            />

            {/* Theme-Adaptive Bottom Contrast Gradient (does not obscure the face) */}
            <div
              className="absolute inset-0 pointer-events-none z-[3]"
              style={{
                background: "var(--portrait-bottom-gradient)",
              }}
            />

            {/* Bottom Current Role Badge (Completely Stationary, Sharp & Blur-Free) */}
            <div className="absolute inset-x-4 bottom-4 z-10 pointer-events-none">
              <div
                onMouseEnter={() => setIsPhotoHovered(false)}
                className="portrait-role-card spotlight-card px-4 py-2.5 rounded-2xl pointer-events-auto"
              >
                <div
                  className="font-mono uppercase tracking-[0.09em] text-[9.5px] font-medium"
                  style={{ color: "var(--text-mute)" }}
                >
                  CURRENTLY
                </div>
                <div className="flex items-center min-w-0 text-[13px] font-semibold mt-0.5 text-[var(--text)]">
                  <span
                    tabIndex={0}
                    aria-describedby="hero-fsd-tooltip"
                    className="tooltip-trigger inline-block shrink-0 rounded-sm cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    FSD 1
                    <span
                      id="hero-fsd-tooltip"
                      role="tooltip"
                      className="tooltip-bubble tooltip-bubble--top-left"
                    >
                      Full Stack Developer
                    </span>
                  </span>
                  <span className="truncate whitespace-pre">
                    {" "}
                    · Techcess Infotech
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Viewer Modal (Fallback when Hero is used without App-level state) */}
      {!onOpenResume && isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            resumeUrl={siteConfig.resumeUrl}
            hasResumeAsset={siteConfig.hasResumeAsset}
            triggerRef={resumeButtonRef}
          />
        </Suspense>
      )}
    </section>
  );
}
