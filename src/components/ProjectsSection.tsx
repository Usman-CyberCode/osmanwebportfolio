"use client";

import { useState } from "react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowUpRightIcon, CheckIcon } from "./Icons";

interface DemoTask {
  id: string;
  title: string;
  tag: string;
  done: boolean;
}

const INITIAL_TASKS: DemoTask[] = [
  { id: "TF-101", title: "Define strict TypeScript task schemas", tag: "Types", done: true },
  { id: "TF-102", title: "Build status filter & optimistic toggle", tag: "State", done: true },
  { id: "TF-103", title: "Refine responsive dashboard breakpoints", tag: "UI", done: false },
  { id: "TF-104", title: "Audit keyboard navigation & focus rings", tag: "A11y", done: false },
];

type ApiMethod = "GET" | "POST" | "PATCH" | "DELETE";

const API_ENDPOINTS: Record<
  ApiMethod,
  { path: string; prisma: string; response: string }
> = {
  GET: {
    path: "/api/students",
    prisma: `await prisma.student.findMany({\n  orderBy: { createdAt: "desc" },\n});`,
    response: `200 OK · [{ id: 1, name: "Usman Tahir", department: "BS CS" }]`,
  },
  POST: {
    path: "/api/students",
    prisma: `await prisma.student.create({\n  data: { name, email, department },\n});`,
    response: `201 Created · { id: 2, status: "enrolled" }`,
  },
  PATCH: {
    path: "/api/students/[id]",
    prisma: `await prisma.student.update({\n  where: { id },\n  data: { department },\n});`,
    response: `200 OK · { id: 1, updated: true }`,
  },
  DELETE: {
    path: "/api/students/[id]",
    prisma: `await prisma.student.delete({\n  where: { id },\n});`,
    response: `200 OK · { deleted: true }`,
  },
};

