import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Publications() {
  if (!siteConfig.publications || siteConfig.publications.length === 0) {
    return null;
  }

  return (
    <section id="publications" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent)' }}
        >
          <span className="inline-block w-6 h-px" style={{ background: 'var(--accent)' }} />
          Publications & Writing
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Research &{' '}
          <span className="font-serif-italic" style={{ color: 'var(--accent)' }}>
            contributions
          </span>
          .
        </h2>
      </div>

      {/* Publications Cards */}
      <div className="space-y-6">
        {siteConfig.publications.map((pub, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-[24px] p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          >
            {/* Background Decorative Serif Accent */}
            <span
              aria-hidden="true"
              className="font-serif-italic absolute -top-10 right-6 text-[180px] leading-none pointer-events-none select-none transition-transform duration-500 group-hover:scale-105"
              style={{ color: 'var(--surface-2)', opacity: 0.6 }}
            >
              “
            </span>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4 relative z-10">
              <span
                className="font-mono text-[11px] px-2.5 py-1 rounded-full"
                style={{
                  background: 'rgba(96, 165, 250, 0.1)',
                  color: 'var(--accent-2)',
                  border: '1px solid rgba(96, 165, 250, 0.2)',
                }}
              >
                {pub.publisher} · {pub.year}
              </span>
              <span
                className="font-mono text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1.5"
                style={{
                  background: 'rgba(52, 211, 153, 0.1)',
                  color: 'var(--green)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {pub.status}
              </span>
            </div>

            {/* Title & Description */}
            <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.01em] leading-snug max-w-[760px] mb-3.5 relative z-10 text-[var(--text)]">
              {pub.title}
            </h3>

            <p
              className="text-[14.5px] leading-relaxed max-w-[760px] mb-6 relative z-10"
              style={{ color: 'var(--text-dim)' }}
            >
              {pub.description}
            </p>

            {pub.link && (
              <div className="relative z-10 flex items-center gap-2 font-mono text-[13px] text-[var(--accent)]">
                <BookOpen size={15} />
                <span>Documentation / Technical Brief</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
