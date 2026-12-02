import React from 'react';
import { siteConfig } from '../config/site';

export default function About() {
  const cards = siteConfig.about.cards || [
    {
      heading: 'Frontend Development',
      paragraph: 'Building responsive and modern user interfaces.',
    },
    {
      heading: 'Backend Development',
      paragraph: 'Developing secure and scalable web solutions.',
    },
    {
      heading: 'UI/UX Design',
      paragraph: 'Designing intuitive and user-friendly experiences.',
    },
    {
      heading: 'Continuous Learning',
      paragraph: 'Always exploring new tools and technologies.',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 scroll-mt-28">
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
          About
        </div>
        <h2 className="text-[clamp(28px,3.4vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] max-w-[820px]">
          Curious by nature,{" "}
          <span
            className="font-serif-italic"
            style={{ color: "var(--accent)" }}
          >
            Developer
          </span>{" "}
          by trade.
        </h2>
      </div>

      {/* Grid: Narrative on Left, Feature Cards on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-start">
        {/* Left Narrative — 4 Paragraphs with targeted bold emphasis */}
        <div
          className="reveal-on-scroll reveal-delay-1 space-y-5 text-[15px] sm:text-[16px] leading-relaxed max-w-[620px]"
          style={{ color: "var(--text-dim)" }}
        >
          <p>
            I've always been interested in how technology can turn ideas into
            real-world experiences. My journey started with{" "}
            <strong className="font-semibold text-[var(--text)]">
              HTML, CSS, and JavaScript
            </strong>
            , and gradually expanded into backend development, UI/UX design, and
            modern web technologies.
          </p>

          <p>
            What I enjoy most about development is the{" "}
            <strong className="font-semibold text-[var(--text)]">
              problem-solving and creativity
            </strong>{" "}
            behind it — turning ideas into clean designs, solving challenges
            through code, and building experiences that are both functional and
            easy to use.
          </p>

          <p>
            Today, I work with technologies like{" "}
            <strong className="font-semibold text-[var(--text)]">
              React, Tailwind CSS, PHP, SQL, and WordPress
            </strong>
            , while exploring tools like{" "}
            <strong className="font-semibold text-[var(--text)]">
              Figma and GitHub
            </strong>{" "}
            to bring ideas to life. I'm always learning, experimenting, and
            finding better ways to build for the web.
          </p>

          <p>
            I believe great digital experiences come from the right balance of{" "}
            <strong className="font-semibold text-[var(--text)]">
              design, functionality, and continuous learning
            </strong>{" "}
            — and that's what motivates me to keep growing as a developer.
          </p>
        </div>

        {/* Right Feature Cards Grid (2x2 on mobile, tablet, and desktop) */}
        <div className="reveal-on-scroll reveal-delay-2 about-cards-grid grid grid-cols-2 gap-2.5 min-[375px]:gap-3 sm:gap-4">
          {cards.map((card, index) => {
            const stripVariants = [
              'about-card-strip--violet',
              'about-card-strip--blue',
              'about-card-strip--cyan',
              'about-card-strip--teal',
            ];
            const stripClass = stripVariants[index % stripVariants.length];

            return (
              <div
                key={index}
                tabIndex={0}
                className="about-feature-card spotlight-card group h-full min-w-0 flex flex-col justify-start p-3.5 min-[375px]:p-4 sm:p-6 rounded-2xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
              >
                {/* Decorative Top Accent Strip (clipped to rounded top corners) */}
                <span
                  aria-hidden="true"
                  className={`about-card-strip ${stripClass}`}
                />

                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="text-[15.5px] min-[375px]:text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-gradient mb-1.5 sm:mb-2 break-words">
                    {card.heading}
                  </h3>
                  <p
                    className="text-[12.5px] min-[375px]:text-[13px] sm:text-[13.5px] leading-relaxed break-words"
                    style={{ color: "var(--text-dim)" }}
                  >
                    {card.paragraph}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
