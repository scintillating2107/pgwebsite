import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approvedTestimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site";

/** Renders only when approved testimonials exist. */
export function TestimonialsSection() {
  if (!siteConfig.features.showTestimonials || approvedTestimonials.length === 0) {
    return null;
  }

  return (
    <Section cream>
      <SectionHeading title="What residents say" align="left" className="mb-6" />
      <p className="text-sm text-muted">
        Verified resident reviews will appear here once provided by the owner.
      </p>
    </Section>
  );
}