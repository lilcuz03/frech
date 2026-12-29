import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// Add a page here once it has real content and noIndex is removed
const routes = ["/", "/services", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    priority: path === "/" ? 1 : 0.8,
  }));
}
