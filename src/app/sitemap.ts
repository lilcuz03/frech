import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// Add individual blog posts / project pages here (or map over your data files)
const routes = [
  "/",
  "/services",
  "/projects",
  "/about",
  "/testimonials",
  "/faq",
  "/blog",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    priority: path === "/" ? 1 : 0.8,
  }));
}
