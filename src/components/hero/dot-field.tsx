"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/animations/reduced";

type Particle = {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
};

const COLORS = ["#4b9bff", "#7eb6ff", "#5aa4ff", "#3d7fd4", "#9ec7ff"];

/**
 * Cursor-reactive particle field adapted from 21st.dev Dot Grid Hero patterns.
 * Implemented with canvas + rAF (no Framer Motion — anime.js powers UI motion).
 */
export function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const mouse = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];
    let raf = 0;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let visible = true;

    const gap = 56;
    const radius = 130;
    const spring = 0.07;
    const damp = 0.82;
    const force = 8;

    const build = () => {
      const list: Particle[] = [];
      const cols = Math.ceil(W / gap) + 1;
      const rows = Math.ceil(H / gap) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * gap + (Math.random() - 0.5) * gap * 0.4;
          const oy = r * gap + (Math.random() - 0.5) * gap * 0.4;
          list.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            r: 1.1 + Math.random() * 1.4,
            alpha: 0.18 + Math.random() * 0.35,
          });
        }
      }
      particles = list;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const draw = () => {
      if (document.hidden || !visible) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, W, H);
      const ir2 = radius * radius;
      const active = mouse.active && !reduced;

      for (const p of particles) {
        if (active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < ir2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = ((radius - d) / radius) ** 2 * force;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }

        p.vx += (p.ox - p.x) * spring;
        p.vy += (p.oy - p.y) * spring;
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx;
        p.y += p.vy;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const glow = Math.min(speed * 0.08, 0.55);
        ctx.beginPath();
        ctx.fillStyle = COLORS[(p.ox | 0) % COLORS.length];
        ctx.globalAlpha = Math.min(1, p.alpha + glow);
        ctx.arc(p.x, p.y, p.r + glow * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(draw);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-dotfield" aria-hidden />;
}
