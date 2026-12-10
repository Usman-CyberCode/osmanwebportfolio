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
import { PORTFOLIO_DATA } from "@/data/portfolio";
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
 * Shorter single-line display labels for the rotating left wheel only.
 * Complete original project names from portfolio.ts are preserved everywhere
 * in the hover overlay, details, aria-labels, and alt text.
 */
const WHEEL_DISPLAY_TITLES: Record<string, string> = {
  "workspace-manager-hackathon": "Workspace Manager",
  "american-lyceum-school": "American Lyceum",
  "nexus-workspace": "Nexus Workspace",
  "aura-store": "Aura Store",
  taskflow: "TaskFlow",
  "redux-counter": "Redux Counter",
  "student-management-api": "Student API",
};

/**
 * Authentic 390x844 (@2x) mobile-responsive captures from live deployments.
 * Projects without a live deployment or dedicated mobile capture intentionally
 * render a clean desktop-only studio scene without cropping desktop screenshots.
 */
const VERIFIED_MOBILE_SCREENSHOTS: Partial<Record<string, string>> = {
  "workspace-manager-hackathon": "/images/projects/workspace-manager-mobile.png",
  "american-lyceum-school": "/images/projects/american-lyceum-mobile.png",
};

/**
 * Restrained per-project atmospheric studio lighting tints harmonizing each
 * project's real UI palette with DevArc's obsidian studio aesthetic.
 */
const SCENE_AMBIENT_GLOW: Record<string, string> = {
  "workspace-manager-hackathon":
    "radial-gradient(ellipse 75% 62% at 52% 34%, rgba(79, 130, 255, 0.16) 0%, rgba(28, 32, 48, 0.35) 50%, rgba(8, 6, 9, 0.96) 100%)",
  "american-lyceum-school":
    "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(212, 168, 72, 0.17) 0%, rgba(24, 34, 62, 0.42) 50%, rgba(8, 6, 9, 0.96) 100%)",
  "nexus-workspace":
    "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(112, 138, 255, 0.15) 0%, rgba(18, 20, 34, 0.45) 50%, rgba(8, 6, 9, 0.96) 100%)",
  "aura-store":
    "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(229, 9, 32, 0.18) 0%, rgba(30, 12, 16, 0.46) 50%, rgba(8, 6, 9, 0.96) 100%)",
  taskflow:
    "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(229, 9, 32, 0.14) 0%, rgba(24, 15, 20, 0.45) 50%, rgba(8, 6, 9, 0.96) 100%)",
  "redux-counter":
    "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(215, 212, 224, 0.14) 0%, rgba(24, 22, 30, 0.45) 50%, rgba(8, 6, 9, 0.96) 100%)",
  "student-management-api":
    "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(229, 9, 32, 0.15) 0%, rgba(24, 14, 22, 0.45) 50%, rgba(8, 6, 9, 0.96) 100%)",
};

const STEP_Y = 76;
const WHEEL_THRESHOLD = 32;
const WHEEL_COOLDOWN_MS = 165;

