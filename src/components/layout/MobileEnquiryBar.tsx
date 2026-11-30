"use client";

import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { Button } from "@/components/ui/Button";

export function MobileEnquiryBar() {
  if (!siteConfig.features.stickyMobileEnquiry) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-primary/15 bg-white/95 p-3 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <WhatsAppLink
          size="sm"
          className="flex-1"
          label="WhatsApp enquiry"
        />
        <Button
          href={`tel:${siteConfig.contact.phoneTel}`}
          variant="secondary"
          size="sm"
          className="shrink-0 px-3"
          aria-label="Call Sara Girls PG"
        >
          <Phone className="h-4 w-4" aria-hidden />
        </Button>
        <Button href="/enquiry" variant="primary" size="sm" className="flex-1">
          Enquire
        </Button>
      </div>
    </div>
  );
}
