import React, { useRef, useState, useEffect } from 'react';
import { siteConfig } from '../config/site';

/**
 * Techcess Infotech Solutions SVG Monogram
 * Accurately rendered circular TS emblem based on Screenshot 2
 */
function TechcessLogo({ size = 32 }) {
  return (
    <div
      className="rounded-full grid place-items-center shadow-md flex-shrink-0"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: 'linear-gradient(135deg, #1f143d 0%, #120a26 100%)',
        border: '2px solid rgba(167, 139, 250, 0.4)',
        boxShadow: '0 0 12px rgba(167, 139, 250, 0.25)',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-[70%] h-[70%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="46" stroke="#f43f5e" strokeWidth="6" strokeDasharray="6 4" opacity="0.6" />
        <text
          x="50%"
          y="56%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="40"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          <tspan fill="#f43f5e">T</tspan>
          <tspan fill="#a78bfa">S</tspan>
        </text>
      </svg>
    </div>
  );
}

export default function Experience() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [markerY, setMarkerY] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Smooth bounded scroll-linked company logo movement
  useEffect(() => {
    let animFrame;

    const updateMarkerPosition = () => {
      if (!containerRef.current || !trackRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const trackHeight = trackRef.current.offsetHeight;
      const markerSize = 36;
      
      // Focus reading line at 38% of the viewport height
      const viewportReadingLine = window.innerHeight * 0.38;
      const relativeScroll = viewportReadingLine - containerRect.top;
      const maxScroll = Math.max(0, trackHeight - markerSize);

      const boundedY = Math.max(0, Math.min(relativeScroll, maxScroll));
      setMarkerY(boundedY);

      // Determine which card is active based on scroll progress
      const scrollRatio = maxScroll > 0 ? boundedY / maxScroll : 0;
      if (scrollRatio > 0.5) {
        setActiveCardIndex(1);
      } else {
        setActiveCardIndex(0);
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animFrame);
      animFrame = requestAnimationFrame(updateMarkerPosition);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateMarkerPosition();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <section id="experience" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent)' }}
        >
          <span className="inline-block w-6 h-px" style={{ background: 'var(--accent)' }} />
          Experience
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Where I've{' '}
          <span className="font-serif-italic" style={{ color: 'var(--accent)' }}>
            worked
          </span>
          .
        </h2>
      </div>

      {/* Main Experience Layout with Interactive Scroll-Moving Timeline Marker */}
      <div ref={containerRef} className="relative pl-12 sm:pl-16">
        {/* Continuous Background Vertical Track Line */}
        <div
          ref={trackRef}
          className="absolute left-3.5 sm:left-5 top-4 bottom-4 w-[2px] rounded-full"
          style={{
            background: 'linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 60%, rgba(167, 139, 250, 0.1) 100%)',
          }}
        />

        {/* Dynamic Scrolling Company Logo Marker */}
        <div
          className="absolute left-0 sm:left-1.5 z-20 pointer-events-none will-change-transform transition-transform duration-75 ease-out"
          style={{
            top: '4px',
            transform: `translate3d(0, ${markerY}px, 0)`,
          }}
          aria-hidden="true"
        >
          <div className="relative">
            <TechcessLogo size={36} />
            {/* Subtle beacon pulsing ring */}
            <span
              className="absolute inset-0 rounded-full animate-ping opacity-25 pointer-events-none"
              style={{ background: 'var(--accent)' }}
            />
          </div>
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-8 sm:space-y-10">
          {siteConfig.experience.map((exp, idx) => {
            const isHighlighted = activeCardIndex === idx;

            return (
              <div
                key={exp.id}
                className="relative rounded-2xl p-6 sm:p-8 transition-all duration-300"
                style={{
                  background: 'var(--surface)',
                  border: isHighlighted
                    ? '1px solid var(--accent)'
                    : '1px solid var(--border)',
                  boxShadow: isHighlighted
                    ? '0 10px 30px rgba(167, 139, 250, 0.08)'
                    : 'none',
                }}
              >
                {/* Milestone Node on Line (Anchor point) */}
                <div
                  className="absolute -left-[38px] sm:-left-[48px] top-7 w-3 h-3 rounded-full transition-all duration-300"
                  style={{
                    background: isHighlighted ? 'var(--accent)' : 'var(--bg)',
                    border: '2px solid var(--accent)',
                    boxShadow: isHighlighted ? '0 0 10px var(--accent)' : 'none',
                  }}
                  aria-hidden="true"
                />

                {/* Card Header: Role & Period Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
                  <h3 className="text-[20px] sm:text-[22px] font-semibold text-[var(--text)] tracking-[-0.01em]">
                    {exp.role}
                  </h3>

                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-mono self-start sm:self-auto"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-dim)',
                    }}
                  >
                    <span>{exp.period}</span>
                    {exp.isCurrent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                    )}
                  </div>
                </div>

                {/* Company Name in Signature Purple/Violet Accent */}
                <div
                  className="text-[14.5px] font-medium mb-4"
                  style={{ color: 'var(--accent)' }}
                >
                  {exp.company}
                </div>

                {/* Achievement Bullets */}
                <ul className="space-y-3 mb-5">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li
                      key={bulletIdx}
                      className="text-[14px] sm:text-[15px] leading-relaxed flex items-start gap-2.5"
                      style={{ color: 'var(--text-dim)' }}
                    >
                      <span
                        className="text-[14px] mt-1 flex-shrink-0"
                        style={{ color: 'var(--accent)' }}
                      >
                        ▸
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                {exp.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                    {exp.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-full"
                        style={{
                          background: 'var(--surface-2)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-dim)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
