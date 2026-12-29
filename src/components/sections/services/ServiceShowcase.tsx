"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";

import { services } from "@/data/services";

export type ServiceDetails = Record<string, { quote: string; items: string[] }>;

/* Sideways scrolling needs a wide, tall enough screen and motion allowed */
const QUERY =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const EASE = [0.16, 1, 0.3, 1] as const;
const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 44 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

type PanelProps = {
  index: number;
  details: ServiceDetails;
  progress: MotionValue<number>;
  horizontal: boolean;
};

function Panel({ index, details, progress, horizontal }: PanelProps) {
  const service = services[index];
  const step = 1 / (services.length - 1);
  // The photo moves slower than its panel, which gives depth
  const x = useTransform(
    progress,
    [(index - 1) * step, (index + 1) * step],
    ["-9%", "9%"],
  );

  // Tabbing to an off-screen panel scrolls the page to it
  const bringIntoView = () => {
    if (horizontal) document.getElementById(service.id)?.scrollIntoView();
  };

  return (
    <article
      id={horizontal ? undefined : service.id}
      className="sx-panel"
      onFocus={bringIntoView}
    >
      <motion.div
        className="sx-media"
        style={horizontal ? { x, scale: 1.2 } : undefined}
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="100vw"
          className="sx-image"
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
        />
      </motion.div>
      <div
        className="sx-shade"
        aria-hidden
      />

      <motion.div
        className="header-shell sx-copy"
        variants={group}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.5 }}
      >
        <motion.h2 variants={rise}>{service.title}</motion.h2>
        <motion.p variants={rise}>{service.summary}</motion.p>
        <motion.ul variants={rise}>
          {details[service.id]?.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </motion.ul>
        <motion.div variants={rise}>
          <Link
            href={`/contact?service=${details[service.id]?.quote}`}
            className="sx-button"
          >
            Get a quote
            <ArrowUpRight
              size={18}
              aria-hidden
            />
          </Link>
        </motion.div>
      </motion.div>
    </article>
  );
}

export default function ServiceShowcase({
  details,
}: {
  details: ServiceDetails;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const horizontal = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const [active, setActive] = useState(0);
  const count = services.length;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(count - 1) * 100}vw`],
  );
  useMotionValueEvent(scrollYProgress, "change", (value) =>
    setActive(Math.round(value * (count - 1))),
  );

  // Honour links like /services#renovations once the layout is known
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [horizontal]);

  return (
    <div
      ref={ref}
      className="sx"
      style={horizontal ? { height: `${count * 100}vh` } : undefined}
    >
      {/* Invisible scroll targets, one screen apart */}
      {horizontal &&
        services.map((service, i) => (
          <span
            key={service.id}
            id={service.id}
            className="sx-anchor"
            style={{ top: `${i * 100}vh` }}
          />
        ))}

      <div className="sx-stage">
        <motion.div
          className="sx-track"
          style={horizontal ? { x } : undefined}
        >
          {services.map((service, i) => (
            <Panel
              key={service.id}
              index={i}
              details={details}
              progress={scrollYProgress}
              horizontal={horizontal}
            />
          ))}
        </motion.div>

        {horizontal && (
          <nav
            className="header-shell sx-nav"
            aria-label="Services"
          >
            {services.map((service, i) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                aria-current={i === active ? "true" : undefined}
              >
                <span className="sx-bar">
                  {i === active && (
                    <motion.span
                      layoutId="sx-bar"
                      className="sx-bar-fill"
                    />
                  )}
                </span>
                {service.title}
              </a>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
