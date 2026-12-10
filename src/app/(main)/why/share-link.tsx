"use client";

import { useState } from "react";

export function ShareLink({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // dismissed by the reader
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={share}
      className="cursor-pointer border-0 bg-transparent p-0 text-[13px] text-[var(--tg-fg-dim)] underline-offset-4 hover:text-[var(--tg-fg)] hover:underline"
    >
      {copied ? "Link copied" : "Share article"}
    </button>
  );
}
