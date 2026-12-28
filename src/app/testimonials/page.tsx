import PageHero from "@/components/sections/Page-hero";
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
    <PageHero
      title="What our"
      accent="clients say."
      lead="Reviews from our clients will appear here."
    />
  );
}
