"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";

export function ProjectsSection() {
  const projects = PORTFOLIO_DATA.showcaseProjects;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = projects[selectedIndex] ?? projects[0];
  const totalCount = String(projects.length).padStart(2, "0");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % projects.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + projects.length) % projects.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setSelectedIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSelectedIndex(projects.length - 1);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
    >
      {/* Subtle Crimson Ambient Glow Matching Reference Composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] left-[18%] h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 32, 0.14) 0%, rgba(163, 13, 25, 0.05) 50%, rgba(8, 6, 9, 0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Two-Column Editorial Showcase Inspired by Reference */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* ========================================================
              LEFT COLUMN — Interactive Vertical Project Navigation
             ======================================================== */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <h2
                id="projects-heading"
                className="font-mono text-xs font-medium tracking-[0.26em] uppercase"
              >
                <span className="text-[#E50920]">Projects</span>{" "}
                <span className="text-[#A6A0A5]">({totalCount})</span>
              </h2>

              <span className="font-mono text-[11px] tracking-[0.18em] text-[#A6A0A5] lg:hidden">
                {selected.number} / {totalCount}
              </span>
            </div>

            {/* Mobile Horizontal Scroll Selector (< lg) */}
            <div
              role="tablist"
              aria-label="Select a project"
              onKeyDown={handleKeyDown}
              className="mt-5 flex gap-2.5 overflow-x-auto pb-2 lg:hidden"
            >
              {projects.map((project, index) => {
                const isActive = index === selectedIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    id={`mobile-tab-${project.slug}`}
                    aria-selected={isActive}
                    aria-controls={`project-panel-${project.slug}`}
                    onClick={() => setSelectedIndex(index)}
                    className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-left text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                      isActive
                        ? "border-[#E50920] bg-[#E50920]/15 text-[#F5F2F2]"
                        : "border-white/12 bg-[#100B0D] text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#E50920]">
                      {project.number}
                    </span>
                    <span className="whitespace-nowrap">{project.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Interactive Project List (lg+) */}
            <div
              role="tablist"
              aria-label="Select a project"
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
              className="mt-8 hidden flex-col divide-y divide-white/[0.06] border-y border-white/[0.06] lg:flex"
            >
              {projects.map((project, index) => {
                const isActive = index === selectedIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    id={`tab-${project.slug}`}
                    aria-selected={isActive}
                    aria-controls={`project-panel-${project.slug}`}
                    onClick={() => setSelectedIndex(index)}
                    className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] ${
                      isActive ? "pl-1" : "hover:translate-x-1.5"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span
                          className={`text-2xl leading-tight font-semibold tracking-tight transition-colors duration-300 xl:text-[29px] ${
                            isActive
                              ? "text-[#F5F2F2]"
                              : "text-white/38 group-hover:text-white/78"
                          }`}
                        >
                          {project.name}
                        </span>

                        <span
                          className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] transition-colors duration-300 ${
                            isActive
                              ? "border-white/25 bg-white/[0.06] text-[#F5F2F2]/90"
                              : "border-white/10 text-white/35 group-hover:border-white/20 group-hover:text-white/60"
                          }`}
                        >
                          {project.primaryTag}
                        </span>
                      </div>
                    </div>

                    {/* Signature Crimson Circular Arrow Indicator for Selected Project */}
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-100 bg-[#E50920] text-[#F5F2F2] shadow-[0_6px_20px_rgba(229,9,32,0.45)]"
                          : "scale-90 border border-white/10 bg-transparent text-white/25 opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <ArrowRightIcon className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subtle Counter & Keyboard Navigation Hint (Desktop) */}
            <div className="mt-6 hidden items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#A6A0A5]/70 lg:flex">
              <span>
                <span className="text-[#F5F2F2]">{selected.number}</span> /{" "}
                {totalCount}
              </span>
              <span>Click or use ↑ ↓ keys</span>
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN — Large Complete Project Screenshot & Details
             ======================================================== */}
          <div
            key={selected.slug}
            id={`project-panel-${selected.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${selected.slug}`}
            className="animate-project-swap lg:col-span-7"
          >
            {/* Large Dark Presentation Frame Preserving Complete 16:10 Interface */}
            <div className="relative overflow-hidden border border-white/[0.12] bg-[#0F0C11] shadow-[0_32px_90px_rgba(0,0,0,0.72)]">
              <div className="relative aspect-[16/10] w-full bg-[#0C0A0E]">
                <Image
                  src={selected.imageSrc}
                  alt={selected.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-contain"
                  priority={selectedIndex === 0}
                />
              </div>

              {/* Honest Preview Origin Tag (Live Capture vs Source Preview) */}
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B090D] px-4 py-2.5 sm:px-5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#A6A0A5] uppercase">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      selected.isLiveCapture ? "bg-[#E50920]" : "bg-white/40"
                    }`}
                  />
                  <span>{selected.previewNote}</span>
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/45">
                  {selected.number} / {totalCount}
                </span>
              </div>
            </div>

            {/* Structured Concise Project Details Below Screenshot */}
            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <div className="flex items-baseline gap-3.5">
                  <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#E50920]">
                    {selected.number}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight text-[#F5F2F2] sm:text-[28px]">
                    {selected.name}
                  </h3>
                </div>
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                  {selected.category}
                </span>
              </div>

              {/* Overview */}
              <p className="mt-3.5 max-w-[700px] text-[15px] leading-relaxed text-[#A6A0A5]">
                {selected.overview}
              </p>

              {/* Key Features */}
              <div className="mt-5">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                  Key Features
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {selected.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F2F2]/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-[#E50920]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Stack & Action Links */}
              <div className="mt-6 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                  {selected.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/12 bg-[#120E14] px-2.5 py-1 font-mono text-[11px] text-[#F5F2F2]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-white/18 bg-white/[0.03] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#F5F2F2] uppercase transition-colors duration-200 hover:border-white/45 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRightIcon className="h-3 w-3 text-[#A6A0A5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2F2]" />
                    </a>
                  )}

                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 bg-[#E50920] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#F5F2F2] uppercase transition-all duration-200 hover:bg-[#ff1b32] hover:shadow-[0_8px_24px_rgba(229,9,32,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
