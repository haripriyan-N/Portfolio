import React, { useState, useEffect, useRef } from 'react';
import { siteConfig } from '../config/site';

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleOutsidePointerDown = (event) => {
      const clickedInsideCard = cardRefs.current.some(
        (cardEl) => cardEl && cardEl.contains(event.target)
      );
      if (!clickedInsideCard) {
        setActiveIndex(null);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointerDown);
    };
  }, [activeIndex]);

  return (
    <section id="skills" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="reveal-on-scroll mb-12 sm:mb-16">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent)' }}
        >
          <span className="inline-block w-6 h-px" style={{ background: 'var(--accent)' }} />
          Toolbox
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          What I work{' '}
          <span className="font-serif-italic" style={{ color: 'var(--accent)' }}>
            with
          </span>
          .
        </h2>
        <p className="mt-4 max-w-[580px] text-[16px]" style={{ color: 'var(--text-dim)' }}>
          Core languages, frameworks, and database architectures I utilize to architect scalable web applications.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="reveal-on-scroll reveal-delay-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {siteConfig.skills.map((group, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
              className="spotlight-card relative overflow-hidden p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              {isActive && <span aria-hidden="true" className="toolbox-top-line" />}

              <h3
                className="font-mono text-[12px] uppercase tracking-[0.08em] mb-4 font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                {group.category}
              </h3>

              <ul className="space-y-0">
                {group.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-2 text-[14px] leading-snug break-words transition-colors"
                    style={{
                      color: 'var(--text-dim)',
                      borderBottom: idx !== group.items.length - 1 ? '1px dashed var(--border)' : 'none',
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
