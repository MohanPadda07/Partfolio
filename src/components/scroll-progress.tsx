"use client";

import { useEffect, useState } from "react";
import { animate } from "animejs";
import { prefersReducedMotion } from "@/animations/reduced";

export function ScrollProgress() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (prefersReducedMotion()) return;

    const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
    if (!bar) return;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      animate(bar, {
        scaleX: p,
        duration: 180,
        ease: "out(3)",
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted) return null;

  return (
    <div className="scroll-progress" aria-hidden>
      <i data-scroll-progress />
    </div>
  );
}
