"use client";

import { useState, type FormEvent } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";
import { HairlineRule, Reveal } from "./Reveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resolvedSubject =
      subject.trim() ||
      (name.trim() ? `Project Inquiry from ${name.trim()}` : "Project Inquiry");
    const bodyLines = [
      name.trim() ? `Hi Usman,\n\nMy name is ${name.trim()}.` : "Hi Usman,",
      "",
      message.trim() || "I would love to discuss a web development project with you.",
    ];
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoUrl;
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] pt-24 pb-12 sm:pt-32 lg:pt-40"
    >
      {/* Restrained crimson horizon glow at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 50% 100%, rgba(163, 13, 25, 0.24) 0%, rgba(8, 6, 9, 0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Chapter Header */}
        <Reveal direction="up">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#A6A0A5] uppercase">
              INITIATE A CONVERSATION · NO. 06
            </span>
            <span className="font-mono text-[11px] tracking-[0.24em] text-[#A6A0A5]">
              <span className="text-[#F5F2F2]">006</span> / 006
            </span>
          </div>
          <HairlineRule />
        </Reveal>

        {/* Closing Monumental Headline */}
        <div className="mt-14 lg:mt-20">
          <Reveal direction="up" delay={60}>
            <h2
              id="contact-heading"
              className="font-display text-[3.25rem] leading-[0.88] font-normal tracking-[0.01em] text-[#F5F2F2] uppercase sm:text-[5rem] lg:text-[6.25rem] xl:text-[7rem]"
            >
              <span className="block">LET&apos;S BUILD</span>
              <span className="mt-1 block">
                <span className="text-[#E50920]">SOMETHING</span>{" "}
                <span className="font-editorial font-normal tracking-normal text-[#F5F2F2] lowercase italic">
                  great.
                </span>
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Contact Grid: Direct Email Composer + Editorial Contact Directory */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Left: Functional Email Action Form */}
          <div className="lg:col-span-6">
            <Reveal direction="up" delay={120}>
              <p className="max-w-[500px] text-[15px] leading-relaxed text-[#A6A0A5] sm:text-base">
                Have a project in mind, a freelance collaboration, or a web
                engineering role to discuss? Compose a message below to open a
                pre-filled email directly, or reach out via any channel on the
                right.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="mt-2 w-full border border-white/12 bg-[#100B0D] px-4 py-3 text-sm text-[#F5F2F2] placeholder:text-white/25 transition-colors focus:border-[#E50920] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Freelance Website Project"
                      className="mt-2 w-full border border-white/12 bg-[#100B0D] px-4 py-3 text-sm text-[#F5F2F2] placeholder:text-white/25 transition-colors focus:border-[#E50920] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase"
                  >
                    Project Brief / Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or ideas..."
                    className="mt-2 w-full resize-none border border-white/12 bg-[#100B0D] px-4 py-3 text-sm leading-relaxed text-[#F5F2F2] placeholder:text-white/25 transition-colors focus:border-[#E50920] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 bg-[#E50920] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F5F2F2] uppercase transition-all duration-300 hover:bg-[#ff1b32] hover:shadow-[0_10px_28px_rgba(229,9,32,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Send Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.02] px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#F5F2F2]/90 uppercase transition-colors hover:border-[#E50920]/70 hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-[#E50920]" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>

          {/* Right: Editorial Contact Directory */}
          <div className="lg:col-span-6">
            <Reveal direction="up" delay={180}>
              <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
                {/* Email Row */}
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/12 bg-[#100B0D] text-[#E50920] transition-colors group-hover:border-[#E50920]">
                      <MailIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase">
                        Direct Email
                      </p>
                      <p className="mt-1 text-base font-medium text-[#F5F2F2] transition-colors group-hover:text-[#E50920] sm:text-lg">
                        {PORTFOLIO_DATA.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#A6A0A5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2F2]" />
                </a>

                {/* GitHub Row */}
                <a
                  href="https://github.com/Usman-CyberCode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/12 bg-[#100B0D] text-[#F5F2F2] transition-colors group-hover:border-[#E50920] group-hover:text-[#E50920]">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase">
                        GitHub
                      </p>
                      <p className="mt-1 text-base font-medium text-[#F5F2F2] transition-colors group-hover:text-[#E50920] sm:text-lg">
                        github.com/Usman-CyberCode
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#A6A0A5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2F2]" />
                </a>

                {/* LinkedIn Row */}
                <a
                  href="https://www.linkedin.com/in/muhammad-usman-tahir-a49710230"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/12 bg-[#100B0D] text-[#F5F2F2] transition-colors group-hover:border-[#E50920] group-hover:text-[#E50920]">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase">
                        LinkedIn
                      </p>
                      <p className="mt-1 text-base font-medium text-[#F5F2F2] transition-colors group-hover:text-[#E50920] sm:text-lg">
                        {PORTFOLIO_DATA.fullName}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#A6A0A5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2F2]" />
                </a>

                {/* Location & Freelance Status Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-6">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/12 bg-[#100B0D] text-[#E50920]">
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5] uppercase">
                        Location
                      </p>
                      <p className="mt-1 text-base font-medium text-[#F5F2F2]">
                        {PORTFOLIO_DATA.location}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 border border-[#E50920]/35 bg-[#E50920]/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F5F2F2] uppercase">
                    <GlobeIcon className="h-3 w-3 text-[#E50920]" />
                    <span>Freelance Open</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Minimalist Editorial Footer Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <div className="flex items-center gap-2 text-sm font-medium text-[#F5F2F2]/90">
            <span className="font-mono text-xs text-[#E50920]">&lt;/&gt;</span>
            <span>{PORTFOLIO_DATA.fullName}</span>
          </div>

          <p className="font-mono text-[11px] tracking-[0.14em] text-[#A6A0A5]">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.brandName}. Crafted with Next.js &amp; TypeScript.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#A6A0A5] uppercase transition-colors hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
          >
            <span>Back to Top</span>
            <ArrowUpIcon className="h-3.5 w-3.5 text-[#E50920] transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
