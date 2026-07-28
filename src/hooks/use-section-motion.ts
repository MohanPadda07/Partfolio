"use client";

import { useEffect, useRef } from "react";
import { sectionMotion } from "@/animations/scroll";

type Mode = "rise" | "clip" | "scale" | "slide";

export function useSectionMotion(mode: Mode = "rise") {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return sectionMotion(ref.current, mode);
  }, [mode]);

  return ref;
}
