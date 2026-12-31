import AboutContent from "@/components/sections/about/AboutContent";
import PageHero from "@/components/sections/Page-hero";
import QuoteBanner from "@/components/sections/home/QuoteBanner";
import { JsonLd, breadcrumbs } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import AboutCredentials from "@/components/sections/about/AboutCredentials";
export const metadata = createMetadata({
  title: "About Us",
  description:
    "TtFRECH Renovators & Investments builds and renovates homes and commercial properties in Durban and across KwaZulu-Natal.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("About", "/about")} />
      <PageHero
        title="The people behind"
        accent="the build."
        lead="Durban builders for homes and commercial properties across KwaZulu-Natal."
        image="/images/hero/about.jpg"
      />
      <AboutCredentials />
      <AboutContent />
      <QuoteBanner />
    </>
  );
}
