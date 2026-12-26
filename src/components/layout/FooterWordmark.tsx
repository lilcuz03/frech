"use client";

import { MotionConfig, motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const letter = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
};

/**
 * Oversized brand wordmark. Each letter rises out of its own mask when the
 * footer scrolls into view (once). Decorative only: the real brand name is
 * in the header and copyright line, so this is hidden from screen readers.
 */
export default function FooterWordmark({ text }: { text: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="footer-wordmark"
        aria-hidden
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {Array.from(text).map((char, i) => (
          <span
            key={`${char}-${i}`}
            className="footer-wordmark-mask"
          >
            <motion.span
              className="footer-wordmark-char"
              variants={letter}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ))}
      </motion.div>
    </MotionConfig>
  );
}
