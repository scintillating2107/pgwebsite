import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { formatAddress } from "@/lib/utils";
import { branches } from "@/data/branches";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GoogleMapsEmbed } from "@/components/maps/GoogleMapsEmbed";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Sara Girls PG in Aliganj, Lucknow. Phone, WhatsApp and addresses for all branches.",
  path: "/contact",
});

export default function ContactPage() {
  const mainAddress = formatAddress(branches[0].address);
  const waUrl = buildWhatsAppUrl(
    "Hello Sara Girls PG, I would like to get in touch regarding accommodation."
  );

  return (
    <>
      <PageHeader
        title="Contact Sara Girls PG"
        description="Call or WhatsApp for room details, branch visits, and booking — we respond during business hours."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <Section cream>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl text-charcoal">Main contact</h2>
            <ContactRow
              icon={Phone}
              label="Phone"
              href={`tel:${siteConfig.contact.phoneTel}`}
              value={siteConfig.contact.phone}
            />
            <ContactRow
              icon={MapPin}
              label="Verified address (Branch 1 — SBI Colony)"
              value={mainAddress}
            />
            {siteConfig.contact.email && (
              <ContactRow
                icon={Mail}
                label="Email"
                href={`mailto:${siteConfig.contact.email}`}
                value={siteConfig.contact.email}
              />
            )}
            <div className="flex flex-col gap-3 border-t border-primary/10 pt-6 sm:flex-row">
              <WhatsAppLink className="flex-1" />
              <Button href={waUrl} external variant="secondary" className="flex-1">
                Open WhatsApp chat
              </Button>
            </div>
            <Button href="/enquiry" variant="accent" className="w-full">
              Submit enquiry form
            </Button>
            <div className="mt-6">
              <GoogleMapsEmbed
                query={mainAddress}
                title="Map — Sara Girls PG Branch 1"
              />
            </div>
          </div>
          <div>
            <h2 className="font-display text-xl text-charcoal">All branches</h2>
            <p className="mt-2 text-sm text-muted">
              Tap a branch for photos, facilities, and branch-specific enquiry.
            </p>
            <ul className="mt-5 space-y-3">
              {branches.map((b) => (
                <li
                  key={b.id}
                  className="rounded-xl border border-primary/10 bg-white p-4 transition-shadow hover:shadow-md"
                >
                  <Link
                    href={`/branches/${b.slug}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {b.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {formatAddress(b.address)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-charcoal">{label}</p>
      {href ? (
        <a
          href={href}
          className="mt-1 flex items-start gap-2 text-muted hover:text-primary"
        >
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          {value}
        </a>
      ) : (
        <p className="mt-1 flex items-start gap-2 text-muted">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          {value}
        </p>
      )}
    </div>
  );
}