export function ProjectsSection() {
  const [tasks, setTasks] = useState<DemoTask[]>(INITIAL_TASKS);
  const [taskFilter, setTaskFilter] = useState<"all" | "active" | "done">("all");
  const [activeMethod, setActiveMethod] = useState<ApiMethod>("GET");

  const [lyceum, taskflow, studentApi] = PORTFOLIO_DATA.showcaseProjects;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const visibleTasks =
    taskFilter === "all"
      ? tasks
      : tasks.filter((t) => (taskFilter === "done" ? t.done : !t.done));

  const activeEndpoint = API_ENDPOINTS[activeMethod];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#0B090C] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Compact Full-Width Section Header */}
        <div
          data-gsap="reveal"
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#E50920] uppercase">
              03 — Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-[3.1rem] leading-[0.88] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-[4.5rem] lg:text-[5.5rem]"
            >
              SELECTED{" "}
              <span className="font-editorial font-normal tracking-normal text-[#E50920] lowercase italic">
                works.
              </span>
            </h2>
          </div>

          <p className="max-w-[360px] text-sm leading-relaxed text-[#A6A0A5] sm:text-[15px]">
            Three distinct builds spanning live production web delivery,
            interactive TypeScript UI, and relational API engineering.
          </p>
        </div>

        {/* ============================================================
            CASE STUDY 01 — Full-Width Widescreen Live Showcase
           ============================================================ */}
        <article
          id="project-01"
          className="mt-14 border-b border-white/10 pb-16 sm:mt-16 sm:pb-20"
        >
          <div
            data-gsap="reveal"
            className="group relative aspect-[16/9] w-full overflow-hidden border border-white/12 bg-[#0c1a3a] sm:aspect-[20/9]"
          >
            <div data-gsap="parallax-media" className="relative h-full w-full">
              <Image
                src={lyceum.imageSrc || "/images/project-lyceum.png"}
                alt="Live screenshot of American Lyceum School Website"
                fill
                sizes="(max-width: 768px) 100vw, 1360px"
                className="object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>

            {/* Subtle cinematic vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B090C] via-[#0B090C]/20 to-transparent"
            />

            {/* Top Badges */}
            <div className="absolute top-4 right-4 left-4 flex items-center justify-between sm:top-6 sm:right-6 sm:left-6">
              <span className="border border-white/15 bg-[#080609]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] text-[#F5F2F2] uppercase backdrop-blur-md">
                {lyceum.number} · {lyceum.category}
              </span>
              <span className="hidden border border-[#E50920]/60 bg-[#E50920]/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#F5F2F2] uppercase backdrop-blur-md sm:inline-block">
                Actual Live Capture
              </span>
            </div>

            {/* Bottom Floating Title */}
            <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4 sm:right-8 sm:bottom-7 sm:left-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                  lyceumgroupofschools.vercel.app
                </p>
                <h3 className="mt-1 font-display text-3xl leading-none tracking-wide text-[#F5F2F2] uppercase sm:text-5xl">
                  {lyceum.name}
                </h3>
              </div>

              {lyceum.liveUrl && (
                <a
                  href={lyceum.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2.5 bg-[#E50920] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F5F2F2] uppercase transition-all duration-300 hover:bg-[#ff1c33] hover:shadow-[0_10px_30px_rgba(229,9,32,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>

          {/* Concise Case Study Strip */}
          <div
            data-gsap="reveal"
            className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-center"
          >
            <p className="max-w-[600px] text-[15px] leading-relaxed text-[#A6A0A5]">
              {lyceum.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {lyceum.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/12 bg-[#141013] px-3 py-1.5 font-mono text-[11px] text-[#F5F2F2]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* ============================================================
            CASE STUDY 02 — Narrative LEFT / Interactive TypeScript Board RIGHT
           ============================================================ */}
        <article
          id="project-02"
          className="mt-16 grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-16 sm:mt-20 sm:pb-20 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Narrative */}
          <div data-gsap="reveal" className="lg:col-span-5">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-6xl leading-none text-[#E50920] sm:text-7xl">
                {taskflow.number}
              </span>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#A6A0A5] uppercase">
                {taskflow.category}
              </span>
            </div>

            <h3 className="mt-5 font-display text-4xl leading-[0.95] tracking-wide text-[#F5F2F2] uppercase sm:text-5xl">
              {taskflow.name}
            </h3>

            <p className="mt-5 max-w-[430px] text-[15px] leading-relaxed text-[#A6A0A5]">
              {taskflow.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {taskflow.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/12 bg-[#141013] px-3 py-1.5 font-mono text-[11px] text-[#F5F2F2]/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
              Try toggling or filtering tasks in the live UI preview →
            </p>
          </div>

          {/* Right Interactive TypeScript Workspace Preview */}
          <div
            data-gsap="reveal"
            data-delay="0.1"
            className="border border-white/12 bg-[#120E11] p-5 sm:p-7 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#E50920] uppercase">
                  TaskFlow
                </span>
                <span className="ml-2 font-mono text-[10px] text-[#A6A0A5]">
                  · Interactive TypeScript Preview
                </span>
              </div>

              <div
                role="group"
                aria-label="Filter TaskFlow preview"
                className="flex items-center gap-1"
              >
                {(["all", "active", "done"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setTaskFilter(tab)}
                    className={`px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                      taskFilter === tab
                        ? "bg-[#E50920] text-[#F5F2F2]"
                        : "border border-white/12 text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-4 space-y-2.5">
              {visibleTasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="group flex w-full items-center justify-between gap-3 border border-white/[0.08] bg-[#080609]/85 px-4 py-3.5 text-left transition-colors hover:border-[#E50920]/45"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                          task.done
                            ? "border-[#E50920] bg-[#E50920] text-[#F5F2F2]"
                            : "border-white/25 bg-transparent group-hover:border-[#E50920]"
                        }`}
                      >
                        {task.done && <CheckIcon className="h-3 w-3" />}
                      </span>
                      <div>
                        <span
                          className={`block text-sm font-medium transition-colors ${
                            task.done
                              ? "text-[#A6A0A5] line-through"
                              : "text-[#F5F2F2]"
                          }`}
                        >
                          {task.title}
                        </span>
                        <span className="font-mono text-[10px] text-white/40">
                          {task.id} · {task.tag}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 font-mono text-[10px] tracking-[0.16em] uppercase ${
                        task.done ? "text-white/45" : "text-[#E50920]"
                      }`}
                    >
                      {task.done ? "Done" : "Active"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* ============================================================
            CASE STUDY 03 — Reversed: Interactive API Explorer LEFT / Narrative RIGHT
           ============================================================ */}
        <article
          id="project-03"
          className="mt-16 grid grid-cols-1 items-center gap-10 sm:mt-20 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Interactive API Explorer */}
          <div
            data-gsap="reveal"
            className="order-2 border border-white/12 bg-[#120E11] p-5 sm:p-7 lg:order-1 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                Next.js API · Prisma · SQLite
              </span>

              <div
                role="tablist"
                aria-label="Inspect Student Management API endpoints"
                className="flex flex-wrap gap-1.5"
              >
                {(["GET", "POST", "PATCH", "DELETE"] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    role="tab"
                    aria-selected={activeMethod === method}
                    onClick={() => setActiveMethod(method)}
                    className={`px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] transition-colors ${
                      activeMethod === method
                        ? "bg-[#E50920] text-[#F5F2F2]"
                        : "border border-white/12 text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Endpoint Route */}
            <div className="mt-4 flex items-center gap-3 border border-white/[0.08] bg-[#080609] px-4 py-3 font-mono text-xs">
              <span className="font-semibold text-[#E50920]">
                {activeMethod}
              </span>
              <span className="text-[#F5F2F2]">{activeEndpoint.path}</span>
            </div>

            {/* Prisma Query Preview */}
            <div className="mt-3 border border-white/[0.08] bg-[#080609] p-4 font-mono text-xs">
              <p className="text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                Prisma Query
              </p>
              <pre className="mt-2.5 overflow-x-auto leading-relaxed text-[#F5F2F2]/90">
                {activeEndpoint.prisma}
              </pre>
            </div>

            {/* Response Contract */}
            <div className="mt-3 border border-white/[0.08] bg-[#080609] px-4 py-3 font-mono text-[11px] text-[#A6A0A5]">
              <span className="mr-2 text-[#E50920]">→</span>
              <span>{activeEndpoint.response}</span>
            </div>
          </div>

          {/* Right Narrative */}
          <div
            data-gsap="reveal"
            data-delay="0.1"
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-display text-6xl leading-none text-[#E50920] sm:text-7xl">
                {studentApi.number}
              </span>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#A6A0A5] uppercase">
                {studentApi.category}
              </span>
            </div>

            <h3 className="mt-5 font-display text-4xl leading-[0.95] tracking-wide text-[#F5F2F2] uppercase sm:text-5xl">
              {studentApi.name}
            </h3>

            <p className="mt-5 max-w-[430px] text-[15px] leading-relaxed text-[#A6A0A5]">
              {studentApi.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {studentApi.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/12 bg-[#141013] px-3 py-1.5 font-mono text-[11px] text-[#F5F2F2]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
