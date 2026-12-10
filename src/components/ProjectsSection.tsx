"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { PORTFOLIO_DATA, type ShowcaseProject } from "@/data/portfolio";
import { ArrowRightIcon, GitHubIcon } from "./Icons";

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function getContinuousOffset(index: number, position: number, total: number) {
  let diff = mod(index - position, total);
  if (diff > total / 2) diff -= total;
  return diff;
}

/**
 * Returns up to two concise verified technology tags from the project's real stack.
 * The primary tag is always shown; the secondary tag fades in inline on the active row.
 */
function getSecondaryTechTag(project: ShowcaseProject): string | null {
  const primaryLower = project.primaryTag.toLowerCase();
  for (const tech of project.technologies) {
    const lower = tech.toLowerCase();
    if (lower === primaryLower || lower.includes(primaryLower)) continue;
    if (tech.length <= 11) return tech;
  }
  return null;
}

/**
 * Per-project focal viewport alignment for the smartphone preview screen,
 * using the actual desktop screenshots in public/images/projects/ without distortion.
 */
const PHONE_VIEWPORT_POSITION: Record<string, string> = {
  "workspace-manager-hackathon": "33% top",
  "american-lyceum-school": "72% center",
  "nexus-workspace": "28% top",
  "aura-store": "5% center",
  taskflow: "8% top",
  "redux-counter": "24% center",
  "student-management-api": "12% top",
};

const STEP_Y = 74;
const TRANSITION_DURATION = 0.48;
const TRANSITION_EASE = "power3.out";
const WHEEL_THRESHOLD = 36;
const WHEEL_COOLDOWN_MS = 220;

