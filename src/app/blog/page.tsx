import PageHero from "@/components/sections/Page-hero";
import QuoteBanner from "@/components/sections/home/QuoteBanner";
import BlogIndex from "@/components/sections/blog/BlogIndex";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Advice on building, renovating and maintaining your property in Durban and KwaZulu-Natal.",
  path: "/blog",
  noIndex: true,
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Building"
        accent="advice."
        lead="Tips on building, renovating and maintaining your property in Durban."
      />
      <BlogIndex />
      <QuoteBanner />
    </>
  );
}
