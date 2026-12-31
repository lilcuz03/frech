import PageHero from "@/components/sections/Page-hero";
import FaqList from "@/components/sections/faq/FaqList";
import { published } from "@/lib/publish";
import { faqs } from "@/data/faqs";
import { JsonLd, breadcrumbs } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Answers about quotes, timelines and how TtFRECH works on building and renovation jobs in Durban.",
  path: "/faq",
  noIndex: !published.faq,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("FAQ", "/faq")} />
      <JsonLd data={faqSchema} />
      <PageHero
        title="Frequently asked"
        accent="questions."
        lead="Answers about quotes and how we work."
        image="/images/hero/faq.jpg"
      />
      <FaqList />
    </>
  );
}
