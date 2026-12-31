import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";

import "@/styles/not-found.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <main className="nf">
      <div
        className="nf-grid"
        aria-hidden
      />
      <div
        className="nf-glow"
        aria-hidden
      />

      <div className="header-shell nf-inner">
        <p className="nf-eyebrow">Error 404</p>

        {/* Decorative: the real message is the heading below */}
        <div
          className="nf-code"
          aria-hidden
        >
          <span>4</span>
          <svg
            className="nf-house"
            viewBox="0 0 160 200"
          >
            {/* Roof, walls, door: they draw themselves in order */}
            <path
              className="nf-line"
              pathLength={1}
              style={{ animationDelay: "0.2s" }}
              d="M10 82 L80 22 L150 82"
            />
            <path
              className="nf-line"
              pathLength={1}
              style={{ animationDelay: "0.8s" }}
              d="M26 72 V182 H134 V72"
            />
            <path
              className="nf-line"
              pathLength={1}
              style={{ animationDelay: "1.4s" }}
              d="M64 182 V128 H96 V182"
            />
            <path
              className="nf-line"
              pathLength={1}
              style={{ animationDelay: "1.8s" }}
              d="M40 96 H62 V118 H40 Z"
            />
            {/* The missing brick: an empty gap and a block that never lands */}
            <path
              className="nf-gap"
              d="M102 96 H124 V118 H102 Z"
            />
            <rect
              className="nf-brick"
              x="102"
              y="96"
              width="22"
              height="22"
              rx="2"
            />
          </svg>
          <span>4</span>
        </div>

        <h1 className="nf-title">
          This page isn&rsquo;t <em>on the plan.</em>
        </h1>
        <p className="nf-text">
          The link may be old, or the page may have moved. Let&rsquo;s get you
          back to something solid.
        </p>

        <div className="nf-actions">
          <Link
            href="/"
            className="nf-button nf-solid"
          >
            <Home
              size={18}
              aria-hidden
            />
            Back to home
          </Link>
          <Link
            href="/contact"
            className="nf-button nf-line"
          >
            Get a quote
            <ArrowUpRight
              size={18}
              aria-hidden
            />
          </Link>
        </div>

        <nav
          className="nf-links"
          aria-label="Popular pages"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
