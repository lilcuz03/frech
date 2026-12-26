"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ClipboardList, KeyRound, MapPin, MessageCircle } from "lucide-react";

import "@/styles/process.css";

/* Photos go in public/images/process/ (step-1.jpg to step-4.jpg).
   Until a file exists, the card shows the moving gradient. */
const steps = [
  {
    title: "Tell us what you need",
    text: "Call, WhatsApp or send the form with a short description of the job.",
    Icon: MessageCircle,
  },
  {
    title: "We visit the site",
    text: "We see the property, take measurements and talk through your budget.",
    Icon: MapPin,
  },
  {
    title: "You get it in writing",
    text: "The scope and the price, set out before any work starts.",
    Icon: ClipboardList,
  },
  {
    title: "We build and hand over",
    text: "We keep you updated, then walk through the finished work with you.",
    Icon: KeyRound,
  },
];

type CardProps = {
  step: (typeof steps)[number];
  index: number;
  progress: MotionValue<number>;
};

function StepCard({ step, index, progress }: CardProps) {
  const reduceMotion = useReducedMotion();
  // Earlier cards shrink a little as later ones slide over them
  const scale = useTransform(
    progress,
    [index / steps.length, 1],
    [1, 1 - (steps.length - 1 - index) * 0.045],
  );
  const { Icon } = step;

  return (
    <li
      className="process-item"
      style={{ top: `${7 + index * 1.25}rem` }}
    >
      <motion.article
        className="process-card"
        style={reduceMotion ? undefined : { scale }}
      >
        <motion.div
          className="process-copy"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {[
            <span
              key="icon"
              className="process-icon"
            >
              <Icon
                size={24}
                strokeWidth={1.6}
                aria-hidden
              />
            </span>,
            <h3
              key="title"
              className="process-name"
            >
              {step.title}
            </h3>,
            <p
              key="text"
              className="process-text"
            >
              {step.text}
            </p>,
          ].map((child) => (
            <motion.div
              key={child.key}
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {child}
            </motion.div>
          ))}
        </motion.div>

        <div className={`process-media process-media-${index + 1}`}>
          <Image
            src={`/images/process/step-${index + 1}.jpg`}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="process-image"
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          />
          <span
            className="process-count"
            aria-hidden
          >
            {index + 1}
          </span>
        </div>
      </motion.article>
    </li>
  );
}

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      className="process"
      aria-labelledby="process-title"
    >
      <div className="header-shell">
        <h2
          id="process-title"
          className="process-title"
        >
          From first call to handover.
        </h2>

        <ol
          ref={ref}
          className="process-list"
        >
          {steps.map((step, i) => (
            <StepCard
              key={step.title}
              step={step}
              index={i}
              progress={scrollYProgress}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
