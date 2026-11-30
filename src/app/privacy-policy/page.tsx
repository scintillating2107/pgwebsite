import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

const POLICY_LAST_UPDATED = "1 December 2025";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name} website and enquiry communications.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description={`How ${siteConfig.name} handles information when you use this website or submit an enquiry.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <Section>
        <article className="mx-auto max-w-3xl space-y-8 text-muted">
          <p className="text-sm">Last updated: {POLICY_LAST_UPDATED}</p>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">Overview</h2>
            <p>
              {siteConfig.name} respects your privacy. This policy explains how we
              handle information when you use our website or submit an enquiry.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">Information we collect</h2>
            <p>
              When you fill out the enquiry form, we may collect your name, phone
              number, branch preference, room type, move-in date, budget and
              message. If backend storage is enabled in the future, this data may be
              stored securely; otherwise, it is passed to WhatsApp at your request.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">How we use information</h2>
            <p>
              We use enquiry information only to respond about accommodation at our
              PG branches. We do not sell personal data to third parties.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">Contact</h2>
            <p>
              For privacy-related questions, contact us at {siteConfig.contact.phone}{" "}
              or via WhatsApp from our website.
            </p>
          </section>
        </article>
      </Section>
    </>
  );
}