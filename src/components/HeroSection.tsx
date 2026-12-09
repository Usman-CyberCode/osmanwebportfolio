import type { CSSProperties } from "react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PlusIcon,
} from "./Icons";

interface ParticleConfig {
  id: number;
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  driftX: string;
  opacity: number;
  isRed?: boolean;
}

const PARTICLES: ParticleConfig[] = [
  { id: 1, left: "14%", top: "24%", size: "3px", duration: "11s", delay: "0s", driftX: "14px", opacity: 0.4, isRed: true },
  { id: 2, left: "26%", top: "68%", size: "2px", duration: "13s", delay: "2.2s", driftX: "-10px", opacity: 0.3 },
  { id: 3, left: "34%", top: "38%", size: "3px", duration: "10s", delay: "4.1s", driftX: "18px", opacity: 0.45, isRed: true },
  { id: 4, left: "44%", top: "22%", size: "2px", duration: "14s", delay: "1.3s", driftX: "-14px", opacity: 0.35 },
  { id: 5, left: "56%", top: "30%", size: "3.5px", duration: "12s", delay: "3.4s", driftX: "16px", opacity: 0.45, isRed: true },
  { id: 6, left: "64%", top: "62%", size: "2px", duration: "9.5s", delay: "0.7s", driftX: "-12px", opacity: 0.35 },
  { id: 7, left: "73%", top: "28%", size: "3px", duration: "12.5s", delay: "5.2s", driftX: "10px", opacity: 0.4, isRed: true },
  { id: 8, left: "82%", top: "54%", size: "2.5px", duration: "11.5s", delay: "2.8s", driftX: "-16px", opacity: 0.32 },
  { id: 9, left: "48%", top: "74%", size: "2.5px", duration: "13.5s", delay: "6s", driftX: "12px", opacity: 0.38, isRed: true },
  { id: 10, left: "20%", top: "82%", size: "2px", duration: "10.5s", delay: "3.8s", driftX: "8px", opacity: 0.28 },
  { id: 11, left: "68%", top: "78%", size: "3px", duration: "14.5s", delay: "1.9s", driftX: "-10px", opacity: 0.38, isRed: true },
  { id: 12, left: "88%", top: "34%", size: "2px", duration: "12s", delay: "4.6s", driftX: "-8px", opacity: 0.28 },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#080609] pt-20 sm:pt-24 lg:pt-0"
    >
      {/* ========================================================
          LAYER 1: Deep Cinematic Atmospheric Lighting & Particles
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
              "radial-gradient(circle, rgba(196, 20, 28, 0.38) 0%, rgba(125, 10, 18, 0.22) 45%, rgba(8, 6, 9, 0) 75%)",
          }}
        />

        {/* Secondary warm-crimson rim glow behind shoulders */}
        <div
          className="animate-glow-breathe-slow absolute top-[44%] left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full blur-[95px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(235, 32, 42, 0.26) 0%, rgba(110, 10, 16, 0.12) 52%, transparent 78%)",
          }}
        />

        {/* Upper subtle crimson top wash */}
        <div
          className="absolute inset-x-0 top-0 h-[55%]"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 10%, rgba(165, 15, 22, 0.16) 0%, transparent 70%)",
          }}
        />

        {/* Floating Subtle Cinematic Particles */}
        {PARTICLES.map((p) => {
          const style: CSSProperties = {
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            ["--particle-duration" as string]: p.duration,
            ["--particle-delay" as string]: p.delay,
            ["--particle-drift-x" as string]: p.driftX,
            ["--particle-opacity" as string]: p.opacity,
          };

          return (
            <span
              key={p.id}
              style={style}
              className={`animate-particle absolute rounded-full ${p.isRed
                ? "bg-[#ef233c] shadow-[0_0_8px_rgba(239,35,60,0.75)]"
                : "bg-white/80 shadow-[0_0_6px_rgba(255,255,255,0.45)]"
                }`}
            />
          );
        })}

        {/* Cinematic Dark Vignette */}
        <div className="cinematic-vignette absolute inset-0" />
      </div>

      {/* ========================================================
          LAYER 2: Monumental Edge-to-Edge Red PORTFOLIO Wordmark
         ======================================================== */}
      <div
        aria-hidden="true"
        className="animate-hero-backdrop pointer-events-none absolute inset-x-0 top-[76px] z-10 flex select-none justify-center overflow-hidden pb-16 sm:top-[74px] lg:top-[66px]"
      >
        <div className="w-full max-w-[1680px] px-2 text-center sm:px-3">
          <span className="portfolio-wordmark block origin-top font-display text-[19.5vw] leading-[0.82] font-normal tracking-[-0.02em] uppercase [transform:scaleY(1.26)] opacity-45 sm:text-[21.5vw] sm:opacity-80 lg:text-[min(22.6vw,22.5rem)] lg:[transform:scaleY(1.3)] lg:opacity-95">
            PORTFOLIO
          </span>
        </div>
      </div>

      {/* ========================================================
          LAYER 3: Center Portrait Cutout (Desktop / Tablet Overlay)
         ======================================================== */}
      <div className="animate-portrait-entrance pointer-events-none relative z-20 mx-auto mt-2 flex w-full max-w-[300px] justify-center sm:max-w-[390px] lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[80vh] lg:max-h-[710px] lg:max-w-none lg:items-end xl:h-[83vh] xl:max-h-[745px]">
        <div className="relative aspect-[1219/1290] w-full max-w-[300px] sm:max-w-[390px] lg:aspect-auto lg:h-full lg:w-[min(38vw,540px)] lg:max-w-none lg:translate-x-3 xl:w-[min(40vw,585px)] xl:translate-x-5 2xl:w-[min(41vw,615px)]">
          {/* Subtle Crimson Rim Halo Directly Behind Portrait Silhouette */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] top-[10%] bottom-[18%] rounded-full blur-[68px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(215, 26, 34, 0.36) 0%, rgba(125, 12, 18, 0.16) 54%, transparent 78%)",
            }}
          />

          {/* Subtle Left-Side Cinematic Red Rim Accent */}
          <div
            aria-hidden="true"
            className="absolute top-[36%] left-[10%] h-[40%] w-[26%] rounded-full blur-[46px]"
            style={{
              background:
                "radial-gradient(circle, rgba(235, 32, 48, 0.24) 0%, transparent 72%)",
            }}
          />

          {/* Original Portrait (Transparent Cutout) — object-fit: contain, never stretched */}
          <Image
            src={PORTFOLIO_DATA.portraitSrc}
            alt={PORTFOLIO_DATA.portraitAlt}
            fill
            priority
            sizes="(max-width: 640px) 300px, (max-width: 1024px) 390px, 615px"
            className="portrait-mask object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,0,0,0.88)]"
          />
        </div>
      </div>

      {/* Seamless Full-Width Hero Bottom Floor Blend (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-32 bg-gradient-to-t from-[#080609] via-[#080609]/65 to-transparent lg:block"
      />

      {/* ========================================================
          LAYER 4: Main Editorial Content Grid (Left & Right Columns)
         ======================================================== */}
      <div className="relative z-30 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-9 px-5 pt-2 pb-12 sm:px-8 sm:pb-14 md:grid-cols-2 md:items-start md:gap-8 lg:flex lg:min-h-[100svh] lg:items-end lg:justify-between lg:gap-0 lg:px-10 lg:pt-28 lg:pb-12 xl:px-12 xl:pb-16">
        {/* LEFT COLUMN — Identity, Intro, CTAs & Availability */}
        <div className="relative max-w-[440px] lg:max-w-[335px] xl:max-w-[385px]">
          {/* Soft dark radial legibility shield behind left text over PORTFOLIO letters */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-3xl opacity-85 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at 35% 45%, rgba(8, 6, 9, 0.88) 0%, rgba(8, 6, 9, 0.55) 55%, transparent 82%)",
            }}
          />

          {/* Script Greeting */}
          <p className="animate-hero-fade delay-100 font-script text-[2.45rem] leading-none text-white/95 drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)] sm:text-[2.95rem] lg:text-[3.15rem] xl:text-[3.35rem]">
            {PORTFOLIO_DATA.greeting}
          </p>

          {/* Bold Stacked Display Name */}
          <h1 className="animate-hero-fade delay-200 -mt-1.5 font-display text-[3.85rem] leading-[0.88] font-normal tracking-[0.015em] uppercase sm:text-[4.65rem] lg:text-[4.9rem] xl:text-[5.55rem]">
            <span className="block text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
              {PORTFOLIO_DATA.firstName}
            </span>
            <span className="block bg-gradient-to-b from-[#ff2e39] via-[#e21b24] to-[#b51119] bg-clip-text text-transparent drop-shadow-[0_6px_26px_rgba(220,30,38,0.35)]">
              {PORTFOLIO_DATA.lastName}
            </span>
          </h1>

          {/* Professional Title */}
          <p className="animate-hero-fade delay-300 mt-5 text-[11px] font-semibold tracking-[0.22em] text-[#ef233c] uppercase sm:text-xs">
            {PORTFOLIO_DATA.title}
          </p>

          {/* Short Introduction */}
          <p className="animate-hero-fade delay-300 mt-4 max-w-[335px] text-sm leading-relaxed text-[#bebbc4] xl:max-w-[360px] xl:text-[15px]">
            {PORTFOLIO_DATA.intro}
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="animate-hero-fade delay-400 mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#df1f28] to-[#b11119] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white shadow-[0_10px_28px_rgba(220,30,38,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#ef233c] hover:to-[#c8141e] hover:shadow-[0_12px_34px_rgba(220,30,38,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26] xl:gap-2.5 xl:px-6 xl:py-3 xl:text-sm"
            >
              <span>View My Projects</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dc1e26]/80 hover:bg-[#dc1e26]/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26] xl:px-6 xl:py-3 xl:text-sm"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Freelance Availability Indicator */}
          <div className="animate-hero-fade delay-500 mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium tracking-[0.18em] text-white/80 uppercase">
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="animate-status-ring absolute inline-flex h-full w-full rounded-full bg-[#ef233c]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ef233c]" />
              </span>
              <GlobeIcon className="h-3.5 w-3.5 text-[#ef233c]" />
              <span>{PORTFOLIO_DATA.availability}</span>
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN — Editorial Statement, Verifiable Stack, Projects & Socials */}
        <aside
          aria-label="Developer highlights and links"
          className="relative w-full max-w-[440px] md:mt-2 lg:mt-0 lg:w-[280px] lg:max-w-[290px] xl:w-[325px] xl:max-w-[330px]"
        >
          {/* Soft dark legibility backing for right column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-5 -z-10 rounded-3xl opacity-85 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at 55% 55%, rgba(8, 6, 9, 0.9) 0%, rgba(8, 6, 9, 0.55) 60%, transparent 85%)",
            }}
          />

          {/* Signature Editorial Statement (matching hero-reference.png) */}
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


          {/* Band 1: Core Technologies (Verifiable Real Stack) */}
          <div className="animate-hero-fade delay-400 mt-7 border-t border-white/[0.1] pt-5">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#ef233c] uppercase">
                Core Stack
              </h2>
              <span className="text-[11px] text-white/45">Full Stack &amp; C++</span>
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {PORTFOLIO_DATA.coreTechnologies.slice(0, 8).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.1] bg-white/[0.035] px-2.5 py-1.5 text-[11px] leading-none font-medium text-white/82 transition-colors hover:border-[#dc1e26]/55 hover:bg-white/[0.06] hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Band 2: Real Project Highlights */}
          <div className="animate-hero-fade delay-500 mt-6 border-t border-white/[0.1] pt-5">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#ef233c] uppercase">
              Featured Work
            </h2>
            <ul className="mt-3.5 space-y-3">
              {PORTFOLIO_DATA.featuredProjects.map((project) => (
                <li key={project.name} className="text-[13px]">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-lg py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-white/95 transition-colors group-hover:text-[#ef233c]">
                          {project.name}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#dc1e26]/35 bg-[#dc1e26]/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#ff5c67] transition-colors group-hover:border-[#ef233c] group-hover:bg-[#dc1e26]/20 group-hover:text-white">
                          <span>Live</span>
                          <ArrowUpRightIcon className="h-2.5 w-2.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-white/50">
                        {project.summary}
                      </p>
                    </a>
                  ) : (
                    <div className="py-0.5">
                      <p className="font-medium text-white/90">
                        {project.name}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-white/50">
                        {project.summary}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Band 3: Real Social Links & Location */}
          <div className="animate-hero-fade delay-600 mt-6 border-t border-white/[0.1] pt-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {PORTFOLIO_DATA.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.type === "email" ? undefined : "_blank"}
                    rel={
                      social.type === "email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={`${social.label} — ${PORTFOLIO_DATA.fullName}`}
                    title={social.label}
                    className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ef233c] hover:bg-[#dc1e26]/18 hover:text-white hover:shadow-[0_6px_18px_rgba(220,30,38,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26]"
                  >
                    {social.type === "github" && (
                      <GitHubIcon className="h-[18px] w-[18px]" />
                    )}
                    {social.type === "linkedin" && (
                      <LinkedInIcon className="h-[18px] w-[18px]" />
                    )}
                    {social.type === "email" && (
                      <MailIcon className="h-[18px] w-[18px]" />
                    )}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-1.5 text-right text-[11px] text-white/55">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#ef233c]/85" />
                <span>Safdarabad, PK</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Subtle Bottom Scroll Exploration Cue (Desktop) */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="animate-hero-fade delay-600 group absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] lg:flex"
      >
        <span className="font-mono text-[9px] tracking-[0.28em] text-[#A6A0A5] uppercase transition-colors group-hover:text-[#F5F2F2]">
          Scroll to Explore
        </span>
        <span
          aria-hidden="true"
          className="relative h-7 w-px overflow-hidden bg-white/15"
        >
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-full bg-[#E50920]" />
        </span>
      </a>
    </section>
  );
}
