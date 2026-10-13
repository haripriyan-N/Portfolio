import React from 'react';
import { siteConfig } from '../config/site';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent)' }}
        >
          <span className="inline-block w-6 h-px" style={{ background: 'var(--accent)' }} />
          About
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Curious by nature,{' '}
          <span className="font-serif-italic" style={{ color: 'var(--accent)' }}>
            engineer
          </span>{' '}
          by trade.
        </h2>
      </div>

      {/* Grid: Narrative on Left, Stat Cards on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-start">
        {/* Left Narrative */}
        <div className="space-y-5 text-[16px] leading-relaxed" style={{ color: 'var(--text-dim)' }}>
          {siteConfig.about.paragraphs.map((p, index) => (
            <p key={index}>{p}</p>
          ))}
        </div>

        {/* Right Highlights Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          {siteConfig.about.highlights.map((item, index) => (
            <div
              key={index}
              className="p-5 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] text-gradient mb-1">
                {item.value}
              </div>
              <div className="text-[13px] font-medium" style={{ color: 'var(--text-dim)' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
