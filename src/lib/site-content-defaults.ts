export type StatItem = { value: string; label: string };
export type TextCard = { title: string; body: string };
export type SkillBar = { name: string; percent: number };
export type SocialLink = { label: string; url: string };
export type ProjectItem = {
  title: string;
  category: string;
  image: string;
  desc: string;
  tech: string[];
  code?: string;
  demo?: string;
};

export type SiteContent = {
  brand: {
    name: string;
    footerBlurb: string;
  };
  home: {
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    whyLabel: string;
    whyTitle: string;
    whyBody: string;
    stats: StatItem[];
    differences: TextCard[];
    pathLabel: string;
    pathTitle: string;
    pathBody: string;
    pathSteps: string[];
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  about: {
    title: string;
    subtitle: string;
    heading: string;
    paragraphs: string[];
    tags: string[];
    skills: SkillBar[];
  };
  landing: {
    label: string;
    headlineBefore: string;
    headlineAccent: string;
    subhead: string;
    cta: string;
    pillars: TextCard[];
    partnersLabel: string;
    partnersTitle: string;
    partnersBody: string;
    partnersCta: string;
  };
  projects: ProjectItem[];
  skillsList: string[];
  contact: {
    label: string;
    headlineBefore: string;
    headlineAccent: string;
    subhead: string;
    phone: string;
    whatsapp: string;
    email: string;
    location: string;
    socials: SocialLink[];
  };
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    name: "IoT Programmers",
    footerBlurb:
      "Full-Stack Developer & UI Designer — modern, responsive web apps with clean code and thoughtful design. © 2021 IoT Programmers.",
  },
  home: {
    eyebrow: "👋 Hello, We are IoT Programmers",
    headlineBefore: "IoT",
    headlineAccent: "Programmers",
    subhead:
      "Full Stack Web Developer & UI Designer passionate about creating beautiful, functional web experiences. Let's build something amazing together.",
    primaryCta: "View My Work",
    secondaryCta: "Get In Touch",
    whyLabel: "About Us",
    whyTitle: "Hello, We are IoT Programmers",
    whyBody:
      "Passionate full-stack developers with a keen eye for design and a love for creating exceptional digital experiences",
    stats: [
      { value: "5+", label: "YEARS EXPERIENCE" },
      { value: "178+", label: "PROJECTS" },
      { value: "95%", label: "REACT" },
      { value: "90%", label: "TYPESCRIPT" },
    ],
    differences: [
      {
        title: "Full Stack Web Developer",
        body: "Building responsive, interactive web applications using modern frameworks and libraries.",
      },
      {
        title: "UI/UX Design",
        body: "Creating beautiful, user-centered designs that enhance user experience and engagement.",
      },
      {
        title: "SaaS Development",
        body: "Developing cross-platform SaaS applications with React Native and responsive design.",
      },
    ],
    pathLabel: "How we work",
    pathTitle: "Design → Build → Ship",
    pathBody:
      "From Figma to production — clean code, performance, and experiences that convert.",
    pathSteps: ["Discover & design", "Build full-stack", "Launch & optimize"],
    ctaTitle: "Ready to start your project?",
    ctaBody: "Let's discuss your ideas and turn them into reality. We're here to help!",
    ctaButton: "Get in touch",
  },
  about: {
    title: "About Us",
    subtitle:
      "Passionate full-stack developers with a keen eye for design and a love for creating exceptional digital experiences",
    heading: "Hello, We are IoT Programmers",
    paragraphs: [
      "With over 6 years of experience in full-stack development, we specialize in creating modern, responsive web applications that not only look great but also deliver exceptional user experiences. Our journey in web development started with a curiosity about how websites work, and it has evolved into a passion for crafting digital solutions that make a difference.",
      "We believe in writing clean, maintainable code and staying up-to-date with the latest technologies and best practices. When we are not coding, you can find us exploring new design trends, contributing to open-source projects, or sharing knowledge with the developer community.",
    ],
    tags: [
      "JavaScript",
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Firebase",
      "GraphQL",
      "Git",
      "Figma",
      "WordPress",
      "Web Performance",
      "API Integration",
      "Responsive Design",
      "Cross-Browser Compatibility",
    ],
    skills: [
      { name: "React", percent: 95 },
      { name: "TypeScript", percent: 90 },
      { name: "Next.js", percent: 88 },
      { name: "Tailwind CSS", percent: 92 },
      { name: "WordPress", percent: 85 },
      { name: "Figma", percent: 80 },
    ],
  },
  landing: {
    label: "Services",
    headlineBefore: "Capabilities for",
    headlineAccent: "modern web",
    subhead:
      "Full-stack development, UI/UX, SaaS, performance, and API integration — the same stack we ship for clients worldwide.",
    cta: "See projects",
    pillars: [
      {
        title: "Full Stack Web Developer",
        body: "Building responsive, interactive web applications using modern frameworks and libraries.",
      },
      {
        title: "UI/UX Design",
        body: "Creating beautiful, user-centered designs that enhance user experience and engagement.",
      },
      {
        title: "SaaS Development",
        body: "Developing cross-platform SaaS applications with React Native and responsive design.",
      },
      {
        title: "Web Performance",
        body: "Optimizing web applications for speed, accessibility, and search engine optimization.",
      },
      {
        title: "Full-Stack Solutions",
        body: "Building complete web solutions from database design to deployment and maintenance.",
      },
      {
        title: "API Integration",
        body: "Integrating third-party APIs and services to extend application functionality.",
      },
    ],
    partnersLabel: "Skills",
    partnersTitle: "A toolkit for modern web apps",
    partnersBody:
      "React, TypeScript, Next.js, Tailwind, Node, GraphQL, MongoDB, AWS, Figma — and more.",
    partnersCta: "Contact us",
  },
  projects: [
    {
      title: "CaptionCraft AI",
      category: "Full-Stack",
      image: "/images/captioncraftt.png",
      desc: "From Threads to Reels — craft engaging content for any platform with AI. Support for LinkedIn, Twitter, Instagram, TikTok, YouTube & more.",
      tech: ["Next.js", "React", "Firebase"],
      code: "https://github.com/",
      demo: "https://captioncraftai-ten.vercel.app/",
    },
    {
      title: "Quick Split Together",
      category: "Frontend",
      image: "/images/app_split_together.png",
      desc: "The smartest way to manage group expenses. Track, split, and settle bills with friends seamlessly.",
      tech: ["React", "TypeScript", "Firebase"],
      code: "https://github.com/mkhaque1",
      demo: "https://quick-split-together.vercel.app/",
    },
    {
      title: "Task Manager",
      category: "Frontend",
      image: "/images/task.jpg",
      desc: "A responsive task management application with real-time updates and a clean interface for organizing tasks and projects.",
      tech: ["Vanilla JS", "LocalStorage", "HTML"],
      code: "https://github.com/mkhaque1/TaskManager",
      demo: "https://task-manager-theta-ten-72.vercel.app/",
    },
    {
      title: "Pyonet Agency",
      category: "Full-Stack",
      image: "/images/pyonet_dashboard.png",
      desc: "Pyonet delivers cutting-edge technology services to transform your business and drive growth in the digital age.",
      tech: ["Python", "React", "Next.js"],
      code: "https://github.com/mkhaque1/pyonet-next",
      demo: "https://pyonet-next.vercel.app/",
    },
    {
      title: "SaaS Landing Page",
      category: "Frontend",
      image: "/images/saas_landing.png",
      desc: "A complete marketing interface — explore the live demo.",
      tech: ["React", "Framer", "TypeScript"],
      code: "https://github.com/mkhaque1/saas-landing-01",
      demo: "https://saas-landing-kappa.vercel.app/",
    },
    {
      title: "Agency Portfolio",
      category: "Frontend",
      image: "/images/agency_portfolio.png",
      desc: "A modern portfolio website with smooth animations, dark mode, and responsive design.",
      tech: ["React", "Framer Motion", "Tailwind CSS"],
      code: "https://github.com/mkhaque1",
      demo: "https://www.pyonet.com/",
    },
    {
      title: "Movie API Project",
      category: "Full-Stack",
      image: "/images/movie_api_project.png",
      desc: "A movie database app with authentication, search, and personalized recommendations.",
      tech: ["React", "API", "Database"],
      code: "https://github.com/mkhaque1/api-project-movie-app",
      demo: "https://api-project-movie-app.vercel.app/",
    },
    {
      title: "3D App Landing",
      category: "Frontend",
      image: "/images/app_landing_page.png",
      desc: "A sleek landing page for a mobile app focused on engagement and conversion — with 3D visuals.",
      tech: ["React", "Framer Motion", "Three.js"],
      code: "https://github.com/mkhaque1/iphone-3d-website-developing",
      demo: "https://react-3d-website-threejs.vercel.app/",
    },
  ],
  skillsList: [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "GraphQL",
    "MongoDB",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Git",
    "Figma",
    "Responsive Design",
    "Web Performance",
    "SEO",
    "Accessibility",
    "UI/UX",
    "Frontend",
    "Full-Stack",
    "API Integration",
    "Database Design",
    "Cloud Computing",
    "DevOps",
    "Testing",
    "Agile",
    "Team Leadership",
    "Code Review",
    "Mentoring",
    "Problem Solving",
  ],
  contact: {
    label: "Let's Work Together",
    headlineBefore: "Let's discuss your",
    headlineAccent: "next idea",
    subhead: "Ready to start your project? Email, WhatsApp, or send a message below.",
    phone: "+8801813514791",
    whatsapp: "https://wa.me/8801813514791",
    email: "mursalinsharif00@gmail.com",
    location: "Bangladesh",
    socials: [
      { label: "GitHub", url: "https://github.com/Mursalin-Sharif" },
      { label: "LinkedIn", url: "https://www.linkedin.com/" },
      { label: "X", url: "https://twitter.com/" },
      {
        label: "Upwork",
        url: "https://www.upwork.com/freelancers/~019e01187dd89c36ae",
      },
    ],
  },
};

