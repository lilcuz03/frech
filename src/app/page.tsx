import Hero from "@/components/sections/home/Hero";
import Process from "@/components/sections/home/Process";
import Projects from "@/components/sections/home/Projects";
import QuoteBanner from "@/components/sections/home/QuoteBanner";
import Services from "@/components/sections/home/Services";
import { createMetadata } from "@/lib/seo";

// Homepage: no title passed, so the full default title from lib/seo.ts is used
export const metadata = createMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Projects />
      <QuoteBanner />
    </>
  );
}
