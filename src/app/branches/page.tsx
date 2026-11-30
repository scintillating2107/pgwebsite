import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { BranchCard } from "@/components/branches/BranchCard";
import { branches } from "@/data/branches";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";

export const metadata = createPageMetadata({
  title: "Our Branches",
  description:
    "Explore all four Sara Girls PG branches in Aliganj, Lucknow. Directions, facilities, and WhatsApp enquiry.",
  path: "/branches",
});

export default function BranchesPage() {
  return (
    <>
      <PageHeader
        title="Our Branches"
        description="Four Sara Girls PG locations in Aliganj. Branch 1 has a verified address; others are updated as soon as the owner confirms details."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Branches" },
        ]}
      />
      <Section cream>
        <p className="mb-6 text-sm text-muted" role="note">
          Branch 1 has a verified street address on this site. Other branch
          addresses are shared on enquiry until published here.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {branches.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <WhatsAppLink size="lg" label="Ask which branch suits you" />
        </div>
      </Section>
    </>
  );
}
