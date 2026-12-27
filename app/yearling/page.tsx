import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppDescription, ShareButton } from "@/components/app-listing";
import { RedirectIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, createPageMetadata } from "@/lib/metadata";
import {
  APPLE_TERMS_URL,
  getYearlingText,
  YEARLING_PATH,
  yearling,
} from "@/lib/yearling";

export const metadata: Metadata = createPageMetadata({
  title: yearling.name,
  description: yearling.summary,
  path: YEARLING_PATH,
  image: yearling.shareImage,
});

const pillClassName =
  "mt-4 inline-flex w-fit items-center rounded-full px-5 py-1.5 text-sm font-semibold no-underline";

const footerLinkClassName =
  "inline-flex items-center gap-1 py-1 text-sm font-medium text-blue-600 no-underline transition-colors duration-160 ease-[var(--ease-out)] hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const headingClassName = "text-lg font-bold tracking-tight text-gray-1200";
const labelClassName = "mb-1 text-[0.8125rem] text-gray-1000";
const valueClassName = "text-[0.8125rem] text-gray-1200";

export default function YearlingPage() {
  const pageUrl = absoluteUrl(YEARLING_PATH);
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: yearling.name,
    description: yearling.summary,
    url: pageUrl,
    image: absoluteUrl(yearling.icon),
    applicationCategory: "MultimediaApplication",
    operatingSystem: "iOS 18.0 or later",
    author: {
      "@type": "Person",
      name: yearling.developer,
      url: absoluteUrl("/"),
    },
  };

  return (
    <>
      <JsonLd data={appSchema} />
      <main className="mx-auto w-full max-w-4xl px-5 pt-10 pb-20">
        <header className="mb-8 flex gap-4 sm:gap-6">
          <Image
            src={yearling.icon}
            alt="Yearling app icon"
            width={128}
            height={128}
            priority
            className="size-28 shrink-0 rounded-[22%] shadow-[var(--shadow-border)] sm:size-32"
          />
          <div className="flex min-w-0 flex-1 flex-col pt-1">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-1200 sm:text-2xl">
              {yearling.name}
            </h1>
            <p className="mt-1 text-sm text-gray-1100 sm:text-base">
              {yearling.subtitle}
            </p>
            <p className="text-sm text-gray-1100">{yearling.developer}</p>
            <p className="text-xs text-gray-1000">{yearling.priceType}</p>
            {yearling.appStoreUrl ? (
              <a
                href={yearling.appStoreUrl}
                className={`${pillClassName} bg-blue-600 text-white transition-colors duration-160 ease-[var(--ease-out)] hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
              >
                Get
              </a>
            ) : (
              <p className={`${pillClassName} bg-gray-300 text-gray-1100`}>
                Coming soon
              </p>
            )}
          </div>
          <div className="hidden pt-2 sm:block">
            <ShareButton url={pageUrl} />
          </div>
        </header>

        <hr className="mb-6 border-gray-400" />

        <section className="mb-8" aria-labelledby="screenshots">
          <h2 id="screenshots" className={`mb-4 ${headingClassName}`}>
            iPhone Screenshots
          </h2>
          <ul className="-mx-5 flex snap-x list-none gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:thin] sm:mx-0 sm:scroll-px-0 sm:px-0">
            {yearling.screenshots.map((screenshot, index) => (
              <li key={screenshot.src} className="shrink-0 snap-start">
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={720}
                  height={1564}
                  sizes="240px"
                  priority={index < 2}
                  className="h-auto w-60 rounded-[32px]"
                />
              </li>
            ))}
          </ul>
        </section>

        <hr className="mb-6 border-gray-400" />

        <section className="mb-6" aria-label="About Yearling">
          <AppDescription text={getYearlingText("description.txt")} />
        </section>

        <hr className="mb-6 border-gray-400" />

        <section className="mb-8" aria-labelledby="whats-new">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="whats-new" className={headingClassName}>
              What’s New
            </h2>
            <span className="text-sm text-gray-1000">
              Version {yearling.version}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-1100">
            {getYearlingText("whats-new.txt")}
          </p>
        </section>

        <hr className="mb-6 border-gray-400" />

        <section className="mb-8" aria-labelledby="information">
          <h2 id="information" className={`mb-4 ${headingClassName}`}>
            Information
          </h2>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 md:grid-cols-3">
            {yearling.information.map((item) => (
              <div key={item.label}>
                <dt className={labelClassName}>{item.label}</dt>
                <dd className={valueClassName}>{item.value}</dd>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <dt className={labelClassName}>In-App Purchases</dt>
              {yearling.purchases.map((item) => (
                <dd
                  key={item.name}
                  className={`flex justify-between gap-4 tabular-nums ${valueClassName}`}
                >
                  <span>{item.name}</span>
                  <span>{item.price}</span>
                </dd>
              ))}
            </div>
          </dl>
        </section>

        <nav
          aria-label="Yearling links"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          <Link
            href={`${YEARLING_PATH}/privacy`}
            className={footerLinkClassName}
          >
            Privacy Policy
          </Link>
          <Link
            href={`${YEARLING_PATH}/support`}
            className={footerLinkClassName}
          >
            Support
          </Link>
          <a
            href={APPLE_TERMS_URL}
            target="_blank"
            rel="noreferrer"
            className={footerLinkClassName}
          >
            Terms of Use
            <RedirectIcon />
          </a>
        </nav>
      </main>
    </>
  );
}
