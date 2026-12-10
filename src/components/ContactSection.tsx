"use client";

import { useState, type FormEvent } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  ArrowRightIcon,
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
    const body = [
      name.trim() ? `Hi Usman,\n\nMy name is ${name.trim()}.` : "Hi Usman,",
      "",
      message.trim() || "I would love to collaborate on a project.",
    ].join("\n");

    window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] pt-24 pb-10 text-[#F5F2F2] sm:pt-32"
    >
      {/* Subtle Crimson Horizon Glow Rising From Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 72% at 50% 100%, rgba(229, 9, 32, 0.2) 0%, rgba(163, 13, 25, 0.08) 45%, rgba(8, 6, 9, 0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Centered Luxury Finale Display */}
        <div className="mx-auto max-w-[1060px] text-center">
          <p
            data-gsap="reveal"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] text-[#A6A0A5] uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E50920]" />
            <span>06 — Final Scene · Available for Freelance</span>
          </p>

          <h2
            id="contact-heading"
            className="mt-5 font-display text-[3.3rem] leading-[0.88] font-normal tracking-[0.015em] text-[#F5F2F2] uppercase sm:text-[5.25rem] lg:text-[6.75rem] xl:text-[7.5rem]"
          >
            <span className="block overflow-hidden">
              <span data-gsap="mask-line" className="block">
                LET&apos;S BUILD
              </span>
            </span>
            <span className="mt-1 block overflow-hidden px-3 pb-5 -mb-4">
              <span
                data-gsap="mask-line"
                className="inline-flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-5"
              >
                <span className="text-[#E50920]">SOMETHING</span>
                <span className="pr-2 font-editorial font-normal tracking-normal text-[#F5F2F2] lowercase italic">
                  great.
                </span>
              </span>
            </span>
          </h2>
        </div>

        {/* Distinct Two-Panel Closing Stage */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Left Panel: Luxury Atelier Underline Form */}
          <div
            data-gsap="reveal"
            className="border border-white/10 bg-[#0D0A0F]/90 p-7 backdrop-blur-sm sm:p-10 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#E50920] uppercase">
                Direct Inquiry
              </span>
              <span className="font-mono text-[10px] text-[#A6A0A5]">
                Opens Email Client
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border-b border-white/18 bg-transparent py-2.5 text-[15px] text-[#F5F2F2] placeholder:text-white/25 transition-colors focus:border-[#E50920] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Web app, website, or inquiry"
                    className="mt-2 w-full border-b border-white/18 bg-transparent py-2.5 text-[15px] text-[#F5F2F2] placeholder:text-white/25 transition-colors focus:border-[#E50920] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me briefly about your project..."
                  className="mt-2 w-full resize-none border-b border-white/18 bg-transparent py-2.5 text-[15px] leading-relaxed text-[#F5F2F2] placeholder:text-white/25 transition-colors focus:border-[#E50920] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 bg-[#E50920] px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F5F2F2] uppercase transition-all duration-300 hover:bg-[#ff1b32] hover:shadow-[0_10px_28px_rgba(229,9,32,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                >
                  <span>Send Message</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-white/15 px-5 py-3.5 font-mono text-[11px] tracking-[0.18em] text-[#F5F2F2]/90 uppercase transition-colors hover:border-[#E50920] hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-[#E50920]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Panel: Separate Contact Information Dossier */}
          <div
            data-gsap="reveal"
            data-delay="0.1"
            className="flex flex-col justify-between border border-white/10 bg-[#141013] p-7 sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#E50920] uppercase">
                Contact Information
              </p>

              <div className="mt-6 space-y-6">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="group block border-b border-white/10 pb-5"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                    Email
                  </span>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="break-all text-lg font-medium text-[#F5F2F2] transition-colors group-hover:text-[#E50920]">
                      {PORTFOLIO_DATA.email}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#A6A0A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F2F2]" />
                  </div>
                </a>

                <div className="border-b border-white/10 pb-5">
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                    Location
                  </span>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#F5F2F2]">
                    <MapPinIcon className="h-4 w-4 text-[#E50920]" />
                    <span>{PORTFOLIO_DATA.location}</span>
                  </p>
                </div>

                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#A6A0A5] uppercase">
                    Availability
                  </span>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F5F2F2]/85">
                    <GlobeIcon className="h-4 w-4 text-[#E50920]" />
                    <span>{PORTFOLIO_DATA.availability}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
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
                    className="group inline-flex items-center gap-2.5 border border-white/14 bg-[#080609]/80 px-4 py-2.5 text-xs font-medium text-[#F5F2F2]/85 transition-all duration-300 hover:border-[#E50920] hover:text-[#F5F2F2]"
                  >
                    {social.type === "github" && (
                      <GitHubIcon className="h-4 w-4 text-[#E50920]" />
                    )}
                    {social.type === "linkedin" && (
                      <LinkedInIcon className="h-4 w-4 text-[#E50920]" />
                    )}
                    {social.type === "email" && (
                      <MailIcon className="h-4 w-4 text-[#E50920]" />
                    )}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Luxury Footer Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 sm:flex-row">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#A6A0A5]">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.fullName}
          </span>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#A6A0A5] uppercase transition-colors hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
          >
            <span>Back to Top</span>
            <ArrowUpIcon className="h-3.5 w-3.5 text-[#E50920] transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
