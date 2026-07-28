"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import {
  magnetic,
  magneticReset,
  pressIn,
  pressOut,
} from "@/animations/magnetic";

type Shared = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function MagneticLink({
  children,
  className = "",
  strength = 0.22,
  ...props
}: Shared & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      className={`magnetic ${className}`}
      data-cursor="magnetic"
      onPointerMove={(e) => magnetic(e.currentTarget, e, strength)}
      onPointerLeave={(e) => magneticReset(e.currentTarget)}
      onPointerDown={(e) => pressIn(e.currentTarget)}
      onPointerUp={(e) => pressOut(e.currentTarget)}
    >
      {children}
    </a>
  );
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.18,
  ...props
}: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`magnetic ${className}`}
      data-cursor="magnetic"
      onPointerMove={(e) => magnetic(e.currentTarget, e, strength)}
      onPointerLeave={(e) => magneticReset(e.currentTarget)}
      onPointerDown={(e) => pressIn(e.currentTarget)}
      onPointerUp={(e) => pressOut(e.currentTarget)}
    >
      {children}
    </button>
  );
}
