import React from 'react';
import { siteConfig } from '../config/site';

export default function Impact() {
  return (
    <section id="impact" className="py-16 sm:py-24 scroll-mt-28">
      {/* Section Header */}
      <div className="reveal-on-scroll mb-12 sm:mb-16">
        <div
          className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 flex items-center gap-3"
          style={{ color: "var(--accent)" }}
        >
          <span
            className="inline-block w-6 h-px"
            style={{ background: "var(--accent)" }}
          />
          Impact
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          The standards I'm{" "}
          <span
            className="font-serif-italic"
            style={{ color: "var(--accent)" }}
          >
            proudest
          </span>{" "}
          of.
        </h2>
        <p
          className="mt-4 max-w-[580px] text-[16px]"
          style={{ color: "var(--text-dim)" }}
        >
          Real outcomes from delivered engineering work — focused on
          performance, modular design, and robust deployment.
        </p>
      </div>

      {/* Cards Grid (1-column vertical on mobile, 2x2 on tablet, 4-column on desktop) */}
      <div className="reveal-on-scroll reveal-delay-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {siteConfig.impactMetrics.map((metric, index) => (
          <div
            key={index}
            className="spotlight-card relative overflow-hidden rounded-[20px] p-5 sm:p-6 h-full min-w-0 flex flex-col justify-start group transition-all duration-300 hover:-translate-y-1 bg-transparent sm:bg-[var(--surface)] shadow-none"
            style={{
              border: "1px solid var(--border)",
            }}
          >
            {/* Top accent glow line */}
            <span
              className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${metric.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-300 hover:-translate-y-1 `}
            />

            <div className="text-[22px] min-[375px]:text-[clamp(26px,2.5vw,34px)] font-bold tracking-[-0.03em] text-gradient leading-[1.1] mb-1.5 sm:mb-2 break-words">
              {metric.value}
            </div>
            <div
              className="text-[13px] min-[375px]:text-[14px] font-semibold mb-1.5 sm:mb-2 break-words"
              style={{ color: "var(--text)" }}
            >
              {metric.label}
            </div>
            <p
              className="text-[12.5px] min-[375px]:text-[13px] leading-relaxed break-words"
              style={{ color: "var(--text-dim)" }}
            >
              {metric.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
