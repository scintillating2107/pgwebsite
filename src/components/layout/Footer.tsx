import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { COPYRIGHT_YEAR, siteConfig } from "@/config/site";
import { branches } from "@/data/branches";
import { formatAddress } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/branches", label: "Branches" },
  { href: "/rooms", label: "Rooms" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/enquiry", label: "Enquiry" },
];

export function Footer() {
  const mainAddress = formatAddress({
    ...siteConfig.defaultAddress,
    line1: siteConfig.defaultAddress.line1,
  });
  const waUrl = buildWhatsAppUrl(
    "Hello Sara Girls PG, I would like to enquire about accommodation."
  );

  return (
    <footer className="border-t border-primary/10 bg-primary text-white">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <FooterLogo />
            <p className="text-sm leading-relaxed text-white/80">
              Girls&apos; PG in Aliganj, Lucknow — four branches with CCTV,
              biometric main-gate access, AC, Wi‑Fi, food facility, and more.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg">Quick links</h3>
            <ul className="space-y-2 text-sm text-white/85">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-accent transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg">Our branches</h3>
            <ul className="space-y-2 text-sm text-white/85">
              {branches.map((b) => (
                <li key={b.id}>
                  <Link
                    href={`/branches/${b.slug}`}
                    className="hover:text-accent transition-colors line-clamp-2"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg">Contact</h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>{mainAddress}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneTel}`}
                  className="inline-flex items-center gap-2 hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  WhatsApp enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterLogo() {
  return (
    <div className="[&_span]:text-white [&_.text-muted]:text-white/70">
      <Logo compact />
    </div>
  );
}