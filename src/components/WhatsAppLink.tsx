"use client";

import type { ReactNode } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

interface WhatsAppLinkProps {
  message: string;
  children: ReactNode;
  className?: string;
  context: string;
  eventName?: string;
  id?: string;
}

/** Satu titik untuk semua CTA WhatsApp + event tracking opsional. */
export function WhatsAppLink({
  message,
  children,
  className,
  context,
  eventName = "whatsapp_click",
  id,
}: WhatsAppLinkProps) {
  return (
    <a
      id={id}
      href={buildWhatsAppUrl(message)}
      className={className}
      onClick={() => trackEvent(eventName, { context })}
    >
      {children}
    </a>
  );
}
