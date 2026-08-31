"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CONTACTS } from "@/lib/contacts";

import { Container } from "../Container/Container";
import { CooperationLink } from "../CooperationLink/CooperationLink";
import styles from "./Header.module.css";

const navigation = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/production", label: "Производство" },
  { href: "/contacts", label: "Контакты" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1180px)");

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    desktopMedia.addEventListener("change", handleDesktopChange);

    return () => {
      desktopMedia.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  function isActive(href: (typeof navigation)[number]["href"]) {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link
            className={styles.logo}
            href="/"
            aria-label="BALFOR — на главную"
            onClick={closeMenu}
          >
            <Image
              src="/brand/logo_rus_s.png"
              width={992}
              height={142}
              alt="BALFOR"
              priority
              sizes="(max-width: 1271px) 178px, (max-width: 1514px) 14vw, 212px"
            />
          </Link>

          <div className={styles.desktopContent}>
            <nav className={styles.navigation} aria-label="Основная навигация">
              {navigation.map((item) => (
                <Link
                  className={`${styles.navigationLink} ${
                    isActive(item.href) ? styles.navigationLinkActive : ""
                  }`}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className={styles.actions}>
              <a className={styles.phone} href={CONTACTS.phoneHref}>
                {CONTACTS.phone}
              </a>
              <CooperationLink className={styles.cta}>
                Обсудить сотрудничество
              </CooperationLink>
            </div>
          </div>

          <button
            className={`${styles.menuButton} ${
              isMenuOpen ? styles.menuButtonOpen : ""
            }`}
            type="button"
            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </Container>

      <div
        className={`${styles.mobileMenu} ${
          isMenuOpen ? styles.mobileMenuOpen : ""
        }`}
        id="mobile-navigation"
      >
        <Container>
          <div className={styles.mobileMenuInner}>
            <nav
              className={styles.mobileNavigation}
              aria-label="Мобильная навигация"
            >
              {navigation.map((item) => (
                <Link
                  className={`${styles.mobileNavigationLink} ${
                    isActive(item.href)
                      ? styles.mobileNavigationLinkActive
                      : ""
                  }`}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={closeMenu}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className={styles.mobileActions}>
              <a
                className={styles.mobilePhone}
                href={CONTACTS.phoneHref}
                onClick={closeMenu}
              >
                {CONTACTS.phone}
              </a>
              <CooperationLink
                className={styles.mobileCta}
                onClick={closeMenu}
              >
                Обсудить сотрудничество
              </CooperationLink>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
