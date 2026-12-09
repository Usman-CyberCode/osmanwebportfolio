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
  category: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  imageSrc?: string;
}

export interface JourneyMilestone {
  number: string;
  period: string;
  title: string;
  summary: string;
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
    intro:
      "I'm Muhammad Usman Tahir, a Computer Science student and web developer crafting modern, reliable digital experiences.",
    philosophy: [
      {
        index: "01",
        title: "Frontend Precision",
        note: "Responsive, accessible React & Next.js interfaces shaped by clear typography and restraint.",
      },
      {
        index: "02",
        title: "Structured Backends",
        note: "Type-safe API routes and relational SQLite schemas powered by TypeScript and Prisma ORM.",
      },
      {
        index: "03",
        title: "C++ Problem Solving",
        note: "Algorithmic thinking, OOP, and clean maintainable code from first principle to deployment.",
      },
    ],
  },
  showcaseProjects: [
    {
      number: "01",
      slug: "lyceum",
      name: "American Lyceum School Website",
      category: "Live Web Platform",
      description:
        "A responsive school web platform presenting academic programs and campus details with fast delivery on Vercel.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://lyceumgroupofschools.vercel.app/",
      imageSrc: "/images/project-lyceum.png",
    },
    {
      number: "02",
      slug: "taskflow",
      name: "TaskFlow",
      category: "TypeScript Dashboard",
      description:
        "Type-safe task management workspace built for structured workflow tracking, status filtering, and clean UI state.",
      technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      number: "03",
      slug: "student-api",
      name: "Student Management API",
      category: "Backend Architecture",
      description:
        "RESTful student records service built with Next.js API Routes, Prisma ORM, and SQLite relational persistence.",
      technologies: ["Next.js API Routes", "TypeScript", "Prisma ORM", "SQLite"],
    },
  ] satisfies ShowcaseProject[],
  skillGroups: {
    frontend: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
    backend: ["Next.js API Routes", "Prisma ORM", "SQLite"],
    programming: [
      "C++",
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
    ],
  },
  journey: [
    {
      number: "01",
      period: "Expected Graduation · 2028",
      title: "BS Computer Science",
      summary:
        "Undergraduate Computer Science degree building core strength in software engineering, algorithms, and systems.",
    },
    {
      number: "02",
      period: "Core Programming",
      title: "C++, OOP & Data Structures",
      summary:
        "Developing structured analytical problem-solving skills through C++, object-oriented design, and DSA.",
    },
    {
      number: "03",
      period: "Web Engineering",
      title: "Full-Stack TypeScript & Next.js",
      summary:
        "Advancing from HTML, CSS, and JavaScript to React, Next.js, Tailwind CSS, Prisma ORM, and SQLite.",
    },
    {
      number: "04",
      period: "Shipped Work & Freelance",
      title: "Production Builds & Client Readiness",
      summary:
        "Launched American Lyceum School online, engineered TaskFlow and Student Management API, and opened for freelance work.",
    },
  ] satisfies JourneyMilestone[],
  socialLinks: [
    {
      label: "GitHub",
      handle: "github.com/Usman-CyberCode",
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
