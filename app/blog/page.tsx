import type { Metadata } from "next";
import Link from "next/link";
import { BlogIndex } from "@/components/blog-index";
import { getBlogPosts } from "@/lib/blog.server";
import { createPageMetadata } from "@/lib/metadata";

const description =
  "Notes on design, engineering and the products I'm building.";

export const metadata: Metadata = createPageMetadata({
  title: "Writing",
  description,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main className="mx-auto w-full max-w-173 px-6 py-12 leading-relaxed sm:py-24">
      <Link
        href="/"
        className="mb-8 inline-block text-gray-1000 no-underline hover:text-gray-1200 hover:underline"
      >
        Home
      </Link>

      <h1 className="font-medium text-gray-1200 leading-snug">Writing</h1>
      <p className="mt-2 text-gray-1100 leading-relaxed">{description}</p>

      <BlogIndex posts={getBlogPosts()} />
    </main>
  );
}
