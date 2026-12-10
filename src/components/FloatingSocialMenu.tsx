"use client";

import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
} from "./Icons";

/**
 * Quarter-circle radial offsets (px) expanding up and to the left
 * from the bottom-right circular FAB.
 */
const RADIAL_OFFSETS = [
  { x: 0, y: -76 }, // Top (90 deg)
  { x: -55, y: -55 }, // Diagonal (135 deg)
  { x: -76, y: 0 }, // Left (180 deg)
] as const;

export function FloatingSocialMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      data-floating-social-menu="true"
      className="fixed right-6 bottom-6 z-50 hidden md:flex lg:right-7 lg:bottom-7"
    >
      {/* Radial Expandable Social Action Buttons (Centered on FAB) */}
      <div
        id="floating-social-menu-items"
        role="group"
        aria-label="Social links"
        aria-hidden={!open}
        className="pointer-events-none absolute inset-0"
      >
        {PORTFOLIO_DATA.socialLinks.map((social, index) => {
          const offset = RADIAL_OFFSETS[index] ?? { x: 0, y: -(index + 1) * 60 };
          const delayMs = open ? index * 45 : (2 - index) * 30;

          return (
            <a
              key={social.label}
              href={social.href}
              target={social.type === "email" ? undefined : "_blank"}
              rel={social.type === "email" ? undefined : "noopener noreferrer"}
              tabIndex={open ? 0 : -1}
              aria-label={`${social.label} — ${PORTFOLIO_DATA.fullName}`}
              title={social.label}
              onClick={() => setOpen(false)}
              style={{
                transform: open
                  ? `translate3d(${offset.x}px, ${offset.y}px, 0) scale(1)`
                  : "translate3d(0px, 0px, 0) scale(0.5)",
                transitionDelay: `${delayMs}ms`,
              }}
              className={`group absolute top-1/2 left-1/2 -mt-[22px] -ml-[22px] inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#080609] shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-[transform,opacity,background-color,color] duration-300 ease-out hover:bg-[#E50920] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E50920] ${
                open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {social.type === "github" && (
                <GitHubIcon className="h-[19px] w-[19px]" />
              )}
              {social.type === "linkedin" && (
                <LinkedInIcon className="h-[19px] w-[19px]" />
              )}
              {social.type === "email" && (
                <MailIcon className="h-[19px] w-[19px]" />
              )}
            </a>
          );
        })}
      </div>

      {/* Main Circular Toggle FAB */}
      <button
        type="button"
        data-floating-social-trigger="true"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="floating-social-menu-items"
        aria-label={open ? "Close social menu" : "Open social menu"}
        className="relative inline-flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-[#E50920] text-[#FFFFFF] shadow-[0_10px_28px_rgba(229,9,32,0.5)] transition-all duration-300 hover:scale-105 hover:bg-[#ff1b32] hover:shadow-[0_12px_34px_rgba(229,9,32,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
      >
        <span
          className={`absolute transition-all duration-300 ${
            open
              ? "rotate-90 scale-75 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          }`}
        >
          <MenuIcon className="h-5 w-5" />
        </span>
        <span
          className={`absolute transition-all duration-300 ${
            open
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-75 opacity-0"
          }`}
        >
          <CloseIcon className="h-5 w-5" />
        </span>
      </button>
    </div>
  );
}
