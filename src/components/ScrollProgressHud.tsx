"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ScrollProgressHud() {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navItems.map((item) =>
      item.href.replace("#", "")
    );

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);

      const triggerPoint = scrollTop + window.innerHeight * 0.42;
      let current = 0;

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= triggerPoint) {
          current = i;
        }
      }

      setActiveIndex(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const currentChapter = PORTFOLIO_DATA.navItems[activeIndex] ?? PORTFOLIO_DATA.navItems[0];
  const totalChapters = String(PORTFOLIO_DATA.navItems.length).padStart(3, "0");

  return (
    <>
      {/* Top Hairline Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.04]"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#A30D19] via-[#E50920] to-[#ff4d5a] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Right-Edge Editorial Chapter Indicator (Desktop 2XL / XL) */}
      <aside
        aria-label="Section progress indicator"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex"
      >
        <div className="font-mono text-[10px] tracking-[0.22em] text-[#A6A0A5]">
          <span className="text-[#F5F2F2]">{currentChapter.chapter}</span>
          <span className="mx-1 text-white/30">/</span>
          <span>{totalChapters}</span>
        </div>

        <nav aria-label="Chapter quick navigation" className="flex flex-col items-end gap-2.5">
          {PORTFOLIO_DATA.navItems.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-label={`Jump to ${item.label} (${item.chapter})`}
                className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
              >
                <span
                  className={`font-mono text-[9px] tracking-[0.2em] uppercase transition-all duration-300 ${
                    isActive
                      ? "translate-x-0 text-[#F5F2F2] opacity-100"
                      : "translate-x-1 text-[#A6A0A5] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[#E50920] shadow-[0_0_10px_rgba(229,9,32,0.8)]"
                      : "w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60"
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
