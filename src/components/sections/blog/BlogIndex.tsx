"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";

import { postCategories, posts, readingTime, type Post } from "@/data/posts";
import "@/styles/blog.css";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Sketches that draw themselves until a cover photo is added.
   Keyed by category in lower case; anything else gets "default". */
const art: Record<string, string[]> = {
  roofing: [
    "M25 95 L120 28 L215 95",
    "M50 105 L120 58 L190 105",
    "M80 118 V130 M120 104 V124 M160 118 V130",
  ],
  renovation: [
    "M40 25 H150 V55 H40 Z",
    "M150 40 H180 V80 H105 V100",
    "M95 100 H115 V135 H95 Z",
  ],
  default: [
    "M70 30 H170 V135 H70 Z",
    "M100 22 H140 V40 H100 Z",
    "M85 65 L93 73 L107 57 M118 68 H155",
    "M85 95 L93 103 L107 87 M118 98 H155",
  ],
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function Cover({ post }: { post: Post }) {
  const [hasPhoto, setHasPhoto] = useState(false);
  const paths = art[post.category.toLowerCase()] ?? art.default;

  return (
    <div
      className="bl-cover"
      data-photo={hasPhoto}
    >
      <svg
        className="bl-art"
        viewBox="0 0 240 150"
        aria-hidden
      >
        {paths.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </svg>
      <Image
        src={`/images/blog/${post.slug}.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="bl-image"
        onLoad={() => setHasPhoto(true)}
        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
      />
      <span className="bl-tag">{post.category}</span>
    </div>
  );
}

function Meta({ post }: { post: Post }) {
  return (
    <p className="bl-meta">
      {formatDate(post.date)} · {readingTime(post)} min read
    </p>
  );
}

export default function BlogIndex() {
  const [category, setCategory] = useState("All");
  const tabsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const shown = posts
    .filter((p) => category === "All" || p.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = shown;

  // Slides the chosen category to the middle of the row (only scrolls the
  // row, never the page)
  useEffect(() => {
    const box = tabsRef.current;
    const chip = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!box || !chip) return;
    box.scrollTo({
      left: chip.offsetLeft - (box.clientWidth - chip.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [category, reduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="bl"
        aria-label="Blog posts"
      >
        <div className="header-shell">
          <div
            ref={tabsRef}
            className="bl-tabs"
            role="group"
            aria-label="Filter articles"
          >
            {postCategories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === category}
                onClick={() => setCategory(name)}
              >
                {name}
                {name === category && (
                  <motion.span
                    layoutId="bl-underline"
                    className="bl-underline"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {featured && (
                <Link
                  href={`/blog/${featured.slug}`}
                  className="bl-featured"
                >
                  <Cover post={featured} />
                  <div className="bl-featured-copy">
                    <span className="bl-kicker">Latest</span>
                    <h2>{featured.title}</h2>
                    <p>{featured.excerpt}</p>
                    <Meta post={featured} />
                    <span className="bl-read">
                      Read article
                      <ArrowUpRight
                        size={18}
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              )}

              {rest.length > 0 && (
                <ul className="bl-grid">
                  {rest.map((post, i) => (
                    <motion.li
                      key={post.slug}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.8,
                        delay: (i % 2) * 0.1,
                        ease: EASE,
                      }}
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="bl-card"
                      >
                        <Cover post={post} />
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <Meta post={post} />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
