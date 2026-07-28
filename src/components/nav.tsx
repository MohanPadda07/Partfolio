"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { animate } from "animejs";
import { MagneticLink } from "@/components/magnetic";
import { prefersReducedMotion } from "@/animations/reduced";
import { navigation, profile } from "@/data/portfolio";

const SECTION_IDS = [...navigation];

function getLenis() {
  return (window as Window & { __lenis?: { scrollTo: (t: string | number | HTMLElement, o?: object) => void } }).__lenis;
}

export function Nav() {
  const [active, setActive] = useState<string>("");
  const lockUntil = useRef(0);

  useEffect(() => {
    const updateFromScroll = () => {
      if (Date.now() < lockUntil.current) return;

      const probe = window.innerHeight * 0.28;
      let current = "";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= probe) current = id;
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    const el = document.querySelector<HTMLElement>(
      `.nav-link[data-nav="${active}"]`,
    );
    if (!el) return;
    animate(el, {
      scale: [1, 1.05, 1],
      duration: 380,
      ease: "out(4)",
    });
  }, [active]);

  const goTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    setActive(id);
    lockUntil.current = Date.now() + 900;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -24, duration: 1.35 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="nav">
      <a
        className="mark"
        href="#top"
        aria-label={`${profile.name} home`}
        onClick={(e) => {
          e.preventDefault();
          setActive("");
          lockUntil.current = Date.now() + 900;
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(0, { duration: 1.2 });
          else window.scrollTo({ top: 0, behavior: "smooth" });
          history.replaceState(null, "", "#top");
        }}
      >
        {profile.shortName}
        <span>.</span>
      </a>
      <nav aria-label="Primary navigation">
        {SECTION_IDS.map((n) => (
          <a
            key={n}
            href={`#${n}`}
            className={`nav-link${active === n ? " is-active" : ""}`}
            data-nav={n}
            aria-current={active === n ? "true" : undefined}
            onClick={goTo(n)}
          >
            {n}
          </a>
        ))}
      </nav>
      <MagneticLink
        href="#contact"
        className="nav-contact button-ghost"
        strength={0.12}
        onClick={goTo("contact")}
      >
        Contact <ArrowUpRight size={14} aria-hidden />
      </MagneticLink>
    </header>
  );
}
