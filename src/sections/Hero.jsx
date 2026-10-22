import React, { useState, useRef } from 'react';
import { ArrowRight, Github, Linkedin, Mail, MapPin, Briefcase, FileText, AlertCircle } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [showResumeNotice, setShowResumeNotice] = useState(false);
  const cardRef = useRef(null);

  // Gentle desktop cursor-follow spotlight
  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleResumeClick = () => {
    if (siteConfig.hasResumeAsset && siteConfig.resumeUrl) {
      window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      setShowResumeNotice(true);
      setTimeout(() => setShowResumeNotice(false), 4500);
    }
  };

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-80px)] flex items-center pt-28 pb-16 scroll-mt-[100rem]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-center w-full">
        {/* Left Column: Headline, Bio & Actions */}
        <div className="flex flex-col items-start">
          {/* Availability Indicator */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11.5px] tracking-wide"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-dim)',
            }}
            aria-label="Availability Status: Available for new opportunities"
          >
            <span
              className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse duration-[3000ms]"
              aria-hidden="true"
            />
            <span className="font-medium text-[var(--text-dim)]">Available for new opportunities</span>
          </div>

          {/* Hero Headline */}
          <h1 className="mt-7 text-[clamp(36px,4.8vw,80px)] leading-[1.06] tracking-[-0.035em] font-bold">
            Building{' '}
            <span className="font-serif-italic text-gradient">modern web applications</span>{' '}
            from frontend to backend.
          </h1>

          {/* Hero Introduction */}
          <p
            className="mt-6 text-[16px] sm:text-[17px] leading-relaxed max-w-[640px]"
            style={{ color: 'var(--text-dim)' }}
          >
            I'm <strong className="font-semibold text-[var(--text)]">Haripriyan</strong>, a{' '}
            <strong className="font-semibold text-[var(--text)]">
              Full Stack Developer Intern at Techcess Infotech Solutions
            </strong>
            , building modern web applications from{' '}
            <strong className="font-semibold text-[var(--text)]">
              responsive React interfaces to backend APIs and database integrations
            </strong>
            . I focus on clean code, practical problem-solving, and creating seamless digital
            experiences while continuously expanding my skills across the full stack.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3.5 items-center relative">
            {/* Primary: Get in Touch */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              style={{
                background: 'var(--text)',
                color: 'var(--bg)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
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
              type="button"
              onClick={handleResumeClick}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
              }}
              aria-label="View Resume"
            >
              <FileText size={16} className="opacity-75 transition-transform group-hover:scale-105" />
              <span>View Resume</span>
            </button>

            {/* Non-intrusive Resume Notice when asset is pending */}
            {showResumeNotice && (
              <div
                className="absolute -bottom-14 left-0 text-[12px] font-mono px-3 py-1.5 rounded-lg flex items-center gap-2 z-20 shadow-md backdrop-blur-md"
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              >
                <AlertCircle size={14} className="text-amber-400" />
                <span>Resume PDF will be available shortly. Please get in touch below!</span>
              </div>
            )}
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-3">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub Profile"
              className="grid place-items-center w-[42px] h-[42px] rounded-xl text-[18px] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text)]"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-dim)',
              }}
            >
              <Github size={18} />
            </a>

            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn Profile"
              className="grid place-items-center w-[42px] h-[42px] rounded-xl text-[18px] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text)]"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-dim)',
              }}
            >
              <Linkedin size={18} />
            </a>

            <a
              href="#contact"
              aria-label="Send an Email"
              className="grid place-items-center w-[42px] h-[42px] rounded-xl text-[18px] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--text)]"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-dim)',
              }}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Right Column: Portrait Card with Subtle Color Reveal & Floating Badges */}
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          className="group relative justify-self-center lg:justify-self-end w-full max-w-[360px] aspect-square"
        >
          {/* Subtle cursor-follow spotlight glow (desktop with fine pointer) */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-[36px] transition-opacity duration-300 -z-10 hidden lg:block"
            style={{
              opacity: isHovered ? 0.18 : 0,
              background: `radial-gradient(350px circle at ${mousePos.x + 24}px ${mousePos.y + 24}px, var(--accent), transparent 70%)`,
              filter: 'blur(20px)',
            }}
            aria-hidden="true"
          />

          {/* Badge A — Role (Upper area) */}
          <div
            className="absolute z-10 px-3.5 py-2 rounded-xl font-mono text-[11.5px] animate-float-soft -top-3.5 -right-3 flex items-center gap-2 shadow-lg backdrop-blur-md"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--text)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>Full Stack Developer</span>
          </div>

          {/* Badge B — Location (Left side) */}
          <div
            className="absolute z-10 px-3.5 py-2 rounded-xl font-mono text-[11.5px] animate-float-soft delay-1 top-24 -left-6 flex items-center gap-2 shadow-lg backdrop-blur-md"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--text)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <MapPin size={13} className="text-violet-400" />
            <span>Madurai, India</span>
          </div>

          {/* Badge C — Company (Bottom right) */}
          <div
            className="absolute z-10 px-3.5 py-2 rounded-xl font-mono text-[11.5px] animate-float-soft delay-2 bottom-12 -right-3 flex items-center gap-2 shadow-lg backdrop-blur-md"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--text)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <Briefcase size={13} className="text-amber-400" />
            <span>Techcess Infotech Solutions</span>
          </div>

          {/* Main Visual Display Frame / Portrait Card */}
          <div
            className="absolute inset-0 rounded-[28px] overflow-hidden flex flex-col justify-between p-6 transition-transform duration-500 hover:scale-[1.01]"
            style={{
              background: 'var(--portrait-gradient)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--portrait-shadow)',
            }}
          >
            {/* Window control dots */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-[11px] text-[var(--text-mute)]">portfolio.dev</span>
            </div>

            {/* Central Portrait Visual Container */}
            <div className="my-auto py-4 relative z-10 flex flex-col items-center justify-center text-center">
              {siteConfig.portraitImage ? (
                /* When actual photo is provided */
                <img
                  src={siteConfig.portraitImage}
                  alt={siteConfig.name}
                  className="w-full h-48 object-cover rounded-2xl filter grayscale-[35%] contrast-[95%] opacity-90 transition-all duration-500 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100"
                />
              ) : (
                /* Verified placeholder card with hover reveal */
                <div
                  className="w-full p-5 rounded-2xl backdrop-blur-md transition-all duration-500 filter grayscale-[30%] contrast-[95%] opacity-90 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="w-16 h-16 mx-auto rounded-2xl grid place-items-center mb-3 shadow-inner"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
                      color: '#ffffff',
                    }}
                  >
                    <span className="font-serif-italic text-[28px] font-bold">HP</span>
                  </div>
                  <div className="text-[15px] font-semibold text-[var(--text)]">Haripriyan</div>
                  <div className="text-[12px] font-mono text-[var(--accent)] mt-0.5">
                    Full Stack Developer Intern
                  </div>
                  <p className="text-[12.5px] mt-2 leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                    Engineering modern responsive web interfaces and scalable backend systems.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Current Role Badge */}
            <div
              className="px-4 py-2.5 rounded-2xl backdrop-blur-xl z-10"
              style={{
                background: 'var(--meta-bg)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="font-mono uppercase tracking-[0.08em] text-[10px]" style={{ color: 'var(--text-mute)' }}>
                Current Role
              </div>
              <div className="text-[13px] font-semibold mt-0.5 text-[var(--text)] truncate">
                Techcess Infotech Solutions
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
