/**
 * Portfolio Site Configuration & Content
 * All content is centralized here for easy maintenance and zero fabricated data.
 */
import hariPortrait360 from '../assets/hari-360.webp';
import hariPortrait540 from '../assets/hari-540.webp';
import hariPortrait from '../assets/hari.webp';
import vayzoDashboardImg from '../assets/vayzo-dashboard.webp';
import promptCollectionImg from '../assets/prompt-collection.webp';
import companyLogo from '../assets/Company.webp';

export const siteConfig = {
  name: "Haripriyan",
  shortName: "Haripriyan",
  role: "Full Stack Developer Intern",
  company: "Techcess Infotech Solutions",
  location: "Madurai, India",
  status: "Available for new opportunities",
  resumeUrl: "/resume.pdf",
  hasResumeAsset: true,
  portraitImage: hariPortrait,
  portraitSrcSet: `${hariPortrait360} 360w, ${hariPortrait540} 540w, ${hariPortrait} 720w`,
  portraitSizes: "(max-width: 407px) calc(100vw - 48px), 358px",
  bio: "Full Stack Developer Intern at Techcess Infotech Solutions, building modern web applications from responsive React interfaces to backend APIs and database integrations.",

  socials: {
    github: "https://github.com/haripriyan-N",
    linkedin: "https://www.linkedin.com/in/haripriyan-",
    email: "mailto:classyharii@gmail.com",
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
      id: "vayzo",
      title: "Vayzo Admin Dashboard",
      badge: "Vayzo",
      description:
        "A modern React administrative operations platform for managing users, delivery logistics, orders, and real-time transaction workflows.",
      fullDescription:
        "Vayzo Admin is a comprehensive operational dashboard built with modern React tooling. It provides platform administrators with centralized control over merchant and user operations, delivery partner aggregation, order dispatch workflows, transaction reporting, and real-time analytics. Engineered with responsive desktop and mobile navigation, token authorization, and Recharts data visualization.",
      tags: ["React", "Vite", "Tailwind CSS", "REST API", "Recharts"],
      highlights: [
        "Real-time operations tracking for orders and delivery dispatches",
        "Interactive financial analytics and transaction metrics with Recharts",
      ],
      githubUrl: "https://github.com/haripriyan-N/Vayzo_Project",
      liveUrl: "",
      image: vayzoDashboardImg,
      imageSrcSet: `${vayzoDashboardImg} 680w`,
      imageSizes:
        "(max-width: 639px) calc(100vw - 100px), (max-width: 767px) calc(100vw - 108px), (max-width: 967px) calc((100vw - 142px) * 0.4167), 342px",
      gradient: "from-violet-500 to-indigo-600",
      features: [
        "Real-time operational dashboard for tracking orders, dispatches, and delivery status",
        "Interactive financial analytics and transaction metrics with Recharts",
        "Collapsible responsive navigation optimized for desktop, tablet, and mobile devices",
        "Partner aggregation workflows and dynamic REST API integrations",
      ],
    },
    {
      id: "portfolio",
      title: "Personal Developer Portfolio",
      badge: "Portfolio",
      description:
        "An accessible, high-performance developer portfolio featuring dark/light themes, smooth section transitions, and an interactive PDF viewer.",
      fullDescription:
        "A production-ready personal developer portfolio built from scratch with React, Vite, and Tailwind CSS. Highlights include WCAG-compliant accessible design, dynamic dark and light mode adaptation, interactive timeline component, client-side contact delivery via EmailJS, and an embedded PDF resume modal viewer.",
      tags: ["React", "Vite", "Tailwind CSS", "EmailJS", "Lucide React"],
      highlights: [
        "Custom CSS design token system with fluid dark and light themes",
        "Accessible keyboard-trapped PDF Resume viewer modal",
      ],
      githubUrl: "https://github.com/haripriyan-N/Portfolio",
      liveUrl: "https://haripriyan.vercel.app/",
      gradient: "from-pink-500 to-purple-600",
      features: [
        "Fluid dark and light theme switching with custom CSS token design system",
        "Interactive and accessible PDF Resume modal viewer with keyboard focus trap",
        "Integrated EmailJS contact form with client-side validation and feedback",
        "Dynamic scroll progress indicator and reading bar tracking",
      ],
    },
    {
      id: "prompt-collection",
      title: "Prompt Collection Platform",
      badge: "Prompt Collection",
      description:
        "A categorized prompt discovery and curation web platform with dynamic search and responsive image gallery workflows.",
      fullDescription:
        "A web application designed and developed to organize, filter, and discover creative prompts across varied visual categories. Built with PHP backend processing, MySQL data storage, and dynamic JavaScript search filtering, enabling quick access and inspiration for creative designers and developers.",
      tags: ["PHP", "MySQL", "JavaScript", "Bootstrap", "CSS3"],
      highlights: [
        "Dynamic PHP backend with MySQL prompt categorization",
        "Client-side prompt search with instant category filtering",
      ],
      githubUrl: "",
      liveUrl: "",
      image: promptCollectionImg,
      imageFit: "contain",
      gradient: "from-blue-500 to-emerald-500",
      features: [
        "Categorized directory covering multiple creative prompt genres",
        "Real-time client-side prompt search and content filtering",
        "Dynamic PHP templating and database query management",
        "Mobile-first responsive grid layout with custom image card previews",
      ],
    },
    {
      id: "my-projects",
      title: "Developer Coding Repository",
      badge: "My Projects",
      description:
        "A structured collection of hands-on algorithmic implementations, UI experiments, and frontend development exercises.",
      fullDescription:
        "A multi-technology repository showcasing development experiments, programming concepts, and web architecture fundamentals documented throughout hands-on engineering practice.",
      tags: ["HTML5", "CSS3", "JavaScript", "Git"],
      highlights: [
        "Modular UI architecture exercises covering CSS Flexbox & Grid",
        "Vanilla JavaScript DOM manipulation and event lifecycle patterns",
      ],
      githubUrl: "https://github.com/haripriyan-N/My_Projects",
      liveUrl: "",
      gradient: "from-cyan-500 to-blue-600",
      features: [
        "Modular layout exercises demonstrating CSS Flexbox and Grid",
        "Vanilla JavaScript DOM manipulation and event lifecycle patterns",
        "Structured directory layout documenting daily development progression",
      ],
    },
    {
      id: "frontend-practice",
      title: "Frontend Component Suite",
      badge: "Frontend",
      description:
        "A library of semantic HTML5 and CSS3 interactive interface patterns, layouts, and web components.",
      fullDescription:
        "A dedicated frontend repository exploring modern semantic markup, responsive navigation bars, accessible form controls, and CSS animations.",
      tags: ["HTML5", "CSS3", "Responsive Design"],
      highlights: [
        "Semantic HTML5 interface patterns with accessible markup",
        "Responsive cross-device layouts with custom CSS micro-interactions",
      ],
      githubUrl: "https://github.com/haripriyan-N/Frontend",
      liveUrl: "",
      gradient: "from-amber-500 to-pink-500",
      features: [
        "Accessible UI components crafted with semantic HTML5 elements",
        "Responsive breakpoints supporting fluid cross-device rendering",
        "Custom CSS styling and micro-interactions",
      ],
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
      category: "Backend Development",
      items: [
        "PHP",
        "SQL",
        "Python (Basic)",
        "API Integration (Basic)",
      ],
    },
    {
      category: "UI/UX & CMS",
      items: [
        "Figma",
        "WordPress",
        "Responsive Web Design",
      ],
    },
    {
      category: "Tools & Deployment",
      items: [
        "Git & GitHub",
        "Vercel / Netlify",
        "Postman API Testing",
        "npm & Package Management",
        "Browser DevTools",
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
      logo: companyLogo,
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
      logo: companyLogo,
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
