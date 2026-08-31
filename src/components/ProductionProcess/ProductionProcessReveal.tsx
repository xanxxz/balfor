"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProductionProcessReveal({
  children,
}: Readonly<{ children: ReactNode }>) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const items = Array.from(
      root.querySelectorAll<HTMLElement>("[data-process-step]"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => {
        item.dataset.revealed = "true";
      });
      return;
    }

    root.dataset.revealReady = "true";
    let pendingItems = items.length;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const item = entry.target as HTMLElement;
          item.dataset.revealed = "true";
          observer.unobserve(item);
          pendingItems -= 1;
        });

        if (pendingItems === 0) {
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
