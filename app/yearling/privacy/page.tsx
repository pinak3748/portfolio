import type { Metadata } from "next";
import { AppTextPage } from "@/components/app-text-page";
import { createPageMetadata } from "@/lib/metadata";
import { getYearlingText, YEARLING_PATH, yearling } from "@/lib/yearling";

const title = "Yearling Privacy Policy";

export const metadata: Metadata = createPageMetadata({
  title,
  description:
    "What happens to your photos, your child’s face data and everything you type into Yearling.",
  path: `${YEARLING_PATH}/privacy`,
  image: yearling.shareImage,
});

export default function YearlingPrivacyPage() {
  return (
    <AppTextPage
      title={title}
      content={getYearlingText("privacy.mdx")}
      backHref={YEARLING_PATH}
      backLabel="Yearling"
    />
  );
}
