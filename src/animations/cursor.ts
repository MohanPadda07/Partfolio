"use client";

import { animate } from "animejs";
import { finePointer, prefersReducedMotion } from "@/animations/reduced";

export function moveCursor(
  ring: HTMLElement,
  dot: HTMLElement,
  x: number,
  y: number,
  hovering: boolean,
) {
  if (prefersReducedMotion() || !finePointer()) return;

  animate(dot, {
    left: x,
    top: y,
    duration: 80,
    ease: "out(2)",
  });

  animate(ring, {
    left: x,
    top: y,
    scale: hovering ? 2.4 : 1,
    opacity: hovering ? 0.55 : 1,
    duration: 320,
    ease: "out(4)",
  });
}
