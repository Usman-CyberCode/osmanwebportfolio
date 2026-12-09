"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapScrollOrchestrator() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Subtle parallax on Hero PORTFOLIO backdrop when scrolling down
      const heroWordmark = document.querySelector<HTMLElement>(
        '[data-gsap="hero-parallax"]'
      );
      if (heroWordmark) {
        gsap.to(heroWordmark, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 2. Masked Display Heading Reveals
      gsap.utils
        .toArray<HTMLElement>('[data-gsap="mask-line"]')
        .forEach((el) => {
          gsap.from(el, {
            yPercent: 105,
            opacity: 0,
            duration: 0.95,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          });
        });

      // 3. Smooth Editorial Block Reveals
      gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 4. Case Study Visual Parallax (gentle so edges never clip text)
      gsap.utils
        .toArray<HTMLElement>('[data-gsap="parallax-media"]')
        .forEach((media) => {
          gsap.fromTo(
            media,
            { scale: 1.015, yPercent: -1.5 },
            {
              scale: 1,
              yPercent: 1.5,
              ease: "none",
              scrollTrigger: {
                trigger: media.parentElement || media,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

      // 5. Journey Centered Vertical Crimson Spine Scrub
      const spine = document.querySelector<HTMLElement>(
        '[data-gsap="journey-spine"]'
      );
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#journey-timeline",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      // Refresh triggers after fonts/images settle
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => window.clearTimeout(timer);
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
