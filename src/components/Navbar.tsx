"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
} from "./Icons";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navItems.map((item) =>
      item.href.replace("#", "")
    );

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const triggerPoint = y + window.innerHeight * 0.4;
      let currentHref = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerPoint) {
          currentHref = `#${id}`;
        }
      }
      setActiveHref(currentHref);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full max-w-full transition-all duration-300 ${isScrolled
          ? "border-b border-white/[0.08] bg-[#080609]/85 py-3.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
          : "bg-gradient-to-b from-[#080609]/90 via-[#080609]/40 to-transparent py-4 sm:py-5"
          }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="group inline-flex items-center gap-2 rounded-md text-base font-semibold tracking-tight text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26]"
          >
            <span className="tracking-wide text-white/95 transition-colors group-hover:text-white">
              DevArc
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center md:flex md:gap-4 lg:gap-7">
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`group relative py-1 text-[13px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26] ${isActive
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                      }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[#ef233c] transition-transform duration-300 ${isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                        }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA Button */}
          <div className="hidden items-center md:flex">
            <a
              href="#contact"
              onClick={() => handleNavClick("#contact")}
              className="group inline-flex items-center gap-2 rounded-full border border-[#dc1e26]/70 bg-[#dc1e26]/15 px-5 py-2 text-[13px] font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ef233c] hover:bg-[#dc1e26] hover:shadow-[0_6px_24px_rgba(220,30,38,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#dc1e26] text-white shadow-[0_6px_20px_rgba(220,30,38,0.45)] transition-transform duration-200 hover:scale-105 hover:bg-[#ef233c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc1e26] md:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Overlay & Slide-over Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300 md:hidden ${mobileOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer Panel */}
        <div
          className={`absolute top-0 right-0 flex h-full w-[min(84vw,320px)] flex-col justify-between border-l border-white/10 bg-[#0c080e] p-6 shadow-2xl transition-transform duration-300 ease-out ${mobileOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <a
                href="#home"
                onClick={() => handleNavClick("#home")}
                className="inline-flex items-center gap-2 text-base font-semibold text-white"
              >
                <span className="font-mono text-sm text-[#ef233c]">
                  &lt;/&gt;
                </span>
                <span>{PORTFOLIO_DATA.brandName}</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#dc1e26] hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <ul className="mt-6 flex flex-col gap-2">
              {PORTFOLIO_DATA.navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-[0.1em] uppercase transition-colors ${isActive
                        ? "bg-[#dc1e26]/15 text-white border border-[#dc1e26]/40"
                        : "text-white/75 hover:bg-white/[0.04] hover:text-white"
                        }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-[#ef233c]" : "bg-white/20"
                          }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact"
              onClick={() => handleNavClick("#contact")}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#dc1e26] to-[#b01119] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(220,30,38,0.35)] transition-transform active:scale-[0.98]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>

          {/* Drawer Footer Social Links */}
          <div className="border-t border-white/10 pt-5">
            <p className="text-[11px] font-medium tracking-[0.18em] text-white/45 uppercase">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-3">
              {PORTFOLIO_DATA.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.type === "email" ? undefined : "_blank"}
                  rel={link.type === "email" ? undefined : "noopener noreferrer"}
                  aria-label={link.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition-colors hover:border-[#dc1e26] hover:bg-[#dc1e26]/15 hover:text-white"
                >
                  {link.type === "github" && <GitHubIcon className="h-4 w-4" />}
                  {link.type === "linkedin" && (
                    <LinkedInIcon className="h-4 w-4" />
                  )}
                  {link.type === "email" && <MailIcon className="h-4 w-4" />}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
