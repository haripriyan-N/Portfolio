import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Download, FileText, AlertCircle, Loader2, Mail } from 'lucide-react';

export default function ResumeModal({
  isOpen,
  onClose,
  resumeUrl = '/resume.pdf',
  hasResumeAsset = false,
  triggerRef = null,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  // Reset loading and error states whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setLoadError(false);
    }
  }, [isOpen]);

  // Keyboard navigation, focus trapping & body scroll locking
  useEffect(() => {
    if (!isOpen) return;

    const previousFocusedElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move initial focus to the close button
    const focusTimeout = setTimeout(() => {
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
      clearTimeout(focusTimeout);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (triggerRef?.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      } else if (triggerRef && typeof triggerRef.focus === 'function') {
        triggerRef.focus();
      } else if (previousFocusedElement && typeof previousFocusedElement.focus === 'function') {
        previousFocusedElement.focus();
      }
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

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
        aria-labelledby="resume-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl lg:max-w-5xl h-[88vh] max-h-[880px] min-h-[460px] flex flex-col rounded-2xl overflow-hidden shadow-2xl transition-all"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 sm:px-6 py-3 border-b shrink-0 gap-3"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--surface)',
          }}
        >
          <div className="min-w-0">
            <span
              className="font-mono text-[10.5px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold inline-flex items-center gap-1.5"
              style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                color: 'var(--accent)',
              }}
            >
              <FileText size={11} aria-hidden="true" />
              RESUME · PDF
            </span>
            <h2
              id="resume-modal-title"
              className="text-sm sm:text-base font-bold text-[var(--text)] mt-1 tracking-tight truncate"
            >
              Haripriyan · Resume
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* New Tab Button */}
            {hasResumeAsset ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
                aria-label="Open resume in new tab"
                title="Open resume in new tab"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span className="hidden sm:inline">New tab</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border opacity-50 cursor-not-allowed"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-mute)',
                }}
                aria-label="New tab disabled: Resume PDF not available yet"
                title="Resume PDF not available yet"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span className="hidden sm:inline">New tab</span>
              </button>
            )}

            {/* Download Button */}
            {hasResumeAsset ? (
              <a
                href={resumeUrl}
                download="Haripriyan-Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
                aria-label="Download Haripriyan-Resume.pdf"
                title="Download Haripriyan-Resume.pdf"
              >
                <Download size={13} aria-hidden="true" />
                <span className="hidden sm:inline">Download</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border opacity-50 cursor-not-allowed"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-mute)',
                }}
                aria-label="Download disabled: Resume PDF not available yet"
                title="Resume PDF not available yet"
              >
                <Download size={13} aria-hidden="true" />
                <span className="hidden sm:inline">Download</span>
              </button>
            )}

            {/* Close Button */}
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
              aria-label="Close resume viewer"
              title="Close (Esc)"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* PDF Viewing Area */}
        <div className="resume-viewer-container flex-1 min-h-0 w-full relative bg-[#181820] dark:bg-[#0c0c12]">
          {hasResumeAsset ? (
            <>
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#181820] z-10 text-white/80 pointer-events-none">
                  <Loader2 size={28} className="animate-spin text-[var(--accent)]" />
                  <span className="text-xs font-mono tracking-wide">Loading document preview...</span>
                </div>
              )}

              {loadError ? (
                <div className="w-full h-full flex items-center justify-center p-8">
                  <div className="max-w-md text-center flex flex-col items-center gap-3 text-zinc-300">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 grid place-items-center text-amber-400">
                      <AlertCircle size={24} />
                    </div>
                    <h3 className="font-semibold text-base text-white">Preview unavailable in inline frame</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Your browser or device security settings may not render this PDF inline. You can open or download the PDF directly.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-medium hover:opacity-90 inline-flex items-center gap-1.5"
                      >
                        <ExternalLink size={13} /> Open in new tab
                      </a>
                      <a
                        href={resumeUrl}
                        download="Haripriyan-Resume.pdf"
                        className="px-3.5 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium hover:bg-zinc-700 inline-flex items-center gap-1.5"
                      >
                        <Download size={13} /> Download PDF
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <iframe
                  src={`${resumeUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                  title="Haripriyan · Resume"
                  className="w-full h-full border-0 block bg-white"
                  onLoad={() => setIsLoading(false)}
                  onError={() => {
                    setIsLoading(false);
                    setLoadError(true);
                  }}
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="max-w-md text-center flex flex-col items-center gap-3 text-zinc-300">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 grid place-items-center text-amber-400">
                  <AlertCircle size={24} />
                </div>
                <h3 className="font-semibold text-base text-white">Resume PDF is not available yet.</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  The resume file needs to be added to the project's public assets (<code className="px-1.5 py-0.5 rounded bg-zinc-800 text-amber-300 font-mono text-[11px]">{resumeUrl}</code>). Please get in touch directly via email for credentials and experience details.
                </p>
                <a
                  href="mailto:classyharii@gmail.com"
                  className="mt-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-medium hover:opacity-90 inline-flex items-center gap-1.5"
                >
                  <Mail size={13} /> Contact via Email
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-4 sm:px-6 py-2.5 border-t flex items-center justify-between text-xs shrink-0 font-mono"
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
            Haripriyan · Portfolio
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
