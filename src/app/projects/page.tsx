import PageHero from "@/components/sections/Page-hero";
import QuoteBanner from "@/components/sections/home/QuoteBanner";
import ProjectsGallery from "@/components/sections/projects/ProjectsGallery";
import { published } from "@/lib/publish";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Projects",
  description:
    "Recent building, renovation and roofing projects in Durban and KwaZulu-Natal.",
  path: "/projects",
  noIndex: !published.projects,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Work we're"
        accent="proud of."
        lead="Recent building, renovation and roofing jobs across Durban and KwaZulu-Natal."
        image="/images/hero/projects.jpg"
      />
      <ProjectsGallery />
      <QuoteBanner />
    </>
  );
}
