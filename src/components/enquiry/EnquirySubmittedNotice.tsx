"use client";

import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";

export function EnquirySubmittedNotice() {
  const params = useSearchParams();
  const submitted = params.get("submitted") === "1";

  if (!submitted || !siteConfig.features.enquiryBackendEnabled) {
    return null;
  }

  return (
    <p
      className="mb-6 rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm text-charcoal"
      role="status"
    >
      Thank you — your enquiry was received. Our team will respond shortly.
    </p>
  );
}