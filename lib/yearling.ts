import fs from "node:fs";
import path from "node:path";
import "server-only";

const CONTENT_DIR = path.join(process.cwd(), "content/yearling");

export const YEARLING_PATH = "/yearling";
export const APPLE_TERMS_URL =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const yearling = {
  name: "Yearling: Baby Photo Video",
  subtitle: "Monthly Milestones Timelapse",
  developer: "Pinak Faldu",
  priceType: "Free · In-App Purchases",
  icon: "/assets/yearling/icon.png",
  shareImage: "/assets/yearling/share.jpg",
  // Empty until Apple approves the app. The page says "Coming soon" till then.
  appStoreUrl: "",
  summary:
    "Watch your baby grow up in one video, made from the photos you already have. Your photos stay on your iPhone.",
  version: "1.0",
  screenshots: [
    "Blink. They’re two. Every month of your baby in one film.",
    "It finds your baby’s photos, on your iPhone. Nothing is uploaded.",
    "Birthday pics in one tap. Your child is already in every design.",
    "Tiny then, big now. Slide between the first months and today.",
    "Mom at two, Maya at two. The same age, side by side.",
    "A photo for every month. Swap any photo with a tap.",
    "Holiday cards, ready to send. 89 designs, 33 of them free.",
    "Watch them grow taller. Every height, with their face next to it.",
    "Check-ups and weigh-ins too, with a reminder before each visit.",
    "Your photos stay yours. The search happens on your iPhone.",
  ].map((alt, index) => ({
    src: `/assets/yearling/${index + 1}.webp`,
    alt,
  })),
  information: [
    { label: "Seller", value: "Pinak Faldu" },
    { label: "Category", value: "Photo & Video" },
    { label: "Compatibility", value: "iPhone with iOS 18.0 or later" },
    { label: "Language", value: "English" },
  ],
  purchases: [
    { name: "Yearling Pro Yearly", price: "$29.99" },
    { name: "Yearling Pro Monthly", price: "$4.99" },
    { name: "Yearling Pro Lifetime", price: "$59.99" },
  ],
};

export function getYearlingText(
  file: "description.txt" | "whats-new.txt" | "privacy.mdx" | "support.mdx",
): string {
  return fs.readFileSync(path.join(CONTENT_DIR, file), "utf8").trim();
}
