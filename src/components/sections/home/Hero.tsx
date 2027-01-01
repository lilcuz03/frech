import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BrickWall,
  Building2,
  Construction,
  Droplets,
  Grid2x2,
  Hammer,
  House,
  Layers,
  MessageCircle,
  PaintRoller,
  Ruler,
  Trees,
  Wrench,
  Zap,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import "@/styles/hero.css";

/* Hero photo, served from public/images/hero/hero.jpg */
const HERO_IMAGE: string | null = "/images/hero/hero.jpg";

const WHATSAPP_URL = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Hi TtFRECH, I'd like a quote please.",
)}`;

const services = [
  { label: "New builds", slug: "new-build", Icon: House },
  { label: "Renovations", slug: "renovation", Icon: Hammer },
  { label: "Roofing", slug: "roofing", Icon: Construction },
  { label: "Waterproofing", slug: "waterproofing", Icon: Droplets },
  { label: "Plumbing", slug: "plumbing", Icon: Wrench },
  { label: "Electrical wiring", slug: "electrical", Icon: Zap },
  { label: "Painting", slug: "painting", Icon: PaintRoller },
  { label: "Tiling", slug: "tiling", Icon: Grid2x2 },
  { label: "Paving", slug: "paving", Icon: BrickWall },
  { label: "Ceilings & partitions", slug: "ceilings", Icon: Layers },
  { label: "Carpentry", slug: "carpentry", Icon: Ruler },
  { label: "Landscaping", slug: "landscaping", Icon: Trees },
  { label: "Commercial projects", slug: "commercial", Icon: Building2 },
];

export default function Hero() {
  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
    >
      {HERO_IMAGE && (
        <>
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            preload
            sizes="100vw"
            className="hero-image"
          />
          <div
            className="hero-overlay"
            aria-hidden
          />
        </>
      )}

      <div className="header-shell hero-content">
        <h1
          id="hero-title"
          className="hero-title"
        >
          <span className="hero-kicker">
            Construction &amp; renovations in Durban
          </span>{" "}
          <span className="hero-line">
            <span>Built properly,</span>
          </span>{" "}
          <span className="hero-line">
            <span>from foundation to roof.</span>
          </span>
        </h1>

        <p className="hero-lead">
          Construction, renovations, roofing and landscaping for homes and
          businesses in Durban and across KwaZulu-Natal.
        </p>

        <div className="hero-actions">
          <Link
            href="/contact"
            className="hero-button hero-button-solid"
          >
            Get a quote
            <ArrowUpRight
              size={18}
              aria-hidden
            />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-button hero-button-line"
          >
            <MessageCircle
              size={18}
              aria-hidden
            />
            WhatsApp us
          </a>
        </div>

        <p className="hero-phone">
          Or call <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>
        </p>
      </div>

      <nav
        className="hero-marquee"
        aria-label="What we do"
      >
        <div className="hero-track">
          {/* The list is rendered twice so the loop has no gap */}
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              className="hero-group"
              aria-hidden={copy}
            >
              {services.map(({ label, slug, Icon }) => (
                <li key={slug}>
                  <Link
                    href={`/contact?service=${slug}`}
                    tabIndex={copy ? -1 : undefined}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.6}
                      aria-hidden
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </nav>
    </section>
  );
}
