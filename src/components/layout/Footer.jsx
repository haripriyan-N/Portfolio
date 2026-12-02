import React from 'react';
import { siteConfig } from '../../config/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="mx-auto w-full max-w-[1240px] px-6 lg:px-10 pt-10 pb-28 md:py-10 mt-16 flex flex-wrap justify-between items-center gap-4 text-[13px]"
      style={{
        borderTop: '1px solid var(--border)',
        color: 'var(--text-mute)',
      }}
    >
      <div>
        © {currentYear} {siteConfig.name} · Crafted with care & accessibility
      </div>
      <div className="flex items-center gap-3">
        <a
          href={siteConfig.socials.github}
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors hover:text-[var(--text)]"
        >
          GitHub
        </a>
        <span style={{ color: 'var(--border-strong)' }}>·</span>
        <a
          href={siteConfig.socials.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors hover:text-[var(--text)]"
        >
          LinkedIn
        </a>
        <span style={{ color: 'var(--border-strong)' }}>·</span>
        <a
          href="#home"
          className="transition-colors hover:text-[var(--text)]"
        >
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
}
