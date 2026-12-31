import { published } from "@/lib/publish";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import QuoteBanner from "@/components/sections/home/QuoteBanner";
import BlogPost from "@/components/sections/blog/BlogPost";
import { siteConfig } from "@/config/site";
import { getPost, posts } from "@/data/posts";
import { SITE_URL, createMetadata } from "@/lib/seo";

// Remove (set to false) once the articles are checked and ready for Google
const NO_INDEX = !published.blog;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const base = createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    noIndex: NO_INDEX,
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.date,
    } as Metadata["openGraph"],
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BlogPost
        post={post}
        related={posts.filter((p) => p.slug !== post.slug).slice(0, 2)}
      />
      <QuoteBanner />
    </>
  );
}
