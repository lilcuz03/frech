import Link from "next/link";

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

      <div className="header-shell">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">{siteConfig.shortName}</p>
            <p className="footer-about">
              {siteConfig.descriptor}. Serving Durban and KwaZulu-Natal.
            </p>
          </div>

          <nav aria-label="Footer services">
            <h2 className="footer-title">Services</h2>
            <ul className="footer-list">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer pages">
            <h2 className="footer-title">Company</h2>
            <ul className="footer-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer-title">Contact</h2>
            <address className="footer-list">
              {phones.map((phone) => (
                <a
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                >
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {siteConfig.name}. Reg: {REG_NUMBER}
          </p>
          <a
            href="https://tafadzwa.site/"
            target="_blank"
            rel="noopener"
          >
            Developed by TaaChii
          </a>
        </div>
      </div>
    </footer>
  );
}
