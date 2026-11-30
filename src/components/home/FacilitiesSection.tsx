import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FacilityHomePreview } from "@/components/facilities/FacilityHomePreview";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { FacilitiesVaryNotice } from "@/components/layout/FacilitiesVaryNotice";

export function FacilitiesSection() {
  return (
    <Section cream id="facilities-highlight">
      <SectionHeading
        eyebrow="Facilities"
        title="Everything You Need for a Comfortable Stay"
        description="CCTV, biometric gate access, AC, appliances, drinking water, Wi‑Fi, and food — confirmed at Sara Girls PG. Tap any icon for full descriptions."
      />
      <FacilityHomePreview />
      <FacilitiesVaryNotice className="mt-6 text-center" />
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/facilities" variant="primary">
          Explore All Facilities
        </Button>
        <WhatsAppLink variant="secondary" label="Ask on WhatsApp" />
      </div>
    </Section>
  );
}