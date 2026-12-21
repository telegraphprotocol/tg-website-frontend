"use client";

import type { ReactNode } from "react";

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
      onClick={onClick}
    >
      {children}
    </a>
  );
}
