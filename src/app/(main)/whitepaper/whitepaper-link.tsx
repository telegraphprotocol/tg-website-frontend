"use client";

import { ReactNode } from "react";

declare global {
  interface Window {
    twq?: (...args: unknown[]) => void;
  }
}

// X "whitepaper opened" conversion (pixel rcv9y). Fired on every link that opens the PDF.
function trackWhitepaperOpen() {
  window.twq?.("event", "tw-rcv9y-rg17q", {});
}

export function PdfLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={trackWhitepaperOpen}
    >
      {children}
    </a>
  );
}
