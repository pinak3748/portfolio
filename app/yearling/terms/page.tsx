import type { Metadata } from "next";
import { AppTextPage } from "@/components/app-text-page";
import { createPageMetadata } from "@/lib/metadata";
import { getYearlingText, YEARLING_PATH, yearling } from "@/lib/yearling";

const title = "Yearling Terms of Use";

export const metadata: Metadata = createPageMetadata({
  title,
  description: "The terms for using Yearling and Yearling Pro.",
  path: `${YEARLING_PATH}/terms`,
  image: yearling.shareImage,
});

export default function YearlingTermsPage() {
  return (
    <AppTextPage
      title={title}
      content={getYearlingText("terms.mdx")}
      backHref={YEARLING_PATH}
      backLabel="Yearling"
    />
  );
}
