import PageHero from "@/components/sections/Page-hero";
import QuoteBanner from "@/components/sections/home/QuoteBanner";
import TestimonialsWall from "@/components/sections/testimonials/TestimonialsWall";
import { published } from "@/lib/publish";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Client Reviews",
  description:
    "What homeowners and businesses say about TtFRECH in Durban and KwaZulu-Natal.",
  path: "/testimonials",
  noIndex: !published.testimonials,
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="What our"
        accent="clients say."
        lead="Honest words from the homeowners and businesses we've built for."
        image="/images/hero/reviews.jpg"
      />
      <TestimonialsWall />
      <QuoteBanner />
    </>
  );
}
