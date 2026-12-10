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
 * Verified mobile-responsive screenshots captured at 390x844 (@2x) from live deployments.
 * Projects without a live deployment or dedicated mobile asset intentionally omit the
 * smartphone frame rather than showing a cropped desktop screenshot.
 */
const VERIFIED_MOBILE_SCREENSHOTS: Partial<Record<string, string>> = {
  "workspace-manager-hackathon": "/images/projects/workspace-manager-mobile.png",
  "american-lyceum-school": "/images/projects/american-lyceum-mobile.png",
};

const WHEEL_GAP_PX = 34;
const DEFAULT_ITEM_HEIGHT = 120;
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

  // Wheel & synchronized dual-device refs (GPU-composited, zero React re-renders per frame)
  const wheelContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const itemHeightsRef = useRef<number[]>(projects.map(() => DEFAULT_ITEM_HEIGHT));
  const arrowRefs = useRef<(HTMLElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const laptopShellRef = useRef<HTMLDivElement>(null);
  const phoneShellRef = useRef<HTMLDivElement>(null);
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
  const rendered = projects[renderedIndex] ?? projects[0];
  const renderedHasMobile = Boolean(VERIFIED_MOBILE_SCREENSHOTS[rendered.slug]);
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

  /**
   * Computes C1-continuous, height-aware vertical wheel positions so giant 80-86px titles
   * never collide or overlap regardless of whether a title spans 1 or 2-3 lines.
   */
  const applyWheelGeometry = useCallback(
    (position: number) => {
      const heights = itemHeightsRef.current;

      // Stride from slot k to slot k+1 based on actual rendered item heights
      const strideAfter = (slot: number) => {
        const a = heights[mod(slot, total)] || DEFAULT_ITEM_HEIGHT;
        const b = heights[mod(slot + 1, total)] || DEFAULT_ITEM_HEIGHT;
        return (a + b) / 2 + WHEEL_GAP_PX;
      };

      const baseSlot = Math.floor(position);
      const frac = position - baseSlot;

      // Cumulative Y relative to baseSlot = 0
      const relY = (slotDelta: number) => {
        let sum = 0;
        if (slotDelta > 0) {
          for (let s = 0; s < slotDelta; s++) sum += strideAfter(baseSlot + s);
        } else if (slotDelta < 0) {
          for (let s = -1; s >= slotDelta; s--) sum -= strideAfter(baseSlot + s);
        }
        return sum;
      };

      const posY = frac * strideAfter(baseSlot);

      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const offset = getContinuousOffset(i, position, total);
        const absOffset = Math.abs(offset);

        if (absOffset > 3.1) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const slotDelta = Math.round(position + offset) - baseSlot;
        const yPos = relY(slotDelta) - posY;

        // Angled rotating wheel curve matching the reference composition
        const rotateDeg = offset * 5.2;
        const shiftX = Math.max(-28, 12 - absOffset * absOffset * 7.5);
        const scale = Math.max(0.84, 1 - absOffset * 0.055);
        const opacity =
          absOffset < 0.001
            ? 1
            : Math.max(0.14, Math.pow(Math.max(0, 1 - absOffset / 3.15), 1.45));

        el.style.transform = `translate3d(${shiftX.toFixed(2)}px, calc(-50% + ${yPos.toFixed(2)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = absOffset < 0.5 ? "20" : "10";
        el.style.pointerEvents = absOffset > 2.4 ? "none" : "auto";

        const arrow = arrowRefs.current[i];
        if (arrow) {
          const focus = Math.max(0, 1 - absOffset * 2.2);
          arrow.style.opacity = focus.toFixed(3);
          arrow.style.transform = `scale(${(0.72 + focus * 0.28).toFixed(3)})`;
          arrow.style.pointerEvents = focus > 0.65 ? "auto" : "none";
        }
      }

      if (glowRef.current) {
        const wave = Math.sin(position * 0.85) * 28;
        glowRef.current.style.transform = `translate3d(-50%, ${wave.toFixed(1)}px, 0)`;
      }
    },
    [total]
  );

  // Measure actual rendered heights of all 7 wheel titles (and re-measure on resize/font load)
  useEffect(() => {
    const measure = () => {
      let changed = false;
      for (let i = 0; i < total; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const h = el.offsetHeight;
        if (h > 0 && Math.abs(h - itemHeightsRef.current[i]) > 1) {
          itemHeightsRef.current[i] = h;
          changed = true;
        }
      }
      if (changed) {
        applyWheelGeometry(currentPosRef.current);
      }
    };

    measure();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : null;

    if (ro && wheelContainerRef.current) {
      ro.observe(wheelContainerRef.current);
      itemRefs.current.forEach((el) => {
        if (el) ro.observe(el);
      });
    }

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => ro?.disconnect();
  }, [total, applyWheelGeometry]);

  // Single exponentially damped GSAP ticker (0 work when settled)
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

  // Initialize mounted laptop & smartphone layers once so GSAP exclusively owns crossfades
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

  // Coordinated dual-device crossfade (laptop + smartphone stay synchronized with 0 blank frames)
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

      gsap.set(nextLaptop, { opacity: 0, scale: 1.02, zIndex: 20 });
      if (nextPhone) gsap.set(nextPhone, { opacity: 0, scale: 1.025, zIndex: 20 });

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
            scale: 0.99,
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

  // Continuous pointer drag on the desktop project wheel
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

    const activeHeight =
      itemHeightsRef.current[selectedIndexRef.current] || DEFAULT_ITEM_HEIGHT;
    targetPosRef.current -= dy / (activeHeight + WHEEL_GAP_PX);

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

  const primaryActionHref = selected.liveUrl ?? selected.githubUrl;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080609] pt-24 pb-16 text-[#F5F2F2] sm:pt-24 sm:pb-20 lg:py-16 xl:py-20"
    >
      {/* Subtle Crimson Ambient Wash */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] left-[26%] h-[620px] w-[620px] -translate-x-1/2 rounded-full blur-[165px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 32, 0.16) 0%, rgba(163, 13, 25, 0.05) 50%, rgba(8, 6, 9, 0) 76%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1880px] px-5 sm:px-8 lg:px-8 xl:px-10 2xl:pl-12 2xl:pr-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,41%)_minmax(0,59%)] lg:items-center lg:gap-6 xl:gap-8">
          {/* ========================================================
              LEFT COLUMN — Large 80–86px Editorial Rotating Wheel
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

            {/* Desktop Continuous Angled Vertical Wheel (lg+) */}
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
              className="relative mt-2 hidden h-[620px] cursor-grab select-none overflow-hidden overscroll-contain focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] active:cursor-grabbing lg:block xl:h-[740px] 2xl:h-[810px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
              }}
            >
              {projects.map((project, index) => {
                const isActive = index === selectedIndex;
                const actionUrl = project.liveUrl ?? project.githubUrl;

                return (
                  <div
                    key={project.slug}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    style={{ transformOrigin: "left center" }}
                    className={`group absolute top-1/2 left-0 w-[calc(100%-24px)] -translate-y-1/2 pr-3 will-change-transform ${
                      index === 0
                        ? "z-20 opacity-100"
                        : "z-10 pointer-events-none opacity-0"
                    }`}
                  >
                    <div className="leading-[0.94]">
                      <span
                        role="tab"
                        id={`tab-${project.slug}`}
                        tabIndex={isActive ? 0 : -1}
                        aria-selected={isActive}
                        aria-controls={`project-panel-${project.slug}`}
                        onClick={() => handleItemSelect(index)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleItemSelect(index);
                          }
                        }}
                        className="inline cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920]"
                      >
                        <span
                          data-project-title="true"
                          className={`font-sans text-[52px] leading-[0.94] font-bold tracking-[-0.04em] transition-colors duration-300 xl:text-[80px] 2xl:text-[86px] ${
                            isActive
                              ? "text-[#FFFFFF]"
                              : "text-[#7A757C] group-hover:text-[#BDB7BE]"
                          }`}
                        >
                          {project.name}
                        </span>

                        <span
                          className={`ml-3 inline-flex translate-y-[-0.18em] items-center rounded-full border px-3 py-1 align-middle font-mono text-[11px] font-medium tracking-[0.06em] whitespace-nowrap transition-colors duration-300 ${
                            isActive
                              ? "border-white/35 bg-white/[0.08] text-[#FFFFFF]"
                              : "border-white/14 text-[#857F86]"
                          }`}
                        >
                          {project.primaryTag}
                        </span>
                      </span>

                      {/* Inline Circular Crimson Arrow Beside Active Title */}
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
                          className="ml-3 inline-flex h-10 w-10 translate-y-[-0.18em] items-center justify-center rounded-full bg-[#E50920] align-middle text-[#FFFFFF] opacity-0 shadow-[0_8px_24px_rgba(229,9,32,0.5)] transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] will-change-transform"
                        >
                          <ArrowRightIcon className="h-4 w-4" />
                        </a>
                      ) : (
                        <span
                          ref={(el) => {
                            arrowRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className="ml-3 inline-flex h-10 w-10 translate-y-[-0.18em] items-center justify-center rounded-full bg-[#E50920] align-middle text-[#FFFFFF] opacity-0 shadow-[0_8px_24px_rgba(229,9,32,0.5)] will-change-transform"
                        >
                          <ArrowRightIcon className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN — Dominant Studio Preview Card (~57% Width)
             ======================================================== */}
          <div
            id={`project-panel-${selected.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${selected.slug}`}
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
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.11] bg-[#0B090D] shadow-[0_36px_100px_rgba(0,0,0,0.82)] transition-colors duration-300 hover:border-white/20"
            >
              {/* Atmospheric Studio Lighting & Grounded Surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 70% at 44% 38%, rgba(255, 255, 255, 0.08) 0%, rgba(20, 16, 24, 0.52) 48%, rgba(8, 6, 9, 0.96) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 86% 16%, rgba(229, 9, 32, 0.14) 0%, rgba(229, 9, 32, 0) 48%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[17%] border-t border-white/[0.06] bg-gradient-to-b from-[#17141C]/90 via-[#0E0C12] to-[#080609]"
              />

              {/* Dominant Device Stage: Oversized Laptop + Real-Mobile Smartphone */}
              <div className="relative h-full w-full">
                {/* Primary Device — Large Modern Laptop Showing Complete Desktop Website */}
                <div
                  ref={laptopShellRef}
                  data-device="laptop"
                  className={`absolute top-[4.5%] z-10 transition-[left,width] duration-500 ease-out ${
                    renderedHasMobile
                      ? "left-[2.5%] w-[82.5%]"
                      : "left-[5.5%] w-[89%]"
                  }`}
                >
                  {/* Thin Anodized Laptop Lid */}
                  <div className="relative rounded-t-[10px] rounded-b-[3px] border border-white/[0.15] bg-gradient-to-b from-[#1E1C23] to-[#0D0C10] p-[4px] shadow-[0_26px_65px_rgba(0,0,0,0.9)] sm:rounded-t-[14px] sm:p-[6px]">
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-[3px] block h-[3px] w-[3px] rounded-full bg-white/25 sm:mb-[4px] sm:h-[4px] sm:w-[4px]"
                    />

                    {/* Complete 16:10 Desktop Viewport Screen (object-contain, zero cropping) */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#080609] ring-1 ring-white/[0.08] sm:rounded-[6px]">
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
                                sizes="(max-width: 1024px) 90vw, 880px"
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
                        );
                      })}
                    </div>
                  </div>

                  {/* Precision Metallic Laptop Base Deck */}
                  <div className="relative mx-auto h-[8px] w-[106%] -translate-x-[2.8%] rounded-b-[9px] border-t border-white/[0.2] bg-gradient-to-b from-[#312F38] via-[#1E1C24] to-[#0E0D12] shadow-[0_14px_30px_rgba(0,0,0,0.92)] sm:h-[12px] sm:rounded-b-[12px]">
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

                {/* Secondary Device — Smartphone Showing Actual 390x844 Mobile-Responsive UI */}
                <div
                  ref={phoneShellRef}
                  data-device="smartphone"
                  data-has-mobile={renderedHasMobile ? "true" : "false"}
                  aria-hidden={!renderedHasMobile}
                  className={`absolute right-[2.5%] bottom-[5.5%] z-20 w-[24.5%] transition-[opacity,transform] duration-500 ease-out sm:right-[3%] sm:bottom-[6%] sm:w-[24%] ${
                    renderedHasMobile
                      ? "translate-x-0 opacity-100"
                      : "pointer-events-none translate-x-6 opacity-0"
                  }`}
                >
                  <div className="relative rounded-[18px] border border-white/[0.22] bg-gradient-to-b from-[#23212A] via-[#100F14] to-[#0A090D] p-[3.5px] shadow-[-16px_18px_42px_rgba(0,0,0,0.9),0_20px_38px_rgba(0,0,0,0.92)] sm:rounded-[26px] sm:p-[5px]">
                    {/* Side hardware buttons */}
                    <span
                      aria-hidden="true"
                      className="absolute top-[22%] -right-[2px] h-[11%] w-[2px] rounded-r-sm bg-white/22"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-[19%] -left-[2px] h-[8.5%] w-[2px] rounded-l-sm bg-white/20"
                    />

                    {/* Exact Portrait 390:844 Mobile Viewport Screen */}
                    <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[14px] bg-[#080609] ring-1 ring-white/[0.08] sm:rounded-[21px]">
                      {/* Subtle top camera pill */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[5px] left-1/2 z-30 h-[5px] w-[30%] -translate-x-1/2 rounded-full bg-[#070609]/90 ring-1 ring-white/[0.08] sm:top-[6px] sm:h-[6px]"
                      />

                      {projects.map((project, index) => {
                        const mobileSrc =
                          VERIFIED_MOBILE_SCREENSHOTS[project.slug];
                        if (!mobileSrc) return null;
                        const isCurrent = index === renderedIndex;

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
                            <Image
                              src={mobileSrc}
                              alt={`Live mobile responsive interface of ${project.name} at 390x844`}
                              fill
                              sizes="(max-width: 768px) 32vw, 280px"
                              loading="eager"
                              priority={index <= 1}
                              className="object-contain object-top"
                            />
                          </div>
                        );
                      })}

                      {/* Home indicator bar */}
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
              </div>

              {/* Hover-Only Details Overlay INSIDE the Preview Card (Clean by Default) */}
              <div
                data-preview-overlay="true"
                className={`absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end bg-[#080609]/92 px-4 pt-6 pb-4 backdrop-blur-[2px] transition-[opacity,transform] duration-300 ease-out sm:inset-0 sm:bg-transparent sm:bg-gradient-to-t sm:from-[#080609]/96 sm:via-[#080609]/74 sm:via-[38%] sm:to-transparent sm:px-7 sm:pt-24 sm:pb-6 sm:backdrop-blur-none ${
                  touchOverlayOpen
                    ? "pointer-events-auto translate-y-0 opacity-100 lg:pointer-events-none lg:translate-y-3 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                    : "pointer-events-none translate-y-3 opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-5">
                  <div className="max-w-[500px]">
                    <h3 className="font-sans text-base font-bold tracking-[-0.02em] text-[#FFFFFF] sm:text-2xl">
                      {selected.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D4CED3] sm:text-sm">
                      {selected.overview}
                    </p>
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 flex-wrap items-center gap-2.5"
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
