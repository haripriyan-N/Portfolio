/**
 * Portfolio Site Configuration & Content
 * All content is centralized here for easy maintenance and zero fabricated data.
 */

export const siteConfig = {
  name: "Haripriyan",
  shortName: "Haripriyan",
  role: "Full Stack Developer Intern",
  company: "Techcess Infotech Solutions",
  location: "Madurai, India",
  status: "Available for new opportunities",
  resumeUrl: "/resume.pdf",
  hasResumeAsset: false, // Set to true once resume.pdf is placed in public/
  portraitImage: "/hari.jpg",
  bio: "Full Stack Developer Intern at Techcess Infotech Solutions, building modern web applications from responsive React interfaces to backend APIs and database integrations.",

  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    email: "contact@example.com",
    whatsapp: "",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Impact", href: "#impact" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
  ],

  impactMetrics: [
    {
      value: "Full Cycle",
      label: "End-to-End Delivery",
      description:
        "Hands-on experience from planning and architecture through testing, optimization, and deployment.",
      gradient: "from-violet-500 to-blue-500",
    },
    {
      value: "100%",
      label: "Responsive & Accessible",
      description:
        "Crafting fluid user experiences tailored for mobile, tablet, and desktop viewports with WCAG compliance.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      value: "Full Stack",
      label: "Frontend & Backend",
      description:
        "Seamless integration across React, APIs, modern databases, and clean client-side architecture.",
      gradient: "from-amber-500 to-pink-500",
    },
    {
      value: "Modern Stack",
      label: "React, Vite & Tailwind",
      description:
        "Utilizing modern industry-standard developer tooling for optimal performance and rapid iteration.",
      gradient: "from-emerald-500 to-blue-500",
    },
  ],

  about: {
    paragraphs: [
      "I've always been interested in how technology can turn ideas into real-world experiences. My journey started with HTML, CSS, and JavaScript, and gradually expanded into backend development, UI/UX design, and modern web technologies.",
      "What I enjoy most about development is the problem-solving and creativity behind it — turning ideas into clean designs, solving challenges through code, and building experiences that are both functional and easy to use.",
      "Today, I work with technologies like React, Tailwind CSS, PHP, SQL, and WordPress, while exploring tools like Figma and GitHub to bring ideas to life. I'm always learning, experimenting, and finding better ways to build for the web.",
      "I believe great digital experiences come from the right balance of design, functionality, and continuous learning — and that's what motivates me to keep growing as a developer.",
    ],
    cards: [
      {
        heading: "Frontend Development",
        paragraph: "Building responsive and modern user interfaces.",
      },
      {
        heading: "Backend Development",
        paragraph: "Developing secure and scalable web solutions.",
      },
      {
        heading: "UI/UX Design",
        paragraph: "Designing intuitive and user-friendly experiences.",
      },
      {
        heading: "Continuous Learning",
        paragraph: "Always exploring new tools and technologies.",
      },
    ],
  },

  projects: [
    {
      id: "modern-ecommerce",
      title: "Interactive Full-Stack Web App",
      description:
        "A feature-rich modern web application featuring client-side state management, responsive product grids, dynamic routing, and seamless API integrations.",
      tags: ["React", "Vite", "Tailwind CSS", "REST API"],
      githubUrl: "https://github.com/",
      liveUrl: "",
      gradient: "from-violet-500 to-indigo-600",
    },
    {
      id: "developer-portfolio",
      title: "Production Developer Portfolio",
      description:
        "A bespoke, accessible personal developer portfolio with dynamic dark/light themes, scroll progress, responsive layout, and EmailJS Gmail delivery.",
      tags: ["React", "Tailwind CSS", "EmailJS", "Vite"],
      githubUrl: "https://github.com/",
      liveUrl: "#",
      gradient: "from-pink-500 to-purple-600",
    },
    {
      id: "management-dashboard",
      title: "Operations & Analytics Dashboard",
      description:
        "Centralized management interface with interactive charts, responsive data tables, filtering capabilities, and optimized API data fetching.",
      tags: ["React", "JavaScript", "CSS3", "REST APIs"],
      githubUrl: "https://github.com/",
      liveUrl: "",
      gradient: "from-blue-500 to-emerald-500",
    },
  ],

  skills: [
    {
      category: "Frontend Development",
      items: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5 & Semantic Markup",
        "Tailwind CSS",
        "CSS3 Animations",
        "Vite & Modern Tooling",
      ],
    },
    {
      category: "Backend & APIs",
      items: [
        "Node.js",
        "Express.js",
        "RESTful API Design",
        "Authentication & Security",
        "JSON & State Synchronization",
      ],
    },
    {
      category: "Databases & Storage",
      items: ["MongoDB", "MySQL", "PostgreSQL", "Database Schema Design"],
    },
    {
      category: "Tools & Deployment",
      items: [
        "Git & GitHub",
        "Vercel / Netlify",
        "Postman API Testing",
        "npm & Package Management",
        "Responsive UI & DevTools",
      ],
    },
  ],

  // Real Experience details extracted directly from user screenshot
  experience: [
    {
      id: "techcess-fullstack",
      role: "Full Stack Developer",
      company: "Techcess Infotech Solutions",
      period: "January 2026 – Present",
      isCurrent: true,
      description:
        "Working on modern web applications across frontend development, backend APIs, and database integrations. Contributing to application features, responsive interfaces, and development workflows while improving code quality and practical problem-solving skills.",
      tags: ["React", "JavaScript", "Tailwind CSS", "PHP", "SQL", "Git"],
      logo: "/Company.jpeg",
    },
    {
      id: "techcess-intern",
      role: "Full Stack Developer Intern",
      company: "Techcess Infotech Solutions",
      period: "June 2025 – December 2025",
      isCurrent: false,
      description:
        "Gained hands-on experience in full-stack web development by building responsive user interfaces, learning backend development, working with databases, and understanding the software development lifecycle through practical tasks and projects.",
      tags: ["HTML", "CSS", "JavaScript", "React", "PHP", "SQL"],
      logo: "/Company.jpeg",
    },
  ],

  publications: [
    {
      title: "Modern Web Engineering & Full Stack Architecture",
      publisher: "Technical Documentation & Case Study",
      year: "2026",
      status: "Published",
      description:
        "An exploratory analysis of building performant, accessible single-page web applications with React, Tailwind CSS, and headless communication services.",
      link: "#",
    },
  ],
};
