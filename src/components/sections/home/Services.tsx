"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";

import { services } from "@/data/services";
import "@/styles/services.css";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Each card passes "hidden" / "show" down to its photo and text */
const card: Variants = { hidden: {}, show: {} };

const wipe: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0% round 16px)" },
  show: { clipPath: "inset(0% 0% 0% 0% round 16px)" },
};

const settle: Variants = { hidden: { scale: 1.25 }, show: { scale: 1 } };

const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="services"
        aria-labelledby="services-title"
      >
        <div className="header-shell">
          <div className="services-head">
            <h2
              id="services-title"
              className="services-title"
            >
              One team for the whole job.
            </h2>
            <div>
              <p className="services-lead">
                Whether it&rsquo;s a new build or a leaking roof, tell us what
                you need and we&rsquo;ll quote it for free.
              </p>
              <Link
                href="/services"
                className="services-button"
              >
                View all services
                <ArrowUpRight
                  size={16}
                  aria-hidden
                />
              </Link>
            </div>
          </div>

          <ul className="services-grid">
            {services.map((service, i) => {
              const delay = (i % 3) * 0.12;

              return (
                <motion.li
                  key={service.id}
                  variants={card}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <Link
                    href={`/services#${service.id}`}
                    className="service-card"
                  >
                    <motion.div
                      className="service-media"
                      variants={wipe}
                      transition={{ duration: 1, delay, ease: EASE }}
                    >
                      <motion.div
                        className="service-settle"
                        variants={settle}
                        transition={{ duration: 1.6, delay, ease: EASE }}
                      >
                        <Image
                          src={service.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="service-image"
                          // No photo yet: show the plain navy tile, not a broken icon
                          onError={(e) =>
                            (e.currentTarget.style.visibility = "hidden")
                          }
                        />
                      </motion.div>
                      <span
                        className="service-arrow"
                        aria-hidden
                      >
                        <ArrowUpRight size={18} />
                      </span>
                    </motion.div>

                    <motion.div
                      variants={rise}
                      transition={{
                        duration: 0.8,
                        delay: delay + 0.35,
                        ease: EASE,
                      }}
                    >
                      <h3 className="service-name">{service.title}</h3>
                      <p className="service-summary">{service.summary}</p>
                    </motion.div>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
