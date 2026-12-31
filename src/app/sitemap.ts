import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog-data";
import { packageSlugById, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/packages`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/gallery`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/valparai-tour-package-from-coimbatore`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/valparai-trip`, changeFrequency: "weekly", priority: 0.9 },
  ];

  const packagePages: MetadataRoute.Sitemap = Object.values(
    packageSlugById,
  ).map((slug) => ({
    url: `${SITE_URL}/packages/${slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...packagePages, ...blogPages];
}
