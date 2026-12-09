import { PORTFOLIO_DATA } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#141013] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Centered Header Directly Above Vertical Axis */}
        <div data-gsap="reveal" className="mx-auto max-w-[640px] text-center">
          <p className="font-mono text-[11px] tracking-[0.28em] text-[#E50920] uppercase">
            05 — Journey
          </p>
          <h2
            id="journey-heading"
            className="mt-3 font-display text-[3.25rem] leading-[0.88] font-normal tracking-[0.015em] text-[#F5F2F2] uppercase sm:text-[4.75rem] lg:text-[5.75rem]"
          >
            <span className="inline-block overflow-hidden align-bottom">
              <span data-gsap="mask-line" className="block">
                PATH &amp;{" "}
                <span className="font-editorial font-normal tracking-normal text-[#E50920] lowercase italic">
                  milestones.
                </span>
              </span>
            </span>
          </h2>
        </div>

        {/* Centered Vertical Spine Alternating Timeline */}
        <div
          id="journey-timeline"
          className="relative mt-14 sm:mt-20"
        >
          {/* Base Axis Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px bg-white/12 lg:left-1/2 lg:-translate-x-1/2"
          />
          {/* GSAP Scrubbed Crimson Progress Line */}
          <div
            aria-hidden="true"
            data-gsap="journey-spine"
            className="absolute top-0 bottom-0 left-4 w-[2px] origin-top bg-gradient-to-b from-[#E50920] via-[#E50920] to-[#A30D19] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="space-y-12 sm:space-y-16 lg:space-y-20">
            {PORTFOLIO_DATA.journey.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={milestone.number}
                  data-gsap="reveal"
                  className="relative grid grid-cols-1 items-center pl-12 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  {/* Node Marker on the Spine */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-[11px] z-10 flex h-3 w-3 items-center justify-center border border-[#E50920] bg-[#141013] lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    <span className="h-1.5 w-1.5 bg-[#E50920]" />
                  </span>

                  {/* Left Slot */}
                  <div
                    className={
                      isLeft
                        ? "lg:pr-8 lg:text-right"
                        : "hidden lg:block lg:pr-8 lg:text-right"
                    }
                  >
                    {isLeft ? (
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                          {milestone.period}
                        </span>
                        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F2F2] sm:text-3xl">
                          {milestone.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#A6A0A5] sm:text-[15px]">
                          {milestone.summary}
                        </p>
                      </div>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="font-display text-[6.5rem] leading-none text-white/[0.06] select-none"
                      >
                        {milestone.number}
                      </span>
                    )}
                  </div>

                  {/* Right Slot */}
                  <div
                    className={
                      !isLeft
                        ? "lg:pl-8 lg:text-left"
                        : "hidden lg:block lg:pl-8 lg:text-left"
                    }
                  >
                    {!isLeft ? (
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.22em] text-[#E50920] uppercase">
                          {milestone.period}
                        </span>
                        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F2F2] sm:text-3xl">
                          {milestone.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#A6A0A5] sm:text-[15px]">
                          {milestone.summary}
                        </p>
                      </div>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="font-display text-[6.5rem] leading-none text-white/[0.06] select-none"
                      >
                        {milestone.number}
                      </span>
                    )}
                  </div>

                  {/* Mobile-only Big Number Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-3 right-0 font-display text-5xl leading-none text-white/[0.07] select-none lg:hidden"
                  >
                    {milestone.number}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
