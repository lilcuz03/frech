"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/**
 * Background photo with two layers of motion:
 *  1. a slow zoom-out when the page loads (CSS, see hero.css)
 *  2. a gentle parallax as you scroll past the hero (motion)
 * Decorative only, so alt is empty and it is hidden from screen readers.
 */
export default function HeroMedia({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <div
      ref={ref}
      className="hero-media"
      aria-hidden
    >
      <motion.div
        className="hero-parallax"
        style={reduceMotion ? undefined : { y }}
      >
        <div className="hero-kenburns">
          <Image
            src={src}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-[65%_center]"
          />
        </div>
      </motion.div>
    </div>
  );
}
