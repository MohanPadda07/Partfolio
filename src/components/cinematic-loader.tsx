"use client";

import { useEffect, useRef } from "react";
import { runLoader } from "@/animations/loader";
import { profile } from "@/data/portfolio";

export function CinematicLoader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) {
      onDone();
      return;
    }
    return runLoader(root.current, onDone);
  }, [onDone]);

  return (
    <div ref={root} className="loader" aria-live="polite" aria-busy="true">
      <div className="loader-inner">
        <p data-loader-mark className="loader-mark">
          {profile.shortName}
          <span>.</span>
        </p>
        <div className="loader-meta">
          <span data-loader-digit>loading</span>
          <span data-loader-progress>000</span>
        </div>
        <div className="loader-track">
          <i data-loader-bar />
        </div>
      </div>
    </div>
  );
}
