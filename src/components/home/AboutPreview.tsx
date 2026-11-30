import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { demoImages } from "@/data/images";
import { StockImageryNotice } from "@/components/layout/StockImageryNotice";

export function AboutPreview() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ring-1 ring-primary/10">
            <Image
              src={demoImages.about}
              alt="Placeholder — common area (replace with Sara Girls PG photograph)"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <StockImageryNotice className="text-xs" />
        </div>
        <div>
          <h2 className="font-display text-3xl text-charcoal sm:text-4xl">
            More Than Just a Place to Stay
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Finding the right accommodation is an important part of moving to a new
            city. Sara Girls PG offers girls&apos; PG accommodation in Aliganj,
            Lucknow, with four branch options and everyday facilities designed to
            make your stay more convenient.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Parents can ask about CCTV, biometric main-gate access, food, and room
            visits. Students can compare branches and sharing types before they
            move.
          </p>
          <Button href="/about" variant="primary" size="md" className="mt-6">
            Know More About Us
          </Button>
        </div>
      </div>
    </Section>
  );
}
