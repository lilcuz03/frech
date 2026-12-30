"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { faqs } from "@/data/faqs";
import "@/styles/faq.css";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="faq"
        aria-label="Questions and answers"
      >
        <div className="header-shell">
          <ul className="faq-list">
            {faqs.map(({ q, a }, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={q}
                  className="faq-item"
                  data-open={isOpen}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <h2>
                    <button
                      type="button"
                      id={`faq-q${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      {q}
                      <span
                        className="faq-icon"
                        aria-hidden
                      >
                        <Plus size={22} />
                      </span>
                    </button>
                  </h2>
                  <div
                    className="faq-answer"
                    id={`faq-a${i}`}
                    role="region"
                    aria-labelledby={`faq-q${i}`}
                  >
                    <div>
                      <p>{a}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          <p className="faq-more">
            Something else on your mind?
            <Link href="/contact">
              Ask us{" "}
              <ArrowUpRight
                size={18}
                aria-hidden
              />
            </Link>
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}
