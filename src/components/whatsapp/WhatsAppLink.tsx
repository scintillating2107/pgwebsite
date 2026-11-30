"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl, defaultEnquiryMessage } from "@/lib/whatsapp";

export function WhatsAppLink({
  message = defaultEnquiryMessage,
  phone,
  variant = "whatsapp",
  size = "md",
  className,
  label = "Enquire on WhatsApp",
  showIcon = true,
}: {
  message?: string;
  phone?: string;
  variant?: "whatsapp" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
  showIcon?: boolean;
}) {
  const url = buildWhatsAppUrl(message, phone);
  return (
    <Button
      href={url}
      external
      variant={variant === "whatsapp" ? "whatsapp" : variant}
      size={size}
      className={className}
      aria-label={`${label} (opens WhatsApp in a new tab)`}
    >
      {showIcon ? <MessageCircle className="h-4 w-4 shrink-0" aria-hidden /> : null}
      {label}
    </Button>
  );
}