"use client";

import type { ReactNode } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ENQUIRY_EVENT } from "@/content/routes";

/** CTA that glides to the contact form and pre-selects an enquiry type. */
export function EnquiryLink({
  type,
  children,
  tone = "dark",
  variant = "outline",
  cursor = "Talk",
}: {
  type: string;
  children: ReactNode;
  tone?: "dark" | "light";
  variant?: "solid" | "outline" | "text";
  cursor?: string;
}) {
  return (
    <MagneticButton
      href="#contact"
      tone={tone}
      variant={variant}
      cursor={cursor}
      onClick={() => window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: type }))}
    >
      {children}
    </MagneticButton>
  );
}
