import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/faq/FaqList";
import { approvedFaqs } from "@/data/faqs";
import { Button } from "@/components/ui/Button";

export function FaqPreview() {
  const preview = approvedFaqs.slice(0, 6);
  return (
    <Section cream>
      <SectionHeading
        eyebrow="FAQ"
        title="Common Questions"
        description="Quick answers — visit the FAQ page for the full list."
      />
      <FaqList items={preview} />
      <div className="mt-8 text-center">
        <Button href="/faq" variant="secondary">
          View all FAQs
        </Button>
      </div>
    </Section>
  );
}