export function ProjectsSection() {
  const projects = PORTFOLIO_DATA.showcaseProjects;
  const total = projects.length;

  // Single visual-center-locked active index (drives title highlight, counter, overlay & scene)
  const [activeIndex, setActiveIndex] = useState(0);
  const [renderedIndex, setRenderedIndex] = useState(0);
  const [failedSlugs, setFailedSlugs] = useState<Record<string, boolean>>({});
  const [touchOverlayOpen, setTouchOverlayOpen] = useState(false);

  // GPU-composited refs (zero React re-renders per ticker frame)
  const wheelContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const arrowRefs = useRef<(HTMLElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const sceneLayerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const activeVisualRef = useRef(0);
  const renderedIndexRef = useRef(0);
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
  const crossfadeTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotionRef = useRef(false);

  const activeProject = projects[activeIndex] ?? projects[0];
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

  const syncVisualActive = useCallback(
    (position: number) => {
      const visualIdx = mod(Math.round(position), total);
      if (visualIdx !== activeVisualRef.current) {
        activeVisualRef.current = visualIdx;
        setActiveIndex(visualIdx);
      }
    },
    [total]
  );

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const normalizedNext = mod(nextIndex, total);
      const currentTarget = targetPosRef.current;
      const currentIdx = mod(Math.round(currentTarget), total);
      let delta = normalizedNext - currentIdx;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetPosRef.current = Math.round(currentTarget) + delta;

      if (reducedMotionRef.current) {
        currentPosRef.current = targetPosRef.current;
        syncVisualActive(currentPosRef.current);
      }
    },
    [total, syncVisualActive]
  );

  const stepProject = useCallback(
    (delta: number) => {
      targetPosRef.current = Math.round(targetPosRef.current) + delta;
      if (reducedMotionRef.current) {
        currentPosRef.current = targetPosRef.current;
        syncVisualActive(currentPosRef.current);
      }
    },
    [syncVisualActive]
  );

  /**
   * Paints constant-stride circular drum geometry directly on GPU.
   * All 7 single-line titles share one uniform stride so 6–7 tilted items
   * sweep visibly through the wheel just like the reference recording.
   */
  const applyWheelGeometry = useCallback(
    (position: number) => {
      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const offset = getContinuousOffset(i, position, total);
        const absOffset = Math.abs(offset);

        if (absOffset > 3.35) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const yPos = offset * STEP_Y;
        const rotateDeg = offset * 5.8;
        const shiftX = Math.max(-22, 16 - absOffset * absOffset * 5.2);
        const scale = Math.max(0.84, 1 - absOffset * 0.048);
        const opacity =
          absOffset < 0.001
            ? 1
            : Math.max(0.14, Math.pow(Math.max(0, 1 - absOffset / 3.45), 1.35));

        el.style.transform = `translate3d(${shiftX.toFixed(2)}px, calc(-50% + ${yPos.toFixed(2)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = absOffset < 0.5 ? "20" : "10";
        el.style.pointerEvents = absOffset > 2.6 ? "none" : "auto";

        const arrow = arrowRefs.current[i];
        if (arrow) {
          const focus = Math.max(0, 1 - absOffset * 2.4);
          arrow.style.opacity = focus.toFixed(3);
          arrow.style.transform = `scale(${(0.7 + focus * 0.3).toFixed(3)})`;
          arrow.style.pointerEvents = focus > 0.65 ? "auto" : "none";
        }
      }

      if (glowRef.current) {
        const wave = Math.sin(position * 0.85) * 24;
        glowRef.current.style.transform = `translate3d(-50%, ${wave.toFixed(1)}px, 0)`;
      }
    },
    [total]
  );

  // Single exponentially damped GSAP ticker locked to visual center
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
          syncVisualActive(target);
        }
        return;
      }

      if (reducedMotionRef.current) {
        currentPosRef.current = target;
        applyWheelGeometry(target);
        syncVisualActive(target);
        return;
      }

      const dt = Math.min(deltaTime, 40) / 1000;
      const damping = isDraggingRef.current ? 22 : 12.5;
      const alpha = 1 - Math.exp(-damping * dt);
      const next = current + diff * alpha;
      currentPosRef.current = next;
      applyWheelGeometry(next);
      syncVisualActive(next);
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [applyWheelGeometry, syncVisualActive]);

  // Initialize unified studio scene layers once so GSAP exclusively owns crossfades
  useEffect(() => {
    for (let i = 0; i < total; i++) {
      const sceneEl = sceneLayerRefs.current[i];
      if (!sceneEl) continue;
      gsap.set(sceneEl, {
        opacity: i === 0 ? 1 : 0,
        scale: 1,
        zIndex: i === 0 ? 20 : 1,
      });
    }
  }, [total]);

  /**
   * Clean studio dark-dip crossfade across unified per-project scene layers:
   * - Outgoing scene dims quickly (0.22s) so two bright UIs never double-expose.
   * - Incoming scene rises smoothly (0.34s at +0.07s) with zero blank black frame.
   * - All other layers are immediately cleared so no prior phone/laptop layer can leak.
   */
  const triggerSceneCrossfade = useCallback(
    (nextIdx: number) => {
      const prevIdx = renderedIndexRef.current;
      if (nextIdx === prevIdx) return;

      renderedIndexRef.current = nextIdx;
      setRenderedIndex(nextIdx);

      if (crossfadeTlRef.current) {
        crossfadeTlRef.current.kill();
        crossfadeTlRef.current = null;
      }

      const nextScene = sceneLayerRefs.current[nextIdx];
      const prevScene = sceneLayerRefs.current[prevIdx];

      for (let i = 0; i < total; i++) {
        if (i === nextIdx || i === prevIdx) continue;
        const scene = sceneLayerRefs.current[i];
        if (scene) gsap.set(scene, { opacity: 0, scale: 1, zIndex: 1 });
      }

      if (reducedMotionRef.current || !nextScene) {
        if (nextScene) gsap.set(nextScene, { opacity: 1, scale: 1, zIndex: 20 });
        if (prevScene) gsap.set(prevScene, { opacity: 0, scale: 1, zIndex: 1 });
        return;
      }

      if (prevScene) {
        gsap.set(prevScene, { zIndex: 10 });
      }
      gsap.set(nextScene, { opacity: 0, scale: 1.018, zIndex: 20 });

      const tl = gsap.timeline({
        onComplete: () => {
          if (prevScene) gsap.set(prevScene, { opacity: 0, scale: 1, zIndex: 1 });
        },
      });

      if (prevScene) {
        tl.to(
          prevScene,
          {
            opacity: 0,
            scale: 0.986,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0
        );
      }

      tl.to(
        nextScene,
        {
          opacity: 1,
          scale: 1,
          duration: 0.34,
          ease: "power3.out",
        },
        0.07
      );

      crossfadeTlRef.current = tl;
    },
    [total]
  );

  // Synchronize studio scene transitions strictly with the visually centered activeIndex
  useEffect(() => {
    if (activeIndex === renderedIndexRef.current) {
      pendingIndexRef.current = null;
      return;
    }

    if (loadedIndicesRef.current.has(activeIndex)) {
      pendingIndexRef.current = null;
      triggerSceneCrossfade(activeIndex);
    } else {
      pendingIndexRef.current = activeIndex;
    }
  }, [activeIndex, triggerSceneCrossfade]);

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
        triggerSceneCrossfade(index);
      }
    },
    [triggerSceneCrossfade]
  );

  const handleImageError = useCallback(
    (index: number, slug: string) => {
      loadedIndicesRef.current.add(index);
      setFailedSlugs((prev) => ({ ...prev, [slug]: true }));
      if (pendingIndexRef.current === index) {
        pendingIndexRef.current = null;
        triggerSceneCrossfade(index);
      }
    },
    [triggerSceneCrossfade]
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

  // Controlled non-passive wheel scrolling strictly scoped to the left project wheel
  useEffect(() => {
    const node = wheelContainerRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY === 0 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const now = performance.now();
      if (now - wheelLastEventRef.current > 220) {
        wheelDeltaAccRef.current = 0;
      }
      wheelLastEventRef.current = now;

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

  // Uniform constant-stride pointer drag on the desktop project wheel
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
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    targetPosRef.current = Math.round(targetPosRef.current);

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

  // Horizontal touch swipe on preview card for mobile/tablet (never blocks vertical page scroll)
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

  const primaryActionHref = activeProject.liveUrl ?? activeProject.githubUrl;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] pt-24 pb-16 text-[#F5F2F2] sm:pt-24 sm:pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Subtle Crimson Ambient Wash */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[24%] h-[560px] w-[560px] -translate-x-1/2 rounded-full blur-[160px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 32, 0.16) 0%, rgba(163, 13, 25, 0.05) 50%, rgba(8, 6, 9, 0) 76%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1880px] px-5 sm:px-8 lg:px-8 xl:px-10 2xl:pl-14 2xl:pr-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,48%)_minmax(0,52%)] lg:items-center lg:gap-6 xl:gap-8 2xl:grid-cols-[minmax(0,46%)_minmax(0,54%)]">
          {/* ========================================================
              LEFT COLUMN — Single-Line 58–64px Curved Rotating Wheel
             ======================================================== */}
          <div className="min-w-0">
            <h2
              id="projects-heading"
              className="font-mono text-xs font-medium tracking-[0.26em] text-[#E50920] uppercase"
            >
              Projects{" "}
              <span className="ml-1 text-[#A6A0A5]">({totalLabel})</span>
            </h2>

            {/* Mobile & Tablet Touch-Friendly Project Selector (< lg) */}
            <div
              role="tablist"
              aria-label="Select a project"
              onKeyDown={handleKeyDown}
              className="mt-5 flex touch-pan-x gap-2.5 overflow-x-auto pb-2 lg:hidden"
            >
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                const wheelTitle =
                  WHEEL_DISPLAY_TITLES[project.slug] ?? project.name;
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
                    <span>{wheelTitle}</span>
                    <span className="font-mono text-[10px] font-medium opacity-75">
                      {project.primaryTag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Continuous Curved Rotating Wheel (6–7 visible single-line items) */}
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
              className="relative mt-3 hidden h-[510px] cursor-grab select-none overflow-hidden overscroll-contain focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] active:cursor-grabbing lg:block xl:h-[550px] 2xl:h-[590px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
              }}
            >
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                const actionUrl = project.liveUrl ?? project.githubUrl;
                const wheelTitle =
                  WHEEL_DISPLAY_TITLES[project.slug] ?? project.name;

                return (
                  <div
                    key={project.slug}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    style={{ transformOrigin: "left center" }}
                    className={`group absolute top-1/2 left-0 flex w-[calc(100%-18px)] -translate-y-1/2 flex-nowrap items-center gap-3 will-change-transform ${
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
                      aria-label={project.name}
                      onClick={() => handleItemSelect(index)}
                      className="flex shrink-0 flex-nowrap items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <span
                        data-project-title="true"
                        className={`font-sans text-[40px] leading-none font-bold tracking-[-0.04em] whitespace-nowrap transition-colors duration-200 xl:text-[54px] 2xl:text-[64px] ${
                          isActive
                            ? "text-[#FFFFFF]"
                            : "text-[#807A82] group-hover:text-[#C4BEC6]"
                        }`}
                      >
                        {wheelTitle}
                      </span>

                      <span
                        className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] whitespace-nowrap transition-colors duration-200 ${
                          isActive
                            ? "border-white/35 bg-white/[0.08] text-[#FFFFFF]"
                            : "border-white/14 text-[#8B858C]"
                        }`}
                      >
                        {project.primaryTag}
                      </span>
                    </button>

                    {/* Strictly Inline Circular Crimson Arrow Beside Active Title */}
                    {actionUrl ? (
                      <a
                        ref={(el) => {
                          arrowRefs.current[index] = el;
                        }}
                        href={actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        aria-label={
                          project.liveUrl
                            ? `Open live preview of ${project.name}`
                            : `Open ${project.name} on GitHub`
                        }
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#FFFFFF] opacity-0 shadow-[0_6px_22px_rgba(229,9,32,0.5)] transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] will-change-transform"
                      >
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        ref={(el) => {
                          arrowRefs.current[index] = el;
                        }}
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#FFFFFF] opacity-0 shadow-[0_6px_22px_rgba(229,9,32,0.5)] will-change-transform"
                      >
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN — Unified Non-Shifting Studio Preview Stack
             ======================================================== */}
          <div
            id={`project-panel-${activeProject.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeProject.slug}`}
            className="min-w-0"
          >
            {/* Large Rounded Studio Container (~20px radius, 16:10) */}
            <div
              data-preview-card="true"
              onClick={() => {
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  setTouchOverlayOpen((prev) => !prev);
                }
              }}
              onTouchStart={handlePreviewTouchStart}
              onTouchEnd={handlePreviewTouchEnd}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.11] bg-[#09070B] shadow-[0_36px_100px_rgba(0,0,0,0.82)] transition-colors duration-300 hover:border-white/20"
            >
              {/* Persistent Unified Per-Project Studio Scenes (zero laptop shifting, zero phone leaks) */}
              {projects.map((project, index) => {
                const isCurrent = index === renderedIndex;
                const isFailed = Boolean(failedSlugs[project.slug]);
                const mobileSrc = VERIFIED_MOBILE_SCREENSHOTS[project.slug];
                const hasMobile = Boolean(mobileSrc);
                const ambientBg =
                  SCENE_AMBIENT_GLOW[project.slug] ??
                  "radial-gradient(ellipse 75% 62% at 50% 34%, rgba(255,255,255,0.08) 0%, rgba(16,13,20,0.5) 50%, rgba(8,6,9,0.96) 100%)";

                return (
                  <div
                    key={`scene-${project.slug}`}
                    ref={(el) => {
                      sceneLayerRefs.current[index] = el;
                    }}
                    data-scene-layer="true"
                    data-project-slug={project.slug}
                    data-has-mobile={hasMobile ? "true" : "false"}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 will-change-transform ${
                      index === 0 ? "z-20 opacity-100" : "z-0 opacity-0"
                    }`}
                  >
                    {/* Project-Matched Atmospheric Studio Backdrop & Grounded Surface */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ background: ambientBg }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] border-t border-white/[0.07] bg-gradient-to-b from-[#1A1620]/90 via-[#100D14] to-[#080609]"
                    />

                    {/* Studio Device Composition */}
                    <div
                      className="relative h-full w-full"
                      style={{ perspective: "1600px" }}
                    >
                      {/* Primary Laptop Device — Stable Fixed Position Per Scene */}
                      <div
                        data-device="laptop"
                        className={`absolute top-[5%] z-10 ${
                          hasMobile
                            ? "left-[2.5%] w-[82.5%]"
                            : "left-[5.5%] w-[89%]"
                        }`}
                      >
                        <div className="relative rounded-t-[10px] rounded-b-[3px] border border-white/[0.16] bg-gradient-to-b from-[#201E26] to-[#0D0C10] p-[4px] shadow-[0_26px_65px_rgba(0,0,0,0.9)] sm:rounded-t-[14px] sm:p-[6px]">
                          <span
                            aria-hidden="true"
                            className="mx-auto mb-[3px] block h-[3px] w-[3px] rounded-full bg-white/25 sm:mb-[4px] sm:h-[4px] sm:w-[4px]"
                          />

                          {/* Complete 16:10 Desktop Viewport (object-contain, zero cropping) */}
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#080609] ring-1 ring-white/[0.08] sm:rounded-[6px]">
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
                                sizes="(max-width: 1024px) 90vw, 860px"
                                loading="eager"
                                priority={index <= 1}
                                onLoad={() => handleImageReady(index)}
                                onError={() =>
                                  handleImageError(index, project.slug)
                                }
                                className="object-contain"
                              />
                            )}
                          </div>
                        </div>

                        {/* Precision Metallic Laptop Base Deck */}
                        <div className="relative mx-auto h-[8px] w-[106%] -translate-x-[2.8%] rounded-b-[9px] border-t border-white/[0.2] bg-gradient-to-b from-[#33313B] via-[#1F1D25] to-[#0E0D12] shadow-[0_14px_30px_rgba(0,0,0,0.92)] sm:h-[12px] sm:rounded-b-[12px]">
                          <span
                            aria-hidden="true"
                            className="mx-auto block h-[2px] w-12 rounded-b-full bg-white/[0.18] sm:h-[3px] sm:w-16"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="mx-auto mt-[-2px] h-[10px] w-[96%] rounded-full bg-black/85 blur-[10px]"
                        />
                      </div>

                      {/* Secondary Smartphone Device (Rendered ONLY When Genuine 390x844 Mobile Capture Exists) */}
                      {mobileSrc && (
                        <div
                          data-device="smartphone"
                          className="absolute right-[2.5%] bottom-[5.5%] z-20 w-[24.5%] sm:right-[3%] sm:bottom-[6%] sm:w-[24%]"
                        >
                          <div className="relative rounded-[18px] border border-white/[0.22] bg-gradient-to-b from-[#25232C] via-[#100F14] to-[#0A090D] p-[3.5px] shadow-[-16px_18px_42px_rgba(0,0,0,0.9),0_20px_38px_rgba(0,0,0,0.92)] sm:rounded-[26px] sm:p-[5px]">
                            <span
                              aria-hidden="true"
                              className="absolute top-[22%] -right-[2px] h-[11%] w-[2px] rounded-r-sm bg-white/22"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-[19%] -left-[2px] h-[8.5%] w-[2px] rounded-l-sm bg-white/20"
                            />

                            {/* Exact 390:844 Portrait Mobile Viewport */}
                            <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[14px] bg-[#080609] ring-1 ring-white/[0.08] sm:rounded-[21px]">
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-[5px] left-1/2 z-30 h-[5px] w-[30%] -translate-x-1/2 rounded-full bg-[#070609]/90 ring-1 ring-white/[0.08] sm:top-[6px] sm:h-[6px]"
                              />

                              <Image
                                src={mobileSrc}
                                alt={`Live mobile responsive interface of ${project.name} at 390x844`}
                                fill
                                sizes="(max-width: 768px) 32vw, 280px"
                                loading="eager"
                                priority={index <= 1}
                                className="object-contain object-top"
                              />

                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute bottom-[4px] left-1/2 z-30 h-[2px] w-[34%] -translate-x-1/2 rounded-full bg-black/30 ring-1 ring-white/25 sm:bottom-[5px] sm:h-[2.5px]"
                              />
                            </div>
                          </div>
                          <div
                            aria-hidden="true"
                            className="mx-auto mt-[-2px] h-[8px] w-[84%] rounded-full bg-black/85 blur-[8px]"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Hover-Only Details Overlay INSIDE the Preview Card (Full Original Project Name) */}
              <div
                data-preview-overlay="true"
                className={`absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end bg-[#080609]/92 px-4 pt-6 pb-4 backdrop-blur-[2px] transition-[opacity,transform] duration-300 ease-out sm:bg-transparent sm:bg-gradient-to-t sm:from-[#080609]/96 sm:via-[#080609]/82 sm:via-[58%] sm:to-transparent sm:px-7 sm:pt-16 sm:pb-6 sm:backdrop-blur-none ${
                  touchOverlayOpen
                    ? "pointer-events-auto translate-y-0 opacity-100 lg:pointer-events-none lg:translate-y-3 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                    : "pointer-events-none translate-y-3 opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-5">
                  <div className="max-w-[500px]">
                    <h3 className="font-sans text-base font-bold tracking-[-0.02em] text-[#FFFFFF] sm:text-2xl">
                      {activeProject.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D4CED3] sm:text-sm">
                      {activeProject.overview}
                    </p>
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 flex-wrap items-center gap-2.5"
                  >
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E50920] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[#FFFFFF] shadow-[0_8px_22px_rgba(229,9,32,0.4)] transition-colors duration-200 hover:bg-[#ff1b32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
                      >
                        <span>Live Preview</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${activeProject.name} on GitHub`}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                          activeProject.liveUrl
                            ? "border border-white/25 bg-[#080609]/80 text-[#F5F2F2] backdrop-blur-sm hover:border-white/60 hover:bg-[#080609]"
                            : "bg-[#E50920] font-semibold text-[#FFFFFF] shadow-[0_8px_22px_rgba(229,9,32,0.35)] hover:bg-[#ff1b32]"
                        }`}
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        {!activeProject.liveUrl && (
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
                <span className="text-[#FFFFFF]">{activeProject.number}</span> /{" "}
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
                    <span>
                      {activeProject.liveUrl ? "Live Preview" : "GitHub"}
                    </span>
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