export function ProjectsSection() {
  const projects = PORTFOLIO_DATA.showcaseProjects;
  const total = projects.length;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [renderedIndex, setRenderedIndex] = useState(0);
  const [failedSlugs, setFailedSlugs] = useState<Record<string, boolean>>({});
  const [touchOverlayOpen, setTouchOverlayOpen] = useState(false);

  // Continuous damped wheel & synchronized dual-device layer refs
  const wheelContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeExtrasRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const laptopLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const phoneLayerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragLastYRef = useRef(0);
  const dragAccumulatedRef = useRef(0);
  const didDragRef = useRef(false);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const wheelCooldownRef = useRef(0);
  const wheelDeltaAccRef = useRef(0);
  const wheelLastEventRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const loadedIndicesRef = useRef<Set<number>>(new Set([0]));
  const pendingIndexRef = useRef<number | null>(null);
  const selectedIndexRef = useRef(0);
  const renderedIndexRef = useRef(0);
  const crossfadeTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotionRef = useRef(false);

  const selected = projects[selectedIndex] ?? projects[0];
  const totalLabel = String(total).padStart(2, "0");

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const normalizedNext = mod(nextIndex, total);
      const currentTarget = targetPosRef.current;
      const currentIdx = mod(Math.round(currentTarget), total);
      let delta = normalizedNext - currentIdx;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetPosRef.current = Math.round(currentTarget) + delta;
      selectedIndexRef.current = normalizedNext;
      setSelectedIndex(normalizedNext);
    },
    [total]
  );

  const stepProject = useCallback(
    (delta: number) => {
      const nextTarget = Math.round(targetPosRef.current) + delta;
      const normalizedNext = mod(nextTarget, total);
      targetPosRef.current = nextTarget;
      selectedIndexRef.current = normalizedNext;
      setSelectedIndex(normalizedNext);
    },
    [total]
  );

  // Paint curved wheel transforms directly on GPU without React re-renders
  const applyWheelGeometry = useCallback(
    (position: number) => {
      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const offset = getContinuousOffset(i, position, total);
        const absOffset = Math.abs(offset);

        if (absOffset > 3.25) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const yPos = offset * STEP_Y;
        const rotateDeg = offset * 4.2;
        const shiftX = Math.max(-18, 10 - absOffset * absOffset * 4.4);
        const scale = Math.max(0.88, 1 - absOffset * 0.036);
        const opacity =
          absOffset < 0.001
            ? 1
            : Math.max(0.18, Math.pow(Math.max(0, 1 - absOffset / 3.45), 1.45));

        el.style.transform = `translate3d(${shiftX.toFixed(2)}px, calc(-50% + ${yPos.toFixed(2)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = absOffset < 0.5 ? "20" : "10";
        el.style.pointerEvents = absOffset > 2.6 ? "none" : "auto";

        const extras = activeExtrasRefs.current[i];
        if (extras) {
          const focus = Math.max(0, 1 - absOffset * 2.3);
          extras.style.opacity = focus.toFixed(3);
          extras.style.transform = `scale(${(0.76 + focus * 0.24).toFixed(3)})`;
          extras.style.pointerEvents = focus > 0.65 ? "auto" : "none";
        }
      }

      if (glowRef.current) {
        const wave = Math.sin(position * 0.85) * 24;
        glowRef.current.style.transform = `translate3d(-50%, ${wave.toFixed(1)}px, 0)`;
      }
    },
    [total]
  );

  // Single exponentially damped GSAP ticker (sleeps at 0 work when settled)
  useEffect(() => {
    applyWheelGeometry(currentPosRef.current);

    const tick = (_time: number, deltaTime: number) => {
      const target = targetPosRef.current;
      const current = currentPosRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0008) {
        if (current !== target) {
          currentPosRef.current = target;
          applyWheelGeometry(target);
        }
        return;
      }

      if (reducedMotionRef.current) {
        currentPosRef.current = target;
        applyWheelGeometry(target);
        return;
      }

      const dt = Math.min(deltaTime, 40) / 1000;
      const damping = isDraggingRef.current ? 18 : 9.5;
      const alpha = 1 - Math.exp(-damping * dt);
      const next = current + diff * alpha;
      currentPosRef.current = next;
      applyWheelGeometry(next);
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [applyWheelGeometry]);

  // Initialize mounted laptop & smartphone preview layers once so GSAP owns crossfades cleanly
  useEffect(() => {
    for (let i = 0; i < total; i++) {
      const laptopEl = laptopLayerRefs.current[i];
      const phoneEl = phoneLayerRefs.current[i];
      const initial = {
        opacity: i === 0 ? 1 : 0,
        scale: 1,
        zIndex: i === 0 ? 20 : 1,
      };
      if (laptopEl) gsap.set(laptopEl, initial);
      if (phoneEl) gsap.set(phoneEl, initial);
    }
  }, [total]);

  // Coordinated dual-device crossfade (laptop + smartphone stay locked on one timeline)
  const triggerPreviewCrossfade = useCallback(
    (nextIdx: number) => {
      const prevIdx = renderedIndexRef.current;
      if (nextIdx === prevIdx) return;

      renderedIndexRef.current = nextIdx;
      setRenderedIndex(nextIdx);

      if (crossfadeTlRef.current) {
        crossfadeTlRef.current.kill();
        crossfadeTlRef.current = null;
      }

      const nextLaptop = laptopLayerRefs.current[nextIdx];
      const prevLaptop = laptopLayerRefs.current[prevIdx];
      const nextPhone = phoneLayerRefs.current[nextIdx];
      const prevPhone = phoneLayerRefs.current[prevIdx];

      for (let i = 0; i < total; i++) {
        if (i === nextIdx || i === prevIdx) continue;
        const l = laptopLayerRefs.current[i];
        const p = phoneLayerRefs.current[i];
        if (l) gsap.set(l, { opacity: 0, scale: 1, zIndex: 1 });
        if (p) gsap.set(p, { opacity: 0, scale: 1, zIndex: 1 });
      }

      if (reducedMotionRef.current || !nextLaptop) {
        if (nextLaptop) gsap.set(nextLaptop, { opacity: 1, scale: 1, zIndex: 20 });
        if (prevLaptop) gsap.set(prevLaptop, { opacity: 0, scale: 1, zIndex: 1 });
        if (nextPhone) gsap.set(nextPhone, { opacity: 1, scale: 1, zIndex: 20 });
        if (prevPhone) gsap.set(prevPhone, { opacity: 0, scale: 1, zIndex: 1 });
        return;
      }

      if (prevLaptop) gsap.set(prevLaptop, { opacity: 1, scale: 1, zIndex: 10 });
      if (prevPhone) gsap.set(prevPhone, { opacity: 1, scale: 1, zIndex: 10 });

      gsap.set(nextLaptop, { opacity: 0, scale: 1.024, zIndex: 20 });
      if (nextPhone) gsap.set(nextPhone, { opacity: 0, scale: 1.03, zIndex: 20 });

      const tl = gsap.timeline({
        onComplete: () => {
          if (prevLaptop) gsap.set(prevLaptop, { opacity: 0, scale: 1, zIndex: 1 });
          if (prevPhone) gsap.set(prevPhone, { opacity: 0, scale: 1, zIndex: 1 });
        },
      });

      tl.to(
        nextLaptop,
        {
          opacity: 1,
          scale: 1,
          duration: TRANSITION_DURATION,
          ease: TRANSITION_EASE,
        },
        0
      );

      if (nextPhone) {
        tl.to(
          nextPhone,
          {
            opacity: 1,
            scale: 1,
            duration: TRANSITION_DURATION,
            ease: TRANSITION_EASE,
          },
          0
        );
      }

      if (prevLaptop) {
        tl.to(
          prevLaptop,
          {
            scale: 0.988,
            duration: TRANSITION_DURATION,
            ease: TRANSITION_EASE,
          },
          0
        );
      }

      if (prevPhone) {
        tl.to(
          prevPhone,
          {
            scale: 0.985,
            duration: TRANSITION_DURATION,
            ease: TRANSITION_EASE,
          },
          0
        );
      }

      crossfadeTlRef.current = tl;
    },
    [total]
  );

  // Hold previous preview visible until target screenshot is ready (zero blank frames)
  useEffect(() => {
    if (selectedIndex === renderedIndexRef.current) {
      pendingIndexRef.current = null;
      return;
    }

    if (loadedIndicesRef.current.has(selectedIndex)) {
      pendingIndexRef.current = null;
      triggerPreviewCrossfade(selectedIndex);
    } else {
      pendingIndexRef.current = selectedIndex;
    }
  }, [selectedIndex, triggerPreviewCrossfade]);

  useEffect(() => {
    return () => {
      if (crossfadeTlRef.current) crossfadeTlRef.current.kill();
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, []);

  const handleImageReady = useCallback(
    (index: number) => {
      loadedIndicesRef.current.add(index);
      if (pendingIndexRef.current === index) {
        pendingIndexRef.current = null;
        triggerPreviewCrossfade(index);
      }
    },
    [triggerPreviewCrossfade]
  );

  const handleImageError = useCallback(
    (index: number, slug: string) => {
      loadedIndicesRef.current.add(index);
      setFailedSlugs((prev) => ({ ...prev, [slug]: true }));
      if (pendingIndexRef.current === index) {
        pendingIndexRef.current = null;
        triggerPreviewCrossfade(index);
      }
    },
    [triggerPreviewCrossfade]
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      stepProject(1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      stepProject(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goToIndex(total - 1);
    }
  };

  // Controlled non-passive wheel scrolling scoped strictly to the interactive left wheel
  useEffect(() => {
    const node = wheelContainerRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      // Only handle vertical wheel intent inside the wheel container
      if (event.deltaY === 0 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const now = performance.now();
      if (now - wheelLastEventRef.current > 240) {
        wheelDeltaAccRef.current = 0;
      }
      wheelLastEventRef.current = now;

      // Normalize line/page wheel modes so mouse wheels and trackpads feel consistent
      const normalizedDelta =
        event.deltaMode === 1
          ? event.deltaY * 32
          : event.deltaMode === 2
            ? event.deltaY * 320
            : event.deltaY;

      wheelDeltaAccRef.current += normalizedDelta;

      if (now - wheelCooldownRef.current < WHEEL_COOLDOWN_MS) return;
      if (Math.abs(wheelDeltaAccRef.current) < WHEEL_THRESHOLD) return;

      const direction = wheelDeltaAccRef.current > 0 ? 1 : -1;
      wheelDeltaAccRef.current = 0;
      wheelCooldownRef.current = now;
      stepProject(direction);
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
    };
  }, [stepProject]);

  // Smooth continuous pointer drag on the desktop project wheel
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    isDraggingRef.current = true;
    dragLastYRef.current = event.clientY;
    dragAccumulatedRef.current = 0;
    didDragRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dy = event.clientY - dragLastYRef.current;
    dragLastYRef.current = event.clientY;
    dragAccumulatedRef.current += Math.abs(dy);

    if (dragAccumulatedRef.current > 8) {
      didDragRef.current = true;
    }

    targetPosRef.current -= dy / STEP_Y;
    const nearestIdx = mod(Math.round(targetPosRef.current), total);
    if (nearestIdx !== selectedIndexRef.current) {
      selectedIndexRef.current = nearestIdx;
      setSelectedIndex(nearestIdx);
    }
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const snapped = Math.round(targetPosRef.current);
    const normalizedSnapped = mod(snapped, total);
    targetPosRef.current = snapped;
    selectedIndexRef.current = normalizedSnapped;
    setSelectedIndex(normalizedSnapped);

    if (didDragRef.current) {
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
  };

  const handleItemSelect = (index: number) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    goToIndex(index);
  };

  // Horizontal touch swipe on the preview card for mobile/tablet (never blocks vertical page scroll)
  const handlePreviewTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handlePreviewTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      stepProject(dx < 0 ? 1 : -1);
      setTouchOverlayOpen(false);
    }
  };

  const primaryActionHref = selected.liveUrl ?? selected.githubUrl;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
    >
      {/* Subtle Crimson Ambient Wash */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[22%] h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[150px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 32, 0.14) 0%, rgba(163, 13, 25, 0.04) 52%, rgba(8, 6, 9, 0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-center lg:gap-8 xl:gap-10">
          {/* ========================================================
              LEFT COLUMN — Consistent Editorial Project Wheel
             ======================================================== */}
          <div className="min-w-0">
            <h2
              id="projects-heading"
              className="font-mono text-xs font-medium tracking-[0.26em] text-[#E50920] uppercase"
            >
              Projects
            </h2>

            {/* Mobile & Tablet Touch-Friendly Project Selector (< lg) */}
            <div
              role="tablist"
              aria-label="Select a project"
              onKeyDown={handleKeyDown}
              className="mt-5 flex touch-pan-x gap-2.5 overflow-x-auto pb-2 lg:hidden"
            >
              {projects.map((project, index) => {
                const isActive = index === selectedIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    id={`mobile-tab-${project.slug}`}
                    aria-selected={isActive}
                    onClick={() => {
                      goToIndex(index);
                      setTouchOverlayOpen(false);
                    }}
                    className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs font-bold tracking-[-0.01em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                      isActive
                        ? "border-[#E50920] bg-[#E50920]/15 text-[#FFFFFF]"
                        : "border-white/12 bg-white/[0.02] text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                    }`}
                  >
                    <span>{project.name}</span>
                    <span className="font-mono text-[10px] font-medium opacity-75">
                      {project.primaryTag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Continuous Curved Vertical Project Wheel (lg+) */}
            <div
              ref={wheelContainerRef}
              role="tablist"
              aria-label="Projects wheel selector"
              aria-orientation="vertical"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative mt-4 hidden h-[470px] cursor-grab select-none overflow-hidden overscroll-contain focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] active:cursor-grabbing lg:block xl:h-[500px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
              }}
            >
              {projects.map((project, index) => {
                const isActive = index === selectedIndex;
                const actionUrl = project.liveUrl ?? project.githubUrl;
                const secondaryTag = getSecondaryTechTag(project);

                return (
                  <div
                    key={project.slug}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    style={{ transformOrigin: "left center" }}
                    className={`group absolute top-1/2 left-0 flex w-[calc(100%-16px)] -translate-y-1/2 flex-nowrap items-center gap-2.5 pr-1 will-change-transform ${
                      index === 0
                        ? "z-20 opacity-100"
                        : "z-10 pointer-events-none opacity-0"
                    }`}
                  >
                    <button
                      type="button"
                      role="tab"
                      id={`tab-${project.slug}`}
                      aria-selected={isActive}
                      aria-controls={`project-panel-${project.slug}`}
                      onClick={() => handleItemSelect(index)}
                      className="flex min-w-0 flex-nowrap items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      {/* Unified single-line display typography across all 7 titles */}
                      <span
                        data-project-title="true"
                        className={`truncate font-sans text-[20px] leading-[1.12] font-bold tracking-[-0.025em] whitespace-nowrap transition-colors duration-300 xl:text-[25px] ${
                          isActive
                            ? "text-[#FFFFFF]"
                            : "text-[#857F86] group-hover:text-[#CFC9CF]"
                        }`}
                      >
                        {project.name}
                      </span>

                      <span
                        className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] whitespace-nowrap transition-colors duration-300 ${
                          isActive
                            ? "border-white/30 bg-white/[0.08] text-[#FFFFFF]"
                            : "border-white/14 text-[#8D878E]"
                        }`}
                      >
                        {project.primaryTag}
                      </span>
                    </button>

                    {/* Active-only inline secondary tech badge + circular crimson arrow */}
                    <div
                      ref={(el) => {
                        activeExtrasRefs.current[index] = el;
                      }}
                      className="flex shrink-0 items-center gap-2 opacity-0 will-change-transform"
                    >
                      {secondaryTag && (
                        <span className="hidden shrink-0 items-center rounded-full border border-white/20 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[#D8D3D8] whitespace-nowrap xl:inline-flex">
                          {secondaryTag}
                        </span>
                      )}

                      {actionUrl ? (
                        <a
                          href={actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          aria-label={
                            project.liveUrl
                              ? `Open live preview of ${project.name}`
                              : `Open ${project.name} on GitHub`
                          }
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#FFFFFF] shadow-[0_6px_20px_rgba(229,9,32,0.45)] transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                        >
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#FFFFFF] shadow-[0_6px_20px_rgba(229,9,32,0.45)]"
                        >
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN — Dual-Device Studio Showcase + Hover Overlay
             ======================================================== */}
          <div
            id={`project-panel-${selected.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${selected.slug}`}
            className="min-w-0"
          >
            {/* Rounded Studio Preview Container (~20px border radius) */}
            <div
              data-preview-card="true"
              onClick={() => {
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  setTouchOverlayOpen((prev) => !prev);
                }
              }}
              onTouchStart={handlePreviewTouchStart}
              onTouchEnd={handlePreviewTouchEnd}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.11] bg-[#0B090D] shadow-[0_32px_90px_rgba(0,0,0,0.78)] transition-colors duration-300 hover:border-white/20"
            >
              {/* Atmospheric Studio Lighting & Grounded Surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 74% 62% at 45% 36%, rgba(255, 255, 255, 0.07) 0%, rgba(18, 14, 21, 0.55) 48%, rgba(8, 6, 9, 0.96) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 82% 20%, rgba(229, 9, 32, 0.13) 0%, rgba(229, 9, 32, 0) 50%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[25%] border-t border-white/[0.06] bg-gradient-to-b from-[#16131A]/90 via-[#0E0B11] to-[#080609]"
              />

              {/* Dual-Device Stage: Modern Laptop + Overlapping Smartphone */}
              <div className="relative h-full w-full">
                {/* Primary Device — Modern Laptop Mockup */}
                <div
                  data-device="laptop"
                  className="absolute top-[11%] left-[5.5%] z-10 w-[76.5%] sm:top-[10%] sm:left-[6%] sm:w-[76%]"
                >
                  {/* Laptop Display Lid */}
                  <div className="relative rounded-t-[10px] rounded-b-[3px] border border-white/[0.14] bg-gradient-to-b from-[#1B1A20] to-[#0D0C10] p-[4px] shadow-[0_24px_60px_rgba(0,0,0,0.88)] sm:rounded-t-[14px] sm:p-[7px]">
                    {/* Camera lens dot */}
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-[3px] block h-[3px] w-[3px] rounded-full bg-white/20 sm:mb-[4px] sm:h-[4px] sm:w-[4px]"
                    />

                    {/* Laptop 16:10 Screen Viewport */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#080609] ring-1 ring-white/[0.07] sm:rounded-[6px]">
                      {projects.map((project, index) => {
                        const isCurrent = index === renderedIndex;
                        const isFailed = Boolean(failedSlugs[project.slug]);

                        return (
                          <div
                            key={`laptop-${project.slug}`}
                            ref={(el) => {
                              laptopLayerRefs.current[index] = el;
                            }}
                            data-preview-layer="laptop"
                            aria-hidden={!isCurrent}
                            className={`absolute inset-0 will-change-transform ${
                              index === 0 ? "z-20 opacity-100" : "z-0 opacity-0"
                            }`}
                          >
                            {isFailed ? (
                              <div className="flex h-full w-full flex-col items-center justify-center bg-[#100D12] p-6 text-center">
                                <span className="font-mono text-[10px] tracking-[0.2em] text-[#E50920] uppercase">
                                  {project.category}
                                </span>
                                <p className="mt-1.5 font-sans text-lg font-bold text-[#FFFFFF]">
                                  {project.name}
                                </p>
                              </div>
                            ) : (
                              <Image
                                src={project.imageSrc}
                                alt={project.imageAlt}
                                fill
                                sizes="(max-width: 768px) 80vw, 560px"
                                loading="eager"
                                priority={index <= 1}
                                onLoad={() => handleImageReady(index)}
                                onError={() =>
                                  handleImageError(index, project.slug)
                                }
                                className="object-cover object-top"
                              />
                            )}
                          </div>
                        );
                      })}

                      {/* Subtle studio glass sheen */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/[0.015] to-white/[0.045]"
                      />
                    </div>
                  </div>

                  {/* Laptop Metallic Chassis Base */}
                  <div className="relative mx-auto h-[8px] w-[108%] -translate-x-[3.7%] rounded-b-[9px] border-t border-white/[0.18] bg-gradient-to-b from-[#2E2C34] via-[#1C1A22] to-[#0E0D12] shadow-[0_14px_28px_rgba(0,0,0,0.9)] sm:h-[11px] sm:rounded-b-[12px]">
                    <span
                      aria-hidden="true"
                      className="mx-auto block h-[2px] w-10 rounded-b-full bg-white/[0.18] sm:h-[3px] sm:w-14"
                    />
                  </div>
                  {/* Grounded contact shadow */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-[-2px] h-[10px] w-[96%] rounded-full bg-black/80 blur-[10px]"
                  />
                </div>

                {/* Secondary Device — Overlapping Smartphone Mockup on the Right */}
                <div
                  data-device="smartphone"
                  className="absolute right-[5%] bottom-[10.5%] z-20 w-[22.5%] sm:right-[5.5%] sm:bottom-[10%] sm:w-[22%]"
                >
                  <div className="relative rounded-[16px] border border-white/[0.2] bg-gradient-to-b from-[#201E26] via-[#0F0E13] to-[#0A090D] p-[3.5px] shadow-[-14px_16px_38px_rgba(0,0,0,0.88),0_18px_36px_rgba(0,0,0,0.9)] sm:rounded-[23px] sm:p-[5px]">
                    {/* Side hardware accents */}
                    <span
                      aria-hidden="true"
                      className="absolute top-[22%] -right-[2px] h-[12%] w-[2px] rounded-r-sm bg-white/20"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-[19%] -left-[2px] h-[9%] w-[2px] rounded-l-sm bg-white/18"
                    />

                    {/* Smartphone Screen Viewport */}
                    <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[13px] bg-[#080609] ring-1 ring-white/[0.08] sm:rounded-[18px]">
                      {/* Dynamic Island pill */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[5px] left-1/2 z-30 h-[5px] w-[32%] -translate-x-1/2 rounded-full bg-[#070609] ring-1 ring-white/[0.06] sm:top-[7px] sm:h-[7px]"
                      />

                      {projects.map((project, index) => {
                        const isCurrent = index === renderedIndex;
                        const isFailed = Boolean(failedSlugs[project.slug]);
                        const objectPosition =
                          PHONE_VIEWPORT_POSITION[project.slug] ?? "center top";

                        return (
                          <div
                            key={`phone-${project.slug}`}
                            ref={(el) => {
                              phoneLayerRefs.current[index] = el;
                            }}
                            data-preview-layer="smartphone"
                            aria-hidden={!isCurrent}
                            className={`absolute inset-0 will-change-transform ${
                              index === 0 ? "z-20 opacity-100" : "z-0 opacity-0"
                            }`}
                          >
                            {isFailed ? (
                              <div className="flex h-full w-full items-center justify-center bg-[#100D12] p-2 text-center">
                                <span className="font-mono text-[8px] text-[#A6A0A5]">
                                  {project.primaryTag}
                                </span>
                              </div>
                            ) : (
                              <Image
                                src={project.imageSrc}
                                alt={`${project.name} viewport preview`}
                                fill
                                sizes="(max-width: 768px) 30vw, 240px"
                                loading="eager"
                                priority={index <= 1}
                                style={{ objectPosition }}
                                className="object-cover"
                              />
                            )}
                          </div>
                        );
                      })}

                      {/* Subtle screen reflection + home indicator */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[4px] left-1/2 z-30 h-[2px] w-[34%] -translate-x-1/2 rounded-full bg-white/35 sm:bottom-[6px] sm:h-[2.5px]"
                      />
                    </div>
                  </div>
                  {/* Grounded smartphone shadow */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-[-2px] h-[8px] w-[82%] rounded-full bg-black/85 blur-[8px]"
                  />
                </div>
              </div>

              {/* Hover-Only Details Overlay INSIDE the Preview Card (Hidden by Default) */}
              <div
                data-preview-overlay="true"
                className={`absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end bg-[#080609]/92 px-4 pt-6 pb-4 backdrop-blur-[2px] transition-[opacity,transform] duration-300 ease-out sm:inset-0 sm:bg-transparent sm:bg-gradient-to-t sm:from-[#080609]/96 sm:via-[#080609]/74 sm:via-[40%] sm:to-transparent sm:px-6 sm:pt-20 sm:pb-5 sm:backdrop-blur-none ${
                  touchOverlayOpen
                    ? "pointer-events-auto translate-y-0 opacity-100 lg:pointer-events-none lg:translate-y-3 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                    : "pointer-events-none translate-y-3 opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
                  <div className="max-w-[440px]">
                    <h3 className="font-sans text-base font-bold tracking-[-0.02em] text-[#FFFFFF] sm:text-xl">
                      {selected.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D4CED3] sm:text-[13px]">
                      {selected.overview}
                    </p>
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 flex-wrap items-center gap-2"
                  >
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E50920] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] shadow-[0_8px_22px_rgba(229,9,32,0.4)] transition-colors duration-200 hover:bg-[#ff1b32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
                      >
                        <span>Live Preview</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${selected.name} on GitHub`}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                          selected.liveUrl
                            ? "border border-white/25 bg-[#080609]/80 text-[#F5F2F2] backdrop-blur-sm hover:border-white/60 hover:bg-[#080609]"
                            : "bg-[#E50920] font-semibold text-[#FFFFFF] shadow-[0_8px_22px_rgba(229,9,32,0.35)] hover:bg-[#ff1b32]"
                        }`}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        {!selected.liveUrl && (
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        )}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Counter & Exploration Strip Below the Card */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#A6A0A5]">
              <span data-project-counter="true">
                <span className="text-[#FFFFFF]">{selected.number}</span> /{" "}
                {totalLabel}
              </span>

              <span className="hidden text-[#A6A0A5]/75 lg:inline">
                Scroll or drag to explore
              </span>

              {/* Deliberate touch-accessible controls on Mobile & Tablet (< lg) */}
              <div className="flex items-center gap-3.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => setTouchOverlayOpen((prev) => !prev)}
                  className="text-[11px] font-medium text-[#F5F2F2]/85 underline underline-offset-4"
                >
                  {touchOverlayOpen ? "Hide Details" : "Details"}
                </button>

                {primaryActionHref && (
                  <a
                    href={primaryActionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E50920]"
                  >
                    <span>{selected.liveUrl ? "Live Preview" : "GitHub"}</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