export function mergeContent(partial?: Partial<SiteContent> | null): SiteContent {
  if (!partial) return structuredClone(DEFAULT_SITE_CONTENT);
  return {
    brand: { ...DEFAULT_SITE_CONTENT.brand, ...partial.brand },
    home: {
      ...DEFAULT_SITE_CONTENT.home,
      ...partial.home,
      stats: partial.home?.stats?.length ? partial.home.stats : DEFAULT_SITE_CONTENT.home.stats,
      differences: partial.home?.differences?.length
        ? partial.home.differences
        : DEFAULT_SITE_CONTENT.home.differences,
      pathSteps: partial.home?.pathSteps?.length
        ? partial.home.pathSteps
        : DEFAULT_SITE_CONTENT.home.pathSteps,
    },
    about: {
      ...DEFAULT_SITE_CONTENT.about,
      ...partial.about,
      paragraphs: partial.about?.paragraphs?.length
        ? partial.about.paragraphs
        : DEFAULT_SITE_CONTENT.about.paragraphs,
      tags: partial.about?.tags?.length ? partial.about.tags : DEFAULT_SITE_CONTENT.about.tags,
      skills: partial.about?.skills?.length
        ? partial.about.skills
        : DEFAULT_SITE_CONTENT.about.skills,
    },
    landing: {
      ...DEFAULT_SITE_CONTENT.landing,
      ...partial.landing,
      pillars: partial.landing?.pillars?.length
        ? partial.landing.pillars
        : DEFAULT_SITE_CONTENT.landing.pillars,
    },
    projects: partial.projects?.length ? partial.projects : DEFAULT_SITE_CONTENT.projects,
    skillsList: partial.skillsList?.length ? partial.skillsList : DEFAULT_SITE_CONTENT.skillsList,
    contact: {
      ...DEFAULT_SITE_CONTENT.contact,
      ...partial.contact,
      socials: partial.contact?.socials?.length
        ? partial.contact.socials
        : DEFAULT_SITE_CONTENT.contact.socials,
    },
  };
}
