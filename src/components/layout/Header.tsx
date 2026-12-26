"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { navLinks, siteConfig } from "@/config/site";

const SCROLLED_AT = 24;
const HIDE_AFTER = 480;
const DESKTOP_QUERY = "(min-width: 1100px)";
const EASE = [0.16, 1, 0.3, 1] as const;

/* Page-load sequence: brand -> nav links (staggered) -> actions */
const navContainer = {
  hidden: {},
  show: { transition: { delayChildren: 0.3, staggerChildren: 0.07 } },
};
const navItem = {
  hidden: { opacity: 0, y: -14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The menu is "open" only for the path it was opened on, so navigating
  // closes it automatically with no effect needed.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [hovered, setHovered] = useState<string | null>(null);
  const lastY = useRef(0);

  // Thin reading-progress line along the bottom edge of the bar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });

  // Scroll state: solid background after scrolling, hide on scroll down, show on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SCROLLED_AT);

      if (y > HIDE_AFTER && y > lastY.current) setHidden(true);
      else if (y < lastY.current || y <= HIDE_AFTER) setHidden(false);

      lastY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  // Close menu on Escape or when the viewport grows to desktop
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpenPath(null);
    };

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const closeMenu = () => setOpenPath(null);
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const activeHref = navLinks.find((l) => isActive(l.href))?.href ?? null;
  // The gold underline follows the pointer, and rests on the current page
  const indicatorHref = hovered ?? activeHref;

  const transparent = isHome && !scrolled && !open;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className="header"
        data-scrolled={scrolled}
        data-transparent={transparent}
        data-hidden={hidden && !open}
      >
        {/* Top utility bar (desktop only) */}
        <div className="header-topbar">
          <div className="header-shell header-topbar-inner">
            <p className="topbar-item">
              <MapPin
                size={14}
                aria-hidden
              />
              <span>{siteConfig.location}</span>
            </p>

            <div className="topbar-group">
              <a
                href={siteConfig.phone.href}
                className="topbar-item topbar-link"
              >
                <Phone
                  size={14}
                  aria-hidden
                />
                {siteConfig.phone.display}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="topbar-item topbar-link"
              >
                <Mail
                  size={14}
                  aria-hidden
                />
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="header-main">
          <div className="header-shell header-inner">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <Link
                href="/"
                className="brand"
                aria-label={`${siteConfig.name} - home`}
                onClick={closeMenu}
              >
                {/* Replace this span with <Image /> once the logo is ready */}
                <span
                  className="logo-placeholder"
                  aria-hidden
                />
                <span className="brand-text">
                  <span className="brand-name">{siteConfig.shortName}</span>
                  <span className="brand-sub">{siteConfig.descriptor}</span>
                </span>
              </Link>
            </motion.div>

            <motion.nav
              className="nav-desktop"
              aria-label="Primary"
              variants={navContainer}
              initial="hidden"
              animate="show"
              onMouseLeave={() => setHovered(null)}
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  variants={navItem}
                >
                  <Link
                    href={link.href}
                    className="nav-link"
                    aria-current={isActive(link.href) ? "page" : undefined}
                    onMouseEnter={() => setHovered(link.href)}
                    onFocus={() => setHovered(link.href)}
                    onBlur={() => setHovered(null)}
                  >
                    {link.label}
                    {indicatorHref === link.href && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="nav-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 520,
                          damping: 38,
                        }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            <motion.div
              className="header-actions"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            >
              <Link
                href="/contact"
                className="btn-primary header-cta"
              >
                Get a free quote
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
                <span className="burger-line" />
                <span className="burger-line" />
                <span className="burger-line" />
              </button>
            </motion.div>
          </div>

          <motion.span
            className="header-progress"
            style={{ scaleX: progress }}
            aria-hidden
          />
        </div>
      </header>

      {/* Mobile / tablet menu: wipes down from the top, links rise out of a mask */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="header-shell mobile-inner">
              <nav aria-label="Mobile">
                <ul className="mobile-list">
                  {navLinks.map((link, i) => (
                    <li
                      key={link.href}
                      className="mobile-item"
                    >
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{
                          delay: 0.25 + i * 0.055,
                          duration: 0.75,
                          ease: EASE,
                        }}
                      >
                        <Link
                          href={link.href}
                          className="mobile-link"
                          aria-current={
                            isActive(link.href) ? "page" : undefined
                          }
                          onClick={closeMenu}
                        >
                          <span className="mobile-link-index">0{i + 1}</span>
                          <span>{link.label}</span>
                          <ArrowUpRight
                            size={16}
                            className="mobile-link-arrow"
                            aria-hidden
                          />
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="mobile-footer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + navLinks.length * 0.055,
                  duration: 0.7,
                  ease: EASE,
                }}
              >
                <Link
                  href="/contact"
                  className="btn-primary header-cta-mobile"
                  onClick={closeMenu}
                >
                  Get a free quote
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                  />
                </Link>
                <a
                  href={siteConfig.phone.href}
                  className="mobile-contact"
                >
                  <Phone
                    size={16}
                    aria-hidden
                  />
                  {siteConfig.phone.display}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mobile-contact"
                >
                  <Mail
                    size={16}
                    aria-hidden
                  />
                  {siteConfig.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
