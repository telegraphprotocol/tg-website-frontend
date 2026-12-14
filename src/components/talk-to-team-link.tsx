"use client";

import type { ReactNode } from "react";

// X "Talk to the team" conversion (pixel rcv9y). Window.twq is declared in app/(main)/whitepaper/whitepaper-link.tsx.
export function TalkToTeamLink({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <a
      href="mailto:info@telegraphprotocol.com"
      className={className}
      onClick={() => {
        window.twq?.("event", "tw-rcv9y-rn7cf", {});
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
