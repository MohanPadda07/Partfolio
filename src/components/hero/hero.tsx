"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroMotion, rotateRole } from "@/animations/hero";
import { MagneticLink } from "@/components/magnetic";
import { profile, socials } from "@/data/portfolio";
import { prefersReducedMotion } from "@/animations/reduced";

const HeroScene = dynamic(
  () =>
    import("@/components/hero/hero-scene").then((m) => m.HeroScene),
  {
    ssr: false,
    loading: () => <div className="hero-canvas hero-canvas-fallback" />,
  },
);

const DotField = dynamic(
  () => import("@/components/hero/dot-field").then((m) => m.DotField),
  { ssr: false },
);

function HeroTitle({ name }: { name: string }) {
  const [first, ...rest] = name.split(" ");
  const last = rest.join(" ");
  let letterIndex = 0;

  const renderWord = (word: string, className: string) => (
    <span className={`hero-word ${className}`} key={className}>
      {word.split("").map((c) => {
        const i = letterIndex++;
        return (
          <span data-hero-letter key={`${className}-${c}-${i}`}>
            {c}
          </span>
        );
      })}
    </span>
  );

  return (
    <h1 aria-label={name} className="hero-title">
      {renderWord(first, "hero-word-first")}
      {last ? renderWord(last, "hero-word-last") : null}
    </h1>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const roleIndex = useRef(0);

  useEffect(() => {
    if (!root.current) return;
    return heroMotion(root.current);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      roleIndex.current = (roleIndex.current + 1) % profile.roles.length;
      if (roleRef.current) {
        rotateRole(roleRef.current, profile.roles[roleIndex.current]);
      }
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!root.current || !copy.current) return;
    if (prefersReducedMotion()) return;

    const stage = root.current;
    const el = copy.current;
    let raf = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tx = nx * 10;
      ty = ny * 8;

      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        animate(el, {
          translateX: tx,
          translateY: ty,
          duration: 260,
          ease: "out(4)",
        });
      });
    };

    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      animate(el, {
        translateX: 0,
        translateY: 0,
        duration: 520,
        ease: "out(4)",
      });
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const email = socials.find((s) => s.kind === "email")?.href ?? "#contact";

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(target, { offset: -24, duration: 1.35 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="top" ref={root} className="hero">
      <DotField />
      <HeroScene />
      <div className="hero-veil" aria-hidden />
      <div className="hero-aurora" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="hero-glass-strips" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="hero-copy" ref={copy}>
        <p data-hero-copy className="overline hero-badge">
          <span className="hero-badge-dot" />
          {profile.education.school.split(",")[0]} · CS
        </p>
        <HeroTitle name={profile.name} />
        <p data-hero-copy className="hero-role">
          <i />
          <span ref={roleRef}>{profile.roles[0]}</span>
        </p>
        <p data-hero-copy className="hero-sub">
          {profile.headline}
        </p>
        <div data-hero-copy className="actions">
          <MagneticLink
            data-hero-action
            href="#work"
            className="button primary button-shimmer"
            onClick={scrollTo("work")}
          >
            Selected work{" "}
            <b>
              <ArrowUpRight size={16} aria-hidden />
            </b>
          </MagneticLink>
          <MagneticLink
            data-hero-action
            href={email}
            className="button secondary"
          >
            Start a conversation
          </MagneticLink>
        </div>
      </div>
      <a
        data-scroll-hint
        href="#about"
        className="scroll-hint"
        aria-label="Scroll to about"
        onClick={scrollTo("about")}
      >
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden />
      </a>
    </section>
  );
}
