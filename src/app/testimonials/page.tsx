import PageHero from "@/components/sections/Page-hero";
import QuoteBanner from "@/components/sections/home/QuoteBanner";
import TestimonialsWall from "@/components/sections/testimonials/TestimonialsWall";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Client Reviews",
  description:
    "What homeowners and businesses say about TtFRECH in Durban and KwaZulu-Natal.",
  path: "/testimonials",
  noIndex: true,
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="What our"
        accent="clients say."
        lead="Honest words from the homeowners and businesses we've built for."
      />
      <TestimonialsWall />
      <QuoteBanner />
    </>
  );
}
