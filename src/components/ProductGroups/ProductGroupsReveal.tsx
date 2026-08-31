"use client";

import { useEffect, useRef, type ReactNode } from "react";

import styles from "./ProductGroups.module.css";

export function ProductGroupsReveal({
  children,
}: Readonly<{ children: ReactNode }>) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    let revealTimer: number | undefined;

    if (!root) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.revealComplete = "true";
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

        revealTimer = window.setTimeout(() => {
          delete root.dataset.revealReady;
          delete root.dataset.revealed;
          root.dataset.revealComplete = "true";
        }, 950);
      },
      { rootMargin: "0px 0px -10%", threshold: 0.08 },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();

      if (revealTimer) {
        window.clearTimeout(revealTimer);
      }
    };
  }, []);

  return (
    <div className={styles.revealRoot} ref={rootRef}>
      {children}
    </div>
  );
}
