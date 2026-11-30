"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, defaultEnquiryMessage } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(defaultEnquiryMessage);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-5 z-[45] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 motion-reduce:transition-none sm:flex motion-reduce:hover:scale-100 lg:bottom-5"
      aria-label="Chat on WhatsApp (opens in a new tab)"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}