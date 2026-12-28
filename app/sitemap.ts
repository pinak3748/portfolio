import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog.server";
import { getCompanies } from "@/lib/case-studies";
import { getSiteUrl } from "@/lib/site";
import { YEARLING_PATH } from "@/lib/yearling";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date();

  const workEntries = getCompanies().flatMap((company) =>
    company.projects.map((project) => ({
      url: `${base}/work/${project.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );

  const blogEntries = getBlogPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const yearlingEntries = ["", "/privacy", "/support", "/terms"].map(
    (page) => ({
      url: `${base}${YEARLING_PATH}${page}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page ? 0.3 : 0.7,
    }),
  );

  return [
    {
      url: base,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/references`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...yearlingEntries,
    ...workEntries,
    ...blogEntries,
  ];
}
