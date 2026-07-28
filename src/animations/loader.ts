"use client";

import { animate, createTimeline, stagger } from "animejs";
import { prefersReducedMotion } from "@/animations/reduced";

export function runLoader(root: HTMLElement, onComplete: () => void) {
  if (prefersReducedMotion()) {
    onComplete();
    return () => undefined;
  }

  const progress = root.querySelector<HTMLElement>("[data-loader-progress]");
  const digits = root.querySelectorAll("[data-loader-digit]");
  const mark = root.querySelector("[data-loader-mark]");
  const bar = root.querySelector("[data-loader-bar]");

  const state = { value: 0 };

  const timeline = createTimeline({
    defaults: { ease: "out(3)" },
    onComplete: () => {
      createTimeline()
        .add(root, {
          clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"],
          duration: 900,
          ease: "inOut(3)",
          onComplete,
        });
    },
  });

  timeline
    .add(mark as HTMLElement, {
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 500,
    })
    .add(
      digits,
      {
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 450,
        delay: stagger(60),
      },
      "-=200",
    )
    .add(
      state,
      {
        value: 100,
        duration: 1600,
        ease: "inOut(2)",
        onUpdate: () => {
          const v = Math.round(state.value);
          if (progress) progress.textContent = String(v).padStart(3, "0");
          if (bar instanceof HTMLElement) {
            bar.style.transform = `scaleX(${v / 100})`;
          }
        },
      },
      "-=300",
    );

  return () => {
    animate(root, { opacity: 0, duration: 1 });
  };
}
