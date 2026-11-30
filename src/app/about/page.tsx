import Image from "next/image";
import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { demoImages } from "@/data/images";
import { StockImageryNotice } from "@/components/layout/StockImageryNotice";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "About Sara Girls PG — girls' accommodation in Aliganj, Lucknow with four branches, confirmed facilities, and parent-friendly enquiry.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Sara Girls PG"
        description="A girls-only PG in Aliganj, Lucknow, designed around comfort, clear communication, and everyday convenience."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              {siteConfig.name} offers paying guest accommodation for female college
              students and working women in Aliganj. With four branches, residents can
              compare locations before they commit to a move.
            </p>
            <p>
              We provide confirmed facilities including CCTV surveillance, biometric
              main-gate access, air conditioning, refrigerator, washing machine, geyser,
              RO drinking water, water cooler, Wi‑Fi, and a food facility. Operational
              details for meals, Wi‑Fi, and AC are always confirmed with management.
            </p>
            <p>
              Parents are welcome to accompany students on visits. Our team shares room
              options, sharing categories, and availability by phone or WhatsApp rather
              than publishing unverified rates online.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/branches">Our branches</Button>
              <WhatsAppLink variant="secondary" label="Enquire on WhatsApp" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ring-1 ring-primary/10">
              <Image
                src={demoImages.about}
                alt="Placeholder — replace with Sara Girls PG interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <StockImageryNotice />
          </div>
        </div>
      </Section>
    </>
  );
}