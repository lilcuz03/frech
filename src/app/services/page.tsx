import QuoteBanner from "@/components/sections/home/QuoteBanner";
import ServicesList from "@/components/sections/services/ServicesList";
import { createMetadata } from "@/lib/seo";
import "@/styles/services-page.css";

export const metadata = createMetadata({
  title: "Construction & Renovation Services in Durban",
  description:
    "Building, renovations, roofing, waterproofing, painting, plumbing, electrical, tiling and paving in Durban and KwaZulu-Natal. Ask for a free quote.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesList />
      <QuoteBanner />
    </>
  );
}
