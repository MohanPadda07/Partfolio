"use client";

import { createScope, createTimeline, stagger, animate } from "animejs";
import { prefersReducedMotion } from "@/animations/reduced";

export function heroMotion(root: HTMLElement) {
  if (prefersReducedMotion()) return;

  const scope = createScope({ root }).add(() => {
    createTimeline({ defaults: { ease: "out(4)" } })
      .add("[data-hero-copy]", {
        opacity: [0, 1],
        translateY: [40, 0],
        filter: ["blur(14px)", "blur(0px)"],
        duration: 780,
        delay: stagger(100),
      })
      .add(
        "[data-hero-letter]",
        {
          opacity: [0, 1],
          translateY: [130, 0],
          rotateX: [-85, 0],
          filter: ["blur(8px)", "blur(0px)"],
          duration: 1050,
          delay: stagger(38),
        },
        "-=560",
      )
      .add(
        "[data-hero-action]",
        {
          opacity: [0, 1],
          translateY: [28, 0],
          scale: [0.92, 1],
          duration: 620,
          delay: stagger(110),
        },
        "-=400",
      )
      .add(
        "[data-scroll-hint]",
        {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 700,
        },
        "-=260",
      );

    const hint = root.querySelector("[data-scroll-hint]");
    if (hint) {
      animate(hint, {
        translateY: [0, 8],
        duration: 1400,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
        delay: 1200,
      });
    }

    const strips = root.querySelectorAll(".hero-glass-strips span");
    if (strips.length) {
      animate(strips, {
        opacity: [0.15, 0.55, 0.15],
        duration: 4200,
        delay: stagger(400),
        ease: "inOut(2)",
        loop: true,
      });
    }

    const aurora = root.querySelectorAll(".hero-aurora span");
    if (aurora.length) {
      animate(aurora, {
        scale: [1, 1.18],
        opacity: [0.25, 0.5],
        duration: 7000,
        delay: stagger(500),
        ease: "inOut(2)",
        loop: true,
        alternate: true,
      });
    }
  });

  return () => scope.revert();
}

export function rotateRole(
  el: HTMLElement,
  nextText: string,
  onDone?: () => void,
) {
  if (prefersReducedMotion()) {
    el.textContent = nextText;
    onDone?.();
    return;
  }

  createTimeline()
    .add(el, {
      opacity: [1, 0],
      translateY: [0, -14],
      filter: ["blur(0px)", "blur(8px)"],
      duration: 300,
      ease: "in(3)",
      onComplete: () => {
        el.textContent = nextText;
      },
    })
    .add(el, {
      opacity: [0, 1],
      translateY: [16, 0],
      filter: ["blur(8px)", "blur(0px)"],
      duration: 460,
      ease: "out(4)",
      onComplete: () => onDone?.(),
    });
}
