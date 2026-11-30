import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BranchCard } from "@/components/branches/BranchCard";
import { branches } from "@/data/branches";

export function BranchesSection() {
  return (
    <Section cream id="branches">
      <SectionHeading
        eyebrow="Locations"
        title="Explore Our 4 Branches in Aliganj"
        description="Four girls-only branches in Aliganj. Compare locations, open a branch page for photos and facilities, or message us for addresses and visits."
      />
      <p className="mb-6 text-sm text-muted" role="note">
        Branch 1 has a verified street address on this site. Addresses for other
        branches are shared on enquiry until the owner publishes them here.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {branches.map((branch) => (
          <BranchCard key={branch.id} branch={branch} />
        ))}
      </div>
    </Section>
  );
}