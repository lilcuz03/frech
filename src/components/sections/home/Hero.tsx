import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import HeroMedia from "@/components/sections/home/HeroMedia";
import "@/styles/hero.css";

/* ==========================================================================
   HERO DATA
   ========================================================================== */

// Put a real photo of your own work here: public/images/hero.jpg
// (landscape, at least 2400px wide, subject on the RIGHT so the text stays
// readable on the left). Until it exists the hero shows the navy gradient.
const HERO_IMAGE = "/images/hero.jpg";

const PHONE_DISPLAY = "073 610 1014";
const PHONE_E164 = "+27736101014";
const WHATSAPP_URL = `https://wa.me/${PHONE_E164.replace("+", "")}?text=${encodeURIComponent(
  "Hi TtFRECH, I'd like a quote please.",
)}`;

const HEADLINE = "Construction, roofing and landscaping in Durban.";

// The slug is passed to /contact?service=... so the form can preselect it later
const needs = [
  { label: "New build", slug: "new-build" },
  { label: "Renovation", slug: "renovation" },
  { label: "Roofing & waterproofing", slug: "roofing-waterproofing" },
  { label: "Landscaping", slug: "landscaping" },
  { label: "Commercial project", slug: "commercial" },
  { label: "Not sure yet", slug: "other" },
];

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function Hero() {
  const words = HEADLINE.split(" ");

  return (
    <section
      className="hero grain"
      aria-labelledby="hero-title"
    >
      <HeroMedia src={HERO_IMAGE} />
      <div
        className="hero-overlay"
        aria-hidden
      />

      <div className="header-shell hero-inner">
        <div className="hero-grid">
          {/* Copy */}
          <div>
            <h1
              id="hero-title"
              className="hero-title"
            >
              {words.map((word, i) => (
                <Fragment key={`${word}-${i}`}>
                  {i > 0 && " "}
                  <span className="hero-word-mask">
                    <span
                      className="hero-word"
                      style={{ "--i": i } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                </Fragment>
              ))}
            </h1>

            <p
              className="hero-lead hero-fade"
              style={delay(0.85)}
            >
              TtFRECH builds, renovates and finishes homes and commercial
              properties across KwaZulu-Natal. Tell us what you need and
              we&rsquo;ll quote it for free.
            </p>

            <div
              className="hero-actions hero-fade"
              style={delay(1)}
            >
              <Link
                href="/contact"
                className="btn-primary header-cta-mobile hero-cta"
              >
                Get a free quote
                <ArrowUpRight
                  size={18}
                  aria-hidden
                />
              </Link>
              <a
                href={`tel:${PHONE_E164}`}
                className="btn-outline hero-cta hero-call"
              >
                <Phone
                  size={18}
                  aria-hidden
                />
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Quick start card */}
          <aside
            className="hero-card hero-fade"
            style={delay(1.2)}
            aria-labelledby="hero-card-title"
          >
            <h2
              id="hero-card-title"
              className="hero-card-title"
            >
              What do you need done?
            </h2>

            <ul className="hero-chips">
              {needs.map((need) => (
                <li key={need.slug}>
                  <Link
                    href={`/contact?service=${need.slug}`}
                    className="hero-chip"
                  >
                    {need.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-whatsapp"
              aria-label="Message TtFRECH on WhatsApp (opens in a new tab)"
            >
              <MessageCircle
                size={18}
                aria-hidden
              />
              Message us on WhatsApp
              <ArrowUpRight
                size={16}
                aria-hidden
                className="hero-whatsapp-arrow"
              />
            </a>
          </aside>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="header-shell hero-strip">
        <p>
          Serving Durban, Ballito, Umhlanga, Westbrook, Tongaat, Verulam, La
          Lucia, Pinetown and KwaDukuza.
        </p>
        <span
          className="hero-scroll"
          aria-hidden
        >
          <span className="hero-scroll-line" />
          Scroll
        </span>
      </div>
    </section>
  );
}
