"use client";

import { useEffect, useState } from "react";
import { Portfolio } from "@/components/portfolio";

export function PortfolioEntry() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <main id="main" className="is-loading" suppressHydrationWarning />;
  }

  return <Portfolio />;
}
