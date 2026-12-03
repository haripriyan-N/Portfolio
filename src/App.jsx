import React, { useEffect, useState, useRef, useCallback, lazy, Suspense } from "react";
import { ThemeProvider } from "./hooks/useTheme";
import ScrollProgress from "./components/layout/ScrollProgress";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import RightScrollControls from "./components/common/RightScrollControls";
import { siteConfig } from "./config/site";

const ResumeModal = lazy(() => import("./components/common/ResumeModal"));
const ProjectModal = lazy(() => import("./components/common/ProjectModal"));

// Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Impact from "./sections/Impact";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const resumeTriggerRef = useRef(null);
  const selectedProjectRef = useRef(null);
  const isClosingModalViaHistoryRef = useRef(false);
  const hasHandledInitialHashRef = useRef(false);

  const isAnyModalOpen = isResumeOpen || Boolean(selectedProject);

  const syncSelectedProject = useCallback((nextSelection) => {
    selectedProjectRef.current = nextSelection;
    setSelectedProject(nextSelection);
  }, []);

  const handleOpenProject = useCallback(
    (project, triggerEl) => {
      if (!project || selectedProjectRef.current) return;

      if (typeof window !== "undefined") {
        const currentHash = window.location.hash;
        const hasInAppNav = Boolean(window.history.state?.inAppNav);

        if (!hasInAppNav) {
          const baseUrl =
            !currentHash || currentHash === "#home" ? window.location.href : "#home";
          window.history.replaceState(
            { section: "home", inAppNav: true },
            "",
            baseUrl,
          );
          window.history.pushState(
            { section: "projects", inAppNav: true },
            "",
            "#projects",
          );
        } else if (currentHash === "#home" || !currentHash) {
          window.history.pushState(
            { section: "projects", inAppNav: true },
            "",
            "#projects",
          );
        }

        const modalHash =
          window.location.hash && window.location.hash !== "#home"
            ? window.location.hash
            : "#projects";

        window.history.pushState(
          {
            ...(window.history.state || {}),
            section: modalHash.replace(/^#/, ""),
            inAppNav: true,
            projectModal: project.id,
          },
          "",
          modalHash,
        );
      }

      isClosingModalViaHistoryRef.current = false;
      syncSelectedProject({ project, triggerEl });
    },
    [syncSelectedProject],
  );

  const handleCloseProject = useCallback(() => {
    if (!selectedProjectRef.current || isClosingModalViaHistoryRef.current) {
      return;
    }

    if (typeof window !== "undefined" && window.history.state?.projectModal) {
      isClosingModalViaHistoryRef.current = true;
      window.history.back();
      return;
    }

    syncSelectedProject(null);
  }, [syncSelectedProject]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handlePopState = (e) => {
      const modalProjectId = e.state?.projectModal;

      if (modalProjectId) {
        const matchedProject = (siteConfig.projects || []).find(
          (item) => item.id === modalProjectId,
        );
        if (matchedProject) {
          isClosingModalViaHistoryRef.current = false;
          syncSelectedProject({
            project: matchedProject,
            triggerEl: null,
          });
          return;
        }
      }

      if (selectedProjectRef.current || isClosingModalViaHistoryRef.current) {
        isClosingModalViaHistoryRef.current = false;
        syncSelectedProject(null);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [syncSelectedProject]);

  const handleOpenResume = (buttonRef) => {
    if (buttonRef?.current) {
      resumeTriggerRef.current = buttonRef.current;
    } else if (buttonRef) {
      resumeTriggerRef.current = buttonRef;
    }
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };
  // Global subtle ambient pointer-follow glow across the entire page & card spotlight
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    let ticking = false;
    let activeSpotlightCard = null;

    const handlePointerMove = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          document.documentElement.style.setProperty(
            "--cursor-x",
            `${e.clientX}px`,
          );
          document.documentElement.style.setProperty(
            "--cursor-y",
            `${e.clientY}px`,
          );
          document.documentElement.style.setProperty("--cursor-opacity", "1");

          // Content surface spotlight tracking across all sections
          const targetCard = e.target
            ? e.target.closest(".spotlight-card")
            : null;

          if (targetCard !== activeSpotlightCard) {
            if (activeSpotlightCard) {
              activeSpotlightCard.style.setProperty("--spotlight-opacity", "0");
            }
            activeSpotlightCard = targetCard;
          }

          if (targetCard) {
            const rect = targetCard.getBoundingClientRect();
            targetCard.style.setProperty(
              "--spotlight-x",
              `${e.clientX - rect.left}px`,
            );
            targetCard.style.setProperty(
              "--spotlight-y",
              `${e.clientY - rect.top}px`,
            );
            targetCard.style.setProperty("--spotlight-opacity", "1");
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    const handlePointerLeave = () => {
      document.documentElement.style.setProperty("--cursor-opacity", "0");
      if (activeSpotlightCard) {
        activeSpotlightCard.style.setProperty("--spotlight-opacity", "0");
        activeSpotlightCard = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (activeSpotlightCard) {
        activeSpotlightCard.style.setProperty("--spotlight-opacity", "0");
      }
    };
  }, []);

  // Tasteful scroll-reveal animations for section headings and cards
  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -50px 0px",
        threshold: 0.08,
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider>
      {/* Ambient Radial Background Glow */}
      <div className="bg-glow" aria-hidden="true" />

      {/* Subtle Noise Texture Overlay */}
      <div className="noise" aria-hidden="true" />

      {/* Global Soft Interactive Cursor Aura */}
      <div className="cursor-aura" aria-hidden="true" />

      {/* Top Scroll Reading Progress */}
      <ScrollProgress />

      {/* Floating Pill Sticky Navigation Header (Completely hidden while any modal is open) */}
      {!isAnyModalOpen && (
        <Header
          isHidden={isAnyModalOpen}
          hasHandledInitialHashRef={hasHandledInitialHashRef}
        />
      )}

      {/* Main Portfolio Sections */}
      <main className="mx-auto w-full max-w-[1240px] px-6 lg:px-10 relative z-10">
        <Hero onOpenResume={handleOpenResume} />
        <About />
        <Impact />
        <Projects onSelectProject={handleOpenProject} />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Right Side Scroll Controls (Back to top with progress) */}
      <RightScrollControls />

      {/* Resume Viewer Modal (Lazy-loaded on demand) */}
      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={handleCloseResume}
            resumeUrl={siteConfig.resumeUrl}
            hasResumeAsset={siteConfig.hasResumeAsset}
            triggerRef={resumeTriggerRef}
          />
        </Suspense>
      )}

      {/* Project Details Modal (Lazy-loaded on demand) */}
      {Boolean(selectedProject) && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject?.project}
            isOpen={Boolean(selectedProject)}
            onClose={handleCloseProject}
            triggerEl={selectedProject?.triggerEl}
          />
        </Suspense>
      )}
    </ThemeProvider>
  );
}
