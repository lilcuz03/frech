"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Lightbulb } from "lucide-react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

import { readingTime, type Block, type Post } from "@/data/posts";
import "@/styles/blog.css";

const EASE = [0.16, 1, 0.3, 1] as const;

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: EASE },
};

function Content({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <motion.h2
          id={slugify(block.text)}
          {...reveal}
        >
          {block.text}
        </motion.h2>
      );
    case "p":
      return <motion.p {...reveal}>{block.text}</motion.p>;
    case "ul":
      return (
        <motion.ul {...reveal}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </motion.ul>
      );
    case "tip":
      return (
        <motion.aside
          className="bp-tip"
          {...reveal}
        >
          <Lightbulb
            size={22}
            aria-hidden
          />
          <p>{block.text}</p>
        </motion.aside>
      );
  }
}

export default function BlogPost({
  post,
  related,
}: {
  post: Post;
  related: Post[];
}) {
  const headings = post.blocks.filter(
    (b): b is Extract<Block, { type: "h2" }> => b.type === "h2",
  );
  const [active, setActive] = useState(
    headings[0] ? slugify(headings[0].text) : "",
  );

  // Reading progress along the top of the screen
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  // Highlights the contents link for the section being read
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((h) => {
      const el = document.getElementById(slugify(h.text));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post.slug]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="bp-progress"
        style={{ scaleX: progress }}
        aria-hidden
      />

      <header className="bp-head">
        <div className="header-shell bp-head-inner">
          <nav
            className="bp-crumbs"
            aria-label="Breadcrumb"
          >
            <Link href="/blog">Blog</Link>
            <span aria-hidden>/</span>
            <span>{post.category}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {post.title}
          </motion.h1>
          <motion.p
            className="bp-lead"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            {post.excerpt}
          </motion.p>
          <p className="bp-meta">
            {formatDate(post.date)} · {readingTime(post)} min read
          </p>
        </div>
      </header>

      <div className="bp">
        <motion.div
          key={post.slug}
          className="header-shell bp-cover"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <Image
            src={`/images/blog/${post.slug}.jpg`}
            alt=""
            width={1600}
            height={1000}
            sizes="(min-width: 1024px) 80vw, 100vw"
            preload
            onError={(e) =>
              (e.currentTarget.parentElement!.style.display = "none")
            }
          />
        </motion.div>
        <div className="header-shell bp-layout">
          {headings.length > 1 && (
            <aside
              className="bp-toc"
              aria-label="In this article"
            >
              <p>In this article</p>
              <ol>
                {headings.map((h) => {
                  const id = slugify(h.text);
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={id === active ? "true" : undefined}
                      >
                        {h.text}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </aside>
          )}

          <article className="bp-body">
            {post.blocks.map((block, i) => (
              <Content
                key={i}
                block={block}
              />
            ))}

            <motion.div
              className="bp-cta"
              {...reveal}
            >
              <h2>Need help with this?</h2>
              <p>
                Tell us about your property and we&rsquo;ll get back to you.
              </p>
              <Link
                href={`/contact?service=${post.quote}`}
                className="bp-button"
              >
                Get a quote
                <ArrowUpRight
                  size={18}
                  aria-hidden
                />
              </Link>
            </motion.div>
          </article>
        </div>

        {related.length > 0 && (
          <section
            className="header-shell bp-related"
            aria-labelledby="related-title"
          >
            <h2 id="related-title">Keep reading</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/blog/${item.slug}`}>
                    <span>{item.category}</span>
                    <strong>{item.title}</strong>
                    <ArrowUpRight
                      size={20}
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </MotionConfig>
  );
}
