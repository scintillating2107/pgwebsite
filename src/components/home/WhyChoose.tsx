import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseItems } from "@/data/trust";

export function WhyChoose() {
  return (
    <Section cream>
      <SectionHeading
        title="Why Choose Sara Girls PG?"
        description="Four branches in Aliganj with confirmed facilities — speak with us for room pricing, food details, and visits."
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {whyChooseItems.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-primary/10 bg-white p-6"
          >
            <h3 className="font-display text-lg text-primary">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}