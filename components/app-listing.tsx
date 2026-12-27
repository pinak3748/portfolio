"use client";

import { useState } from "react";
import { ShareIcon } from "@/components/icons";

const linkClassName =
  "text-sm font-medium text-blue-600 transition-colors duration-160 ease-[var(--ease-out)] hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function AppDescription({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <p
        id="app-description"
        className={`whitespace-pre-line text-sm leading-relaxed text-gray-1100 ${expanded ? "" : "line-clamp-3"}`}
      >
        {text}
      </p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="app-description"
        onClick={() => setExpanded((open) => !open)}
        className={`mt-1 py-1 ${linkClassName}`}
      >
        {expanded ? "show less" : "more"}
      </button>
    </div>
  );
}

export function ShareButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser said no. The address bar still has the link.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy link"
      className={`relative -m-3 flex size-10 shrink-0 items-center justify-center ${linkClassName}`}
    >
      <ShareIcon className="size-4" />
      <span aria-live="polite">
        {copied ? (
          <span className="absolute right-0 bottom-full whitespace-nowrap rounded bg-gray-1200 px-2 py-1 text-xs text-gray-100">
            Copied
          </span>
        ) : null}
      </span>
    </button>
  );
}
