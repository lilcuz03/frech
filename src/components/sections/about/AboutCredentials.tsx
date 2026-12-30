"use client";

import { useEffect, useRef } from "react";
import { BadgeCheck, CalendarDays, FileText, MapPin } from "lucide-react";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import "@/styles/credentials.css";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Only list what is true and current. Add CIDB grade, insurance etc. here
   once the client has confirmed them. Keep "areas" in step with AboutContent. */
const facts = [
  {
    id: "since",
    Icon: CalendarDays,
    count: { from: 2000, to: 2010 },
    label: "Building in KwaZulu-Natal since",
  },
  {
    id: "areas",
    Icon: MapPin,
    count: { from: 0, to: 9 },
    label: "Areas served around Durban",
  },
  {
    id: "reg",
    Icon: FileText,
    text: "2025/372920/07",
    label: "Registered company number",
  },
  {
    id: "quotes",
    Icon: BadgeCheck,
    text: "Written",
    label: "Quotes, so you know the price before we start",
  },
] as const;

/* Counts up once when it scrolls into view. Skips the motion if reduced. */
function Counter({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce) return;
    const controls = animate(from, to, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => (node.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, reduce, from, to]);

  // Server and reduced-motion output is the final number
  return <span ref={ref}>{to}</span>;
}

export default function AboutCredentials() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="cred"
        aria-label="Company facts"
      >
        <ul className="header-shell cred-list">
          {facts.map((fact, i) => (
            <motion.li
              key={fact.id}
              className="cred-item"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <fact.Icon
                size={22}
                strokeWidth={1.5}
                aria-hidden
              />
              <strong>
                {"count" in fact ? (
                  <Counter
                    from={fact.count.from}
                    to={fact.count.to}
                  />
                ) : (
                  fact.text
                )}
              </strong>
              <span>{fact.label}</span>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  );
}
