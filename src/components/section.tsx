"use client";

import { ReactNode } from "react";
import { useSectionMotion } from "@/hooks/use-section-motion";

type Mode = "rise" | "clip" | "scale" | "slide";

export function Section({
  id,
  children,
  mode = "rise",
  className = "",
}: {
  id: string;
  children: ReactNode;
  mode?: Mode;
  className?: string;
}) {
  const ref = useSectionMotion(mode);
  return (
    <section id={id} ref={ref} className={`section ${className}`}>
      {children}
    </section>
  );
}
