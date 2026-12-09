"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";

const TICKER_ROW_1 = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "JAVASCRIPT",
  "HTML5",
  "CSS3",
];

const TICKER_ROW_2 = [
  "PRISMA ORM",
  "SQLITE",
  "NEXT.JS API ROUTES",
  "C++",
  "OBJECT-ORIENTED PROGRAMMING",
  "DATA STRUCTURES & ALGORITHMS",
];

function TechGlyph({ name }: { name: string }) {
  const shortMap: Record<string, string> = {
    HTML: "</>",
    CSS: "#",
    JavaScript: "JS",
    TypeScript: "TS",
    React: "⚛",
    "Next.js": "▲",
    "Tailwind CSS": "~",
  };
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#0C090E] font-mono text-[11px] font-semibold text-[#E50920] transition-colors group-hover:border-[#E50920] group-hover:bg-[#E50920] group-hover:text-[#F5F2F2]"
    >
      {shortMap[name] ?? "•"}
    </span>
  );
}

export function SkillsSection() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const { frontend, backend, programming } = PORTFOLIO_DATA.skillGroups;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#060407] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
    >
      {/* Subtle Centered Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(229, 9, 32, 0.12) 0%, transparent 72%)",
        }}
      />

      {/* Centered Monumental Heading */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-10 xl:px-12">
        <p
          data-gsap="reveal"
          className="font-mono text-[11px] tracking-[0.28em] text-[#E50920] uppercase"
        >
          04 — Capabilities
        </p>
        <h2
          id="skills-heading"
          className="mt-3 font-display text-[3.25rem] leading-[0.88] font-normal tracking-[0.015em] text-[#F5F2F2] uppercase sm:text-[5rem] lg:text-[6.25rem]"
        >
          <span className="inline-block overflow-hidden align-bottom">
            <span data-gsap="mask-line" className="block">
              TOOLS OF THE{" "}
              <span className="font-editorial font-normal tracking-normal text-[#E50920] lowercase italic">
                craft.
              </span>
            </span>
          </span>
        </h2>
      </div>

      {/* Full-Bleed Dual-Row Animated Kinetic Typography Ticker */}
      <div
        aria-hidden="true"
        className="marquee-group relative z-10 mt-12 border-y border-white/[0.08] bg-[#09070B]/80 py-6 sm:mt-16 sm:py-8"
      >
        <div className="overflow-hidden">
          <div className="marquee-track-left items-center gap-10 pr-10">
            {[...TICKER_ROW_1, ...TICKER_ROW_1].map((item, idx) => (
              <div key={`r1-${idx}`} className="flex items-center gap-10">
                <span className="text-outline-ivory cursor-default font-display text-4xl tracking-[0.04em] uppercase sm:text-6xl">
                  {item}
                </span>
                <span className="h-2 w-2 bg-[#E50920]/70" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-hidden sm:mt-5">
          <div className="marquee-track-right items-center gap-10 pr-10">
            {[...TICKER_ROW_2, ...TICKER_ROW_2].map((item, idx) => (
              <div key={`r2-${idx}`} className="flex items-center gap-10">
                <span className="font-editorial text-3xl tracking-wide text-[#F5F2F2]/45 italic transition-colors duration-300 hover:text-[#F5F2F2] sm:text-5xl">
                  {item}
                </span>
                <span className="h-px w-8 bg-white/20" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Three Distinct Category Compositions (No Repeated Card Grids) */}
      <div className="relative z-10 mx-auto mt-14 max-w-[1440px] space-y-12 px-5 sm:mt-16 sm:space-y-14 sm:px-8 lg:px-10 xl:px-12">
        {/* 01 · FRONTEND — Interactive Emblem Ribbon */}
        <div
          data-gsap="reveal"
          className="border-b border-white/[0.08] pb-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#E50920]">01</span>
              <h3 className="font-display text-2xl tracking-wider text-[#F5F2F2] uppercase sm:text-3xl">
                Frontend
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#A6A0A5] uppercase">
              {hoveredTech && (frontend as readonly string[]).includes(hoveredTech)
                ? `Focused · ${hoveredTech}`
                : "Interface & Web Standards"}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {frontend.map((tech) => (
              <div
                key={tech}
                onMouseEnter={() => setHoveredTech(tech)}
                onMouseLeave={() => setHoveredTech(null)}
                className="group flex items-center gap-3.5 border border-white/[0.1] bg-[#0D0A0F] px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E50920]/70 hover:bg-[#130E15] hover:shadow-[0_10px_28px_rgba(229,9,32,0.14)]"
              >
                <TechGlyph name={tech} />
                <span className="text-sm font-medium tracking-wide text-[#F5F2F2] sm:text-[15px]">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 02 · BACKEND & DATABASE — Connected Request-to-Storage Pipeline */}
        <div
          data-gsap="reveal"
          className="border-b border-white/[0.08] pb-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#E50920]">02</span>
              <h3 className="font-display text-2xl tracking-wider text-[#F5F2F2] uppercase sm:text-3xl">
                Backend &amp; Database
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#A6A0A5] uppercase">
              Request → ORM → Storage
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {backend.map((tech, idx) => (
              <div
                key={tech}
                className="group relative flex items-center justify-between border border-white/[0.1] bg-[#0D0A0F] px-6 py-5 transition-colors duration-300 hover:border-[#E50920]/60"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#E50920] uppercase">
                    Layer 0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-lg font-semibold text-[#F5F2F2]">
                    {tech}
                  </p>
                </div>
                {idx < backend.length - 1 && (
                  <ArrowRightIcon className="hidden h-4 w-4 text-white/30 transition-colors group-hover:text-[#E50920] md:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 03 · PROGRAMMING — Editorial Computer Science Strip */}
        <div data-gsap="reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#E50920]">03</span>
              <h3 className="font-display text-2xl tracking-wider text-[#F5F2F2] uppercase sm:text-3xl">
                Programming
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#A6A0A5] uppercase">
              Algorithmic Foundation
            </span>
          </div>

          <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {programming.map((item, idx) => {
              const tags = ["STL · Memory & Logic", "Abstraction & Design", "Complexity & Trees"];
              return (
                <div
                  key={item}
                  className="group flex flex-col justify-between gap-2 py-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-3"
                >
                  <span className="font-display text-2xl tracking-wide text-[#F5F2F2] uppercase transition-colors group-hover:text-[#E50920] sm:text-4xl">
                    {item}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                    {tags[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
