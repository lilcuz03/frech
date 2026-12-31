import QuoteBanner from "@/components/sections/home/QuoteBanner";
import ServicesList from "@/components/sections/services/ServicesList";
import { JsonLd, breadcrumbs } from "@/lib/schema";
import { services } from "@/data/services";
import { SITE_URL, createMetadata } from "@/lib/seo";
import "@/styles/services-page.css";

export const metadata = createMetadata({
  title: "Construction & Renovation Services in Durban",
  description:
    "Building, renovations, roofing, waterproofing, painting, plumbing, electrical, tiling and paving in Durban and KwaZulu-Natal. Ask for a free quote.",
  path: "/services",
});

const serviceList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      areaServed: "KwaZulu-Natal",
      provider: { "@id": `${SITE_URL}/#business` },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("Services", "/services")} />
      <JsonLd data={serviceList} />
      <ServicesList />
      <QuoteBanner />
    </>
  );
}
