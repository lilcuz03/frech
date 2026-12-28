import PageHero from "@/components/sections/Page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Durban builders for homes and commercial properties across KwaZulu-Natal.",
  path: "/about",
  noIndex: true,
});

export default function AboutPage() {
  return (
    <PageHero
      title="About"
      accent="TtFRECH."
      lead="Durban builders for homes and commercial properties across KwaZulu-Natal."
    />
  );
}
