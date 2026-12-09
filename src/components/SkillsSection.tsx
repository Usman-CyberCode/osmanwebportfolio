"use client";

import { useState } from "react";
import {
  PORTFOLIO_DATA,
  type SkillCategoryId,
  type SkillItem,
} from "@/data/portfolio";
import { InteractivePrism3D } from "./InteractivePrism3D";
import { HairlineRule, Reveal } from "./Reveal";

type FilterValue = "all" | SkillCategoryId;

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeSkill, setActiveSkill] = useState<SkillItem>(
    PORTFOLIO_DATA.skills[5] // Next.js default focal readout
  );

  const visibleCategories =
    filter === "all"
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((cat) => cat.id === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle centered crimson atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 32, 0.12) 0%, rgba(163, 13, 25, 0.05) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Chapter Header */}
        <Reveal direction="up">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#A6A0A5] uppercase">
              TECHNICAL ARSENAL · NO. 04
            </span>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#A6A0A5]">
              <span className="text-[#F5F2F2]">004</span> / 006
            </span>
          </div>
          <HairlineRule />
        </Reveal>

        {/* Heading + Category Filter Bar */}
        <div className="mt-14 flex flex-col justify-between gap-8 lg:mt-20 lg:flex-row lg:items-end">
          <Reveal direction="up" delay={60}>
            <h2
              id="skills-heading"
              className="font-display text-[3.15rem] leading-[0.9] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-[4.25rem] xl:text-[5rem]"
            >
              <span className="block">ENGINEERED WITH</span>
              <span className="font-editorial block text-[3.4rem] leading-[0.88] font-normal tracking-normal text-[#E50920] lowercase italic sm:text-[4.6rem] xl:text-[5.4rem]">
                precision.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={140}>
            <div
              role="tablist"
              aria-label="Filter technologies by discipline"
              className="flex flex-wrap gap-2"
            >
              {[
                { id: "all" as const, label: "All Technologies" },
                ...PORTFOLIO_DATA.skillCategories.map((c) => ({
                  id: c.id,
                  label: c.label,
                })),
              ].map((tab) => {
                const selected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] ${
                      selected
                        ? "border border-[#E50920] bg-[#E50920]/15 text-[#F5F2F2]"
                        : "border border-white/12 bg-white/[0.02] text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Main Orbital 3D Stage + Modular Technology Matrix */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Interactive 3D Sculptural Focal Object */}
          <div className="lg:col-span-5">
            <div className="flex flex-col items-center lg:sticky lg:top-28">
              <Reveal direction="scale" delay={100} className="flex w-full justify-center">
                <InteractivePrism3D
                  accentIntensity={1.15}
                  activeLabel={`${activeSkill.code} · ${activeSkill.name}`}
                />
              </Reveal>

              {/* Active Inspector Readout */}
              <Reveal direction="up" delay={180} className="mt-6 w-full max-w-[400px]">
                <div className="border border-white/[0.09] bg-[#100B0D]/90 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                      Active Focus
                    </span>
                    <span className="font-mono text-[10px] text-[#A6A0A5]">
                      {activeSkill.code}
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-[#F5F2F2]">
                    {activeSkill.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#A6A0A5]">
                    {activeSkill.role}
                  </p>
                  <p className="mt-4 border-t border-white/[0.08] pt-3 font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                    Move cursor over prism · Select any technology card
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Categorized Technology Cards */}
          <div className="space-y-12 lg:col-span-7">
            {visibleCategories.map((category, catIdx) => {
              const items = PORTFOLIO_DATA.skills.filter(
                (skill) => skill.category === category.id
              );

              return (
                <Reveal key={category.id} direction="up" delay={catIdx * 90}>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.09] pb-4">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.24em] text-[#E50920] uppercase">
                          {category.eyebrow}
                        </span>
                        <h3 className="mt-1 text-xl font-semibold text-[#F5F2F2] sm:text-2xl">
                          {category.label}
                        </h3>
                      </div>
                      <p className="max-w-[320px] text-xs leading-relaxed text-[#A6A0A5]">
                        {category.summary}
                      </p>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {items.map((skill) => {
                        const isSelected = activeSkill.code === skill.code;
                        return (
                          <button
                            key={skill.code}
                            type="button"
                            onMouseEnter={() => setActiveSkill(skill)}
                            onFocus={() => setActiveSkill(skill)}
                            onClick={() => setActiveSkill(skill)}
                            className={`group relative flex flex-col items-start border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                              isSelected
                                ? "border-[#E50920]/70 bg-[#100B0D] shadow-[0_8px_28px_rgba(229,9,32,0.14)]"
                                : "border-white/[0.08] bg-[#100B0D]/55 hover:border-white/25 hover:bg-[#100B0D]"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="font-mono text-[10px] tracking-[0.18em] text-[#A6A0A5] transition-colors group-hover:text-[#E50920]">
                                {skill.code}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 transition-colors ${
                                  isSelected
                                    ? "bg-[#E50920]"
                                    : "bg-white/20 group-hover:bg-[#E50920]/70"
                                }`}
                              />
                            </div>
                            <span className="mt-2.5 text-[15px] font-semibold tracking-tight text-[#F5F2F2]">
                              {skill.name}
                            </span>
                            <span className="mt-1 text-xs leading-relaxed text-[#A6A0A5]">
                              {skill.role}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
