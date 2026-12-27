import Link from "next/link";
import { BlogProse } from "@/components/blog-prose";

export function AppTextPage({
  title,
  content,
  backHref,
  backLabel,
}: {
  title: string;
  content: string;
  backHref: string;
  backLabel: string;
}) {
  return (
    <main className="mx-auto w-full max-w-173 px-6 py-12 sm:py-24">
      <Link
        href={backHref}
        className="mb-8 inline-block text-gray-1000 no-underline hover:text-gray-1200 hover:underline"
      >
        {backLabel}
      </Link>
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-gray-1200">
        {title}
      </h1>
      <div className="[&_ul]:list-disc">
        <BlogProse content={content} headings={[]} />
      </div>
    </main>
  );
}
