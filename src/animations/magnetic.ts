"use client";

import { animate } from "animejs";
import { finePointer, prefersReducedMotion } from "@/animations/reduced";

export function magnetic(
  el: HTMLElement,
  e: React.PointerEvent<HTMLElement>,
  strength = 0.22,
) {
  if (prefersReducedMotion() || !finePointer()) return;
  const r = el.getBoundingClientRect();
  animate(el, {
    translateX: (e.clientX - r.left - r.width / 2) * strength,
    translateY: (e.clientY - r.top - r.height / 2) * strength,
    scale: 1.035,
    duration: 280,
    ease: "out(4)",
  });
}

export function magneticReset(el: HTMLElement) {
  animate(el, {
    translateX: 0,
    translateY: 0,
    scale: 1,
    duration: 700,
    ease: "outElastic(1, .55)",
  });
}

export function pressIn(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  animate(el, { scale: 0.96, duration: 120, ease: "out(3)" });
}

export function pressOut(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  animate(el, { scale: 1, duration: 320, ease: "out(4)" });
}
