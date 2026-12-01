"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targetSelector = "[data-reveal]";
const duration = 580;
const stagger = 65;

function getHashTarget() {
  try {
    return document.getElementById(decodeURIComponent(location.hash.slice(1)));
  } catch {
    return null;
  }
}

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main-content");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!main || preference.matches || !window.IntersectionObserver ||
        !Element.prototype.animate) return;

    const active = new Map<Element, Animation>();
    const targets = main.querySelectorAll<HTMLElement>(targetSelector);

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);

        const hashTarget = getHashTarget();
        if (preference.matches || target.contains(document.activeElement) ||
            (hashTarget && (target.contains(hashTarget) || hashTarget.contains(target)))) continue;

        const order = Number(target.getAttribute("data-reveal")) || 0;
        const animation = target.animate(
          [{ opacity: 0.24, translate: "0 16px" }, { opacity: "1", translate: "0 0" }],
          { duration, delay: order * stagger, fill: "backwards", easing: "cubic-bezier(.2,.72,.26,1)" },
        );
        active.set(target, animation);
        animation.onfinish = () => active.delete(target);
      }
    }, { rootMargin: "0px 0px -3% 0px" });

    function show(target: Element) {
      observer.unobserve(target);
      active.get(target)?.cancel();
      active.delete(target);
    }

    function onFocus(event: FocusEvent) {
      const target = (event.target as Element | null)?.closest(targetSelector);
      if (target && main?.contains(target)) show(target);
    }

    function onHashChange() {
      const hashTarget = getHashTarget();
      if (!hashTarget) return;
      for (const target of targets) {
        if (hashTarget.contains(target) || target.contains(hashTarget)) show(target);
      }
    }

    function stop() {
      observer.disconnect();
      for (const animation of active.values()) animation.cancel();
      active.clear();
    }

    function onPreferenceChange() {
      if (preference.matches) stop();
    }

    for (const target of targets) observer.observe(target);
    onHashChange();
    document.addEventListener("focusin", onFocus);
    window.addEventListener("hashchange", onHashChange);
    preference.addEventListener("change", onPreferenceChange);

    return () => {
      stop();
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("hashchange", onHashChange);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, [pathname]);

  return null;
}
