import React from 'react';
import { siteConfig } from '../../config/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="mx-auto w-full max-w-[1240px] px-6 lg:px-10 pt-10 pb-28 md:py-10 mt-16 bg-transparent flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 text-[13px] text-center md:text-left"
      style={{
        borderTop: '1px solid var(--border)',
        color: 'var(--text-mute)',
      }}
    >
      <div>
        © {currentYear} {siteConfig.name}. All rights reserved.
      </div>
      <nav
        aria-label="Footer Navigation"
        className="flex items-center justify-center gap-6 md:gap-7 whitespace-nowrap"
      >
        <a
          href={siteConfig.socials.github}
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
        >
          GitHub
        </a>
        <a
          href={siteConfig.socials.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
        >
          LinkedIn
        </a>
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
        >
          Resume
        </a>
      </nav>
    </footer>
  );
}
