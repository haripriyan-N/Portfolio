import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Code, Terminal, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-80px)] flex items-center pt-28 pb-16 scroll-mt-[100rem]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-center w-full">
        {/* Left Column: Headline, Bio & CTAs */}
        <div className="flex flex-col items-start">
          {/* Status Badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[12px] tracking-wide"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-dim)',
            }}
          >
            <span className="status-dot" />
            <span>{siteConfig.status}</span>
          </div>

          {/* Main Title */}
          <h1 className="mt-7 text-[clamp(36px,4.8vw,80px)] leading-[1.06] tracking-[-0.035em] font-bold">
            Engineering{' '}
            <span className="font-serif-italic text-gradient">impactful digital experiences</span>{' '}
            from frontend to backend.
          </h1>

          {/* Subtitle / Bio */}
          <p
            className="mt-6 text-[16px] sm:text-[17px] leading-relaxed max-w-[620px]"
            style={{ color: 'var(--text-dim)' }}
          >
            I'm a <strong className="font-semibold text-[var(--text)]">{siteConfig.role}</strong> with hands-on experience at{' '}
            <strong className="font-semibold text-[var(--text)]">Techcess Infotech Solutions</strong>.
            I design and ship modern web applications across responsive frontend interfaces, robust backend APIs,
            and optimized database architectures.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3.5 items-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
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

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
              }}
            >
              View Projects
            </a>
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

        {/* Right Column: Interactive Decorative Card & Floating Badges */}
        <div className="relative justify-self-center lg:justify-self-end w-full max-w-[360px] aspect-square">
          {/* Floating Tag 1 */}
          <div
            className="absolute z-10 px-3.5 py-2 rounded-xl font-mono text-[12px] animate-float-soft -top-3 -right-4 flex items-center gap-2 shadow-lg"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--text)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>Full Stack Developer</span>
          </div>

          {/* Floating Tag 2 */}
          <div
            className="absolute z-10 px-3.5 py-2 rounded-xl font-mono text-[12px] animate-float-soft delay-1 top-24 -left-6 flex items-center gap-2 shadow-lg"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--text)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <Code size={14} className="text-violet-400" />
            <span>React · Node.js · APIs</span>
          </div>

          {/* Floating Tag 3 */}
          <div
            className="absolute z-10 px-3.5 py-2 rounded-xl font-mono text-[12px] animate-float-soft delay-2 bottom-16 -right-2 flex items-center gap-2 shadow-lg"
            style={{
              background: 'var(--tag-bg)',
              color: 'var(--text)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <Sparkles size={14} className="text-amber-400" />
            <span>Techcess Solutions</span>
          </div>

          {/* Main Visual Display Frame */}
          <div
            className="absolute inset-0 rounded-[28px] overflow-hidden flex flex-col justify-between p-6 transition-transform duration-500 hover:scale-[1.01]"
            style={{
              background: 'var(--portrait-gradient)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--portrait-shadow)',
            }}
          >
            {/* Top Code Badge */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-[11px] text-[var(--text-dim)]">portfolio.config.js</span>
            </div>

            {/* Middle Visual Element */}
            <div className="my-auto py-6">
              <div
                className="p-5 rounded-2xl backdrop-blur-md"
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl grid place-items-center bg-violet-500/20 text-violet-400">
                    <Terminal size={18} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[var(--text)]">Modern Web Development</div>
                    <div className="text-[12px] font-mono text-[var(--text-mute)]">Full Stack Architecture</div>
                  </div>
                </div>
                <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                  Crafting resilient web applications with seamless client state and robust server-side integrations.
                </p>
              </div>
            </div>

            {/* Bottom Current Role Badge */}
            <div
              className="px-4 py-3 rounded-2xl backdrop-blur-xl"
              style={{
                background: 'var(--meta-bg)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="font-mono uppercase tracking-[0.08em] text-[10px]" style={{ color: 'var(--text-mute)' }}>
                Current Role
              </div>
              <div className="text-[13.5px] font-semibold mt-0.5 text-[var(--text)]">
                Full Stack Developer Intern · Techcess Infotech
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
