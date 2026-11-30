import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { FacilityGrid } from "@/components/facilities/FacilityGrid";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { FacilitiesVaryNotice } from "@/components/layout/FacilitiesVaryNotice";

export const metadata = createPageMetadata({
  title: "Facilities",
  description:
    "Sara Girls PG facilities in Aliganj Lucknow: CCTV, biometric gate, AC, fridge, washing machine, geyser, RO water, cooler, Wi-Fi, food.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        title="Facilities & amenities"
        description="Confirmed amenities across Sara Girls PG. Meal menus, Wi‑Fi speed, and AC usage are explained when you enquire — we do not assume details online."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Facilities" },
        ]}
      />
      <Section>
        <FacilitiesVaryNotice className="mb-8" />
        <FacilityGrid />
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-primary/10 pt-10 text-center">
          <p className="max-w-md text-sm text-muted">
            Need branch-specific information? Our team will guide you on WhatsApp.
          </p>
          <WhatsAppLink label="Enquire on WhatsApp" size="lg" />
        </div>
      </Section>
    </>
  );
}