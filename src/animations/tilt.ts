"use client";

import { animate } from "animejs";
import { finePointer, prefersReducedMotion } from "@/animations/reduced";

export function tilt(el: HTMLElement, e: React.PointerEvent<HTMLElement>) {
  if (prefersReducedMotion() || !finePointer()) return;
  const r = el.getBoundingClientRect();
  const mx = ((e.clientX - r.left) / r.width) * 100;
  const my = ((e.clientY - r.top) / r.height) * 100;
  el.style.setProperty("--mx", `${mx}%`);
  el.style.setProperty("--my", `${my}%`);
  animate(el, {
    rotateX: (e.clientY - r.top - r.height / 2) / -18,
    rotateY: (e.clientX - r.left - r.width / 2) / 18,
    duration: 240,
    ease: "out(4)",
  });
}

export function resetTilt(el: HTMLElement) {
  animate(el, {
    rotateX: 0,
    rotateY: 0,
    duration: 720,
    ease: "outElastic(1, .45)",
  });
}
