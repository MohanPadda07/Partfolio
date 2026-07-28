"use client";

import { animate, createScope, stagger } from "animejs";
import { prefersReducedMotion } from "@/animations/reduced";

type RevealMode = "rise" | "clip" | "scale" | "slide";

const presets: Record<RevealMode, Record<string, unknown>> = {
  rise: {
    opacity: [0, 1],
    translateY: [72, 0],
    filter: ["blur(12px)", "blur(0px)"],
  },
  clip: {
    opacity: [0, 1],
    clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
    translateY: [28, 0],
  },
  scale: {
    opacity: [0, 1],
    scale: [0.88, 1],
    rotateX: [10, 0],
    filter: ["blur(12px)", "blur(0px)"],
  },
  slide: {
    opacity: [0, 1],
    translateX: [64, 0],
    skewX: [5, 0],
    filter: ["blur(10px)", "blur(0px)"],
  },
};

export function sectionMotion(root: HTMLElement, mode: RevealMode = "rise") {
  if (prefersReducedMotion()) return;

  const scope = createScope({ root }).add(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const targets = root.querySelectorAll("[data-reveal]");
        animate(targets, {
          ...presets[mode],
          duration: 980,
          delay: stagger(110, { start: 60 }),
          ease: "out(4)",
        });

        const heading = root.querySelector("h2");
        if (heading) {
          animate(heading, {
            letterSpacing: ["-0.12em", "-0.07em"],
            duration: 1100,
            ease: "out(4)",
          });
        }

        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(root);
  });

  return () => scope.revert();
}

export function skillPulse(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  animate(el, {
    scale: [1, 1.06, 1],
    color: ["#d7e0ec", "#69abff", "#d7e0ec"],
    duration: 520,
    ease: "out(4)",
  });
}
