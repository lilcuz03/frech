import PageHero from "@/components/sections/Page-hero";
import FaqList from "@/components/sections/faq/FaqList";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Answers about quotes, timelines and how TtFRECH works on building and renovation jobs in Durban.",
  path: "/faq",
  noIndex: true, // remove once you've checked the answers
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently asked"
        accent="questions."
        lead="Answers about quotes and how we work."
      />
      <FaqList />
    </>
  );
}
