import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function RightScrollControls() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      if (docHeight > 0) {
        const percent = Math.round((scrollY / docHeight) * 100);
        setScrollPercentage(Math.min(Math.max(percent, 0), 100));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] right-4 md:bottom-6 md:right-6 z-50 flex items-center transition-all duration-300"
      aria-label="Right side navigation controls"
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="group relative flex items-center justify-center w-11 h-11 rounded-full backdrop-blur-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
        style={{
          background: 'var(--nav-bg)',
          border: '1px solid var(--border-strong)',
          color: 'var(--text)',
        }}
      >
        {/* Circular progress stroke */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="var(--border)"
            strokeWidth="2.5"
          />
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeDasharray={2 * Math.PI * 19}
            strokeDashoffset={2 * Math.PI * 19 * (1 - scrollPercentage / 100)}
            strokeLinecap="round"
            className="transition-all duration-150"
          />
        </svg>

        <ArrowUp size={17} className="transition-transform group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}
