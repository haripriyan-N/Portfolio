import React from 'react';
import { Github, ExternalLink, Folder } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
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
        <p className="mt-4 max-w-[580px] text-[16px]" style={{ color: 'var(--text-dim)' }}>
          Selected applications and systems built with a focus on clean architecture, responsive interfaces, and seamless APIs.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {siteConfig.projects.map((project) => (
          <div
            key={project.id}
            className="group relative overflow-hidden rounded-[20px] p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          >
            {/* Top Border Glow Gradient on hover */}
            <span
              className="absolute top-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
              }}
            />

            <div>
              {/* Header: Folder Icon and Actions */}
              <div className="flex items-center justify-between mb-5">
                <div
                  className="w-11 h-11 rounded-xl grid place-items-center text-white"
                  style={{
                    background: `linear-gradient(135deg, var(--accent), var(--accent-2))`,
                  }}
                >
                  <Folder size={20} />
                </div>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} on GitHub`}
                      className="grid place-items-center w-9 h-9 rounded-[10px] transition-colors hover:text-[var(--text)]"
                      style={{
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-dim)',
                      }}
                    >
                      <Github size={16} />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} Live Preview`}
                      className="grid place-items-center w-9 h-9 rounded-[10px] transition-colors hover:text-[var(--text)]"
                      style={{
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-dim)',
                      }}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-[19px] font-semibold tracking-[-0.01em] mb-2.5 text-[var(--text)]">
                {project.title}
              </h3>
              <p className="text-[14px] leading-relaxed mb-6" style={{ color: 'var(--text-dim)' }}>
                {project.description}
              </p>
            </div>

            {/* Tech Stack Pills */}
            <ul className="flex flex-wrap gap-1.5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
              {project.tags.map((tag, idx) => (
                <li
                  key={idx}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-full transition-colors"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-dim)',
                  }}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
