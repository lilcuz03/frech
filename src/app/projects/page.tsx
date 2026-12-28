import PageHero from "@/components/sections/Page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Projects",
  description:
    "Recent building, renovation and roofing projects in Durban and KwaZulu-Natal.",
  path: "/projects",
  noIndex: true,
});

export default function ProjectsPage() {
  return (
    <PageHero
      title="Our recent"
      accent="projects."
      lead="Photos of finished jobs across Durban and KwaZulu-Natal are coming soon."
    />
  );
}
