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
  slug: string;
  name: string;
  primaryTag: string;
  category: string;
  overview: string;
  keyFeatures: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageSrc: string;
  imageAlt: string;
  isLiveCapture: boolean;
  previewNote: string;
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
      slug: "workspace-manager-hackathon",
      name: "Workspace Manager Hackathon",
      primaryTag: "Next.js",
      category: "Project & Sprint Platform",
      overview:
        "Dev on Workspace Manager is a Notion-meets-Jira sprint orchestration web app featuring instant Kanban, Table, Calendar, and List view switching with Redux Toolkit persistence.",
      keyFeatures: [
        "Drag-and-drop 3-column Kanban board with subtask progress tracking",
        "Role-based multi-persona switcher, global Command Palette (⌘K), and undo/redo history",
        "Printable PDF sprint reports and full-state JSON backup/restore via localforage",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
        "Framer Motion",
        "@hello-pangea/dnd",
      ],
      githubUrl:
        "https://github.com/Usman-CyberCode/workspace-manager-hackathon-project",
      liveUrl: "https://workspace-manager-hackathon-project.vercel.app",
      imageSrc: "/images/projects/workspace-manager.png",
      imageAlt:
        "Live interface screenshot of Dev on Workspace Manager Hackathon Kanban dashboard",
      isLiveCapture: true,
      previewNote: "Live Deployment Capture",
    },
    {
      number: "02",
      slug: "american-lyceum-school",
      name: "American Lyceum School",
      primaryTag: "TypeScript",
      category: "Institutional Web Platform",
      overview:
        "Responsive website for American Lyceum International School showcasing academic programs, campus achievements, branches, and admissions information.",
      keyFeatures: [
        "Modular multi-section layout covering Hero, About, Programs, Branches, and Achievements",
        "Responsive presentation tailored for students and parents across desktop and mobile",
        "Deployed live on Vercel with clean navigation and Apply Now calls to action",
      ],
      technologies: ["HTML", "CSS", "TypeScript", "JavaScript"],
      githubUrl: "https://github.com/Usman-CyberCode/Amercianlyceumschool",
      liveUrl: "https://lyceumgroupofschools.vercel.app/",
      imageSrc: "/images/projects/american-lyceum.png",
      imageAlt:
        "Live interface screenshot of American Lyceum International School website",
      isLiveCapture: true,
      previewNote: "Live Deployment Capture",
    },
    {
      number: "03",
      slug: "nexus-workspace",
      name: "Nexus Workspace",
      primaryTag: "Prisma",
      category: "Multi-Workspace SaaS",
      overview:
        "Full-stack workspace management platform with Auth.js (NextAuth v5) authentication, Prisma ORM persistence, and role-based workspace isolation.",
      keyFeatures: [
        "Email/password authentication with bcryptjs and protected Next.js dashboard routes",
        "Multi-workspace RBAC supporting OWNER, ADMIN, and MEMBER permissions",
        "Projects & Kanban Tasks CRUD with Zod validation, priorities, and team invitations",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Prisma ORM",
        "NextAuth v5",
        "Tailwind CSS",
        "Zod",
      ],
      githubUrl: "https://github.com/Usman-CyberCode/Nexus-workspace",
      imageSrc: "/images/projects/nexus-workspace.png",
      imageAlt:
        "Source-based interface preview of Nexus Workspace multi-tenant SaaS dashboard",
      isLiveCapture: false,
      previewNote: "Source-Based Interface Preview",
    },
    {
      number: "04",
      slug: "aura-store",
      name: "Aura Store",
      primaryTag: "Next.js",
      category: "E-Commerce Storefront",
      overview:
        "Modern streetwear online store built with Next.js, TypeScript, and GSAP featuring an interactive product catalog, lookbook storytelling, cart, and checkout routes.",
      keyFeatures: [
        "Dedicated product catalog, search & filtering, and lookbook scroll-story sections",
        "Dynamic product views, shopping cart state, and checkout route flow",
        "Smooth GSAP-driven motion choreography with modular React components",
      ],
      technologies: ["Next.js", "React", "TypeScript", "GSAP", "CSS Modules"],
      githubUrl: "https://github.com/Usman-CyberCode/Aura-store",
      imageSrc: "/images/projects/aura-store.png",
      imageAlt:
        "Source-based interface preview of Aura Store streetwear e-commerce platform",
      isLiveCapture: false,
      previewNote: "Source-Based Interface Preview",
    },
    {
      number: "05",
      slug: "taskflow",
      name: "TaskFlow",
      primaryTag: "TypeScript",
      category: "Task Management App",
      overview:
        "Task management web application built to organize daily tasks, track workflow progress, and keep everyday productivity clear and structured.",
      keyFeatures: [
        "Clean workflow interface for creating, organizing, and tracking daily tasks",
        "Status-based task filtering across active and completed items",
        "Responsive layout focused on clarity and distraction-free execution",
      ],
      technologies: ["TypeScript", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/Usman-CyberCode/TaskFlow.",
      imageSrc: "/images/projects/taskflow.png",
      imageAlt:
        "Source-based interface preview of TaskFlow task management dashboard",
      isLiveCapture: false,
      previewNote: "Source-Based Interface Preview",
    },
    {
      number: "06",
      slug: "redux-counter",
      name: "Redux Counter",
      primaryTag: "Redux",
      category: "State Management App",
      overview:
        "Focused Next.js and TypeScript application demonstrating predictable global state management using Redux Toolkit slices and strongly typed hooks.",
      keyFeatures: [
        "Typed Redux Toolkit counterSlice implementing increment, decrement, and reset reducers",
        "Custom useAppDispatch and useAppSelector hooks wired through a client Provider",
        "Interactive counter controls with live action feedback messages",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
      ],
      githubUrl: "https://github.com/Usman-CyberCode/redux-counter",
      imageSrc: "/images/projects/redux-counter.png",
      imageAlt:
        "Source-rendered interface preview of Redux Counter app and counterSlice.ts code",
      isLiveCapture: false,
      previewNote: "Rendered From Source Code",
    },
    {
      number: "07",
      slug: "student-management-api",
      name: "Student Management API",
      primaryTag: "SQLite",
      category: "Backend REST Service",
      overview:
        "Structured backend REST API built with Next.js API Routes, Prisma ORM, and SQLite for managing relational student records cleanly.",
      keyFeatures: [
        "RESTful Next.js route handlers covering student listing, creation, updates, and deletion",
        "Type-safe Prisma ORM schema and relational queries backed by SQLite",
        "Clean JSON contracts designed for maintainable full-stack integration",
      ],
      technologies: ["Next.js API Routes", "TypeScript", "Prisma ORM", "SQLite"],
      imageSrc: "/images/projects/student-management-api.png",
      imageAlt:
        "Architecture preview of Student Management API endpoints and Prisma SQLite schema",
      isLiveCapture: false,
      previewNote: "Source-Based Architecture Preview",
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
