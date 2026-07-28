"use client";

import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/animations/reduced";
import { About } from "@/components/about";
import { AmbientBackground } from "@/components/ambient-background";
import { CinematicLoader } from "@/components/cinematic-loader";
import { Contact } from "@/components/contact";
import { CustomCursor } from "@/components/custom-cursor";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero/hero";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { ScrollProgress } from "@/components/scroll-progress";
import { Skills } from "@/components/skills";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function Portfolio() {
  const [ready, setReady] = useState(false);
  const onLoaderDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.92,
    });

    window.__lenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [ready]);

  return (
    <>
      {!ready && <CinematicLoader onDone={onLoaderDone} />}
      <a className="skip" href="#main">
        Skip to content
      </a>
      <CustomCursor />
      <ScrollProgress />
      <AmbientBackground />
      <Nav />
      <main id="main" className={ready ? "is-ready" : "is-loading"}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
