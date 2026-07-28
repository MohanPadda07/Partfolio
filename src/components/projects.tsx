"use client";

import Image from "next/image";
import { Github } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/animations/reduced";
import { resetTilt, tilt } from "@/animations/tilt";
import { Section } from "@/components/section";
import { projects } from "@/data/portfolio";

export function Projects() {
  const featured = useMemo(() => projects.find((project) => project.featured), []);
  const secondary = useMemo(
    () => projects.filter((project) => !project.featured),
    [],
  );
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!spotlightRef.current || prefersReducedMotion()) return;

    const update = () => {
      const rect = spotlightRef.current?.getBoundingClientRect();
      if (!rect) return;
      const viewport = window.innerHeight;
      const travel = Math.max(rect.height - viewport, 1);
      const next = Math.min(Math.max((-rect.top + viewport * 0.15) / travel, 0), 1);
      setProgress(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Section id="work" mode="scale">
      <div data-reveal className="work-heading">
        <p className="label">Selected work</p>
        <h2>
          Built to be
          <br />
          <span>used, not just seen.</span>
        </h2>
      </div>
      {featured ? (
        <div
          ref={spotlightRef}
          className="project-spotlight"
          style={{ "--project-progress": progress } as CSSProperties}
        >
          <div className="project-spotlight-stage glass-panel">
            <div className="project-spotlight-copy" data-reveal>
              <p className="label">Pinned project spotlight</p>
              <p className="period">{featured.period}</p>
              <h3>{featured.name}</h3>
              <p className="project-spotlight-summary">{featured.summary}</p>
              <div className="project-beats">
                {featured.bullets.map((beat, index) => (
                  <p
                    key={beat}
                    className="project-beat"
                    style={
                      {
                        "--beat-index": index,
                      } as CSSProperties
                    }
                  >
                    {beat}
                  </p>
                ))}
              </div>
              <ul className="tech-badges">
                {featured.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="magnetic"
                  className="project-link"
                >
                  GitHub <Github size={15} aria-hidden />
                </a>
                <span aria-label="Live demo unavailable">Demo unavailable</span>
              </div>
            </div>
            <div className="project-spotlight-visual" data-reveal>
              <div className="project-spotlight-media project-media-contain">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 55vw"
                  className="project-image project-image-contain"
                />
                <div className="project-spotlight-mask" aria-hidden />
                <span className="media-light" aria-hidden />
              </div>
            </div>
          </div>
        </div>
      ) : null}
      <div className="project-grid">
        {secondary.map((p, i) => {
          const fit = p.mediaFit ?? "cover";
          return (
            <article
              key={p.name}
              data-reveal
              className={`project project-${i} project-fit-${fit}`}
              onPointerMove={(e) => tilt(e.currentTarget, e)}
              onPointerLeave={(e) => resetTilt(e.currentTarget)}
            >
              <div className="project-border" aria-hidden />
              <div className="project-glow" aria-hidden />
              <div className={`project-media project-media-${fit}`}>
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  priority={Boolean(p.featured)}
                  sizes="(max-width:800px) 100vw, 66vw"
                  className={`project-image project-image-${fit}`}
                />
                <span className="media-light" aria-hidden />
              </div>
              <div className="project-copy">
                <div className="project-meta">
                  <p className="project-type">
                    {p.featured ? "Featured project" : "Project"}
                  </p>
                  <p className="period">{p.period}</p>
                </div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {p.featured && (
                  <ul className="project-bullets">
                    {p.bullets.slice(0, 3).map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                <ul className="tech-badges">
                  {p.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="magnetic"
                    className="project-link"
                  >
                    GitHub <Github size={15} aria-hidden />
                  </a>
                  <span aria-label="Live demo unavailable">Demo unavailable</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
