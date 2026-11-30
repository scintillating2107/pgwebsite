import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { branches } from "@/data/branches";
import { Button } from "@/components/ui/Button";
import { StockImageryNotice } from "@/components/layout/StockImageryNotice";

import { demoImages } from "@/data/images";

const previewImages = dedupeGalleryImages(
  [
    ...branches.flatMap((b) => b.photos).slice(0, 4),
    ...demoImages.gallery.slice(0, 6).map((src, i) => ({
      src,
      alt: `Demo — lifestyle at Sara Girls PG ${i + 1}`,
      category: "lifestyle",
    })),
  ].slice(0, 9)
);

function dedupeGalleryImages(
  images: { src: string; alt: string; category?: string }[]
) {
  const seen = new Set<string>();
  return images.filter((img) => {
    if (seen.has(img.src)) return false;
    seen.add(img.src);
    return true;
  });
}

export function GalleryPreview() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Gallery"
        title="Life at Sara Girls PG"
        description="A peek into rooms, common spaces, and dining areas. Tap to enlarge — swap in your real photos anytime."
      />
      <StockImageryNotice className="mb-6" />
      <GalleryGrid images={previewImages} />
      <div className="mt-8 text-center">
        <Button href="/gallery" variant="secondary">
          View full gallery
        </Button>
      </div>
    </Section>
  );
}