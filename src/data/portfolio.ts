export interface NavItem {
  label: string;
  href: string;
  chapter: string;
}

export interface ProjectHighlight {
  name: string;
  summary: string;
  href?: string;
}

export interface ShowcaseProject {
  number: string;
  slug: "lyceum" | "taskflow" | "student-api";
  name: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  visualLabel: string;
}

export type SkillCategoryId = "frontend" | "backend" | "programming";

export interface SkillItem {
  code: string;
  name: string;
  category: SkillCategoryId;
  role: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  eyebrow: string;
  summary: string;
}

export interface JourneyMilestone {
  index: string;
  tag: string;
  title: string;
  meta: string;
  description: string;
  focus: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  type: "github" | "linkedin" | "email";
}

export const PORTFOLIO_DATA = {
  fullName: "Muhammad Usman Tahir",
  firstName: "USMAN",
  lastName: "TAHIR",
  brandName: "Usman Tahir",
  greeting: "Hello, I'm",
  title: "Web Developer | Problem Solver in C++",
  intro:
    "I build modern, responsive and accessible web experiences using React, Next.js, TypeScript and modern web technologies.",
  statement: "Turning ideas into powerful digital experiences.",
  availability: "Available for Freelance Projects",
  location: "Safdarabad, Punjab, Pakistan",
  portraitSrc: "/images/usman-portrait.png",
  portraitAlt: "Portrait of Muhammad Usman Tahir, Full Stack Web Developer",
  email: "theycallmerut@gmail.com",
  navItems: [
    { label: "Home", href: "#home", chapter: "001" },
    { label: "About", href: "#about", chapter: "002" },
    { label: "Projects", href: "#projects", chapter: "003" },
    { label: "Skills", href: "#skills", chapter: "004" },
    { label: "Journey", href: "#journey", chapter: "005" },
    { label: "Contact", href: "#contact", chapter: "006" },
  ] satisfies NavItem[],
  coreTechnologies: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "JavaScript",
    "Prisma ORM",
    "SQLite",
    "C++",
    "HTML & CSS",
  ],
  featuredProjects: [
    {
      name: "American Lyceum School",
      summary: "Live School Website",
      href: "https://lyceumgroupofschools.vercel.app/",
    },
    {
      name: "TaskFlow",
      summary: "TypeScript Task Dashboard",
    },
    {
      name: "Student Management API",
      summary: "Next.js · Prisma · SQLite",
    },
  ] satisfies ProjectHighlight[],
  about: {
    eyebrow: "IDENTITY & PHILOSOPHY · NO. 02",
    headlineLead: "MORE THAN JUST",
    headlineAccent: "code.",
    intro:
      "I'm Muhammad Usman Tahir, a Computer Science student and web developer passionate about building modern digital experiences.",
    philosophy:
      "Every interface I build starts from structural clarity. Whether designing a responsive React frontend or modeling relational data behind a Next.js API, I care deeply about readable architecture, predictable state, and software that feels effortless to use.",
    pillars: [
      {
        index: "01",
        title: "Frontend & Visual Craft",
        detail:
          "Crafting responsive, accessible interfaces with React.js, Next.js, TypeScript, and Tailwind CSS — balancing editorial typography with fluid performance.",
      },
      {
        index: "02",
        title: "Backend & Data Structure",
        detail:
          "Designing structured API routes, clean relational schemas, and type-safe persistence layers with Next.js API Routes, Prisma ORM, and SQLite.",
      },
      {
        index: "03",
        title: "Problem-Solving Mindset",
        detail:
          "Grounded in C++, Object-Oriented Programming, and Data Structures & Algorithms — approaching engineering problems methodically with clean, maintainable code.",
      },
    ],
  },
  showcaseProjects: [
    {
      number: "01",
      slug: "lyceum",
      name: "American Lyceum School Website",
      subtitle: "Institutional Web Platform",
      category: "LIVE WEB APPLICATION",
      description:
        "A modern, responsive school web platform designed to present academic programs, campus information, and admissions clarity with fast page loads and clean navigation across desktop and mobile devices.",
      highlights: [
        "Responsive multi-device architecture tailored for parents and students",
        "Structured academic presentation with clear visual hierarchy",
        "Deployed live on Vercel for reliable global delivery",
      ],
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://lyceumgroupofschools.vercel.app/",
      visualLabel: "LIVE PRODUCTION · LYCEUMGROUPOFSCHOOLS.VERCEL.APP",
    },
    {
      number: "02",
      slug: "taskflow",
      name: "TaskFlow",
      subtitle: "TypeScript Task Management Dashboard",
      category: "FRONTEND ARCHITECTURE",
      description:
        "A structured task management dashboard built with TypeScript to organize workflows, prioritize deliverables, and maintain strict type safety across interactive UI state and task status transitions.",
      highlights: [
        "Strongly typed task models and predictable UI state updates",
        "Clean workflow organization across active, in-progress, and completed work",
        "Component-driven architecture built for maintainability",
      ],
      technologies: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
      visualLabel: "ARCHITECTURE PREVIEW · TYPESCRIPT WORKFLOW INTERFACE",
    },
    {
      number: "03",
      slug: "student-api",
      name: "Student Management API",
      subtitle: "Next.js, Prisma ORM & SQLite Backend",
      category: "BACKEND & DATABASE",
      description:
        "A clean backend service powered by Next.js API Routes, Prisma ORM, and SQLite for managing structured student records with type-safe database access, validation, and maintainable relational modeling.",
      highlights: [
        "RESTful Next.js API Routes for full student record lifecycle",
        "Type-safe Prisma ORM schema and queries backed by SQLite",
        "Modular server structure focused on reliability and clean code",
      ],
      technologies: ["Next.js API Routes", "TypeScript", "Prisma ORM", "SQLite"],
      visualLabel: "SYSTEM BLUEPRINT · NEXT.JS API → PRISMA → SQLITE",
    },
  ] satisfies ShowcaseProject[],
  skillCategories: [
    {
      id: "frontend",
      label: "Frontend",
      eyebrow: "INTERFACE ENGINEERING",
      summary:
        "Responsive layouts, component architecture, and accessible UI built with modern TypeScript and React tooling.",
    },
    {
      id: "backend",
      label: "Backend & Database",
      eyebrow: "SERVER & PERSISTENCE",
      summary:
        "Type-safe API endpoints and clean relational data modeling using Next.js server routes, Prisma ORM, and SQLite.",
    },
    {
      id: "programming",
      label: "Programming",
      eyebrow: "COMPUTER SCIENCE CORE",
      summary:
        "Algorithmic reasoning and structured problem solving built on C++, OOP, and data structures.",
    },
  ] satisfies SkillCategory[],
  skills: [
    {
      code: "FE-01",
      name: "HTML",
      category: "frontend",
      role: "Semantic document structure & accessibility",
    },
    {
      code: "FE-02",
      name: "CSS",
      category: "frontend",
      role: "Responsive layout, motion & visual polish",
    },
    {
      code: "FE-03",
      name: "JavaScript",
      category: "frontend",
      role: "Core interactive web logic & browser APIs",
    },
    {
      code: "FE-04",
      name: "TypeScript",
      category: "frontend",
      role: "Strict typing across components & APIs",
    },
    {
      code: "FE-05",
      name: "React.js",
      category: "frontend",
      role: "Modular, stateful UI component systems",
    },
    {
      code: "FE-06",
      name: "Next.js",
      category: "frontend",
      role: "App Router, rendering & full-stack structure",
    },
    {
      code: "FE-07",
      name: "Tailwind CSS",
      category: "frontend",
      role: "Precision utility-first design systems",
    },
    {
      code: "BE-01",
      name: "Next.js API Routes",
      category: "backend",
      role: "RESTful endpoints & server request handling",
    },
    {
      code: "BE-02",
      name: "Prisma ORM",
      category: "backend",
      role: "Schema modeling & type-safe database queries",
    },
    {
      code: "BE-03",
      name: "SQLite",
      category: "backend",
      role: "Lightweight relational storage & persistence",
    },
    {
      code: "CS-01",
      name: "C++",
      category: "programming",
      role: "Core systems thinking & competitive problem solving",
    },
    {
      code: "CS-02",
      name: "Object-Oriented Programming",
      category: "programming",
      role: "Encapsulation, abstraction & modular class design",
    },
    {
      code: "CS-03",
      name: "Data Structures and Algorithms",
      category: "programming",
      role: "Complexity analysis & efficient algorithmic solutions",
    },
  ] satisfies SkillItem[],
  journey: [
    {
      index: "01",
      tag: "ACADEMIC PATH",
      title: "BS Computer Science",
      meta: "Expected Graduation: 2028",
      description:
        "Pursuing a Bachelor of Science in Computer Science, strengthening core foundations in software design, C++ programming, Object-Oriented Programming, and Data Structures & Algorithms.",
      focus: ["C++", "OOP", "Data Structures & Algorithms", "Software Engineering"],
    },
    {
      index: "02",
      tag: "ENGINEERING CRAFT",
      title: "Full-Stack Web Development Journey",
      meta: "Frontend to Database Architecture",
      description:
        "Progressed systematically from semantic HTML, CSS, and JavaScript into TypeScript, React.js, Next.js, Tailwind CSS, and backend persistence with Next.js API Routes, Prisma ORM, and SQLite.",
      focus: ["React.js & Next.js", "TypeScript", "Prisma ORM & SQLite"],
    },
    {
      index: "03",
      tag: "APPLIED BUILDS",
      title: "Completed Web & API Projects",
      meta: "Real-World Implementation",
      description:
        "Translated classroom concepts and web standards into concrete projects — launching the live American Lyceum School website, building the TaskFlow TypeScript dashboard, and architecting the Student Management API.",
      focus: [
        "American Lyceum School Website",
        "TaskFlow Dashboard",
        "Student Management API",
      ],
    },
    {
      index: "04",
      tag: "PRESENT FOCUS",
      title: "Available for Freelance Projects",
      meta: "Safdarabad, Punjab, Pakistan",
      description:
        "Continuously refining modern frontend craft, full-stack Next.js architecture, and C++ problem solving while collaborating on select freelance web development projects.",
      focus: ["Freelance Collaborations", "Clean Maintainable Code", "Modern Web UI"],
    },
  ] satisfies JourneyMilestone[],
  socialLinks: [
    {
      label: "GitHub",
      handle: "@Usman-CyberCode",
      href: "https://github.com/Usman-CyberCode",
      type: "github",
    },
    {
      label: "LinkedIn",
      handle: "Muhammad Usman Tahir",
      href: "https://www.linkedin.com/in/muhammad-usman-tahir-a49710230",
      type: "linkedin",
    },
    {
      label: "Email",
      handle: "theycallmerut@gmail.com",
      href: "mailto:theycallmerut@gmail.com",
      type: "email",
    },
  ] satisfies SocialLink[],
} as const;
