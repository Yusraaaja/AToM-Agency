"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

interface TrackedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  eventName: string;
  context: string;
  onClick?: () => void;
  "aria-label"?: string;
}

/** Anchor internal dengan tracking opsional; tidak menambah perilaku baru. */
export function TrackedLink({
  href,
  children,
  className,
  eventName,
  context,
  onClick,
  "aria-label": ariaLabel,
}: TrackedLinkProps) {
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={() => {
        trackEvent(eventName, { context });
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
