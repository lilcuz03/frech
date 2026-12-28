import PageHero from "@/components/sections/Page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Answers about quotes, timelines and how TtFRECH works on building and renovation jobs in Durban.",
  path: "/faq",
  noIndex: true,
});

export default function FaqPage() {
  return (
    <PageHero
      title="Frequently asked"
      accent="questions."
      lead="Answers about quotes, timelines and how we work."
    />
  );
}
