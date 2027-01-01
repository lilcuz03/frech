"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { navLinks, siteConfig } from "@/config/site";

/* Header logo: roof and wordmark only (no tagline), transparent PNG.
   File: public/images/logo.png. Set to null to show the text fallback. */
const LOGO: string | null = "/images/logo.png";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  // Open only on the path it was opened on, so navigating closes it
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    document.documentElement.classList.add("menu-open");
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    const onResize = () => {
      if (desktop.matches) setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const highlighted = hovered ?? navLinks.find((l) => isActive(l.href))?.href;

  // White bar everywhere except over the top of the home hero
  const solid = !open && (scrolled || pathname !== "/");

  return (
    <MotionConfig reducedMotion="user">
      <header
        className="header"
        data-solid={solid}
      >
        <motion.div
          className="header-bar"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Link
            href="/"
            className="brand"
            aria-label={`${siteConfig.name} - home`}
            onClick={() => setOpenPath(null)}
          >
            {LOGO ? (
              <Image
                src={LOGO}
                alt=""
                width={1980}
                height={674}
                loading="eager"
                className="brand-logo"
              />
            ) : (
              <>
                <svg
                  className="brand-roof"
                  viewBox="0 0 40 24"
                  aria-hidden
                >
                  <path d="M2 21 L20 4 L38 21 M10 13 V5 H14 V10" />
                </svg>
                <span className="brand-name">{siteConfig.shortName}</span>
              </>
            )}
          </Link>

          <nav
            className="nav-desktop"
            aria-label="Primary"
            onMouseLeave={() => setHovered(null)}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={isActive(link.href) ? "page" : undefined}
                onMouseEnter={() => setHovered(link.href)}
                onFocus={() => setHovered(link.href)}
                onBlur={() => setHovered(null)}
              >
                {highlighted === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link
              href="/contact"
              className="header-cta"
            >
              Get a quote
              <ArrowUpRight
                size={16}
                aria-hidden
              />
            </Link>
            <button
              type="button"
              className="burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              <span />
              <span />
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06, ease: EASE }}
                  >
                    <Link
                      href={link.href}
                      className="mobile-link"
                      aria-current={isActive(link.href) ? "page" : undefined}
                      onClick={() => setOpenPath(null)}
                    >
                      {link.label}
                      <ArrowUpRight
                        size={22}
                        aria-hidden
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mobile-actions">
              <Link
                href="/contact"
                className="mobile-cta"
                onClick={() => setOpenPath(null)}
              >
                Get a quote
              </Link>
              <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
