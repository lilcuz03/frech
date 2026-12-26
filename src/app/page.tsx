import Hero from "@/components/sections/home/Hero";
import { createMetadata } from "@/lib/seo";

// Homepage: no title passed, so the full default title from lib/seo.ts is used
export const metadata = createMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* More sections are added here as we build them */}
    </>
  );
}
