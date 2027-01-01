"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BrickWall,
  Grid2x2,
  Layers,
  PaintRoller,
  Ruler,
  Wrench,
  Zap,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import PageHero from "@/components/sections/Page-hero";
import ServiceBento from "@/components/sections/services/ServiceBento";
import { services } from "@/data/services";

/* Extra detail for each main service, keyed by the ids in data/services.ts */
const details: Record<string, { quote: string; items: string[] }> = {
  "residential-construction": {
    quote: "new-build",
    items: ["New homes", "Additions and extra rooms", "Garages and walls"],
  },
  "commercial-builds": {
    quote: "commercial",
    items: ["Offices", "Retail spaces", "Warehouses"],
  },
  renovations: {
    quote: "renovation",
    items: ["Kitchens", "Bathrooms", "Full refurbishments"],
  },
  "roofing-waterproofing": {
    quote: "roofing",
    items: ["New roofs", "Roof repairs", "Leak sealing"],
  },
  landscaping: {
    quote: "landscaping",
    items: ["Gardens", "Outdoor areas", "Driveways and walkways"],
  },
  "project-management": {
    quote: "other",
    items: ["Site assessments", "Planning", "Oversight to handover"],
  },
};

/* Delete any trade TtFRECH doesn't offer */
const trades = [
  {
    id: "plumbing",
    title: "Plumbing",
    text: "Leaks, fittings and pipework.",
    Icon: Wrench,
  },
  {
    id: "electrical",
    title: "Electrical wiring",
    text: "Wiring, lights and plug points.",
    Icon: Zap,
  },
  {
    id: "painting",
    title: "Painting",
    text: "Interior and exterior painting.",
    Icon: PaintRoller,
  },
  {
    id: "tiling",
    title: "Tiling",
    text: "Floors, walls and splashbacks.",
    Icon: Grid2x2,
  },
  {
    id: "paving",
    title: "Paving",
    text: "Driveways, paths and patios.",
    Icon: BrickWall,
  },
  {
    id: "ceilings",
    title: "Ceilings & partitions",
    text: "New ceilings and dividing walls.",
    Icon: Layers,
  },
  {
    id: "carpentry",
    title: "Carpentry",
    text: "Doors, frames and fitted woodwork.",
    Icon: Ruler,
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, ease: EASE },
};

export default function ServicesList() {
  return (
    <MotionConfig reducedMotion="user">
      <PageHero
        title="Building and renovation"
        accent="services in Durban."
        lead="From a new home to a leaking roof, one team across KwaZulu-Natal."
        image="/images/hero/services.jpg"
      >
        <div className="sp-jump-wrap">
          <p
            id="jump-label"
            className="sp-jump-label"
          >
            Jump to
          </p>
          <nav
            className="sp-jump"
            aria-labelledby="jump-label"
          >
            {services.map((service, i) => (
              <motion.a
                key={service.id}
                href={`#${service.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.07, ease: EASE }}
              >
                {service.title}
              </motion.a>
            ))}
          </nav>
        </div>
      </PageHero>

      <ServiceBento details={details} />

      <section
        className="sp-trades"
        aria-labelledby="trades-title"
      >
        <div className="header-shell">
          <h2 id="trades-title">Need a single trade?</h2>
          <ul>
            {trades.map(({ id, title, text, Icon }, i) => (
              <motion.li
                key={id}
                id={id}
                {...reveal}
                transition={{
                  duration: 0.7,
                  delay: (i % 4) * 0.08,
                  ease: EASE,
                }}
              >
                <Link
                  href={`/contact?service=${id}`}
                  className="sp-trade"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ArrowUpRight
                    size={18}
                    className="sp-trade-arrow"
                    aria-hidden
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
