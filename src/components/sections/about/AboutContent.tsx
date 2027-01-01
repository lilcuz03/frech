"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import {
  Hammer,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import "@/styles/about.css";

/* Photos go in public/images/team/<id>.jpg (portrait).
   Until then each card shows the animated monogram. */
const team = [
  {
    id: "freddy",
    initials: "FC",
    name: "Freddy Chiripanyanga",
    role: "Founder & CEO",
    text: "A tradesperson who started TtFRECH to offer honest, careful building.",
  },
  {
    id: "tafadzwa",
    initials: "TC",
    name: "Tafadzwa Chiripanyanga",
    role: "MD, Operations & Marketing",
    text: "Keeps projects organised and moving from planning to handover, and looks after the brand and website.",
  },
  {
    id: "tinotenda",
    hidden: true,
    initials: "T",
    name: "Tinotenda",
    role: "Engineering",
    text: "Looks after the technical side of residential and commercial builds.",
  },
  {
    id: "zorodzai",
    hidden: true,
    initials: "Z",
    name: "Zorodzai",
    role: "Client Relations",
    text: "Your contact from the first quote to the final walk-through.",
  },
];

// Set "hidden: true" on a person above to hide their card
const visibleTeam = team.filter((person) => !("hidden" in person));

const values = [
  {
    title: "Integrity",
    text: "Straight pricing and honest timelines.",
    Icon: ShieldCheck,
  },
  {
    title: "Craftsmanship",
    text: "Care taken over every joint and finish.",
    Icon: Hammer,
  },
  {
    title: "Reliability",
    text: "We plan properly and keep you posted.",
    Icon: Clock,
  },
  {
    title: "Community",
    text: "We hire locally and help build skills.",
    Icon: HeartHandshake,
  },
];

const areas = [
  "Durban",
  "Umhlanga",
  "La Lucia",
  "Ballito",
  "Westbrook",
  "Tongaat",
  "Verulam",
  "KwaDukuza",
  "Pinetown",
];

const EASE = [0.16, 1, 0.3, 1] as const;

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: i * 0.1, ease: EASE },
});

// Cards lean towards the pointer
const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
};
const untilt = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.transform = "";
};

export default function AboutContent() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="about-story"
        aria-labelledby="story-title"
      >
        <div className="header-shell about-split">
          <motion.h2
            id="story-title"
            className="about-heading"
            {...reveal()}
          >
            Started small. <em>Still hands-on.</em>
          </motion.h2>

          <motion.div
            className="about-text"
            {...reveal(1)}
          >
            <p>
              Freddy Chiripanyanga started TtFRECH in KwaZulu-Natal in 2010,
              with a small team and a simple idea: build honestly and do the job
              properly.
            </p>
            <p>
              Today we build, renovate and repair homes and business premises,
              and the company is registered as TtFRECH Renovators &amp;
              Investments.
            </p>

            <div className="about-years">
              <span>
                <strong>2010</strong>Started
              </span>
              <motion.i
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE }}
              />
              <span>
                <strong>2025</strong>Registered
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        className="about-team"
        aria-labelledby="team-title"
      >
        <div className="header-shell">
          <motion.h2
            id="team-title"
            className="about-heading"
            {...reveal()}
          >
            The people <em>behind the work.</em>
          </motion.h2>

          <ul className="about-people lg:max-w-3xl lg:grid-cols-2!">
            {visibleTeam.map((person, i) => (
              <motion.li
                key={person.id}
                {...reveal(i)}
              >
                <article
                  className="person"
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                >
                  <div
                    className="person-art"
                    aria-hidden
                  >
                    <span className="person-ring" />
                    <span className="person-initials">{person.initials}</span>
                  </div>
                  <Image
                    src={`/images/team/${person.id}.jpg`}
                    alt={person.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="person-photo"
                    onError={(e) =>
                      (e.currentTarget.style.visibility = "hidden")
                    }
                  />
                  <div className="person-info">
                    <span>{person.role}</span>
                    <h3>{person.name}</h3>
                    <p>{person.text}</p>
                  </div>
                </article>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="about-values"
        aria-labelledby="values-title"
      >
        <div className="header-shell">
          <motion.h2
            id="values-title"
            className="about-heading"
            {...reveal()}
          >
            What we <em>stand for.</em>
          </motion.h2>
          <ul>
            {values.map(({ title, text, Icon }, i) => (
              <motion.li
                key={title}
                {...reveal(i)}
              >
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </ul>

          <div className="about-areas">
            <h3>
              <MapPin
                size={18}
                aria-hidden
              />
              Areas we serve
            </h3>
            <ul>
              {areas.map((area, i) => (
                <motion.li
                  key={area}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  {area}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
