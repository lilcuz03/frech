import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import BackToTop from "@/components/layout/BackToTop";
import FooterBackdrop from "@/components/layout/FooterBackdrop";
import FooterWordmark from "@/components/layout/FooterWordmark";
import { siteConfig } from "@/config/site";
import { SITE_URL } from "@/lib/seo";

/* ==========================================================================
   FOOTER DATA - everything you'll want to edit lives here
   ========================================================================== */
const REG_NUMBER = "2025/372920/07";

// Full international format (no 0 after +27) so tap-to-call works
const phones = [
  { display: "073 610 1014", e164: "+27736101014" },
  { display: "081 353 2248", e164: "+27813532248" },
];

// Anchors assume each service block on /services has a matching id.
// If it doesn't, the links still land on /services.
const services = [
  {
    label: "Residential construction",
    href: "/services#residential-construction",
  },
  { label: "Commercial builds", href: "/services#commercial-builds" },
  { label: "Renovations & upgrades", href: "/services#renovations" },
  { label: "Roofing & waterproofing", href: "/services#roofing-waterproofing" },
  { label: "Landscaping & grounds", href: "/services#landscaping" },
  {
    label: "Project management & inspections",
    href: "/services#project-management",
  },
];

// Used in the structured data (the page itself shows a shorter line)
const areas = [
  "Durban",
  "Ballito",
  "Umhlanga",
  "Westbrook",
  "Tongaat",
  "Verulam",
  "La Lucia",
  "Pinetown",
  "KwaDukuza",
];

// SOCIAL TAGS - add yours and they appear at the bottom of the footer
// (and in the structured data automatically). Empty = row hidden.
const socials: { label: string; href: string }[] = [
  // { label: "Facebook", href: "https://www.facebook.com/yourpage" },
  // { label: "Instagram", href: "https://www.instagram.com/yourhandle" },
  // { label: "LinkedIn", href: "https://www.linkedin.com/company/yourcompany" },
  // { label: "WhatsApp", href: "https://wa.me/27736101014" },
];

// LEGAL LINKS - add once the pages exist (a POPIA-compliant privacy policy is
// important because the contact form collects personal information).
const legalLinks: { label: string; href: string }[] = [
  // { label: "Privacy policy", href: "/privacy" },
  // { label: "Terms", href: "/terms" },
];

/* ==========================================================================
   STRUCTURED DATA (schema.org)
   ========================================================================== */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${SITE_URL}/#business`,
  name: siteConfig.name,
  url: SITE_URL,
  description:
    "Construction, renovations, roofing and landscaping for homes and businesses in Durban and KwaZulu-Natal.",
  telephone: phones[0].e164,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Durban",
    addressRegion: "KwaZulu-Natal",
    addressCountry: "ZA",
  },
  areaServed: areas.map((name) => ({ "@type": "City", name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.label },
    })),
  },
  ...(socials.length > 0 ? { sameAs: socials.map((s) => s.href) } : {}),
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="footer"
      aria-labelledby="footer-heading"
    >
      <h2
        id="footer-heading"
        className="sr-only"
      >
        {siteConfig.name} footer
      </h2>

      <script
        type="application/ld+json"
        // "<" is escaped so the JSON can never close the script tag early
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <FooterBackdrop />

      <div className="header-shell footer-content">
        {/* Main: stacked on phones, statement + 2 columns from tablet up */}
        <div className="grid gap-12 pb-12 pt-16 sm:grid-cols-2 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-24">
          {/* Statement + CTA */}
          <div className="sm:col-span-2 lg:col-span-6">
            <p className="footer-statement">
              Have a project in mind? Let&rsquo;s talk.
            </p>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-steel-300">
              Construction, renovations, roofing and landscaping for homes and
              businesses in Durban and KwaZulu-Natal. Free quotes.
            </p>
            <Link
              href="/contact"
              className="btn-primary header-cta-mobile mt-8"
            >
              Get a free quote
              <ArrowUpRight
                size={16}
                aria-hidden
              />
            </Link>
          </div>

          {/* Services */}
          <nav
            className="lg:col-span-3"
            aria-label="Services"
          >
            <h3 className="footer-heading">Services</h3>
            <ul className="space-y-3 text-[0.9375rem]">
              {services.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="footer-link"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="footer-heading">Contact</h3>
            <address className="space-y-4 text-[0.9375rem] not-italic">
              {phones.map((p) => (
                <a
                  key={p.e164}
                  href={`tel:${p.e164}`}
                  className="footer-contact"
                >
                  <Phone
                    size={16}
                    aria-hidden
                  />
                  {p.display}
                </a>
              ))}
              <a
                href={`mailto:${siteConfig.email}`}
                className="footer-contact break-all"
              >
                <Mail
                  size={16}
                  aria-hidden
                />
                {siteConfig.email}
              </a>
              <p className="footer-contact">
                <MapPin
                  size={16}
                  aria-hidden
                />
                {siteConfig.location}
              </p>
            </address>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-steel-400">
              Serving Durban, Ballito, Umhlanga and the rest of KwaZulu-Natal.
            </p>
          </div>
        </div>

        {/* The one big moment */}
        <FooterWordmark text={siteConfig.shortName} />

        {/* Bottom: social tags + back to top, then legal line */}
        <div className="flex flex-col gap-6 border-t border-white/10 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {socials.length > 0 && (
              <ul
                className="flex flex-wrap gap-2.5"
                aria-label="Social media"
              >
                {socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      className="footer-tag"
                    >
                      {s.label}
                      <ArrowUpRight
                        size={14}
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <BackToTop />
          </div>

          <div className="flex flex-col gap-3 text-xs text-steel-400 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {year} {siteConfig.name}. Reg: {REG_NUMBER}
            </p>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="footer-link"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://tafadzwa.site/"
                  target="_blank"
                  rel="noopener"
                  aria-label="Developed by TaaChii (opens in a new tab)"
                  className="footer-link"
                >
                  Developed by TaaChii
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
