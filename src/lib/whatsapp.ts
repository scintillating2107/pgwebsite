import { siteConfig } from "@/config/site";

export function buildWhatsAppUrl(
  message: string,
  phoneE164NoPlus: string = siteConfig.contact.whatsapp
): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneE164NoPlus}?text=${encoded}`;
}

export const defaultEnquiryMessage =
  "Hello, I am interested in Sara Girls PG accommodation in Aliganj, Lucknow. Please share the room options, available facilities, pricing, and admission details.";

export function branchEnquiryMessage(branchName: string): string {
  return `Hello, I am interested in Sara Girls PG at ${branchName} in Aliganj, Lucknow. Please share room options, available facilities, pricing, and admission details.`;
}

export function roomEnquiryMessage(
  roomTitle: string,
  branchName?: string
): string {
  const branchPart = branchName ? ` at ${branchName}` : "";
  return `Hello, I am interested in ${roomTitle}${branchPart} at Sara Girls PG, Aliganj. Please share pricing, deposit, and availability.`;
}