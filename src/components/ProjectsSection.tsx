"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";
import { ProjectCaseStudyModal } from "./ProjectCaseStudyModal";

function getCircularOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function ProjectsSection() {
  const projects = PORTFOLIO_DATA.showcaseProjects;
  const total = projects.length;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  const wheelContainerRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);
  const wheelDeltaRef = useRef(0);
  const dragStartYRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const previewFrameRef = useRef<HTMLDivElement>(null);

  const selected = projects[selectedIndex] ?? projects[0];
  const totalLabel = String(total).padStart(2, "0");

  const stepProject = useCallback(
    (delta: number) => {
      setSelectedIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  // Smooth GSAP image swap transition (honoring prefers-reduced-motion)
  useEffect(() => {
    const el = previewFrameRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0.35, scale: 0.985 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );

    return () => {
      tween.kill();
    };
  }, [selectedIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      stepProject(1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      stepProject(-1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setCaseStudyOpen(true);
    } else if (event.key === "Home") {
      event.preventDefault();
      setSelectedIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSelectedIndex(total - 1);
    }
  };

  // Non-passive mouse wheel & trackpad detent on the left curved selector
  useEffect(() => {
    const node = wheelContainerRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 4) return;
      event.preventDefault();

      const now = Date.now();
      if (now - wheelLockRef.current < 250) return;

      wheelDeltaRef.current += event.deltaY;
      if (Math.abs(wheelDeltaRef.current) >= 28) {
        stepProject(wheelDeltaRef.current > 0 ? 1 : -1);
        wheelDeltaRef.current = 0;
        wheelLockRef.current = now;
      }
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [stepProject]);

  // Drag up/down interaction on the curved selector
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    dragStartYRef.current = event.clientY;
    didDragRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    const diffY = event.clientY - dragStartYRef.current;
    if (Math.abs(diffY) >= 44) {
      stepProject(diffY < 0 ? 1 : -1);
      dragStartYRef.current = event.clientY;
      didDragRef.current = true;
    }
  };

  const handlePointerUp = () => {
    dragStartYRef.current = null;
    if (didDragRef.current) {
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
  };

  const handleItemClick = (index: number) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (index === selectedIndex) {
      setCaseStudyOpen(true);
    } else {
      setSelectedIndex(index);
    }
  };

  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
      >
        {/* Subtle Deep Crimson Ambient Backdrop Matching Reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] left-[22%] h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, rgba(229, 9, 32, 0.14) 0%, rgba(163, 13, 25, 0.04) 52%, rgba(8, 6, 9, 0) 75%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Two-Column Cinematic Showcase */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
            {/* ========================================================
                LEFT SIDE — Vertically Centered Curved Editorial Selector
               ======================================================== */}
            <div className="lg:col-span-5">
              <h2
                id="projects-heading"
                className="font-mono text-xs font-medium tracking-[0.26em] uppercase"
              >
                <span className="text-[#E50920]">Projects</span>{" "}
                <span className="text-[#A6A0A5]">({totalLabel})</span>
              </h2>

              {/* Mobile & Tablet Clean Vertical/Scrollable Selector (< lg) */}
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
                      onClick={() => setSelectedIndex(index)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                        isActive
                          ? "border-[#E50920] bg-[#E50920]/15 text-[#F5F2F2]"
                          : "border-white/12 bg-white/[0.02] text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                      }`}
                    >
                      {project.name}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Vertically Centered Curved Wheel (lg+) */}
              <div
                ref={wheelContainerRef}
                role="tablist"
                aria-label="Projects wheel selector"
                aria-orientation="vertical"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="relative mt-4 hidden h-[470px] cursor-grab select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] active:cursor-grabbing lg:block xl:h-[510px]"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                }}
              >
                {projects.map((project, index) => {
                  const offset = getCircularOffset(index, selectedIndex, total);
                  const absOffset = Math.abs(offset);
                  const isActive = offset === 0;

                  // Smooth vertical arc geometry keeping active project dead-center
                  const stepY = 78;
                  const yPos = offset * stepY;
                  const rotateDeg = offset * 4.6;
                  const shiftX = isActive
                    ? 14
                    : Math.max(-18, Math.round(10 - absOffset * absOffset * 5));
                  const scale = isActive
                    ? 1
                    : Math.max(0.84, Number((1 - absOffset * 0.05).toFixed(3)));
                  const opacity = isActive
                    ? 1
                    : absOffset === 1
                    ? 0.56
                    : absOffset === 2
                    ? 0.34
                    : 0.16;

                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      id={`tab-${project.slug}`}
                      aria-selected={isActive}
                      aria-controls={`project-panel-${project.slug}`}
                      onClick={() => handleItemClick(index)}
                      style={{
                        transformOrigin: "left center",
                        transform: `translate3d(${shiftX}px, calc(-50% + ${yPos}px), 0) rotate(${rotateDeg}deg) scale(${scale})`,
                        opacity,
                      }}
                      className={`group absolute top-1/2 left-0 flex w-full items-center gap-3 pr-2 text-left transition-[transform,opacity,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] ${
                        isActive ? "z-20" : "z-10"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span
                          className={`leading-[1.1] tracking-tight transition-colors duration-300 ${
                            isActive
                              ? "text-[28px] font-bold text-[#F5F2F2] xl:text-[34px]"
                              : "text-[23px] font-medium text-[#A6A0A5] group-hover:text-[#F5F2F2] xl:text-[27px]"
                          }`}
                        >
                          {project.name}
                        </span>

                        <span
                          className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] transition-colors duration-300 ${
                            isActive
                              ? "border-white/30 bg-white/[0.06] text-[#F5F2F2]"
                              : "border-white/14 text-[#A6A0A5]"
                          }`}
                        >
                          {project.primaryTag}
                        </span>

                        {/* Small Red Circular Arrow Beside Active Project */}
                        {isActive && (
                          <span
                            role="presentation"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCaseStudyOpen(true);
                            }}
                            title={`Open ${project.name} case study`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#F5F2F2] shadow-[0_6px_20px_rgba(229,9,32,0.5)] transition-transform duration-200 hover:scale-110"
                          >
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ========================================================
                RIGHT SIDE — Large Rounded Project Screenshot & Minimal Bar
               ======================================================== */}
            <div
              id={`project-panel-${selected.slug}`}
              role="tabpanel"
              aria-labelledby={`tab-${selected.slug}`}
              className="lg:col-span-7"
            >
              {/* Large Clean Rounded Screenshot Presentation */}
              <div
                ref={previewFrameRef}
                onClick={() => setCaseStudyOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCaseStudyOpen(true);
                  }
                }}
                aria-label={`Open full case study for ${selected.name}`}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#100D12] shadow-[0_30px_90px_rgba(0,0,0,0.72)] transition-colors duration-300 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#0C0A0E]">
                  <Image
                    src={selected.imageSrc}
                    alt={selected.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 840px"
                    className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    priority={selectedIndex === 0}
                  />
                </div>
              </div>

              {/* Minimal Editorial Bar Matching Reference Screenshot */}
              <div className="mt-4 flex items-center justify-between font-mono text-xs text-[#A6A0A5]">
                <span>
                  <span className="text-[#F5F2F2]">{selected.number}</span> /{" "}
                  {totalLabel}
                </span>
                <span className="hidden text-[#A6A0A5]/70 lg:inline">
                  Scroll or drag to explore
                </span>
              </div>

              {/* Clean Compact Project Actions Below Preview */}
              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
                <p className="max-w-[440px] text-sm leading-relaxed text-[#A6A0A5]">
                  {selected.overview}
                </p>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCaseStudyOpen(true)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#E50920] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F2F2] uppercase transition-colors duration-200 hover:bg-[#ff1b32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                  >
                    <span>Case Study</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F2F2] uppercase transition-colors hover:border-white/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <span>Live</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#A6A0A5] group-hover:text-[#F5F2F2]" />
                    </a>
                  )}

                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${selected.name} on GitHub`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#A6A0A5] transition-colors hover:border-white/40 hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Full-Screen Case Study Presentation */}
      <ProjectCaseStudyModal
        projects={projects}
        activeIndex={selectedIndex}
        isOpen={caseStudyOpen}
        onClose={() => setCaseStudyOpen(false)}
        onSelectIndex={setSelectedIndex}
      />
    </>
  );
}
