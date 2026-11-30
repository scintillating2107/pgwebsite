import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { FaqList } from "@/components/faq/FaqList";
import { approvedFaqs } from "@/data/faqs";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";

export const metadata = createPageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Sara Girls PG in Aliganj, Lucknow — rooms, charges, food, facilities and booking.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="General guidance for students and parents. Branch-specific pricing and availability are always confirmed with our team."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />
      <Section cream>
        <FaqList items={approvedFaqs} />
        <div className="mt-12 rounded-2xl border border-primary/10 bg-white p-6 text-center shadow-sm sm:p-8">
          <p className="font-display text-lg text-charcoal">Still have questions?</p>
          <p className="mt-2 text-sm text-muted">
            WhatsApp is the fastest way to get answers tailored to your branch and room type.
          </p>
          <div className="mt-5 flex justify-center">
            <WhatsAppLink size="lg" label="Ask on WhatsApp" />
          </div>
        </div>
      </Section>
    </>
  );
}