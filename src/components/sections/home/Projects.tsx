"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronsLeftRight } from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import { projects } from "@/data/projects";
import "@/styles/projects.css";

const EASE = [0.16, 1, 0.3, 1] as const;

function Photo({ id, side }: { id: string; side: "before" | "after" }) {
  return (
    <div className={`compare-layer compare-${side}`}>
      <Image
        src={`/images/projects/${id}-${side}.jpg`}
        alt={`${side === "before" ? "Before" : "After"} the work`}
        fill
        sizes="(min-width: 1200px) 1150px, 100vw"
        className="compare-image"
        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
      />
      <span className="compare-label">
        {side === "before" ? "Before" : "After"}
      </span>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(projects[0]);
  const [position, setPosition] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const intro = useRef<ReturnType<typeof animate>>(null);

  // Sweeps the handle once, so visitors see it can be dragged
  useEffect(() => {
    if (!inView || reduceMotion) return;
    intro.current = animate(50, [50, 82, 18, 50], {
      duration: 2.4,
      ease: "easeInOut",
      onUpdate: setPosition,
    });
    return () => intro.current?.stop();
  }, [inView, reduceMotion, active]);

  // Slides the chosen tab to the middle of the row (only scrolls the row,
  // never the page)
  useEffect(() => {
    const box = tabsRef.current;
    const tab = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!box || !tab) return;
    box.scrollTo({
      left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active, reduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="projects"
        aria-labelledby="projects-title"
      >
        <div className="header-shell">
          <div className="projects-head">
            <h2
              id="projects-title"
              className="projects-title"
            >
              See the difference.
            </h2>

            <div
              ref={tabsRef}
              className="projects-tabs"
              role="group"
              aria-label="Projects"
            >
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="projects-tab"
                  aria-pressed={project.id === active.id}
                  onClick={() => {
                    setActive(project);
                    setPosition(50);
                  }}
                >
                  {project.id === active.id && (
                    <motion.span
                      layoutId="projects-pill"
                      className="projects-pill"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                  <span>{project.tab}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div
            ref={ref}
            className="compare"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={active.id}
                className="compare-slide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Photo
                  id={active.id}
                  side="after"
                />
                <div
                  className="compare-clip"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <Photo
                    id={active.id}
                    side="before"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <span
              className="compare-divider"
              style={{ left: `${position}%` }}
              aria-hidden
            >
              <span className="compare-handle">
                <ChevronsLeftRight size={20} />
              </span>
            </span>

            {/* Invisible range input: drag, touch and arrow keys all work */}
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(position)}
              aria-label={`Compare before and after: ${active.title}`}
              className="compare-input"
              onPointerDown={() => intro.current?.stop()}
              onKeyDown={() => intro.current?.stop()}
              onChange={(e) => setPosition(Number(e.target.value))}
            />
          </motion.div>

          <div className="projects-foot">
            <p>{active.title}</p>
            <Link
              href="/projects"
              className="projects-button"
            >
              View all projects
              <ArrowUpRight
                size={16}
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
