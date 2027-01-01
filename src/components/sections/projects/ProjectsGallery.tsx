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

import { projectTabs, projects, type Project } from "@/data/projects";
import "@/styles/projects-page.css";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Line drawings that play until a photo is added. Keyed by the project's
   `tab` in lower case. Anything not listed gets the "default" drawing. */
const art: Record<string, string[]> = {
  roofing: [
    "M25 95 L120 28 L215 95",
    "M50 105 L120 58 L190 105",
    "M80 118 V130 M120 104 V124 M160 118 V130",
    "M20 135 H220",
  ],
  renovation: [
    "M40 25 H150 V55 H40 Z",
    "M150 40 H180 V80 H105 V100",
    "M95 100 H115 V135 H95 Z",
    "M20 135 H220",
  ],
  painting: [
    "M45 40 H165 V70 H45 Z",
    "M165 55 H190 V95 H110 V108",
    "M100 108 H120 V138 H100 Z",
    "M60 52 H140",
  ],
  electrical: [
    "M135 18 L88 86 H122 L106 134 L162 64 H127 Z",
    "M20 102 H62 V70 H88",
    "M180 70 H200 V102 H220",
  ],
  plumbing: [
    "M28 48 H122 V102 H208",
    "M22 38 V58 M214 92 V112",
    "M122 102 V126",
    "M165 118 C157 128 157 138 165 138 C173 138 173 128 165 118",
  ],
  tiling: [
    "M50 28 H190 V122 H50 Z",
    "M97 28 V122 M143 28 V122",
    "M50 59 H190 M50 91 H190",
  ],
  paving: [
    "M30 82 H210 V132 H30 Z",
    "M30 107 H210",
    "M72 82 V107 M126 82 V107 M178 82 V107",
    "M50 107 V132 M100 107 V132 M152 107 V132 M192 107 V132",
  ],
  ceilings: [
    "M25 30 H215 V120 H25 Z",
    "M25 62 H215",
    "M95 30 V62 M165 30 V62",
    "M120 62 V80 M104 94 C104 80 136 80 136 94 Z",
  ],
  carpentry: [
    "M78 132 V34 H162 V132",
    "M92 132 V48 H148 V132",
    "M134 92 H142",
    "M20 132 H220",
  ],
  default: [
    "M20 135 H220",
    "M50 135 V80 H170 V135",
    "M35 87 L110 30 L185 87",
    "M95 135 V103 H125 V135",
  ],
};

function Card({ project, index }: { project: Project; index: number }) {
  const [hasPhoto, setHasPhoto] = useState(false);
  const paths = art[project.tab.toLowerCase()] ?? art.default;

  return (
    <motion.li
      layout
      className="pg-item"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <article
        className="pg-card"
        data-photo={hasPhoto}
      >
        <div className="pg-visual">
          {/* Before: faint dashed sketch */}
          <svg
            className="pg-art pg-before"
            viewBox="0 0 240 150"
            aria-hidden
          >
            {paths.map((d) => (
              <path
                key={d}
                d={d}
              />
            ))}
          </svg>
          {/* After: the same sketch in gold, revealed by the scan line */}
          <svg
            className="pg-art pg-after"
            viewBox="0 0 240 150"
            aria-hidden
          >
            {paths.map((d) => (
              <path
                key={d}
                d={d}
              />
            ))}
          </svg>
          <span
            className="pg-scan"
            aria-hidden
          />

          <Image
            src={`/images/projects/${project.id}-after.jpg`}
            alt={`${project.title} in ${project.location}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="pg-image"
            onLoad={() => setHasPhoto(true)}
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          />

          {project.before && <span className="pg-badge">Before / After</span>}
        </div>

        <div className="pg-info">
          <span className="pg-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{project.title}</h3>
          <p className="pg-meta">
            {project.tab} · {project.location} · {project.year}
          </p>
          <p className="pg-summary">{project.summary}</p>
          <Link
            href={`/contact?service=${project.quote}`}
            className="pg-link"
          >
            Quote a job like this
            <ArrowUpRight
              size={16}
              aria-hidden
            />
          </Link>
        </div>
      </article>
    </motion.li>
  );
}

export default function ProjectsGallery() {
  const [tab, setTab] = useState("All");
  const tabsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => tab === "All" || project.tab === tab);

  // Slides the chosen filter to the middle of the row (only scrolls the row,
  // never the page)
  useEffect(() => {
    const box = tabsRef.current;
    const chip = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!box || !chip) return;
    box.scrollTo({
      left: chip.offsetLeft - (box.clientWidth - chip.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [tab, reduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="pg"
        aria-label="Our projects"
      >
        <div className="header-shell">
          <div className="pg-bar">
            <div
              ref={tabsRef}
              className="pg-tabs"
              role="group"
              aria-label="Filter projects"
            >
              {projectTabs.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === tab}
                  onClick={() => setTab(name)}
                >
                  {name}
                  {name === tab && (
                    <motion.span
                      layoutId="pg-underline"
                      className="pg-underline"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                </button>
              ))}
            </div>
            <p
              className="pg-count"
              aria-live="polite"
            >
              {visible.length} {visible.length === 1 ? "project" : "projects"}
            </p>
          </div>

          <ul className="pg-grid">
            <AnimatePresence mode="popLayout">
              {visible.map(({ project, index }) => (
                <Card
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
