import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { branches } from "@/data/branches";
import { Button } from "@/components/ui/Button";
import { StockImageryNotice } from "@/components/layout/StockImageryNotice";

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Photos of Sara Girls PG accommodation in Aliganj, Lucknow. Property images to be updated with owner-supplied photographs.",
  path: "/gallery",
});

const galleryImages = branches.flatMap((b) =>
  b.photos.map((p) => ({
    ...p,
    alt: `${p.alt} (${b.name})`,
  }))
);

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Gallery"
        description="A preview of rooms and common areas. Owner-provided photographs will replace placeholders when available."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      />
      <Section>
        <StockImageryNotice className="mb-8" />
        <GalleryGrid images={galleryImages} />
        <p className="mt-10 text-center text-sm text-muted">
          Planning a visit? Message us to book a walkthrough at your preferred branch.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href="/enquiry" variant="accent">
            Request a visit
          </Button>
        </div>
      </Section>
    </>
  );
}