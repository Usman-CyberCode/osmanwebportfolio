import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GlobeIcon, PlusIcon } from "./Icons";

const HERO_HIGHLIGHTS = [
  {
    key: "NEXT.JS",
    line1: "REACT & TYPESCRIPT",
    line2: "FRONTEND STACK",
  },
  {
    key: "PRISMA",
    line1: "SQLITE & API ROUTES",
    line2: "BACKEND & DATA",
  },
  {
    key: "C++",
    line1: "OOP & DSA",
    line2: "PROBLEM SOLVING",
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#080609] pt-20 sm:pt-24 lg:pt-0"
    >
      {/* ========================================================
          LAYER 1: Deep Cinematic Atmospheric Lighting
         ======================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Central deep crimson backlight behind portrait */}
        <div
          className="animate-glow-breathe absolute top-[18%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full blur-[120px] sm:h-[680px] sm:w-[760px]"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 20, 28, 0.36) 0%, rgba(125, 10, 18, 0.2) 45%, rgba(8, 6, 9, 0) 75%)",
          }}
        />

        {/* Secondary warm-crimson rim glow behind shoulders */}
        <div
          className="animate-glow-breathe-slow absolute top-[44%] left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full blur-[95px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(235, 32, 42, 0.24) 0%, rgba(110, 10, 16, 0.1) 52%, transparent 78%)",
          }}
        />

        {/* Cinematic Dark Vignette */}
        <div className="cinematic-vignette absolute inset-0" />
      </div>

      {/* ========================================================
          LAYER 2: Prominent Edge-to-Edge Red PORTFOLIO Wordmark
         ======================================================== */}
      <div
        aria-hidden="true"
        data-gsap="hero-parallax"
        className="animate-hero-backdrop pointer-events-none absolute inset-x-0 top-[78px] z-10 flex select-none justify-center px-2 pb-36 sm:top-[82px] sm:px-3 lg:top-[76px] lg:px-4 xl:px-5"
      >
        <div
          data-portfolio-wordmark-wrap="true"
          className="@container flex w-full justify-center"
        >
          <span
            data-portfolio-wordmark="true"
            className="portfolio-wordmark inline-block origin-top whitespace-nowrap font-display text-[26cqw] leading-[0.82] font-normal tracking-[-0.015em] uppercase [transform:scaleY(1.22)] opacity-75 sm:text-[26.4cqw] sm:[transform:scaleY(1.28)] sm:opacity-85 lg:text-[26.5cqw] lg:[transform:scaleY(1.36)] lg:opacity-95"
          >
            PORTFOLIO
          </span>
        </div>
      </div>

      {/* ========================================================
          LAYER 3: Centrally Positioned Dominant Portrait Cutout
         ======================================================== */}
      <div className="animate-portrait-entrance pointer-events-none relative z-20 mx-auto mt-2 flex w-full max-w-[310px] justify-center sm:max-w-[410px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[91vh] lg:max-h-[850px] lg:max-w-none lg:items-end xl:h-[93vh] xl:max-h-[900px] 2xl:h-[94vh] 2xl:max-h-[950px]">
        <div className="relative aspect-[1219/1290] w-full max-w-[310px] sm:max-w-[410px] lg:aspect-auto lg:h-full lg:w-[min(44vw,650px)] lg:max-w-none xl:w-[min(46vw,720px)] 2xl:w-[min(47vw,780px)]">
          {/* Subtle Crimson Rim Halo Directly Behind Portrait Silhouette */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] top-[10%] bottom-[18%] rounded-full blur-[68px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(215, 26, 34, 0.34) 0%, rgba(125, 12, 18, 0.15) 54%, transparent 78%)",
            }}
          />

          {/* Original Portrait (Transparent Cutout) — object-fit: contain */}
          <Image
            src={PORTFOLIO_DATA.portraitSrc}
            alt={PORTFOLIO_DATA.portraitAlt}
            fill
            priority
            sizes="(max-width: 640px) 310px, (max-width: 1024px) 410px, 780px"
            className="portrait-mask object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,0,0,0.88)]"
          />
        </div>
      </div>

      {/* Seamless Full-Width Hero Bottom Floor Blend (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-28 bg-gradient-to-t from-[#080609] via-[#080609]/65 to-transparent lg:block"
      />

      {/* ========================================================
          LAYER 4: Balanced Three-Column Editorial Foreground
         ======================================================== */}
      <div className="relative z-30 mx-auto grid w-full max-w-[1640px] grid-cols-1 gap-10 px-5 pt-4 pb-14 sm:px-8 sm:pb-20 md:grid-cols-2 md:items-start md:gap-10 md:pt-2 md:pb-24 lg:flex lg:min-h-[100svh] lg:items-end lg:justify-between lg:gap-0 lg:px-10 lg:pt-28 lg:pb-16 xl:px-14 xl:pb-20 2xl:px-16 2xl:pb-24">
        {/* LEFT COLUMN — Greeting, Name, Role, Intro & Availability */}
        <div className="relative w-full max-w-[440px] lg:max-w-[330px] lg:translate-y-6 xl:max-w-[385px] xl:translate-y-8 2xl:max-w-[410px] 2xl:translate-y-10">
          {/* Soft dark legibility backing behind intro text (keeps PO letters above bright & clear) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 top-[52%] -bottom-6 -z-10 rounded-3xl opacity-80 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at 35% 55%, rgba(8, 6, 9, 0.9) 0%, rgba(8, 6, 9, 0.55) 55%, transparent 82%)",
            }}
          />

          {/* Introduction Group — Script Greeting + Stacked Display Name */}
          <div className="pt-2 sm:pt-4 lg:pt-2">
            {/* Script Greeting */}
            <p className="animate-hero-fade delay-100 font-script text-[2.55rem] leading-[1.2] text-white/95 drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)] sm:text-[3.25rem] sm:leading-[1.12] lg:text-[3.45rem] lg:leading-[1.08] xl:text-[3.9rem] 2xl:text-[4.2rem]">
              {PORTFOLIO_DATA.greeting}
            </p>

            {/* Bold Stacked Display Name */}
            <h1 className="animate-hero-fade delay-200 mt-1.5 flex flex-col gap-1.5 font-display text-[4rem] leading-[0.9] font-normal tracking-[0.015em] uppercase sm:-mt-1 sm:gap-1 sm:text-[5rem] sm:leading-[0.87] lg:-mt-2.5 lg:block lg:gap-0 lg:text-[5.55rem] lg:leading-[0.85] xl:text-[6.55rem] 2xl:text-[7.1rem]">
              <span className="block text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
                {PORTFOLIO_DATA.firstName}
              </span>
              <span className="block bg-gradient-to-b from-[#ff2e39] via-[#e21b24] to-[#b51119] bg-clip-text text-transparent drop-shadow-[0_6px_26px_rgba(220,30,38,0.35)]">
                {PORTFOLIO_DATA.lastName}
              </span>
            </h1>
          </div>

          {/* Role Line */}
          <p className="animate-hero-fade delay-300 mt-5 font-mono text-[11px] leading-snug font-semibold tracking-[0.16em] text-[#E50920] uppercase sm:mt-4 sm:text-xs sm:tracking-[0.22em]">
            Full-Stack Web Developer
          </p>

          {/* Short Introduction */}
          <p className="animate-hero-fade delay-300 mt-3.5 max-w-full text-[14px] leading-[1.65] text-[#bebbc4] sm:mt-3 sm:max-w-[335px] sm:text-sm sm:leading-relaxed xl:max-w-[365px] xl:text-[15px]">
            {PORTFOLIO_DATA.intro}
          </p>

          {/* Freelance Availability Indicator */}
          <div className="animate-hero-fade delay-500 mt-6 flex items-center gap-2.5 text-[11px] leading-snug font-medium tracking-[0.14em] text-white/85 uppercase sm:mt-7 sm:tracking-[0.18em]">
            <GlobeIcon className="h-3.5 w-3.5 shrink-0 text-[#E50920]" />
            <span>{PORTFOLIO_DATA.availability}</span>
          </div>
        </div>

        {/* RIGHT COLUMN — Editorial Statement & Verifiable Core Focus (No Fake Stats) */}
        <aside
          aria-label="Developer statement and technical focus"
          className="relative w-full max-w-[440px] md:mt-2 lg:mt-0 lg:w-[260px] lg:max-w-[265px] lg:pb-6 xl:w-[295px] xl:max-w-[300px] xl:pb-8 2xl:w-[320px] 2xl:max-w-[325px]"
        >
          {/* Soft dark legibility backing for right column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 top-[22%] -bottom-5 -z-10 rounded-3xl opacity-85 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at 55% 55%, rgba(8, 6, 9, 0.9) 0%, rgba(8, 6, 9, 0.55) 60%, transparent 85%)",
            }}
          />

          {/* Editorial Statement */}
          <div className="animate-hero-fade delay-300 flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#080609]/60 text-white/85 backdrop-blur-sm"
            >
              <PlusIcon className="h-3.5 w-3.5" />
            </span>
            <p className="text-[14px] leading-snug font-normal text-white/90 sm:text-[15px]">
              {PORTFOLIO_DATA.statement}
            </p>
          </div>

          {/* Real Verifiable Technical Focus (3 Clean Editorial Rows) */}
          <div className="animate-hero-fade delay-500 mt-9 divide-y divide-white/[0.1] border-t border-white/[0.1] xl:mt-11">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.key}
                className="grid grid-cols-[100px_minmax(0,1fr)] items-center gap-4 py-4.5 xl:grid-cols-[116px_minmax(0,1fr)] xl:py-5"
              >
                <span className="font-display text-[2.05rem] leading-none tracking-[0.02em] text-[#E50920] uppercase xl:text-[2.4rem]">
                  {item.key}
                </span>
                <div className="font-mono text-[10px] leading-[1.55] tracking-[0.16em] text-white/75 uppercase">
                  <span className="block text-white/90">{item.line1}</span>
                  <span className="block text-white/55">{item.line2}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
