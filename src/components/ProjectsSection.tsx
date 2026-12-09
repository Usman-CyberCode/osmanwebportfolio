"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA, type ShowcaseProject } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import { HairlineRule, Reveal } from "./Reveal";

function ProjectVisualStage({ project }: { project: ShowcaseProject }) {
  const [taskFilter, setTaskFilter] = useState<"all" | "active" | "done">("all");

  if (project.slug === "lyceum") {
    return (
      <div className="group relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#080609] transition-colors duration-500 hover:border-[#E50920]/45">
        {/* Subtle studio crimson wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 25%, rgba(229, 9, 32, 0.22) 0%, rgba(16, 11, 13, 0.9) 58%, #080609 100%)",
          }}
        />
        <div className="editorial-grid absolute inset-0 opacity-60" />

        {/* Architectural Browser Frame */}
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
          {/* Top Chrome Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#E50920]" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 truncate font-mono text-[10px] tracking-[0.16em] text-[#A6A0A5]">
                lyceumgroupofschools.vercel.app
              </span>
            </div>
            <span className="hidden border border-[#E50920]/40 bg-[#E50920]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.2em] text-[#F5F2F2] uppercase sm:inline-block">
              Live Deployment
            </span>
          </div>

          {/* Editorial Institutional Layout Composition */}
          <div className="my-auto py-4 transition-transform duration-700 ease-out group-hover:-translate-y-1">
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#E50920] uppercase">
              American Lyceum School
            </p>
            <p className="mt-2 font-display text-3xl leading-[0.92] tracking-wide text-[#F5F2F2] uppercase sm:text-5xl">
              ACADEMIC PRESENCE
              <span className="font-editorial block text-3xl font-normal tracking-normal text-[#F5F2F2]/75 lowercase italic sm:text-4xl">
                built for clarity &amp; reach.
              </span>
            </p>

            {/* Architectural Layout Blocks */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4">
              {["Responsive Layout", "Clear Navigation", "Vercel Hosting"].map(
                (item, idx) => (
                  <div
                    key={item}
                    className="border border-white/10 bg-[#080609]/75 p-2.5 backdrop-blur-sm sm:p-3.5"
                  >
                    <span className="font-mono text-[9px] text-[#E50920]">
                      0{idx + 1}
                    </span>
                    <p className="mt-1 text-[11px] font-medium text-[#F5F2F2]/90 sm:text-xs">
                      {item}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Bottom Spec Strip */}
          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#A6A0A5] uppercase">
            <span>{project.visualLabel}</span>
            <span className="text-[#F5F2F2]">01</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === "taskflow") {
    const sampleTasks = [
      { id: "TF-01", title: "Typed State Architecture", status: "done" as const },
      { id: "TF-02", title: "Priority Queue Filtering", status: "active" as const },
      { id: "TF-03", title: "Responsive Board Views", status: "active" as const },
      { id: "TF-04", title: "Strict Interface Contracts", status: "done" as const },
    ];

    const filtered =
      taskFilter === "all"
        ? sampleTasks
        : sampleTasks.filter((t) => t.status === taskFilter);

    return (
      <div className="group relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#080609] transition-colors duration-500 hover:border-[#E50920]/45">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 75% 20%, rgba(163, 13, 25, 0.2) 0%, #080609 70%)",
          }}
        />
        <div className="editorial-grid absolute inset-0 opacity-50" />

        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
          {/* Interactive Preview Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-[#E50920]">
                TASKFLOW
              </span>
              <span className="font-mono text-[10px] text-[#A6A0A5]">
                · TypeScript UI
              </span>
            </div>

            <div
              role="group"
              aria-label="Filter TaskFlow preview items"
              className="flex items-center gap-1"
            >
              {(["all", "active", "done"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTaskFilter(tab)}
                  className={`px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase transition-colors ${
                    taskFilter === tab
                      ? "bg-[#E50920] text-[#F5F2F2]"
                      : "border border-white/10 text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Task Rows */}
          <div className="my-auto space-y-2 py-3">
            {filtered.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between border border-white/[0.08] bg-[#100B0D]/90 px-3.5 py-2.5 transition-colors hover:border-[#E50920]/40 sm:px-4 sm:py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-[#A6A0A5]">
                    {task.id}
                  </span>
                  <span className="text-xs font-medium text-[#F5F2F2] sm:text-[13px]">
                    {task.title}
                  </span>
                </div>
                <span
                  className={`font-mono text-[9px] tracking-[0.16em] uppercase ${
                    task.status === "done"
                      ? "text-[#F5F2F2]/60"
                      : "text-[#E50920]"
                  }`}
                >
                  {task.status === "done" ? "Completed" : "In Progress"}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#A6A0A5] uppercase">
            <span className="truncate">{project.visualLabel}</span>
            <span className="text-[#F5F2F2]">02</span>
          </div>
        </div>
      </div>
    );
  }

  // Student Management API — Architectural Schema & Endpoint Blueprint
  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#080609] transition-colors duration-500 hover:border-[#E50920]/45">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 70% at 25% 75%, rgba(163, 13, 25, 0.2) 0%, #080609 70%)",
        }}
      />
      <div className="editorial-grid absolute inset-0 opacity-50" />

      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5F2F2] uppercase">
            Next.js Route Handlers · Prisma · SQLite
          </span>
          <span className="font-mono text-[10px] text-[#E50920]">REST API</span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-3 py-3 sm:grid-cols-2 sm:gap-4">
          {/* API Endpoints Blueprint */}
          <div className="border border-white/10 bg-[#100B0D]/90 p-3.5 font-mono text-[11px]">
            <p className="text-[9px] tracking-[0.2em] text-[#A6A0A5] uppercase">
              API Surface
            </p>
            <ul className="mt-2.5 space-y-2">
              {[
                { method: "GET", path: "/api/students" },
                { method: "POST", path: "/api/students" },
                { method: "PATCH", path: "/api/students/[id]" },
                { method: "DELETE", path: "/api/students/[id]" },
              ].map((ep) => (
                <li key={`${ep.method}-${ep.path}`} className="flex items-center gap-2.5">
                  <span className="w-12 text-[10px] font-semibold text-[#E50920]">
                    {ep.method}
                  </span>
                  <span className="text-[#F5F2F2]/85">{ep.path}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Prisma Schema Blueprint */}
          <div className="hidden border border-white/10 bg-[#100B0D]/90 p-3.5 font-mono text-[11px] sm:block">
            <p className="text-[9px] tracking-[0.2em] text-[#A6A0A5] uppercase">
              Prisma Schema · SQLite
            </p>
            <pre className="mt-2.5 overflow-x-hidden text-[10.5px] leading-relaxed text-[#F5F2F2]/82">
{`model Student {
  id         Int      @id
  name       String
  email      String   @unique
  department String
  createdAt  DateTime @default(now())
}`}
            </pre>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#A6A0A5] uppercase">
          <span className="truncate">{project.visualLabel}</span>
          <span className="text-[#F5F2F2]">03</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState("01");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = PORTFOLIO_DATA.showcaseProjects
      .map((p) => document.getElementById(`project-${p.number}`))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const num = entry.target.getAttribute("data-project-number");
            if (num) setActiveProject(num);
          }
        }
      },
      { threshold: 0.4 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-white/[0.06] bg-[#100B0D] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Chapter Header */}
        <Reveal direction="up">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#A6A0A5] uppercase">
              SELECTED WORKS · NO. 03
            </span>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#A6A0A5]">
              <span className="text-[#F5F2F2]">003</span> / 006
            </span>
          </div>
          <HairlineRule />
        </Reveal>

        {/* Sticky Narrative + Scrolling Editorial Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Storytelling Rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal direction="up" delay={60}>
                <h2
                  id="projects-heading"
                  className="font-display text-[3.15rem] leading-[0.9] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-[4.25rem]"
                >
                  <span className="block">SELECTED</span>
                  <span className="font-editorial block text-[3.4rem] leading-[0.88] font-normal tracking-normal text-[#E50920] lowercase italic sm:text-[4.5rem]">
                    projects.
                  </span>
                </h2>

                <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-[#A6A0A5]">
                  Focused engineering builds spanning live institutional web
                  platforms, type-safe frontend dashboards, and structured
                  database-backed APIs.
                </p>
              </Reveal>

              {/* Sticky Interactive Chapter Index */}
              <div className="mt-10 hidden border-t border-white/[0.09] pt-6 lg:block">
                <p className="font-mono text-[10px] tracking-[0.24em] text-[#A6A0A5] uppercase">
                  Active Exhibition · {activeProject} / 03
                </p>
                <ul className="mt-4 space-y-2">
                  {PORTFOLIO_DATA.showcaseProjects.map((project) => {
                    const isCurrent = activeProject === project.number;
                    return (
                      <li key={project.number}>
                        <a
                          href={`#project-${project.number}`}
                          className={`group flex items-center justify-between border-l-2 py-2.5 pl-4 transition-all duration-300 ${
                            isCurrent
                              ? "border-[#E50920] bg-white/[0.03] text-[#F5F2F2]"
                              : "border-white/10 text-[#A6A0A5] hover:border-white/35 hover:text-[#F5F2F2]"
                          }`}
                        >
                          <span className="text-sm font-medium">
                            {project.name}
                          </span>
                          <span
                            className={`font-mono text-[11px] ${
                              isCurrent ? "text-[#E50920]" : "text-white/35"
                            }`}
                          >
                            {project.number}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Grand Project Presentations */}
          <div className="space-y-20 sm:space-y-24 lg:col-span-8">
            {PORTFOLIO_DATA.showcaseProjects.map((project, idx) => (
              <article
                key={project.number}
                id={`project-${project.number}`}
                data-project-number={project.number}
                className="scroll-mt-28 border-b border-white/[0.09] pb-16 last:border-b-0 last:pb-0 sm:pb-20"
              >
                <Reveal direction="scale" delay={idx * 60}>
                  <ProjectVisualStage project={project} />
                </Reveal>

                <Reveal direction="up" delay={120}>
                  <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:gap-8">
                    {/* Project Number & Category */}
                    <div className="sm:col-span-3">
                      <span className="font-display text-5xl leading-none text-[#E50920]/90 sm:text-6xl">
                        {project.number}
                      </span>
                      <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                        {project.category}
                      </p>
                    </div>

                    {/* Project Details */}
                    <div className="sm:col-span-9">
                      <h3 className="text-2xl font-semibold tracking-tight text-[#F5F2F2] sm:text-[28px]">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs tracking-[0.14em] text-[#E50920] uppercase">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-[15px] leading-[1.75] text-[#A6A0A5]">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-l border-white/10 pl-4">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="text-sm leading-relaxed text-[#F5F2F2]/80"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>

                      {/* Technologies & Live Action */}
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border border-white/12 bg-[#080609]/80 px-2.5 py-1 font-mono text-[10.5px] tracking-wide text-[#F5F2F2]/85"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 border border-[#E50920]/80 bg-[#E50920]/10 px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#F5F2F2] uppercase transition-all duration-300 hover:bg-[#E50920] hover:shadow-[0_8px_24px_rgba(229,9,32,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
