import { Suspense } from "react";
import { MapPin, Phone } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { EnquirySubmittedNotice } from "@/components/enquiry/EnquirySubmittedNotice";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { siteConfig } from "@/config/site";
import { formatAddress } from "@/lib/utils";
import { branches } from "@/data/branches";

export const metadata = createPageMetadata({
  title: "Enquiry",
  description:
    "Enquire about girls' PG rooms at Sara Girls PG, Aliganj Lucknow. Share your preferences and connect on WhatsApp.",
  path: "/enquiry",
});

export default function EnquiryPage() {
  const mainAddress = formatAddress(branches[0].address);

  return (
    <>
      <PageHeader
        title="Accommodation enquiry"
        description="Tell us what you are looking for. We will help you with branch options, charges, and availability."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Enquiry" },
        ]}
      />
      <Section cream>
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-3">
            <Suspense fallback={null}>
              <EnquirySubmittedNotice />
            </Suspense>
            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
              <EnquiryForm />
            </div>
          </div>
          <aside className="h-fit lg:col-span-2">
            <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg text-charcoal">
                Prefer WhatsApp?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Most families enquire on WhatsApp for a quick reply about rooms, food,
                and visit timing.
              </p>
              <WhatsAppLink className="mt-5 w-full" size="md" />
              <ul className="mt-6 space-y-4 border-t border-primary/10 pt-6 text-sm">
                <li className="flex gap-2 text-muted">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <a
                    href={`tel:${siteConfig.contact.phoneTel}`}
                    className="hover:text-primary"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
                <li className="flex gap-2 text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span>{mainAddress}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}