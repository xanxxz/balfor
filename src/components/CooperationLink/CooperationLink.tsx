"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

export type CooperationInterest = "contract" | "dealer";

const cooperationFormSelector = "[data-cooperation-form-panel]";

type CooperationLinkProps = Readonly<{
  children: ReactNode;
  className?: string;
  interest?: CooperationInterest;
  onClick?: () => void;
}>;

type CooperationScrollOptions = Readonly<{
  url?: string;
}>;

function getCooperationScrollTop(formPanel: HTMLElement) {
  const formRect = formPanel.getBoundingClientRect();
  const headerHeight =
    document.querySelector<HTMLElement>("header")?.getBoundingClientRect().height ?? 0;
  const availableViewportHeight = Math.max(0, window.innerHeight - headerHeight);
  const breathingRoom = Math.min(40, Math.max(24, window.innerHeight * 0.04));
  const formTop = window.scrollY + formRect.top;
  const isStackedLayout = window.matchMedia("(max-width: 899px)").matches;
  const verticalOffset = isStackedLayout
    ? breathingRoom
    : formRect.height < availableViewportHeight
      ? (availableViewportHeight - formRect.height) / 2
      : breathingRoom;
  const targetTop =
    formTop - headerHeight - verticalOffset;
  const maximumScrollTop = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );

  return Math.min(Math.max(0, targetTop), maximumScrollTop);
}

function setCooperationHash(url?: string) {
  const nextUrl = new URL(url ?? window.location.href, window.location.origin);

  nextUrl.hash = "cooperation";
  window.history.replaceState(
    window.history.state,
    "",
    `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`,
  );
}

function addCooperationScrollIntent(url: string) {
  const navigationUrl = new URL(url, window.location.origin);

  navigationUrl.searchParams.set("cooperation", "true");
  return `${navigationUrl.pathname}${navigationUrl.search}`;
}

export function scheduleCooperationScroll({ url }: CooperationScrollOptions = {}) {
  let cancelled = false;
  let secondFrame = 0;
  let firstFrame = 0;

  async function schedule() {
    await document.fonts.ready;

    if (cancelled) {
      return;
    }

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const formPanel = document.querySelector<HTMLElement>(
          cooperationFormSelector,
        );

        if (!formPanel || cancelled) {
          return;
        }

        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        window.scrollTo({
          behavior: reduceMotion ? "auto" : "smooth",
          top: getCooperationScrollTop(formPanel),
        });
        setCooperationHash(url);
      });
    });
  }

  void schedule();

  return () => {
    cancelled = true;
    window.cancelAnimationFrame(firstFrame);

    if (secondFrame) {
      window.cancelAnimationFrame(secondFrame);
    }
  };
}

export function CooperationLink({
  children,
  className,
  interest,
  onClick,
}: CooperationLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const hasLocalForm =
    pathname === "/" ||
    pathname === "/contacts" ||
    pathname === "/contract-production";
  const search = interest ? `?interest=${interest}` : "";
  const href = hasLocalForm
    ? `${pathname === "/" ? "/" : pathname}${search}`
    : `/${search}`;
  const navigationHref = `${href}${href.includes("?") ? "&" : "?"}cooperation=true`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.();

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (hasLocalForm && currentUrl === href) {
      scheduleCooperationScroll({ url: href });
      return;
    }

    router.push(addCooperationScrollIntent(href), { scroll: false });
  }

  return (
    <Link className={className} href={navigationHref} onClick={handleClick}>
      {children}
    </Link>
  );
}
