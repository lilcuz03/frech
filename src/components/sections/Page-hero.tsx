import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "@/styles/page-hero.css";

type Props = {
  title: string;
  /** The words that should stand out. They sit on their own coloured line. */
  accent: string;
  lead: string;
  /** A path inside /public, without "public" */
  image?: string;
  children?: React.ReactNode;
};

const WHATSAPP_URL = `https://wa.me/27813532248?text=${encodeURIComponent(
  "Hi TtFRECH, I'd like a quote please.",
)}`;

export default function PageHero({
  title,
  accent,
  lead,
  image = "/images/hero/hero.jpg",
  children,
}: Props) {
  return (
    <header className="ph">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="ph-image"
      />
      <div
        className="ph-overlay"
        aria-hidden
      />

      <div className="header-shell ph-content">
        <h1 className="ph-title">
          <span className="ph-line">
            <span>{title}</span>
          </span>{" "}
          <span className="ph-line ph-accent">
            <span>{accent}</span>
          </span>
        </h1>
        <p className="ph-lead">{lead}</p>

        <div className="ph-actions">
          <Link
            href="/contact"
            className="ph-button ph-solid"
          >
            Get a free quote
            <ArrowUpRight
              size={18}
              aria-hidden
            />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ph-button ph-outline"
          >
            WhatsApp us
          </a>
        </div>

        {children}
      </div>
    </header>
  );
}
