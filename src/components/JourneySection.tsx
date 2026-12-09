"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { HairlineRule, Reveal } from "./Reveal";

export function JourneySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [fillProgress, setFillProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setFillProgress(1);
      return;
    }

    const handleScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.78;
      const total = rect.height + viewportH * 0.25;
      const current = start - rect.top;
      const ratio = Math.min(1, Math.max(0, current / total));
      setFillProgress(ratio);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative border-t border-white/[0.06] bg-[#100B0D] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Chapter Header */}
        <Reveal direction="up">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#A6A0A5] uppercase">
              EDUCATION &amp; PROGRESSION · NO. 05
            </span>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#A6A0A5]">
              <span className="text-[#F5F2F2]">005</span> / 006
            </span>
          </div>
          <HairlineRule />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal direction="up" delay={60}>
                <h2
                  id="journey-heading"
                  className="font-display text-[3.15rem] leading-[0.9] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-[4.25rem]"
                >
                  <span className="block">THE JOURNEY</span>
                  <span className="font-editorial block text-[3.4rem] leading-[0.88] font-normal tracking-normal text-[#E50920] lowercase italic sm:text-[4.5rem]">
                    so far.
                  </span>
                </h2>
                <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-[#A6A0A5]">
                  A disciplined progression from Computer Science fundamentals
                  and C++ problem solving into full-stack web engineering and
                  real-world applications.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Scroll-Illuminated Timeline */}
          <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-8">
            {/* Base vertical hairline rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px bg-white/10 sm:left-3"
            />
            {/* Scroll-filled crimson spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-[#E50920] via-[#E50920] to-[#A30D19] transition-transform duration-150 ease-out sm:left-3"
              style={{ transform: `scaleY(${fillProgress})` }}
            />

            <ol className="space-y-12 sm:space-y-16">
              {PORTFOLIO_DATA.journey.map((milestone, idx) => (
                <li key={milestone.index} className="relative">
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[29px] flex h-3 w-3 items-center justify-center border border-[#E50920] bg-[#100B0D] sm:-left-[41px]"
                  >
                    <span className="h-1.5 w-1.5 bg-[#E50920]" />
                  </span>

                  <Reveal direction="up" delay={idx * 80}>
                    <div className="border border-white/[0.08] bg-[#080609]/80 p-6 transition-colors duration-300 hover:border-white/20 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#E50920] uppercase">
                          {milestone.index} · {milestone.tag}
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.12em] text-[#A6A0A5]">
                          {milestone.meta}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#F5F2F2] sm:text-2xl">
                        {milestone.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-[1.75] text-[#A6A0A5]">
                        {milestone.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                        {milestone.focus.map((item) => (
                          <span
                            key={item}
                            className="border border-white/10 bg-[#100B0D] px-2.5 py-1 font-mono text-[10.5px] text-[#F5F2F2]/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
