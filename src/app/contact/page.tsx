import Image from "next/image";
import { Suspense } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";

import ContactForm from "@/components/sections/contact/ContactForm";
import SiteAnimation from "@/components/sections/contact/SiteAnimation";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";
import "@/styles/contact.css";

// Both numbers take calls and WhatsApp
const numbers = [
  { display: "073 610 1014", digits: "27736101014" },
  { display: "081 353 2248", digits: "27813532248" },
];

export const metadata = createMetadata({
  title: "Get a free quote",
  description:
    "Request a free building or renovation quote from TtFRECH in Durban and KwaZulu-Natal. Send the form, call or WhatsApp us.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="contact">
      <Image
        src="/images/hero/contact.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="contact-bg"
      />
      <SiteAnimation />

      <div className="header-shell contact-grid">
        <div>
          <h1 className="contact-title">
            <span className="contact-line">
              <span>Let&rsquo;s build</span>
            </span>{" "}
            <span className="contact-line">
              <span className="contact-accent">something solid.</span>
            </span>
          </h1>
          <p className="contact-lead">
            Tell us about the job for a free quote, or message us directly.
          </p>

          <ul className="contact-numbers">
            {numbers.map((number) => (
              <li key={number.digits}>
                <span>{number.display}</span>
                <a
                  href={`https://wa.me/${number.digits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-round contact-round-solid"
                  aria-label={`WhatsApp ${number.display}`}
                >
                  <MessageCircle
                    size={20}
                    aria-hidden
                  />
                </a>
                <a
                  href={`tel:+${number.digits}`}
                  className="contact-round"
                  aria-label={`Call ${number.display}`}
                >
                  <Phone
                    size={20}
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${siteConfig.email}`}
            className="contact-mail"
          >
            <Mail
              size={18}
              aria-hidden
            />
            {siteConfig.email}
          </a>
        </div>

        {/* Suspense is needed because the form reads ?service= from the URL */}
        <Suspense fallback={<div className="contact-card" />}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
