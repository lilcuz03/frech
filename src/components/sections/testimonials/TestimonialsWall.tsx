"use client";

import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { siteConfig } from "@/config/site";
import { testimonials, type Testimonial } from "@/data/testimonials";
import "@/styles/testimonials.css";

const EASE = [0.16, 1, 0.3, 1] as const;

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, delay: i * 0.08, ease: EASE },
});

const REVIEW_MAIL = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  "My review of TtFRECH",
)}`;

function Stars({ rating }: { rating: number }) {
  return (
    <span
      className="tw-stars"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.09, ease: EASE }}
        >
          <Star
            size={18}
            aria-hidden
            data-on={i < rating}
          />
        </motion.span>
      ))}
    </span>
  );
}

function Byline({ item }: { item: Testimonial }) {
  return (
    <footer>
      <strong>{item.name}</strong>
      <span>
        {item.service} · {item.area}
      </span>
    </footer>
  );
}

function Empty() {
  return (
    <motion.div
      className="tw-empty"
      {...reveal()}
    >
      <Quote
        className="tw-empty-mark"
        size={64}
        strokeWidth={1.25}
        aria-hidden
      />
      <div
        className="tw-empty-stars"
        aria-hidden
      >
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            size={26}
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
      <h2>Our first reviews are on their way.</h2>
      <p>
        We would rather show you real words from real clients than fill this
        page with anything else. Check back soon.
      </p>
      <div className="tw-actions">
        <Link
          href="/contact"
          className="tw-button tw-solid"
        >
          Get a quote
          <ArrowUpRight
            size={18}
            aria-hidden
          />
        </Link>
        <a
          href={REVIEW_MAIL}
          className="tw-button tw-line"
        >
          Already a client? Send us a review
        </a>
      </div>
    </motion.div>
  );
}

export default function TestimonialsWall() {
  const [featured, ...rest] = testimonials;

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="tw"
        aria-label="Client reviews"
      >
        <div className="header-shell">
          {!featured ? (
            <Empty />
          ) : (
            <>
              <motion.figure
                className="tw-featured"
                {...reveal()}
              >
                <Quote
                  className="tw-mark"
                  size={56}
                  strokeWidth={1.25}
                  aria-hidden
                />
                {featured.rating && <Stars rating={featured.rating} />}
                <blockquote>{featured.quote}</blockquote>
                <Byline item={featured} />
              </motion.figure>

              {rest.length > 0 && (
                <ul className="tw-grid">
                  {rest.map((item, i) => (
                    <motion.li
                      key={item.id}
                      {...reveal(i % 3)}
                    >
                      <figure className="tw-card">
                        {item.rating && <Stars rating={item.rating} />}
                        <blockquote>{item.quote}</blockquote>
                        <Byline item={item} />
                      </figure>
                    </motion.li>
                  ))}
                </ul>
              )}

              <motion.p
                className="tw-more"
                {...reveal()}
              >
                Worked with us? <a href={REVIEW_MAIL}>Send us a review</a>
              </motion.p>
            </>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}
