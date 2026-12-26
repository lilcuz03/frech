"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";

import { siteConfig } from "@/config/site";
import "@/styles/quote-banner.css";

const EASE = [0.16, 1, 0.3, 1] as const;

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};
const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.6, ease: "easeInOut" },
  },
};

const WHATSAPP_URL = `https://wa.me/27736101014?text=${encodeURIComponent(
  "Hi TtFRECH, I'd like a quote please.",
)}`;

export default function QuoteBanner() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="quote"
        aria-labelledby="quote-title"
      >
        <div className="header-shell">
          <motion.div
            className="quote-panel"
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.45 }}
          >
            {/* Roofline and chimney, after the logo */}
            <svg
              className="quote-roof"
              viewBox="0 0 240 90"
              aria-hidden
            >
              <motion.path
                d="M8 82 L120 10 L232 82 M62 47 V18 H82 V34"
                variants={draw}
              />
            </svg>

            <motion.h2
              id="quote-title"
              className="quote-title"
              variants={rise}
            >
              Let&rsquo;s talk about your project.
            </motion.h2>
            <motion.p
              className="quote-text"
              variants={rise}
            >
              Send us a few details and we&rsquo;ll arrange a free quote.
            </motion.p>

            <motion.div
              className="quote-actions"
              variants={rise}
            >
              <Link
                href="/contact"
                className="quote-button quote-solid"
              >
                Get a free quote
                <ArrowUpRight
                  size={18}
                  aria-hidden
                />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="quote-button quote-line"
              >
                WhatsApp us
              </a>
            </motion.div>

            <motion.p
              className="quote-phone"
              variants={rise}
            >
              Or call{" "}
              <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
            </motion.p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
