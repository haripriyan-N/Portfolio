import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Github, ExternalLink, Folder, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose, triggerEl }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !project) return;

    const previousFocusedElement = triggerEl || document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        if (!dialogRef.current) return;
        const focusableElements = dialogRef.current.querySelectorAll(
          'a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocusedElement && typeof previousFocusedElement.focus === 'function') {
        previousFocusedElement.focus();
      }
    };
  }, [isOpen, project, onClose, triggerEl]);

  if (!isOpen || !project) return null;

  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim() !== '' && project.githubUrl !== '#');
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim() !== '' && project.liveUrl !== '#');

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-5 md:p-6 transition-all duration-200"
      style={{
        background: 'rgba(0, 0, 0, 0.72)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl lg:max-w-3xl max-h-[88vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl transition-all"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b shrink-0 gap-3"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--surface)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-lg grid place-items-center flex-shrink-0 text-white"
              style={{
                background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
              }}
              aria-hidden="true"
            >
              <Folder size={15} />
            </div>
            <span
              className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-md font-semibold truncate"
              style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                color: 'var(--accent)',
              }}
            >
              {project.badge || project.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="tooltip-trigger w-8 h-8 rounded-xl grid place-items-center transition-colors border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                }}
              >
                <Github size={15} />
                <span role="tooltip" className="tooltip-bubble tooltip-bubble--bottom-right">
                  View Source Code
                </span>
              </a>
            )}

            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={project.liveAriaLabel || `${project.title} live preview`}
                className="tooltip-trigger w-8 h-8 rounded-xl grid place-items-center transition-colors border text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                }}
              >
                <ExternalLink size={15} />
                <span role="tooltip" className="tooltip-bubble tooltip-bubble--bottom-right">
                  Visit Live Website
                </span>
              </a>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
              style={{
                background: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text-mute)',
              }}
              aria-label="Close project dialog"
              title="Close (Esc)"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Title & Overview */}
          <div>
            <h2
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[var(--text-dim)]">
              {project.description}
            </p>
          </div>


          {/* Detailed Description */}
          {project.fullDescription && (
            <div>
              <h3 className="font-mono text-[11.5px] uppercase tracking-wider mb-2 font-semibold text-[var(--accent)]">
                About the Project
              </h3>
              <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--text-dim)]">
                {project.fullDescription}
              </p>
            </div>
          )}

          {/* Key Features (if available) */}
          {project.features && project.features.length > 0 && (
            <div>
              <h3 className="font-mono text-[11.5px] uppercase tracking-wider mb-3 font-semibold text-[var(--accent)]">
                Key Highlights
              </h3>
              <ul className="space-y-2">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] text-[var(--text-dim)]">
                    <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h3 className="font-mono text-[11.5px] uppercase tracking-wider mb-3 font-semibold text-[var(--accent)]">
              Technologies & Architecture
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="badge-pill font-mono text-[11px] px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* External Action Links (Bottom) */}
          {(hasGithub || hasLive) && (
            <div className="pt-4 border-t flex flex-wrap gap-3" style={{ borderColor: 'var(--border)' }}>
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={project.liveLabel || undefined}
                  aria-label={project.liveAriaLabel || undefined}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  style={{
                    background: 'var(--text)',
                    color: 'var(--bg)',
                  }}
                >
                  <ExternalLink size={14} />
                  <span>{project.liveLabel || 'Visit Live Project'}</span>
                </a>
              )}
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  style={{
                    background: 'var(--surface-2)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text)',
                  }}
                >
                  <Github size={14} />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-2.5 border-t flex items-center justify-between text-xs shrink-0 font-mono"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--surface-2)',
            color: 'var(--text-mute)',
          }}
        >
          <div className="flex items-center gap-1.5">
            <span>Press <kbd className="px-1.5 py-0.5 rounded text-[10.5px] font-semibold border" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}>Esc</kbd> to close</span>
            <span className="opacity-60">or click outside</span>
          </div>

          <div className="text-[11px] opacity-75 hidden sm:block">
            Haripriyan · Projects
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
