import type { MetadataRoute } from "next";

import { posts } from "@/data/posts";
import { SITE_URL } from "@/lib/seo";

/* Every public page, with how important it is and how often it changes.
   lastModified is a fixed date (not "now") so Google only sees a page as
   changed when it really changed. Update the date when you edit a page. */
type Entry = {
  path: string;
  priority: number;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  lastModified: string;
};

const pages: Entry[] = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-12-29",
  },
  {
    path: "/projects",
    priority: 0.8,
    changeFrequency: "weekly",
    lastModified: "2026-12-30",
  },
  {
    path: "/about",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-12-29",
  },
  {
    path: "/testimonials",
    priority: 0.6,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/faq",
    priority: 0.6,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/blog",
    priority: 0.7,
    changeFrequency: "weekly",
    lastModified: "2026-12-30",
  },
  {
    path: "/contact",
    priority: 0.9,
    changeFrequency: "yearly",
    lastModified: "2026-12-29",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const postEntries: Entry[] = posts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.6,
    changeFrequency: "yearly",
    lastModified: post.date,
  }));

  return [...pages, ...postEntries].map(
    ({ path, priority, changeFrequency, lastModified }) => ({
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      lastModified: new Date(lastModified),
      changeFrequency,
      priority,
    }),
  );
}
