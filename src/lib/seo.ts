import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

/** Single source of truth for the canonical domain (no trailing slash). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ttfrech.co.za"
).replace(/\/$/, "");

export const SITE_TITLE = `${siteConfig.name} | Durban Construction Company`;

export const SITE_DESCRIPTION =
  "Durban builders for homes and commercial properties across KwaZulu-Natal. Residential builds, renovations, roofing, waterproofing and landscaping. Free quotes.";

/* Set on every page: a page's own openGraph object would otherwise drop the
   share image. */
const SHARE_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}, builders in Durban`,
};

type PageSeo = {
  /** Page title WITHOUT the brand. Omit on the homepage to use the full default title. */
  title?: string;
  description?: string;
  /** Path of the page, e.g. "/services". Used for canonical + og:url. */
  path: string;
  noIndex?: boolean;
};

/**
 * Use in every page:
 *   export const metadata = createMetadata({ title: "Services", description: "...", path: "/services" });
 *
 * Why a helper: Next.js replaces (not merges) openGraph/twitter objects set in a
 * page, and a canonical set in layout.tsx would wrongly apply to every page.
 */
export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  noIndex = false,
}: PageSeo): Metadata {
  const ogTitle = title ? `${title} | ${siteConfig.shortName}` : SITE_TITLE;

  return {
    title: title ?? { absolute: SITE_TITLE },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_ZA",
      siteName: siteConfig.name,
      url: path,
      title: ogTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [SHARE_IMAGE],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
