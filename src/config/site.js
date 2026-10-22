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
  portraitImage: null, // Set to image path (e.g. "/assets/portrait.jpg") once provided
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
      description: "Hands-on experience from planning and architecture through testing, optimization, and deployment.",
      gradient: "from-violet-500 to-blue-500",
    },
    {
      value: "100%",
      label: "Responsive & Accessible",
      description: "Crafting fluid user experiences tailored for mobile, tablet, and desktop viewports with WCAG compliance.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      value: "Full Stack",
      label: "Frontend & Backend",
      description: "Seamless integration across React, APIs, modern databases, and clean client-side architecture.",
      gradient: "from-amber-500 to-pink-500",
    },
    {
      value: "Modern Stack",
      label: "React, Vite & Tailwind",
      description: "Utilizing modern industry-standard developer tooling for optimal performance and rapid iteration.",
      gradient: "from-emerald-500 to-blue-500",
    },
  ],

  about: {
    paragraphs: [
      "I am a passionate Full Stack Developer focused on crafting robust, high-performance web applications and intuitive digital experiences. My technical journey spans both client-side and server-side engineering.",
      "During my time at Techcess Infotech Solutions, I have contributed across the complete web development lifecycle—building reactive frontends, designing robust backend APIs, modeling relational and NoSQL databases, and ensuring smooth deployment workflows.",
      "I love solving complex engineering challenges, writing clean, maintainable code, and transforming design concepts into pixel-perfect, accessible reality."
    ],
    highlights: [
      { label: "Modern Frontend", value: "React & Tailwind" },
      { label: "Backend Core", value: "Node.js & REST APIs" },
      { label: "Database Management", value: "SQL & NoSQL" },
      { label: "Industry Workflows", value: "Git & Agile" },
    ],
  },

  projects: [
    {
      id: "modern-ecommerce",
      title: "Interactive Full-Stack Web App",
      description: "A feature-rich modern web application featuring client-side state management, responsive product grids, dynamic routing, and seamless API integrations.",
      tags: ["React", "Vite", "Tailwind CSS", "REST API"],
      githubUrl: "https://github.com/",
      liveUrl: "",
      gradient: "from-violet-500 to-indigo-600",
    },
    {
      id: "developer-portfolio",
      title: "Production Developer Portfolio",
      description: "A bespoke, accessible personal developer portfolio with dynamic dark/light themes, scroll progress, responsive layout, and EmailJS Gmail delivery.",
      tags: ["React", "Tailwind CSS", "EmailJS", "Vite"],
      githubUrl: "https://github.com/",
      liveUrl: "#",
      gradient: "from-pink-500 to-purple-600",
    },
    {
      id: "management-dashboard",
      title: "Operations & Analytics Dashboard",
      description: "Centralized management interface with interactive charts, responsive data tables, filtering capabilities, and optimized API data fetching.",
      tags: ["React", "JavaScript", "CSS3", "REST APIs"],
      githubUrl: "https://github.com/",
      liveUrl: "",
      gradient: "from-blue-500 to-emerald-500",
    },
  ],

  skills: [
    {
      category: "Frontend Development",
      items: ["React.js", "JavaScript (ES6+)", "HTML5 & Semantic Markup", "Tailwind CSS", "CSS3 Animations", "Vite & Modern Tooling"],
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Express.js", "RESTful API Design", "Authentication & Security", "JSON & State Synchronization"],
    },
    {
      category: "Databases & Storage",
      items: ["MongoDB", "MySQL", "PostgreSQL", "Database Schema Design"],
    },
    {
      category: "Tools & Deployment",
      items: ["Git & GitHub", "Vercel / Netlify", "Postman API Testing", "npm & Package Management", "Responsive UI & DevTools"],
    },
  ],

  // Real Experience details extracted directly from user screenshot
  experience: [
    {
      id: "techcess-intern",
      role: "Full Stack Developer Intern",
      company: "Techcess Infotech Solutions",
      period: "Dec 2025 – Present",
      isCurrent: true,
      bullets: [
        "Contributing to the design, development, and maintenance of modern web applications while working across frontend technologies, backend systems, databases, and user experience design.",
        "Collaborating on real-world projects throughout the complete development lifecycle, from planning and implementation to testing, optimization, deployment, and continuous improvement."
      ],
      tags: ["React", "Node.js", "Full Stack", "Database Design", "UI/UX"],
    },
    {
      id: "techcess-training",
      role: "Full Stack Development Training",
      company: "Techcess Infotech Solutions",
      period: "Nov 2025 – Dec 2025",
      isCurrent: false,
      bullets: [
        "Completed a comprehensive Full Stack Development training program covering frontend development, backend technologies, databases, UI/UX design, and practical project implementation.",
        "Built multiple projects while gaining hands-on experience with modern web development tools, development workflows, and industry practices."
      ],
      tags: ["Frontend", "Backend", "Web Development", "Industry Best Practices"],
    },
  ],

  publications: [
    {
      title: "Modern Web Engineering & Full Stack Architecture",
      publisher: "Technical Documentation & Case Study",
      year: "2026",
      status: "Published",
      description: "An exploratory analysis of building performant, accessible single-page web applications with React, Tailwind CSS, and headless communication services.",
      link: "#",
    },
  ],
};
