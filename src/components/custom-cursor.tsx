"use client";

import { useEffect, useRef, useState } from "react";
import { moveCursor } from "@/animations/cursor";
import { finePointer, prefersReducedMotion } from "@/animations/reduced";

export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const hovering = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion() || !finePointer()) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (!ring.current || !dot.current) return;
      const target = e.target as HTMLElement | null;
      hovering.current = Boolean(
        target?.closest("a, button, [data-cursor='magnetic'], .project"),
      );
      moveCursor(
        ring.current,
        dot.current,
        e.clientX,
        e.clientY,
        hovering.current,
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="cursor-layer" aria-hidden>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
