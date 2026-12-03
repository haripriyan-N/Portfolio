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
        "A React-based administrative dashboard developed for managing VAYZO platform operations, with reusable UI components, responsive layouts, and REST API integrations.",
      fullDescription:
        "Focused on developing the React-based VAYZO Admin Dashboard with reusable UI components, responsive Tailwind CSS layouts, REST API integrations, and API contract analysis across user, catalog, and request status workflows. Note: The live link opens the public VAYZO platform website associated with the project rather than the private Admin Dashboard.",
      tags: ["React", "Vite", "Tailwind CSS", "REST API", "Git"],
      highlights: [
        "Developed reusable React UI components and responsive Tailwind CSS layouts",
        "Integrated REST APIs for user, catalog, and request status workflows",
      ],
      githubUrl: "https://github.com/haripriyan-N/Vayzo_Project",
      liveUrl: "https://vayzo.in/",
      liveLabel: "Visit VAYZO Website",
      liveAriaLabel: "Visit the public VAYZO website (opens in a new tab)",
      image: vayzoDashboardImg,
      imageSrcSet: `${vayzoDashboardImg} 680w`,
      imageSizes:
        "(max-width: 639px) calc(100vw - 100px), (max-width: 767px) calc(100vw - 108px), (max-width: 967px) calc((100vw - 142px) * 0.4167), 342px",
      gradient: "from-violet-500 to-indigo-600",
      features: [
        "Developed reusable React UI components and responsive Tailwind CSS layouts.",
        "Integrated REST APIs and analyzed API contracts.",
        "Implemented user and customer management workflows.",
        "Developed category, parent-item, and child-item management interfaces.",
        "Worked on request management and status workflows.",
        "Debugged application issues and collaborated using Git.",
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
        "A responsive prompt discovery platform developed using HTML, CSS, JavaScript, and PHP. It helps users browse categorized creative prompts, search for specific prompts, explore prompt details, and copy prompts easily.",
      fullDescription:
        "A responsive prompt discovery web platform built using HTML, CSS, JavaScript, and PHP. Designed to help users browse categorized creative prompts, filter and search for specific prompts, explore prompt detail pages, and copy prompts with one click across desktop and mobile devices.",
      tags: ["HTML5", "CSS3", "JavaScript", "PHP"],
      highlights: [
        "Developed the complete website using HTML, CSS, JavaScript, and PHP",
        "Implemented categorized browsing, search filtering, details, and one-click copy",
      ],
      githubUrl: "",
      liveUrl: "https://techcess.in/prompt/",
      liveLabel: "Visit Prompt Collection",
      liveAriaLabel: "Visit Prompt Collection website (opens in a new tab)",
      image: promptCollectionImg,
      imageFit: "contain",
      gradient: "from-blue-500 to-emerald-500",
      features: [
        "Developed the complete website using HTML, CSS, JavaScript, and PHP.",
        "Implemented categorized prompt browsing.",
        "Added prompt search and content filtering.",
        "Created prompt detail and exploration pages.",
        "Implemented one-click copy prompt functionality.",
        "Built a responsive mobile-friendly interface.",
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
