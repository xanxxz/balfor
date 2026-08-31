"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function AboutHistoryReveal({
  children,
}: Readonly<{ children: ReactNode }>) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const chapters = Array.from(
      root.querySelectorAll<HTMLElement>("[data-history-chapter]"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      chapters.forEach((chapter) => {
        chapter.dataset.revealed = "true";
      });
      return;
    }

    root.dataset.revealReady = "true";
    let pendingChapters = chapters.length;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const chapter = entry.target as HTMLElement;
          chapter.dataset.revealed = "true";
          observer.unobserve(chapter);
          pendingChapters -= 1;

          if (pendingChapters === 0) {
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 },
    );

    chapters.forEach((chapter) => observer.observe(chapter));

    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
