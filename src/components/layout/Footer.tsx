import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import BackToTop from "@/components/layout/BackToTop";
import FooterAccordion from "@/components/layout/FooterAccordion";
import FooterBackdrop from "@/components/layout/FooterBackdrop";
import FooterWordmark from "@/components/layout/FooterWordmark";
import { navLinks, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

const REG_NUMBER = "2025/372920/07";

const phones = [
  { display: "073 610 1014", e164: "+27736101014" },
  { display: "081 353 2248", e164: "+27813532248" },
];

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

const pages = [...navLinks, { label: "Contact", href: "/contact" }];

/* Structured data for search engines. layout.tsx links to this @id. */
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
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title },
    })),
  },
};

export default async function Footer() {
  "use cache"; // lets new Date() work with cacheComponents
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <FooterBackdrop />

      <div className="header-shell footer-inner">
        <div className="footer-main">
          <div>
            {/* White logo with the tagline: public/images/logo-full-white.png */}
            <p className="footer-brand">
              <Image
                src="/images/logo-full-white.png"
                alt={siteConfig.name}
                width={1996}
                height={847}
              />
            </p>
            <p className="footer-about">
              Serving {areas.join(", ")} and surrounding areas across
              KwaZulu-Natal.
            </p>

            <address className="footer-contact">
              {phones.map((phone) => (
                <a
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                  className="footer-call"
                >
                  {phone.display}
                  <ArrowUpRight
                    size={22}
                    aria-hidden
                  />
                </a>
              ))}
              <a
                href={`mailto:${siteConfig.email}`}
                className="footer-link footer-email"
              >
                {siteConfig.email}
              </a>
            </address>
          </div>

          <div className="footer-cols">
            <FooterAccordion title="Explore">
              <nav aria-label="Footer pages">
                <ul className="footer-list">
                  {pages.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="footer-link"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </FooterAccordion>

            <FooterAccordion title="Services">
              <nav aria-label="Footer services">
                <ul className="footer-list">
                  {services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href={`/services#${service.id}`}
                        className="footer-link"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </FooterAccordion>
          </div>
        </div>

        <FooterWordmark text={siteConfig.shortName} />

        <div className="footer-bottom">
          <p>
            &copy; {year} {siteConfig.name}. Reg: {REG_NUMBER}
          </p>
          <a
            href="https://tafadzwa.site/"
            target="_blank"
            rel="noopener"
            className="footer-link"
          >
            Developed by TaaChii
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
