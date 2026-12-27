import type { Metadata } from "next";
import { AppTextPage } from "@/components/app-text-page";
import { createPageMetadata } from "@/lib/metadata";
import { getYearlingText, YEARLING_PATH, yearling } from "@/lib/yearling";

const title = "Yearling Support";

export const metadata: Metadata = createPageMetadata({
  title,
  description: "Help with Yearling, and how to reach us.",
  path: `${YEARLING_PATH}/support`,
  image: yearling.shareImage,
});

export default function YearlingSupportPage() {
  return (
    <AppTextPage
      title={title}
      content={getYearlingText("support.mdx")}
      backHref={YEARLING_PATH}
      backLabel="Yearling"
    />
  );
}
