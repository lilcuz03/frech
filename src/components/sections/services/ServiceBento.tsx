"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { services } from "@/data/services";

export type ServiceDetails = Record<string, { quote: string; items: string[] }>;

/* Line drawings that animate until a photo is added. One per service id. */
const art: Record<string, string[]> = {
  "residential-construction": [
    "M20 130 H220",
    "M50 130 V75 H170 V130",
    "M35 82 L110 25 L185 82",
    "M95 130 V98 H125 V130",
  ],
  "commercial-builds": [
    "M20 130 H220",
    "M55 130 V25 H135 V130",
    "M135 60 H190 V130",
    "M75 45 H90 M105 45 H120 M75 70 H90 M105 70 H120 M75 95 H90 M105 95 H120",
    "M152 80 H172 M152 102 H172",
  ],
  renovations: [
    "M40 25 H150 V55 H40 Z",
    "M150 40 H180 V80 H105 V100",
    "M95 100 H115 V135 H95 Z",
  ],
  "roofing-waterproofing": [
    "M25 90 L120 25 L215 90",
    "M50 100 L120 53 L190 100",
    "M80 115 V128 M120 100 V120 M160 115 V128",
  ],
  landscaping: [
    "M20 130 H220",
    "M80 130 V85",
    "M80 90 C35 90 40 30 80 25 C120 30 125 90 80 90",
    "M160 130 V105 M160 105 C135 105 138 70 160 65 C182 70 185 105 160 105",
  ],
  "project-management": [
    "M70 30 H170 V135 H70 Z",
    "M100 22 H140 V40 H100 Z",
    "M85 65 L93 73 L107 57 M118 68 H155",
    "M85 95 L93 103 L107 87 M118 98 H155",
  ],
};

// The pointer position drives a soft light on the card
const spotlight = (e: PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

function Card({ index, details }: { index: number; details: ServiceDetails }) {
  const service = services[index];
  const info = details[service.id];
  const [hasPhoto, setHasPhoto] = useState(false);

  return (
    <motion.article
      id={service.id}
      className="bento-card"
      data-photo={hasPhoto}
      onPointerMove={spotlight}
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: (index % 2) * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="bento-visual">
        {!hasPhoto && (
          <svg
            className="bento-art"
            viewBox="0 0 240 150"
            aria-hidden
          >
            {art[service.id]?.map((d, i) => (
              <path
                key={d}
                d={d}
                pathLength={1}
                style={{ animationDelay: `${i * 0.45}s` }}
              />
            ))}
          </svg>
        )}
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="bento-image"
          onLoad={() => setHasPhoto(true)}
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
        />
      </div>

      <div className="bento-copy">
        <h2>{service.title}</h2>
        <p>{service.summary}</p>
        <div className="bento-foot">
          <ul>
            {info?.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href={`/contact?service=${info?.quote}`}
            className="bento-link"
            aria-label={`Get a quote for ${service.title}`}
          >
            <ArrowUpRight
              size={22}
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServiceBento({ details }: { details: ServiceDetails }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bento">
        <div className="header-shell bento-grid">
          {services.map((service, i) => (
            <Card
              key={service.id}
              index={i}
              details={details}
            />
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
