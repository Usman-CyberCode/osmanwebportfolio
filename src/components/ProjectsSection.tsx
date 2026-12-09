"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";
import { ProjectCaseStudyModal } from "./ProjectCaseStudyModal";

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function getContinuousOffset(index: number, position: number, total: number) {
  let diff = mod(index - position, total);
  if (diff > total / 2) diff -= total;
  return diff;
}

const STEP_Y = 78;
const TRANSITION_DURATION = 0.5;
const TRANSITION_EASE = "power3.out";

export function ProjectsSection() {
  const projects = PORTFOLIO_DATA.showcaseProjects;
  const total = projects.length;

  // Active target index (committed on selection)
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [renderedIndex, setRenderedIndex] = useState(0);
  const [failedSlugs, setFailedSlugs] = useState<Record<string, boolean>>({});
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  // Continuous damped wheel refs (zero React re-renders per animation frame)
  const wheelContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const arrowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const previewLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const metaRef = useRef<HTMLDivElement>(null);

  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragLastYRef = useRef(0);
  const dragAccumulatedRef = useRef(0);
  const didDragRef = useRef(false);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const wheelCooldownRef = useRef(0);
  const loadedIndicesRef = useRef<Set<number>>(new Set([0]));
  const pendingIndexRef = useRef<number | null>(null);
  const selectedIndexRef = useRef(0);
  const renderedIndexRef = useRef(0);
  const crossfadeTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotionRef = useRef(false);

  const selected = projects[selectedIndex] ?? projects[0];
  const totalLabel = String(total).padStart(2, "0");

  // Detect reduced motion once and listen for changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Commit a target position along shortest circular path to a specific project index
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

  // Paint wheel item transforms directly from continuous float position (GPU-composited only)
  const applyWheelGeometry = useCallback(
    (position: number) => {
      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const offset = getContinuousOffset(i, position, total);
        const absOffset = Math.abs(offset);

        // Hide far wrap-boundary items cleanly so no item ever flies across the screen
        if (absOffset > 3.25) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const yPos = offset * STEP_Y;
        const rotateDeg = offset * 4.5;
        const shiftX = Math.max(-20, 14 - absOffset * absOffset * 5.2);
        const scale = Math.max(0.84, 1 - absOffset * 0.048);

        // Smooth continuous opacity curve matching editorial wheel depth
        const opacity =
          absOffset < 0.001
            ? 1
            : Math.max(0.12, Math.pow(Math.max(0, 1 - absOffset / 3.4), 1.55));

        el.style.transform = `translate3d(${shiftX.toFixed(2)}px, calc(-50% + ${yPos.toFixed(2)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = absOffset < 0.5 ? "20" : "10";
        el.style.pointerEvents = absOffset > 2.6 ? "none" : "auto";

        // Synchronize red circular arrow smoothly with active proximity
        const arrow = arrowRefs.current[i];
        if (arrow) {
          const arrowFocus = Math.max(0, 1 - absOffset * 2.2);
          arrow.style.opacity = arrowFocus.toFixed(3);
          arrow.style.transform = `scale(${(0.65 + arrowFocus * 0.35).toFixed(3)})`;
          arrow.style.pointerEvents = arrowFocus > 0.6 ? "auto" : "none";
        }
      }

      // Gently shift subtle crimson ambient glow in sync with continuous wheel motion
      if (glowRef.current) {
        const wave = Math.sin(position * 0.85) * 28;
        glowRef.current.style.transform = `translate3d(-50%, ${wave.toFixed(1)}px, 0)`;
      }
    },
    [total]
  );

  // Single GSAP ticker loop with exponential damping (sleeps at 0 work when settled)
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

      // Frame-rate independent smooth damping (~60/120fps identical feel)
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

  // Initialize preview layer opacity & zIndex once so GSAP owns crossfade exclusively
  useEffect(() => {
    for (let i = 0; i < total; i++) {
      const el = previewLayerRefs.current[i];
      if (!el) continue;
      gsap.set(el, {
        opacity: i === 0 ? 1 : 0,
        scale: 1,
        zIndex: i === 0 ? 20 : 1,
      });
    }
  }, [total]);

  // Coordinated dual-layer crossfade preview transition (zero blank frames ever)
  const triggerPreviewCrossfade = useCallback((nextIdx: number) => {
    const prevIdx = renderedIndexRef.current;
    if (nextIdx === prevIdx) return;

    renderedIndexRef.current = nextIdx;
    setRenderedIndex(nextIdx);

    if (crossfadeTlRef.current) {
      crossfadeTlRef.current.kill();
      crossfadeTlRef.current = null;
    }

    const nextEl = previewLayerRefs.current[nextIdx];
    const prevEl = previewLayerRefs.current[prevIdx];
    const metaEl = metaRef.current;

    // Ensure all non-participating layers stay cleanly hidden
    for (let i = 0; i < total; i++) {
      if (i === nextIdx || i === prevIdx) continue;
      const layer = previewLayerRefs.current[i];
      if (layer) gsap.set(layer, { opacity: 0, scale: 1, zIndex: 1 });
    }

    if (reducedMotionRef.current || !nextEl) {
      if (nextEl) {
        gsap.set(nextEl, { opacity: 1, scale: 1, zIndex: 20 });
      }
      if (prevEl) {
        gsap.set(prevEl, { opacity: 0, scale: 1, zIndex: 1 });
      }
      return;
    }

    // Keep previous preview solid underneath while next smoothly crossfades on top
    if (prevEl) {
      gsap.set(prevEl, { opacity: 1, scale: 1, zIndex: 10 });
    }
    gsap.set(nextEl, { opacity: 0, scale: 1.028, zIndex: 20 });

    const tl = gsap.timeline({
      onComplete: () => {
        if (prevEl) {
          gsap.set(prevEl, { opacity: 0, scale: 1, zIndex: 1 });
        }
      },
    });

    tl.to(
      nextEl,
      {
        opacity: 1,
        scale: 1,
        duration: TRANSITION_DURATION,
        ease: TRANSITION_EASE,
      },
      0
    );

    if (prevEl) {
      tl.to(
        prevEl,
        {
          scale: 0.985,
          duration: TRANSITION_DURATION,
          ease: TRANSITION_EASE,
        },
        0
      );
    }

    if (metaEl) {
      tl.fromTo(
        metaEl,
        { opacity: 0.55, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: TRANSITION_DURATION * 0.85,
          ease: TRANSITION_EASE,
          clearProps: "transform,opacity",
        },
        0
      );
    }

    crossfadeTlRef.current = tl;
  }, [total]);

  // Wait until target preview image is decoded before crossfading (keeps previous preview visible)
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

  // Cleanup active timeline and timers on unmount
  useEffect(() => {
    return () => {
      if (crossfadeTlRef.current) {
        crossfadeTlRef.current.kill();
      }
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
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setCaseStudyOpen(true);
    } else if (event.key === "Home") {
      event.preventDefault();
      goToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goToIndex(total - 1);
    }
  };

  // Controlled non-passive mouse wheel & trackpad scrolling (clamped so fast flicks never skip erratically)
  useEffect(() => {
    const node = wheelContainerRef.current;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 4) return;
      event.preventDefault();

      const now = performance.now();
      if (now - wheelCooldownRef.current < 190) return;

      // Clamp single wheel impulse to 1 step so fast trackpad flicks stay predictable and smooth
      const direction = event.deltaY > 0 ? 1 : -1;
      wheelCooldownRef.current = now;
      stepProject(direction);
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [stepProject]);

  // Smooth continuous pointer drag on the curved wheel (snaps cleanly to nearest project on release)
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

  const handleItemClick = (index: number) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (index === selectedIndex) {
      setCaseStudyOpen(true);
    } else {
      goToIndex(index);
    }
  };

  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] py-20 text-[#F5F2F2] sm:py-28 lg:py-32"
      >
        {/* Synchronized Subtle Crimson Ambient Backdrop */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] left-[22%] h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[150px] will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(229, 9, 32, 0.14) 0%, rgba(163, 13, 25, 0.04) 52%, rgba(8, 6, 9, 0) 75%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Two-Column Cinematic Showcase */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
            {/* ========================================================
                LEFT SIDE — Vertically Centered Continuous Curved Wheel
               ======================================================== */}
            <div className="lg:col-span-5">
              <h2
                id="projects-heading"
                className="font-mono text-xs font-medium tracking-[0.26em] uppercase"
              >
                <span className="text-[#E50920]">Projects</span>{" "}
                <span className="text-[#A6A0A5]">({totalLabel})</span>
              </h2>

              {/* Mobile & Tablet Touch-Friendly Selector (< lg) */}
              <div
                role="tablist"
                aria-label="Select a project"
                onKeyDown={handleKeyDown}
                className="mt-5 flex gap-2.5 overflow-x-auto pb-2 lg:hidden"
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
                      onClick={() => goToIndex(index)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                        isActive
                          ? "border-[#E50920] bg-[#E50920]/15 text-[#F5F2F2]"
                          : "border-white/12 bg-white/[0.02] text-[#A6A0A5] hover:border-white/30 hover:text-[#F5F2F2]"
                      }`}
                    >
                      {project.name}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Vertically Centered Damped Curved Wheel (lg+) */}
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
                className="relative mt-4 hidden h-[470px] cursor-grab select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] active:cursor-grabbing lg:block xl:h-[510px]"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                }}
              >
                {projects.map((project, index) => {
                  const isActive = index === selectedIndex;

                  return (
                    <button
                      key={project.slug}
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${project.slug}`}
                      aria-selected={isActive}
                      aria-controls={`project-panel-${project.slug}`}
                      onClick={() => handleItemClick(index)}
                      style={{ transformOrigin: "left center" }}
                      className="group absolute top-1/2 left-0 flex w-full items-center gap-3 pr-2 text-left will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span
                          className={`leading-[1.1] tracking-tight transition-colors duration-300 ${
                            isActive
                              ? "text-[28px] font-bold text-[#F5F2F2] xl:text-[34px]"
                              : "text-[23px] font-medium text-[#A6A0A5] group-hover:text-[#F5F2F2] xl:text-[27px]"
                          }`}
                        >
                          {project.name}
                        </span>

                        <span
                          className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] transition-colors duration-300 ${
                            isActive
                              ? "border-white/30 bg-white/[0.06] text-[#F5F2F2]"
                              : "border-white/14 text-[#A6A0A5]"
                          }`}
                        >
                          {project.primaryTag}
                        </span>

                        {/* Synchronized Small Crimson Circular Arrow (Always Mounted, Zero Reflow) */}
                        <span
                          ref={(el) => {
                            arrowRefs.current[index] = el;
                          }}
                          role="presentation"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isActive) setCaseStudyOpen(true);
                          }}
                          title={`Open ${project.name} case study`}
                          style={{
                            opacity: isActive ? 1 : 0,
                            transform: isActive ? "scale(1)" : "scale(0.65)",
                            pointerEvents: isActive ? "auto" : "none",
                          }}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E50920] text-[#F5F2F2] shadow-[0_6px_20px_rgba(229,9,32,0.5)] will-change-transform"
                        >
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ========================================================
                RIGHT SIDE — Zero-Flicker Crossfade Preview Stack
               ======================================================== */}
            <div
              id={`project-panel-${selected.slug}`}
              role="tabpanel"
              aria-labelledby={`tab-${selected.slug}`}
              className="lg:col-span-7"
            >
              {/* Layered Preview Frame — All Images Stay Mounted & Crossfade Smoothly */}
              <div
                onClick={() => setCaseStudyOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCaseStudyOpen(true);
                  }
                }}
                aria-label={`Open full case study for ${selected.name}`}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#100D12] shadow-[0_30px_90px_rgba(0,0,0,0.72)] transition-colors duration-300 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#0C0A0E]">
                  {projects.map((project, index) => {
                    const isCurrent = index === renderedIndex;
                    const isFailed = Boolean(failedSlugs[project.slug]);

                    return (
                      <div
                        key={project.slug}
                        ref={(el) => {
                          previewLayerRefs.current[index] = el;
                        }}
                        aria-hidden={!isCurrent}
                        className="absolute inset-0 will-change-transform"
                      >
                        {isFailed ? (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-[#100D12] p-8 text-center">
                            <span className="font-mono text-xs tracking-[0.2em] text-[#E50920] uppercase">
                              {project.category}
                            </span>
                            <p className="mt-2 font-display text-3xl text-[#F5F2F2] uppercase">
                              {project.name}
                            </p>
                          </div>
                        ) : (
                          <Image
                            src={project.imageSrc}
                            alt={project.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 840px"
                            loading="eager"
                            priority={index <= 1}
                            onLoad={() => handleImageReady(index)}
                            onError={() => handleImageError(index, project.slug)}
                            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Editorial Bar Matching Reference Screenshot */}
              <div className="mt-4 flex items-center justify-between font-mono text-xs text-[#A6A0A5]">
                <span>
                  <span className="text-[#F5F2F2]">{selected.number}</span> /{" "}
                  {totalLabel}
                </span>
                <span className="hidden text-[#A6A0A5]/70 lg:inline">
                  Scroll or drag to explore
                </span>
              </div>

              {/* Synchronized Compact Project Actions Below Preview */}
              <div
                ref={metaRef}
                className="mt-5 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center"
              >
                <p className="max-w-[440px] text-sm leading-relaxed text-[#A6A0A5]">
                  {selected.overview}
                </p>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCaseStudyOpen(true)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#E50920] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F2F2] uppercase transition-colors duration-200 hover:bg-[#ff1b32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                  >
                    <span>Case Study</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F2F2] uppercase transition-colors hover:border-white/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <span>Live</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#A6A0A5] group-hover:text-[#F5F2F2]" />
                    </a>
                  )}

                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${selected.name} on GitHub`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#A6A0A5] transition-colors hover:border-white/40 hover:text-[#F5F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Full-Screen Case Study Presentation */}
      <ProjectCaseStudyModal
        projects={projects}
        activeIndex={selectedIndex}
        isOpen={caseStudyOpen}
        onClose={() => setCaseStudyOpen(false)}
        onSelectIndex={goToIndex}
      />
    </>
  );
}
