"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { prefersReducedMotion } from "@/animations/reduced";

/** Aurora mesh inspired by 21st.dev AuroraBackground — driven with anime.js. */
export function AmbientBackground() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;

    const blobs = root.current.querySelectorAll<HTMLElement>("[data-blob]");
    const particles = root.current.querySelectorAll<HTMLElement>("[data-particle]");
    const aurora = root.current.querySelectorAll<HTMLElement>("[data-aurora]");

    blobs.forEach((blob, i) => {
      animate(blob, {
        translateX: [`${-10 + i * 5}%`, `${12 - i * 4}%`],
        translateY: [`${-8 + i * 3}%`, `${14 - i * 5}%`],
        scale: [1, 1.22, 1],
        duration: 12000 + i * 2600,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
      });
    });

    aurora.forEach((layer, i) => {
      animate(layer, {
        opacity: [0.25, 0.55, 0.3],
        translateX: [`${-6 + i * 3}%`, `${8 - i * 2}%`],
        rotate: [-4 + i, 4 - i],
        duration: 10000 + i * 1800,
        ease: "inOut(2)",
        loop: true,
        alternate: true,
      });
    });

    particles.forEach((p, i) => {
      animate(p, {
        translateY: [0, -36 - (i % 6) * 10],
        opacity: [0.12, 0.7, 0.12],
        duration: 3800 + (i % 8) * 420,
        delay: i * 70,
        ease: "inOut(2)",
        loop: true,
      });
    });
  }, []);

  return (
    <div ref={root} className="ambient" aria-hidden>
      <div data-aurora className="ambient-aurora ambient-aurora-a" />
      <div data-aurora className="ambient-aurora ambient-aurora-b" />
      <div data-aurora className="ambient-aurora ambient-aurora-c" />
      <div data-blob className="ambient-blob ambient-blob-a" />
      <div data-blob className="ambient-blob ambient-blob-b" />
      <div data-blob className="ambient-blob ambient-blob-c" />
      <div className="ambient-grain" />
      <div className="ambient-particles">
        {Array.from({ length: 42 }).map((_, i) => (
          <span
            key={i}
            data-particle
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
