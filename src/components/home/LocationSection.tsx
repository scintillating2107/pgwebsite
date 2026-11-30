import { MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { formatAddress } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { branches } from "@/data/branches";
import { GoogleMapsEmbed } from "@/components/maps/GoogleMapsEmbed";

export function LocationSection() {
  const verified = branches.find((b) => b.addressVerified) ?? branches[0];
  const address = formatAddress(verified.address);

  return (
    <Section className="!pb-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Location"
            title="Aliganj, Lucknow"
            description="Four branches across Aliganj. The verified listing address for Branch 1 is below; directions for other branches are shared on WhatsApp."
            align="left"
            className="mb-6"
          />
          <div className="rounded-2xl border border-primary/10 bg-cream p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Verified address · {verified.name}
            </p>
            <p className="mt-3 flex gap-2 text-charcoal">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>{address}</span>
            </p>
            <Button
              href={verified.location.googleMapsUrl}
              external
              variant="primary"
              size="md"
              className="mt-5 w-full sm:w-auto"
            >
              <Navigation className="h-4 w-4" aria-hidden />
              Open directions
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">
            Also exploring another branch?{" "}
            <Link href="/branches" className="font-medium text-primary hover:underline">
              View all four locations
            </Link>
          </p>
          <GoogleMapsEmbed
            query={address}
            title={`Map for ${verified.name}`}
          />
        </div>
        <div className="rounded-2xl bg-primary p-6 text-white sm:p-8">
          <h3 className="font-display text-xl">Parents & students welcome</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            Schedule a visit, ask about CCTV and biometric access, or get room
            availability — by phone or WhatsApp.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <WhatsAppLink size="lg" className="w-full" />
            <Button
              href={`tel:${siteConfig.contact.phoneTel}`}
              variant="accent"
              size="lg"
              className="w-full"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {siteConfig.contact.phone}
            </Button>
            <Button
              href="/enquiry"
              variant="secondary"
              size="lg"
              className="w-full !border-white/30 !bg-white/10 !text-white hover:!bg-white/20"
            >
              Send enquiry form
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}