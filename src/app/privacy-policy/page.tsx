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
  const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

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
              number, branch preference, room type, move-in date, budget and message.
              If server-side enquiry storage is enabled, this data may be saved on our
              systems; otherwise it is only used to open WhatsApp with a prefilled
              message that you choose to send.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">WhatsApp</h2>
            <p>
              When you continue on WhatsApp, your message is processed by WhatsApp
              (Meta) under their own terms and privacy policy. We receive only what you
              send in that conversation.
            </p>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-xl text-charcoal">How we use information</h2>
            <p>
              We use enquiry information only to respond about accommodation at our PG
              branches. We do not sell personal data to third parties.
            </p>
          </section>
          {analyticsEnabled ? (
            <section className="space-y-4">
              <h2 className="font-display text-xl text-charcoal">
                Cookies & analytics
              </h2>
              <p>
                We use Google Analytics to understand how visitors use this website
                (for example, pages viewed and general device type). Google may set
                cookies or similar technologies. You can limit tracking through your
                browser settings or Google&apos;s opt-out tools.
              </p>
            </section>
          ) : (
            <section className="space-y-4">
              <h2 className="font-display text-xl text-charcoal">Cookies</h2>
              <p>
                This website does not use advertising cookies by default. Essential
                cookies may be set by our hosting provider. If we enable analytics in
                the future, this policy will be updated.
              </p>
            </section>
          )}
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