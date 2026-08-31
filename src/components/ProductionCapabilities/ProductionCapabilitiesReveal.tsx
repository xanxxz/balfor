"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProductionCapabilitiesReveal({
  children,
}: Readonly<{ children: ReactNode }>) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.revealed = "true";
      return;
    }

    root.dataset.revealReady = "true";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        root.dataset.revealed = "true";
        observer.unobserve(root);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8%", threshold: 0.06 },
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
