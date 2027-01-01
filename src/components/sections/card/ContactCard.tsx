"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Star,
} from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";

import { siteConfig } from "@/config/site";
import "@/styles/card.css";

const numbers = [
  { display: "073 610 1014", digits: "27736101014" },
  { display: "081 353 2248", digits: "27813532248" },
];

/* Paste a full link between the quotes to show that icon. Empty = hidden. */
const socials = [
  {
    name: "Facebook",
    href: "",
    icon: "M14 8h3V4h-3c-2.8 0-4 1.8-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z",
  },
  {
    name: "Instagram",
    href: "",
    icon: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM17.5 6.5h.01",
  },
  {
    name: "TikTok",
    href: "",
    icon: "M14 3v12.5a4 4 0 1 1-4-4M14 3c.5 3 2.5 4.8 5.5 5",
  },
  {
    name: "LinkedIn",
    href: "",
    icon: "M5 10v10M5 5v.01M10 20V10m0 4a4 4 0 0 1 8 0v6",
  },
];

/* Desktop line drawings that fill the space beside the card */
const scenes = {
  left: [
    "M10 390 H290",
    "M55 390 V240 H245 V390",
    "M35 255 L150 150 L265 255",
    "M85 205 V170 H115 V178",
    "M128 390 V310 H172 V390",
    "M75 275 H115 V315 H75 Z M95 275 V315",
    "M185 275 H225 V315 H185 Z M205 275 V315",
  ],
  right: [
    "M10 390 H290",
    "M200 390 V50 M230 390 V50",
    "M200 390 L230 340 L200 290 L230 240 L200 190 L230 140 L200 90 L230 50",
    "M20 50 H285 M20 72 H285 M20 50 V72",
    "M215 15 L40 50 M215 15 L285 50 M215 15 V50",
    "M80 72 V170 M60 195 L80 170 L100 195",
    "M52 195 H108 V228 H52 Z",
    "M30 390 V300 H150 V390 M30 345 H150 M90 300 V390",
  ],
};

const REVIEW_URL = "https://g.page/r/CeJGgRn6RYQoEAI/review";

const EASE = [0.16, 1, 0.3, 1] as const;
const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function ContactCard() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/card`;
    try {
      if (navigator.share) {
        await navigator.share({ title: siteConfig.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      // The visitor closed the share sheet
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="vc">
        {Object.entries(scenes).map(([side, lines]) => (
          <svg
            key={side}
            className={`vc-scene vc-scene-${side}`}
            viewBox="0 0 300 400"
            aria-hidden
          >
            {lines.map((d, i) => (
              <path
                key={d}
                d={d}
                pathLength={1}
                style={{ animationDelay: `${i * 0.5}s` }}
              />
            ))}
          </svg>
        ))}

        <motion.div
          className="vc-card"
          initial={{ opacity: 0, y: 40, rotateX: 14 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <motion.div
            variants={group}
            initial="hidden"
            animate="show"
          >
            <motion.h1 variants={rise}>
              <Image
                src="/images/logo-full-white.png"
                alt={siteConfig.name}
                width={800}
                height={328}
                className="vc-logo"
                preload
              />
            </motion.h1>
            <motion.p
              className="vc-place"
              variants={rise}
            >
              <MapPin
                size={14}
                aria-hidden
              />
              Durban, KwaZulu-Natal
            </motion.p>

            <motion.a
              href="/card/contact.vcf"
              className="vc-save"
              variants={rise}
            >
              <Download
                size={18}
                aria-hidden
              />
              Save our contact
            </motion.a>

            {numbers.map((number) => (
              <motion.div
                key={number.digits}
                className="vc-row"
                variants={rise}
              >
                <span>{number.display}</span>
                <a
                  href={`https://wa.me/${number.digits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${number.display}`}
                >
                  <MessageCircle
                    size={20}
                    aria-hidden
                  />
                </a>
                <a
                  href={`tel:+${number.digits}`}
                  aria-label={`Call ${number.display}`}
                >
                  <Phone
                    size={20}
                    aria-hidden
                  />
                </a>
              </motion.div>
            ))}

            <motion.a
              href={`mailto:${siteConfig.email}`}
              className="vc-link"
              variants={rise}
            >
              <Mail
                size={20}
                aria-hidden
              />
              {siteConfig.email}
              <ArrowUpRight
                size={18}
                aria-hidden
              />
            </motion.a>
            <motion.div variants={rise}>
              <Link
                href="/"
                className="vc-site"
              >
                Visit our website
                <ArrowUpRight
                  size={18}
                  aria-hidden
                />
              </Link>
            </motion.div>

            <motion.a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="vc-review"
              variants={rise}
            >
              <Star
                size={18}
                aria-hidden
              />
              Review us on Google
            </motion.a>

            {socials.some((social) => social.href) && (
              <motion.ul
                className="vc-socials"
                variants={rise}
              >
                {socials
                  .filter((social) => social.href)
                  .map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden
                        >
                          <path d={social.icon} />
                        </svg>
                      </a>
                    </li>
                  ))}
              </motion.ul>
            )}

            <motion.button
              type="button"
              className="vc-share"
              onClick={share}
              variants={rise}
            >
              <Share2
                size={16}
                aria-hidden
              />
              {copied ? "Link copied" : "Share this card"}
            </motion.button>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
