import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { Hero } from "@/components/home/Hero";
import { TrustHighlights } from "@/components/home/TrustHighlights";
import { AboutPreview } from "@/components/home/AboutPreview";
import { BranchesSection } from "@/components/home/BranchesSection";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { RoomsSection } from "@/components/home/RoomsSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { LocationSection } from "@/components/home/LocationSection";
import { FaqPreview } from "@/components/home/FaqPreview";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata = createPageMetadata({
  title: siteConfig.seo.defaultTitle,
  description:
    "Girls PG in Aliganj Lucknow with 4 branches. CCTV, biometric gate, AC, Wi-Fi, food facility and more. Enquire for rooms and visits.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustHighlights />
      <AboutPreview />
      <BranchesSection />
      <FacilitiesSection />
      <RoomsSection />
      <WhyChoose />
      <GalleryPreview />
      <TestimonialsSection />
      <LocationSection />
      <FaqPreview />
      <FinalCta />
    </>
  );
}