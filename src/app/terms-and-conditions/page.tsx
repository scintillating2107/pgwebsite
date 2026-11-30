import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

const TERMS_LAST_UPDATED = "1 December 2025";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description: `Terms of use for the ${siteConfig.name} website.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms and Conditions"
        description={`Rules for using the ${siteConfig.name} website. Confirmed stay terms are agreed when you book.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <Section>
        <article className="mx-auto max-w-3xl space-y-8 text-muted">
          <p className="text-sm">Last updated: {TERMS_LAST_UPDATED}</p>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">Website use</h2>
            <p>
              This website provides information about {siteConfig.name} paying guest
              accommodation. Content is for general guidance; confirmed terms of stay
              are agreed directly when you book a room.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">Accuracy</h2>
            <p>
              We strive to keep branch information, facilities and photographs
              accurate. Availability and pricing may change — always confirm with our
              team before making decisions.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">External links</h2>
            <p>
              Links to Google Maps, WhatsApp and other services are provided for
              convenience. Their use is subject to those providers&apos; terms.
            </p>
          </section>
        </article>
      </Section>
    </>
  );
}