import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightIcon, MapPinIcon } from "./Icons";

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#F3EFEA] py-20 text-[#0B090C] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Minimal Editorial Top Rule */}
        <div
          data-gsap="reveal"
          className="flex items-center justify-between border-b border-[#0B090C]/15 pb-4 font-mono text-[11px] tracking-[0.24em] text-[#0B090C]/60 uppercase"
        >
          <span>02 — About</span>
          <span>{PORTFOLIO_DATA.fullName}</span>
        </div>

        {/* Full-Width Asymmetric Monumental Headline */}
        <div className="mt-10 lg:mt-14">
          <h2
            id="about-heading"
            className="font-display text-[3.5rem] leading-[0.88] font-normal tracking-[0.01em] text-[#0B090C] uppercase sm:text-[5.5rem] lg:text-[7.25rem] xl:text-[8.5rem]"
          >
            <span className="block overflow-hidden">
              <span data-gsap="mask-line" className="block">
                MORE THAN
              </span>
            </span>
            <span className="mt-1 flex flex-wrap items-baseline gap-x-4 overflow-hidden pl-2 pb-6 -mb-5 sm:gap-x-6 lg:justify-end lg:pr-14 xl:pr-20">
              <span
                data-gsap="mask-line"
                className="pr-1 font-editorial text-[3.75rem] leading-[0.86] font-normal tracking-normal text-[#E50920] lowercase italic sm:text-[5.8rem] lg:text-[7.75rem] xl:text-[9rem]"
              >
                just
              </span>
              <span data-gsap="mask-line" className="block">
                CODE.
              </span>
            </span>
          </h2>
        </div>

        {/* Asymmetric Editorial Lower Composition (Zero Dead Space) */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Concise Personal Statement + Metadata */}
          <div
            data-gsap="reveal"
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xl leading-[1.45] font-medium tracking-tight text-[#0B090C] sm:text-2xl lg:text-[27px] lg:leading-[1.38]">
                {about.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#0B090C]/15 py-4 font-mono text-[11px] tracking-[0.16em] text-[#0B090C]/75 uppercase">
                <span>BS CS · Class of 2028</span>
                <span aria-hidden="true" className="text-[#E50920]">
                  /
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#E50920]" />
                  <span>Safdarabad, PK</span>
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 bg-[#0B090C] px-7 py-4 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F3EFEA] uppercase transition-colors duration-300 hover:bg-[#E50920] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
              >
                <span>View Case Studies</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <span className="font-mono text-[11px] tracking-[0.18em] text-[#0B090C]/60 uppercase">
                Freelance Ready
              </span>
            </div>
          </div>

          {/* Right Contrasting Obsidian Philosophy Plate */}
          <div
            data-gsap="reveal"
            data-delay="0.1"
            className="relative bg-[#0B090C] p-7 text-[#F5F2F2] shadow-[0_28px_70px_rgba(11,9,12,0.18)] sm:p-10 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 h-1 w-28 bg-[#E50920]"
            />

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#E50920] uppercase">
                Development Philosophy
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5]">
                01 — 03
              </span>
            </div>

            <div className="mt-2 divide-y divide-white/10">
              {about.philosophy.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 first:pt-5 last:pb-1 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#E50920]">
                      {item.index}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-[#F5F2F2]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A6A0A5] sm:col-span-7">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
