"use client";

import { useState } from "react";
import { BlogRow } from "@/components/blog-list";
import { pillClassName } from "@/components/bookmark-collection";
import type { BlogPostListing } from "@/lib/blog-types";

const ALL_TOPICS = "All";

function matchesQuery(post: BlogPostListing, query: string) {
  const text = [post.title, post.description, ...(post.tags ?? [])]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function groupByYear(posts: BlogPostListing[]) {
  const years = new Map<string, BlogPostListing[]>();

  for (const post of posts) {
    const year = post.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }

  return [...years];
}

export function BlogIndex({ posts }: { posts: BlogPostListing[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(ALL_TOPICS);

  const topicCounts = new Map<string, number>();
  for (const tag of posts.flatMap((post) => post.tags ?? [])) {
    topicCounts.set(tag, (topicCounts.get(tag) ?? 0) + 1);
  }

  const topics: [string, number][] = [
    [ALL_TOPICS, posts.length],
    ...[...topicCounts].sort(([a], [b]) => a.localeCompare(b)),
  ];

  const visiblePosts = posts.filter(
    (post) =>
      (topic === ALL_TOPICS || post.tags?.includes(topic)) &&
      matchesQuery(post, query.trim()),
  );

  function clearFilters() {
    setQuery("");
    setTopic(ALL_TOPICS);
  }

  return (
    <div className="mt-8">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search posts"
        aria-label="Search posts"
        className="w-full rounded-md bg-gray-100 px-3 py-2 text-base leading-6 text-gray-1200 shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-gray-1200)_8%,transparent)] placeholder:text-gray-1000 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1200 sm:text-[0.9375rem]"
      />

      <fieldset className="mt-4 flex flex-wrap gap-2">
        <legend className="sr-only">Filter by topic</legend>
        {topics.map(([name, count]) => (
          <button
            key={name}
            type="button"
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
            className={pillClassName(topic === name)}
          >
            {name} ({count})
          </button>
        ))}
      </fieldset>

      <p className="sr-only" aria-live="polite">
        {visiblePosts.length} {visiblePosts.length === 1 ? "post" : "posts"}
      </p>

      {visiblePosts.length === 0 ? (
        <p className="mt-10 text-gray-1000">
          No posts match that.{" "}
          <button
            type="button"
            onClick={clearFilters}
            className="text-gray-1200 underline decoration-gray-700 underline-offset-[3px] hover:decoration-gray-1200"
          >
            Clear filters
          </button>
        </p>
      ) : (
        groupByYear(visiblePosts).map(([year, yearPosts]) => (
          <section key={year} className="mt-10" aria-label={year}>
            <h2 className="mb-3 text-[0.8125rem] text-gray-1000 tabular-nums">
              {year}
            </h2>
            <ul className="-mx-1.5 list-none p-0">
              {yearPosts.map((post) => (
                <BlogRow key={post.slug} post={post} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
