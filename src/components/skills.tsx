"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { animate, createScope, stagger } from "animejs";
import { skillPulse } from "@/animations/scroll";
import { prefersReducedMotion } from "@/animations/reduced";
import { MagneticButton } from "@/components/magnetic";
import { Section } from "@/components/section";
import { skillOrbit, skills } from "@/data/portfolio";

export function Skills() {
  const constellation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!constellation.current || prefersReducedMotion()) return;

    const scope = createScope({ root: constellation.current }).add(() => {
      const nodes = constellation.current!.querySelectorAll("[data-orbit-node]");
      animate(nodes, {
        opacity: [0, 1],
        scale: [0.6, 1],
        duration: 700,
        delay: stagger(70),
        ease: "out(4)",
      });

      nodes.forEach((node, i) => {
        animate(node, {
          translateY: [0, i % 2 === 0 ? -10 : 10],
          duration: 3200 + i * 180,
          ease: "inOut(2)",
          loop: true,
          alternate: true,
        });
      });

      const ring = constellation.current!.querySelector("[data-orbit-ring]");
      if (ring) {
        animate(ring, {
          rotate: 360,
          duration: 48000,
          ease: "linear",
          loop: true,
        });
      }
    });

    return () => scope.revert();
  }, []);

  return (
    <Section id="skills" mode="slide">
      <div data-reveal className="skill-head">
        <p className="label">Technical range</p>
        <h2>
          Tools follow
          <br />
          the problem.
        </h2>
      </div>

      <div ref={constellation} data-reveal className="skill-constellation">
        <div data-orbit-ring className="orbit-ring">
          {skillOrbit.map((label, i) => {
            const angle = (i / skillOrbit.length) * Math.PI * 2;
            const radius = 42;
            const x = (50 + Math.cos(angle) * radius).toFixed(4);
            const y = (50 + Math.sin(angle) * radius).toFixed(4);
            return (
              <span
                key={label}
                data-orbit-node
                className="orbit-node"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {label}
              </span>
            );
          })}
        </div>
        <div className="orbit-core">
          <span>Stack</span>
          <strong>Graph</strong>
        </div>
      </div>

      <div data-reveal className="skill-map">
        {skills.map(([title, ...list], i) => (
          <div
            className="skill-group"
            key={title}
            style={{ "--i": i } as CSSProperties}
          >
            <p>{title}</p>
            {list.map((s) => (
              <MagneticButton
                key={s}
                strength={0.08}
                onPointerEnter={(e) => skillPulse(e.currentTarget)}
              >
                {s}
              </MagneticButton>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
