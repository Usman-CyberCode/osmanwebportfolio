import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightIcon, MapPinIcon } from "./Icons";
import { HairlineRule, Reveal } from "./Reveal";

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#080609] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-[15%] right-[-10%] h-[520px] w-[520px] rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(163, 13, 25, 0.14) 0%, rgba(8, 6, 9, 0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Chapter Header Bar */}
        <Reveal direction="up">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#A6A0A5] uppercase">
              {about.eyebrow}
            </span>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#A6A0A5]">
              <span className="text-[#F5F2F2]">002</span> / 006
            </span>
          </div>
          <HairlineRule />
        </Reveal>

        {/* Main Editorial Split — Inspired by luxury obsidian + ivory contrast staging */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <Reveal direction="up" delay={80}>
              <h2
                id="about-heading"
                className="font-display text-[3.25rem] leading-[0.9] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-[4.5rem] xl:text-[5.5rem]"
              >
                <span className="block">{about.headlineLead}</span>
                <span className="font-editorial mt-1 block text-[3.5rem] leading-[0.88] font-normal tracking-normal text-[#E50920] lowercase italic sm:text-[4.85rem] xl:text-[5.9rem]">
                  {about.headlineAccent}
                </span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={180}>
              <p className="mt-8 max-w-[540px] text-lg leading-relaxed font-normal text-[#F5F2F2]/92 sm:text-xl sm:leading-[1.6]">
                {about.intro}
              </p>
            </Reveal>

            <Reveal direction="up" delay={260}>
              <p className="mt-6 max-w-[520px] text-[15px] leading-[1.8] text-[#A6A0A5]">
                {about.philosophy}
              </p>
            </Reveal>

            {/* Editorial Metadata Strip */}
            <Reveal direction="up" delay={340}>
              <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/[0.09] pt-8 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                    Academic Focus
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#F5F2F2]">
                    BS Computer Science
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6A0A5]">
                    Expected Graduation · 2028
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                    Base &amp; Availability
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F2F2]">
                    <MapPinIcon className="h-3.5 w-3.5 text-[#E50920]" />
                    <span>{PORTFOLIO_DATA.location}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6A0A5]">
                    {PORTFOLIO_DATA.availability}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right High-Contrast Luxury Editorial Plate (Aurelle Frame 00:03 Inspired) */}
          <div className="lg:col-span-6">
            <Reveal direction="scale" delay={160}>
              <div className="relative border border-white/15 bg-[#F5F2F2] p-7 text-[#080609] shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:p-10 xl:p-12">
                {/* Crimson corner architectural accent */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-1 w-24 bg-[#E50920]"
                />

                <div className="flex items-center justify-between gap-4 border-b border-[#080609]/12 pb-5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#A30D19] uppercase">
                    Development Philosophy
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#080609]/45">
                    01 — 03
                  </span>
                </div>

                <div className="mt-2 divide-y divide-[#080609]/12">
                  {about.pillars.map((pillar) => (
                    <div key={pillar.index} className="py-6 first:pt-5 last:pb-2">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#E50920]">
                          {pillar.index}
                        </span>
                        <div>
                          <h3 className="text-base font-semibold tracking-tight text-[#080609] sm:text-[17px]">
                            {pillar.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#080609]/72">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#080609]/12 pt-6">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-3 bg-[#080609] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F5F2F2] uppercase transition-colors duration-300 hover:bg-[#E50920] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>

                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#080609]/50 uppercase">
                    Clean · Maintainable
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
