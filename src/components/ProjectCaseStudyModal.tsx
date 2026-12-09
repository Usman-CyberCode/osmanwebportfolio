"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { ShowcaseProject } from "@/data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  GitHubIcon,
} from "./Icons";

interface ProjectCaseStudyModalProps {
  projects: readonly ShowcaseProject[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ProjectCaseStudyModal({
  projects,
  activeIndex,
  isOpen,
  onClose,
  onSelectIndex,
}: ProjectCaseStudyModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const project = projects[activeIndex] ?? projects[0];
  const prevIndex = (activeIndex - 1 + projects.length) % projects.length;
  const nextIndex = (activeIndex + 1) % projects.length;
  const prevProject = projects[prevIndex];
  const nextProject = projects[nextIndex];

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onSelectIndex(nextIndex);
      } else if (event.key === "ArrowLeft") {
        onSelectIndex(prevIndex);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, nextIndex, prevIndex, onClose, onSelectIndex]);

  useEffect(() => {
    if (!isOpen) return;
    if (overlayRef.current) {
      overlayRef.current.scrollTo({ top: 0, behavior: "instant" });
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0.25, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [isOpen, activeIndex]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[70] overflow-y-auto bg-[#080609]/98 text-[#F5F2F2] backdrop-blur-md"
    >
      {/* Top Minimal Navigation Bar */}
      <div className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#080609]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <span className="font-mono text-xs tracking-[0.2em] text-[#A6A0A5] uppercase">
            {project.category}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#F5F2F2] transition-colors hover:border-[#E50920] hover:bg-[#E50920]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
          >
            <span>Close</span>
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Case Study Presentation */}
      <div
        ref={contentRef}
        className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
      >
        {/* Editorial Title & Concise Overview */}
        <div className="max-w-[820px]">
          <h2
            id="case-study-title"
            className="font-display text-4xl leading-[1.02] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-6xl lg:text-7xl"
          >
            {project.name}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A6A0A5] sm:text-lg">
            {project.overview}
          </p>
        </div>

        {/* Compact Info Row: Type, Stack & Links */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-y border-white/[0.08] py-6 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                Project Type
              </p>
              <p className="mt-1 text-sm font-medium text-[#F5F2F2]">
                {project.category}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                Technology Stack
              </p>
              <p className="mt-1 font-mono text-xs text-[#F5F2F2]/90">
                {project.technologies.join(" · ")}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#E50920] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F2F2] uppercase transition-colors hover:bg-[#ff1b32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
              >
                <span>Live Deployment</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/18 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F2F2] uppercase transition-colors hover:border-white/45 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRightIcon className="h-3 w-3 text-[#A6A0A5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2F2]" />
              </a>
            )}
          </div>
        </div>

        {/* Prominent Complete Project Screenshot */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#100D12] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
          <div className="relative aspect-[16/10] w-full bg-[#0C0A0E]">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Concise Key Highlights */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-b border-white/[0.08] pb-12 md:grid-cols-3 md:gap-8">
          {project.keyFeatures.map((feature) => (
            <div
              key={feature}
              className="border-t border-white/10 pt-4 text-sm leading-relaxed text-[#A6A0A5]"
            >
              {feature}
            </div>
          ))}
        </div>

        {/* Next / Previous Project Navigation */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onSelectIndex(prevIndex)}
            className="group flex items-center gap-3 text-left transition-colors hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#A6A0A5] transition-colors group-hover:border-[#E50920] group-hover:text-[#F5F2F2]">
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
            </span>
            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                Previous Project
              </span>
              <span className="mt-0.5 block text-base font-medium text-[#F5F2F2] group-hover:text-[#E50920]">
                {prevProject.name}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectIndex(nextIndex)}
            className="group flex items-center justify-end gap-3 text-right transition-colors hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
          >
            <div>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                Next Project
              </span>
              <span className="mt-0.5 block text-base font-medium text-[#F5F2F2] group-hover:text-[#E50920]">
                {nextProject.name}
              </span>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#F5F2F2] transition-transform duration-200 group-hover:scale-105">
              <ArrowRightIcon className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
